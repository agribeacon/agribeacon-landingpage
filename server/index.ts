// Chạy các hàm trong api/ trên VPS (nginx chuyển /api/* vào đây). Hàm giữ nguyên dạng Vercel:
// file này chỉ dựng lại phần req.body và res.status().json() mà Vercel cho sẵn.
// Chỉ nghe 127.0.0.1 — ra internet phải qua nginx.
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import chat from "../api/chat";
import contact from "../api/contact";
import heroVideo from "../api/hero-video";
import order from "../api/order";

type ApiResponse = {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => { json: (payload: unknown) => void };
};
type ApiRequest = {
  method?: string;
  headers: IncomingMessage["headers"];
  body: unknown;
};
type Handler = (req: ApiRequest, res: ApiResponse) => Promise<unknown>;

const routes = new Map<string, Handler>([
  ["/api/chat", chat],
  ["/api/contact", contact],
  ["/api/hero-video", heroVideo],
  ["/api/order", order],
]);

const PORT = Number(process.env.API_PORT) || 10020;
const MAX_BODY_BYTES = 256 * 1024;

const sendJson = (res: ServerResponse, code: number, payload: unknown) => {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
};

// null = quá trần
const readBody = async (req: IncomingMessage): Promise<string | null> => {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
};

const server = createServer(async (req, res) => {
  try {
    const handler = routes.get((req.url || "").split("?")[0]);
    if (!handler) return sendJson(res, 404, { error: "Not found" });

    const raw = await readBody(req);
    if (raw === null) {
      res.setHeader("Connection", "close");
      return sendJson(res, 413, { error: "Payload too large" });
    }

    let body: unknown = {};
    if (raw) {
      try {
        body = JSON.parse(raw);
      } catch {
        return sendJson(res, 400, { error: "Invalid JSON" });
      }
    }

    await handler(
      { method: req.method, headers: req.headers, body },
      {
        setHeader: (name, value) => void res.setHeader(name, value),
        status: (code) => ({ json: (payload) => sendJson(res, code, payload) }),
      },
    );
  } catch (err) {
    console.error("API handler failed:", err);
    if (!res.headersSent) sendJson(res, 500, { error: "Internal error" });
  }
});

server.listen(PORT, "127.0.0.1", () => console.log(`landingpage-api listening on 127.0.0.1:${PORT}`));
