import { company, policyPaths, type PolicyId } from './legal';

type Section = { heading: string; text?: string; items?: readonly string[] };
type Policy = { intro?: string; sections: readonly Section[]; related?: readonly PolicyId[]; showCompany?: boolean; lastUpdated?: string };

// Vietnamese is the source language for the filing. See docs/t2p-handoff.md before release.
export const policyContent: Record<PolicyId, Policy> = {
  privacy: {
    intro: 'AgriBeacon tôn trọng và bảo vệ thông tin cá nhân của khách hàng. Chính sách này áp dụng cho website agribeacon.tech. Ứng dụng Sutagrow - Agribeacon có chính sách bảo mật riêng.',
    sections: [
      { heading: 'Thông tin thu thập', items: [
        'Họ tên, số điện thoại, email, thông tin trang trại và nội dung khách cung cấp khi gửi biểu mẫu liên hệ, dùng thử hoặc yêu cầu báo giá.',
        'Gói dịch vụ và thiết bị khách chọn trong giỏ hàng; địa chỉ giao hàng và thông tin xuất hóa đơn khách cung cấp khi mua.',
        'Website dùng bộ nhớ trình duyệt để lưu giỏ hàng và ngôn ngữ đã chọn. Dịch vụ nhúng, chẳng hạn bản đồ, có thể nhận thông tin kết nối khi trình duyệt tải nội dung.',
      ] },
      { heading: 'Mục đích sử dụng', items: ['Liên hệ tư vấn, báo giá, xử lý đơn hàng, giao thiết bị và kích hoạt phần mềm.', 'Hỗ trợ kỹ thuật, bảo hành và giải quyết khiếu nại.', 'Gửi thông tin sản phẩm, khuyến mại khi khách đồng ý. Khách có thể từ chối nhận bất cứ lúc nào.'] },
      { heading: 'Thời gian lưu trữ', text: 'Thông tin được lưu trong thời gian cần thiết cho các mục đích trên hoặc đến khi khách yêu cầu xóa, trừ thông tin cần lưu theo quy định pháp luật.' },
      { heading: 'Đơn vị được tiếp cận thông tin', text: 'AgriBeacon không bán thông tin cá nhân của khách hàng.', items: ['Nhân viên phụ trách đơn hàng và hỗ trợ khách hàng.', 'Đơn vị giao hàng, ngân hàng và đơn vị cung cấp hạ tầng kỹ thuật, trong phạm vi cần thiết.', 'Cơ quan nhà nước có thẩm quyền khi có yêu cầu theo quy định pháp luật.'] },
      { heading: 'Quyền của khách hàng', text: `Khách có quyền xem, chỉnh sửa, yêu cầu xóa thông tin, rút lại sự đồng ý và khiếu nại về việc sử dụng thông tin cá nhân. Gửi yêu cầu tới ${company.email}.` },
      { heading: 'Bảo vệ thông tin', text: 'AgriBeacon áp dụng biện pháp kỹ thuật và phân quyền truy cập để bảo vệ thông tin. Khi xảy ra sự cố, AgriBeacon thông báo cho người bị ảnh hưởng và cơ quan có thẩm quyền theo quy định.' },
    ],
    showCompany: true,
    related: ['appPrivacy'],
  },
  complaints: {
    sections: [
      { heading: 'Kênh tiếp nhận', text: 'Gửi qua số điện thoại, email, biểu mẫu Liên hệ hoặc đến trực tiếp địa chỉ bên dưới. Giờ làm việc: Thứ Hai – Thứ Sáu 8:00 – 18:00, Thứ Bảy 9:00 – 15:00.' },
      { heading: 'Thông tin cần cung cấp', text: 'Họ tên, số điện thoại, thông tin đơn hàng hoặc tài khoản, nội dung phản ánh và hình ảnh, chứng từ liên quan (nếu có).' },
      { heading: 'Quy trình giải quyết', items: ['Tiếp nhận: xác nhận đã nhận phản ánh.', 'Kiểm tra: xem lại đơn hàng, thiết bị hoặc tài khoản; liên hệ khách nếu cần thêm thông tin.', 'Trả lời: thông báo kết quả và hướng xử lý. Nếu vụ việc cần thêm thời gian, AgriBeacon thông báo cho khách.', 'Thực hiện: sửa chữa, đổi thiết bị, hoàn tiền hoặc hình thức khác theo thỏa thuận.'] },
      { heading: 'Khi hai bên chưa thống nhất', text: 'Hai bên ưu tiên thương lượng, hòa giải. Nếu không đạt thỏa thuận, khách hàng có quyền gửi yêu cầu đến cơ quan bảo vệ quyền lợi người tiêu dùng hoặc khởi kiện tại Tòa án có thẩm quyền.' },
    ],
    showCompany: true,
  },
  pricing: {
    sections: [
      { heading: 'Giá niêm yết', items: ['Giá gói phần mềm, tiện ích mở rộng và dịch vụ được công bố bằng đồng Việt Nam tại trang Bảng giá.', 'Giá niêm yết chưa bao gồm thuế giá trị gia tăng (VAT).', 'Gói phần mềm tính theo tháng. Giá và kỳ hạn thanh toán áp dụng được hiển thị tại trang Bảng giá.'] },
      { heading: 'Sản phẩm, dịch vụ báo giá riêng', text: 'Gói Doanh nghiệp, thiết bị, số hóa bản đồ và hạng mục ghi “Liên hệ” được báo giá theo nhu cầu thực tế. Báo giá ghi rõ đơn giá, thuế, phí giao hàng, lắp đặt (nếu có) và thời hạn hiệu lực.' },
      { heading: 'Các khoản phí khác', text: 'Phí giao hàng, khảo sát và lắp đặt không nằm trong giá gói phần mềm. AgriBeacon thông báo các khoản phí trước khi khách xác nhận mua.' },
      { heading: 'Thay đổi giá', text: 'Đơn hàng đã xác nhận và kỳ hạn đã thanh toán được giữ nguyên giá. Giá mới áp dụng từ kỳ gia hạn tiếp theo và được thông báo trước cho khách.' },
      { heading: 'Nâng cấp, hạ cấp gói', text: 'Khi nâng cấp, khách trả phần chênh lệch theo thời gian sử dụng còn lại. Khi hạ cấp, thay đổi có hiệu lực từ chu kỳ thanh toán tiếp theo.' },
    ],
    related: ['payment'],
  },
  payment: {
    sections: [
      { heading: 'Hình thức thanh toán', items: [`Chuyển khoản vào tài khoản đứng tên ${company.name}. Số tài khoản được ghi trong báo giá, hợp đồng hoặc hóa đơn.`, 'Nếu đơn hàng hỗ trợ thanh toán qua BIDV hoặc bằng tiền mặt, AgriBeacon hướng dẫn cụ thể khi xác nhận đơn. Thanh toán tiền mặt có phiếu thu.'] },
      { heading: 'Thời điểm thanh toán', text: 'Gói phần mềm được thanh toán trước khi kích hoạt hoặc gia hạn. Tiến độ thanh toán cho thiết bị, khảo sát và lắp đặt được ghi trong báo giá hoặc hợp đồng.' },
      { heading: 'Xác nhận và hóa đơn', text: 'AgriBeacon xác nhận thanh toán qua điện thoại hoặc email và xuất hóa đơn điện tử theo thông tin khách cung cấp.' },
      { heading: 'Lưu ý an toàn', text: `Chỉ chuyển khoản vào tài khoản đứng tên công ty. AgriBeacon không yêu cầu khách cung cấp mật khẩu, mã OTP hoặc số thẻ. Khi nghi ngờ, hãy gọi ${company.phones[0].label} để kiểm tra.` },
    ],
  },
  supply: {
    sections: [
      { heading: 'Phạm vi cung cấp', text: 'Phần mềm quản lý nông trại Sutagrow được cung cấp qua internet trên web và ứng dụng di động. Phạm vi giao thiết bị, khảo sát và lắp đặt được xác nhận theo địa điểm và điều kiện thi công thực tế.' },
      { heading: 'Điều kiện mua hàng', text: 'Người mua từ đủ 18 tuổi hoặc là đại diện hợp pháp của tổ chức và cung cấp thông tin chính xác. Số trang trại, người dùng và hạn mức Trợ lý AI theo gói đã chọn.' },
      { heading: 'Quy trình đặt hàng', text: 'Khách có thể thay đổi hoặc hủy yêu cầu miễn phí trước khi xác nhận báo giá.', items: ['Chọn gói tại Bảng giá và thêm vào giỏ.', 'Kiểm tra, chỉnh sửa hoặc xóa sản phẩm trong giỏ hàng.', 'Bấm “Yêu cầu báo giá” và gửi thông tin liên hệ.', 'AgriBeacon gửi báo giá cùng thời gian giao hàng hoặc kích hoạt dự kiến.', 'Đơn hàng có hiệu lực khi khách xác nhận đồng ý báo giá hoặc ký hợp đồng.'] },
      { heading: 'Hạn chế', items: ['Phần mềm cần kết nối internet. Độ chính xác của dữ liệu cảm biến phụ thuộc cách lắp đặt và môi trường.', 'Thông tin từ Trợ lý AI Tiểu Thần Nông chỉ mang tính tham khảo, không thay thế ý kiến chuyên gia.', 'Chỉ vận hành UAV và robot khi đáp ứng quy định pháp luật về đăng ký, cấp phép và an toàn.', 'Không dùng dịch vụ cho mục đích trái pháp luật, sao chép hoặc can thiệp trái phép vào hệ thống.'] },
      { heading: 'Trách nhiệm của AgriBeacon', text: 'Cung cấp đúng hàng hóa, dịch vụ đã xác nhận; hỗ trợ kỹ thuật và thông báo trước khi bảo trì hệ thống có kế hoạch.' },
    ],
    related: ['pricing', 'refunds'],
  },
  refunds: {
    sections: [
      { heading: 'I. Thiết bị: Giao hàng', items: ['AgriBeacon giao trực tiếp hoặc qua đơn vị vận chuyển. Thời gian, phí vận chuyển và bên chịu phí được ghi trong báo giá trước khi khách xác nhận mua.', 'Khi giao chậm, AgriBeacon báo lý do và thời gian giao mới. Khách có quyền hủy đơn và nhận lại tiền đã trả nếu không đồng ý.', 'Kiểm tra số lượng và tình trạng bên ngoài khi nhận hàng; báo ngay nếu thiếu hoặc hư hỏng.'] },
      { heading: 'I. Thiết bị: Đổi trả và bảo hành', items: ['Liên hệ AgriBeacon để yêu cầu đổi hoặc trả khi giao sai, giao thiếu, hư hỏng trong vận chuyển hoặc do lỗi nhà sản xuất. Thiết bị trả lại cần đủ phụ kiện và chứng từ.', 'AgriBeacon chịu phí vận chuyển đổi trả khi lỗi thuộc về AgriBeacon hoặc nhà sản xuất.', 'Bảo hành tùy thiết bị, thông thường từ 12 đến 24 tháng; áp dụng thời hạn trên báo giá hoặc chứng từ bảo hành. Lỗi nhà sản xuất được sửa chữa hoặc đổi theo điều kiện bảo hành.', 'Không bảo hành hư hỏng do sử dụng sai hướng dẫn, tự ý tháo sửa, va đập, thiên tai hoặc nguồn điện không phù hợp.'] },
      { heading: 'II. Phần mềm và dịch vụ', items: ['Tài khoản được kích hoạt sau khi xác nhận thanh toán; thông tin đăng nhập gửi qua email hoặc điện thoại. Khảo sát, lắp đặt và đào tạo theo lịch đã thống nhất.', `Khách có thể gửi yêu cầu ngừng dịch vụ hoặc xuất dữ liệu nông trại qua ${company.email}.`, 'AgriBeacon thông báo trước khi tạm ngừng hoặc chấm dứt do vi phạm điều kiện sử dụng hoặc quá hạn thanh toán.', 'Hoàn toàn bộ khi AgriBeacon không kích hoạt được dịch vụ như đã xác nhận; hoàn phần phí tương ứng thời gian chưa sử dụng khi dịch vụ ngừng do lỗi của AgriBeacon. Nếu khách tự ngừng giữa kỳ, việc hoàn phí thực hiện theo thỏa thuận và quy định áp dụng.'] },
      { heading: 'III. Yêu cầu hoàn tiền', text: `Gọi ${company.phones[0].label} hoặc gửi email tới ${company.email}, kèm thông tin đơn hàng và lý do. AgriBeacon xác nhận cách xử lý và thời gian chuyển khoản hoàn tiền khi hai bên thống nhất.` },
    ],
  },
  appPrivacy: {
    lastUpdated: '2026-12-29',
    intro: `Chính sách này giải thích cách Sutagrow - Agribeacon thu thập, sử dụng và bảo vệ thông tin của người dùng. Ứng dụng do ${company.name} quản lý.`,
    sections: [
      { heading: 'Thông tin thu thập', items: ['Họ tên, số điện thoại và email tài khoản.', 'Dữ liệu nông trại do người dùng nhập: tên, diện tích, vị trí, nhật ký công việc, vật tư và chi phí.', 'Thông tin nhân công do người dùng nhập: tên, số điện thoại và lịch sử làm việc. Hãy thông báo và lấy sự đồng ý của nhân công trước khi nhập.', 'Dữ liệu từ cảm biến và thiết bị kết nối với tài khoản.', 'Câu hỏi gửi Trợ lý AI Tiểu Thần Nông và dữ liệu sử dụng ứng dụng.'] },
      { heading: 'Quyền truy cập trên điện thoại', text: 'Quyền được yêu cầu theo tính năng và phiên bản ứng dụng. Người dùng có thể tắt quyền trong phần cài đặt điện thoại.', items: ['Vị trí: dùng cho bản đồ, xác định vị trí nông trại và các thao tác ngoài đồng.', 'Máy ảnh và thư viện ảnh: chụp hoặc chọn ảnh để cập nhật hồ sơ và đính kèm vào công việc.', 'Thông báo: gửi cảnh báo, nhắc việc và thông tin tài khoản.', 'Bluetooth: kết nối thiết bị tương thích ở gần.', 'Micrô: nhập câu hỏi cho Trợ lý AI bằng giọng nói.'] },
      { heading: 'Mục đích sử dụng', items: ['Tạo tài khoản, cung cấp tính năng quản lý nông trại, cảnh báo và báo cáo.', 'Trả lời câu hỏi qua Trợ lý AI, hỗ trợ kỹ thuật và cải thiện ứng dụng.', 'Gửi thông báo quan trọng về tài khoản và dịch vụ.'] },
      { heading: 'Chia sẻ thông tin', items: ['AgriBeacon không bán thông tin cá nhân.', 'Thông tin chỉ được chia sẻ với nhà cung cấp hạ tầng, dịch vụ thông báo và công nghệ AI (như Anthropic) trong phạm vi cần để ứng dụng hoạt động, hoặc với cơ quan nhà nước khi pháp luật yêu cầu.', 'Thành viên cùng trang trại chỉ xem được dữ liệu theo quyền được cấp.'] },
      { heading: 'Lưu trữ và bảo mật', items: ['Dữ liệu được mã hóa khi truyền và lưu trên hạ tầng đám mây đặt tại Singapore. Quyền truy cập dữ liệu được phân theo vai trò.', 'Dữ liệu được lưu trong thời gian tài khoản còn hoạt động và xóa trong 30 ngày sau khi người dùng yêu cầu xóa, trừ dữ liệu phải lưu theo quy định pháp luật.'] },
      { heading: 'Quyền của người dùng', items: [`Người dùng có thể yêu cầu xem, chỉnh sửa, xuất hoặc xóa dữ liệu, rút lại sự đồng ý và khiếu nại bằng cách liên hệ ${company.email}. AgriBeacon phản hồi trong 3 ngày làm việc.`, `Xóa tài khoản: vào Tài khoản › Đăng nhập & bảo mật › Xoá tài khoản, hoặc gửi yêu cầu tới ${company.email}. Nếu đang sở hữu tổ chức, cần chuyển quyền sở hữu hoặc xóa tổ chức trước. Dữ liệu chung của tổ chức không bị xóa theo tài khoản.`] },
      { heading: 'Trẻ em', text: 'Ứng dụng không dành cho trẻ em dưới 13 tuổi.' },
      { heading: 'Thay đổi chính sách', text: 'Khi có thay đổi quan trọng, AgriBeacon thông báo trong ứng dụng hoặc qua email trước khi áp dụng.' },
    ],
    showCompany: true,
    related: ['complaints'],
  },
};

export const legacyPolicyPaths = { '/terms': policyPaths.supply, '/privacy': policyPaths.appPrivacy } as const;
