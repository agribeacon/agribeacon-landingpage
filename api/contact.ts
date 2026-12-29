// Form liên hệ (/contact) → CẢ HAI nơi: CRM AgriBeacon và Discord. Hàm server này giữ khoá; trình
// duyệt không bao giờ gọi thẳng CRM. CRM nhận được là một dòng ở hàng chờ "Lead tự về chờ duyệt",
// kênh Website Agribeacon (cửa lead chung `/integrations/leads`) — đội sale duyệt và liên hệ lại.
//
// Ít nhất một nơi nhận được thì báo khách đã gửi: lead đã có chỗ giữ, bắt khách gửi lại chỉ đẻ dòng
// trùng (CRM không khử trùng). CRM gửi trước để tin Discord nói rõ khi CRM chưa nhận — lead đó sale
// phải nhập tay. Cả hai cùng hỏng mới báo lỗi.
//
// Biến môi trường (server-only, KHÔNG đặt VITE_*):
//   CRM_API_URL          địa chỉ gốc API của CRM, không có dấu / cuối
//   CRM_API_KEY          khoá API cấp cho website
//   DISCORD_WEBHOOK_URL  webhook Discord, dùng chung với /api/order
// Phải có đuôi .js: Vercel chạy hàm dạng ESM, thiếu đuôi là cả hàm không nạp được (500 mọi lượt gọi).
import { envFooter } from "./_env.js";

// `need` … `plan` là ngữ cảnh nút khách đã bấm để tới form (query string của /contact).
const FIELDS = [
  "name",
  "phone",
  "email",
  "farmSize",
  "message",
  "need",
  "from",
  "crop",
  "area",
  "device",
  "plan",
] as const;

type Field = (typeof FIELDS)[number];
type Lead = Record<Field, string | null>;

type VercelRequest = {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
};

type VercelResponse = {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => {
    json: (body: unknown) => void;
  };
};

// Khớp trần độ dài của cửa CRM — cắt ở đây để một ô quá dài không làm rơi cả lead.
const LIMITS: Record<Field, number> = {
  name: 160,
  phone: 40,
  email: 160,
  farmSize: 160,
  message: 2000,
  need: 60,
  from: 60,
  crop: 60,
  area: 20,
  device: 60,
  plan: 60,
};

// Một nơi treo không được kéo nơi kia chết theo: tổng hai lượt phải nằm dưới trần chạy của hàm Vercel.
const TIMEOUT_MS = 4500;

// Trần của Discord cho một field; nội dung dài hơn thì tách thành nhiều field.
const DISCORD_FIELD_MAX = 1024;

const LABELS: Record<Field, string> = {
  name: "👤 Họ tên",
  email: "✉️ Email",
  phone: "📞 Số điện thoại",
  farmSize: "🌾 Quy mô farm",
  message: "📝 Nội dung",
  need: "🎯 Nhu cầu",
  from: "↩️ Đến từ",
  crop: "🌱 Cây trồng",
  area: "📐 Diện tích",
  device: "📡 Thiết bị",
  plan: "📦 Gói",
};

const clean = (value: unknown, max: number): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().slice(0, max);
  return trimmed || null;
};

// Hình body của cửa lead chung `POST /integrations/leads`: kênh, người liên hệ, thông tin trang trại
// (`farm`), ngữ cảnh nút khách bấm (`website`). Diện tích ROI là số ha → chữ `"4 ha"`; ô quy mô khách gõ
// thắng nếu có cả hai.
const toCrmBody = (lead: Lead) => ({
  channel: "website",
  name: lead.name,
  phone: lead.phone,
  email: lead.email,
  message: lead.message,
  farm: {
    crop: lead.crop,
    size: lead.farmSize ?? (lead.area ? `${lead.area} ha` : null),
  },
  website: {
    need: lead.need,
    from: lead.from,
    device: lead.device,
    plan: lead.plan,
  },
});

const sendToCrm = async (lead: Lead): Promise<boolean> => {
  const apiUrl = process.env.CRM_API_URL;
  const apiKey = process.env.CRM_API_KEY;
  if (!apiUrl || !apiKey) {
    console.error("Missing CRM_API_URL / CRM_API_KEY");
    return false;
  }

  try {
    const response = await fetch(`${apiUrl.replace(/\/+$/, "")}/integrations/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Api-Key": apiKey },
      body: JSON.stringify(toCrmBody(lead)),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) console.error("CRM rejected website lead:", response.status);
    return response.ok;
  } catch (err) {
    console.error("Failed to reach CRM:", err);
    return false;
  }
};

const sendToDiscord = async (lead: Lead, crmOk: boolean, footer: string): Promise<boolean> => {
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) {
    console.error("Missing DISCORD_WEBHOOK_URL");
    return false;
  }

  const fields = (Object.keys(LABELS) as Field[]).flatMap((key) => {
    const value = lead[key];
    if (!value) return [];
    const parts: { name: string; value: string }[] = [];
    for (let i = 0; i < value.length; i += DISCORD_FIELD_MAX) {
      const part = value.slice(i, i + DISCORD_FIELD_MAX);
      // Discord từ chối cả tin nếu một field chỉ có khoảng trắng.
      if (part.trim()) parts.push({ name: i === 0 ? LABELS[key] : `${LABELS[key]} (tiếp)`, value: part });
    }
    return parts;
  });

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        embeds: [
          {
            title: "📬 Liên hệ mới (trang Contact)",
            description: crmOk ? undefined : "⚠️ Chưa xác nhận được CRM đã nhận lead này. Kiểm tra CRM, chưa có thì nhập tay.",
            color: crmOk ? 0x4ade80 : 0xf59e0b,
            fields,
            footer: { text: footer },
            timestamp: new Date().toISOString(),
          },
        ],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) console.error("Discord webhook failed:", response.status);
    return response.ok;
  } catch (err) {
    console.error("Failed to post contact to Discord:", err);
    return false;
  }
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;
  const lead = Object.fromEntries(FIELDS.map((key) => [key, clean(body[key], LIMITS[key])])) as Lead;

  if (!lead.name) {
    return res.status(400).json({ error: "Thiếu họ tên" });
  }
  if (!lead.phone && !lead.email) {
    return res.status(400).json({ error: "Cần số điện thoại hoặc email" });
  }

  const crmOk = await sendToCrm(lead);
  const discordOk = await sendToDiscord(lead, crmOk, envFooter(req));

  if (!crmOk && !discordOk) {
    return res.status(502).json({ error: "Gửi thất bại" });
  }
  return res.status(200).json({ ok: true });
}
