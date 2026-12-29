# T2P — hồ sơ thông báo website và ứng dụng

**Landing đã đăng production ngày 29/12/2026 (giờ Việt Nam); chưa gửi T2P.** Nội dung tiếng Việt của các trang nằm trong `src/lib/policyContent.vi.ts`. Các trang không nêu thời hạn chưa có căn cứ; AgriBeacon vẫn cần xác nhận các mục dưới đây trước khi nộp hồ sơ.

| Trang | URL production đã kiểm tra |
| --- | --- |
| Bảo mật website | https://www.agribeacon.tech/chinh-sach-bao-mat |
| Khiếu nại | https://www.agribeacon.tech/giai-quyet-khieu-nai |
| Giá | https://www.agribeacon.tech/chinh-sach-gia |
| Thanh toán | https://www.agribeacon.tech/chinh-sach-thanh-toan |
| Điều kiện cung cấp | https://www.agribeacon.tech/dieu-kien-cung-cap |
| Giao hàng, đổi trả và hoàn tiền | https://www.agribeacon.tech/giao-hang-doi-tra-hoan-tien |
| Bảo mật ứng dụng | https://www.agribeacon.tech/chinh-sach-bao-mat-app |

## Đã đối chiếu

- Website chạy trên VPS Linode, phục vụ bằng Nginx (production và staging). Chủ thể đứng tên miền phải xác nhận bằng chứng từ tài khoản đăng ký tên miền; không suy ra từ tên công ty trên website.
- Bảng giá và giỏ hàng hiện thống nhất **chưa bao gồm VAT**. FAQ dùng nội dung không lặp mức giá; đọc giá, đơn vị và kỳ hạn từ bảng giá đang hiển thị. Code bảng giá ghi bảo hành 12–24 tháng; bản dự thảo dùng khoảng có điều kiện theo thiết bị và báo giá, khác đề xuất 12 tháng cố định của T2P.
- Website lưu giỏ hàng và ngôn ngữ trong localStorage; có nội dung nhúng (ví dụ bản đồ). Không tự khai tên công cụ thống kê nếu chưa kiểm tra đủ cấu hình production và bên thứ ba.
- App: quyền tùy tính năng và bản phát hành; code có vị trí, camera, thư viện ảnh, thông báo, Bluetooth và micrô. Luồng trợ lý có Anthropic; cần đối chiếu toàn bộ bên xử lý, khu vực lưu trữ của database, tệp, sao lưu và các dịch vụ ngoài trước khi khóa bản công bố.
- App: **Tài khoản → Đăng nhập & bảo mật → Xoá tài khoản** (đường dẫn trên app di động). Chủ tổ chức phải chuyển quyền hoặc xóa tổ chức trước. Bản công bố ghi "xóa trong 30 ngày sau khi người dùng yêu cầu xóa" và "phản hồi trong 3 ngày làm việc" theo góp ý rà soát ngày 29/12/2026. **Lệch cần biết:** backend vẫn chỉ soft delete (đặt `deletedAt`, thu hồi token), chưa có bước xóa hay ẩn danh họ tên, số điện thoại, email. Giữ soft delete là quyết định của chủ sản phẩm.
- Nơi lưu dữ liệu: bản công bố ghi **Việt Nam** theo quyết định của chủ sản phẩm (sẽ chuyển dữ liệu về Việt Nam). **Lệch cần biết:** đối chiếu ngày 29/12/2026, MongoDB production vẫn chạy trên VPS Linode tại Singapore và tệp lưu ở S3 `ap-southeast-1` (Singapore); cần chuyển cả database, tệp và bản sao lưu về Việt Nam để câu này đúng. Broker MQTT mở cả cổng 8883 (TLS) lẫn 1883 (không mã hóa): cần kiểm tra thiết bị đang dùng cổng nào trước khi coi câu "mã hóa khi truyền" là đúng cho dữ liệu cảm biến.
- Không thấy luồng để khách **mua gói Sutagrow hoặc thanh toán cho AgriBeacon ngay trong app** ở mã nguồn đã rà. Màn ghi nhận thanh toán/phiếu mua của trang trại là nghiệp vụ nội bộ, không phải thanh toán mua gói. Xác nhận lần cuối trên bản phát hành iOS/Android trước khi tích vào hồ sơ.

## AgriBeacon cần duyệt

- Bảo mật: bên cung cấp hạ tầng/AI đầy đủ, nơi lưu dữ liệu, thời hạn lưu khách chưa mua và sau yêu cầu xóa, thời hạn phản hồi, ngày đăng thực tế.
- Khiếu nại: bộ phận phụ trách và thời hạn xác nhận/xử lý. Đối chiếu giờ hỗ trợ và kênh tiếp nhận hiện hành.
- Kinh doanh: thời hạn báo thay đổi giá; BIDV và tiền mặt có áp dụng không; mốc xác nhận thanh toán và kích hoạt; phạm vi giao/lắp, phí, thời gian giao và cửa sổ đổi trả; thời hạn bảo hành từng thiết bị; thời gian báo trước khi ngừng và thời gian được xuất dữ liệu; điều kiện hoàn phí khi khách tự ngừng giữa kỳ và mốc trả lời/chuyển khoản hoàn tiền.
- Chốt chủ thể đăng ký tên miền và ngày đăng. Không gắn biểu tượng “Đã thông báo” trước khi T2P gửi mã xác nhận.

## Phát hành và bàn giao

1. Duyệt nội dung, cập nhật ngày công bố, QA landing ở staging rồi đưa production theo PR. Mở trực tiếp và kiểm tra nội dung từng URL sau khi deploy, không chỉ kiểm tra HTTP 200 vì hosting có SPA fallback.
2. QA mục Tài khoản → Chính sách & Điều khoản trên Sutagrow web và trên iOS/Android. Chụp màn hình từ bản app đã được cập nhật; không dùng ảnh website thay ảnh màn app.
3. Sau khi URL app hoạt động, cập nhật link bảo mật trên App Store Connect và Google Play Console; kiểm tra trang hỗ trợ `https://www.agribeacon.tech/contact`, email `info@agribeacon.tech`, điện thoại `0964 898 597`, bản quyền App Store `2026 AgriBeacon JSC` và khai báo dữ liệu theo bản app thật (gồm dữ liệu nông trại/nhân công).
4. Gửi T2P hai bảng trả lời đã duyệt, logo website, icon app, ảnh mục Chính sách & Điều khoản và link thật. Không gửi bản chờ duyệt như bản chính thức.

Không thay đổi backend hoặc hợp đồng API; không cần cập nhật OpenSpec backend.
