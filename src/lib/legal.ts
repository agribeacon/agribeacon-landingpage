export const company = {
  name: 'CÔNG TY CỔ PHẦN CÔNG NGHỆ VÀ GIẢI PHÁP NÔNG NGHIỆP AGRIBEACON',
  taxId: '0111190821',
  address: 'A43 - LK5, ô số 14, KĐT Geleximco, Phường Tây Mỗ, Thành phố Hà Nội, Việt Nam',
  representative: 'Phạm Thị Nga',
  email: 'info@agribeacon.tech',
  phones: [{ label: '0964 898 597', href: 'tel:+84964898597' }, { label: '0962 709 987', href: 'tel:+84962709987' }],
} as const;

export const policyPaths = {
  privacy: '/chinh-sach-bao-mat',
  complaints: '/giai-quyet-khieu-nai',
  pricing: '/chinh-sach-gia',
  payment: '/chinh-sach-thanh-toan',
  supply: '/dieu-kien-cung-cap',
  refunds: '/giao-hang-doi-tra-hoan-tien',
  appPrivacy: '/chinh-sach-bao-mat-app',
} as const;

export const websitePolicies = ['privacy', 'complaints', 'pricing', 'payment', 'supply', 'refunds'] as const;
export type PolicyId = keyof typeof policyPaths;

export const legalUi = {
  vi: {
    title: 'Chính sách & Điều khoản', taxId: 'Mã số thuế', representative: 'Người chịu trách nhiệm', director: 'Giám đốc',
    privacy: 'Chính sách bảo mật', complaints: 'Tiếp nhận và giải quyết phản ánh, khiếu nại', pricing: 'Chính sách giá',
    payment: 'Chính sách thanh toán', supply: 'Điều kiện cung cấp', refunds: 'Giao hàng, đổi trả và hoàn tiền', appPrivacy: 'Chính sách bảo mật của ứng dụng',
    quoteLead: 'Khi gửi yêu cầu, quý khách đồng ý với', quoteAnd: 'và', quoteRefunds: 'Chính sách hoàn tiền',
    vat: 'Giá niêm yết chưa bao gồm thuế giá trị gia tăng (VAT).', languageNote: '',
    faq: [
      { q: 'Các gói Sutagrow và kỳ hạn thanh toán khác nhau thế nào?', a: 'Xem giá và giới hạn của từng gói trong bảng so sánh phía trên. Chọn kỳ hạn để xem mức giá tương ứng; gói ghi “Liên hệ” được báo giá riêng.' },
      { q: 'Trợ lý AI và các tiện ích mở rộng được tính giá thế nào?', a: 'Xem giá và đơn vị tính của từng tiện ích, bao gồm Trợ lý AI Tiểu Thần Nông, ở mục tiện ích mở rộng phía trên. Mức hiển thị thay đổi theo tiện ích và kỳ hạn đã chọn.' },
      { q: 'Thiết bị được bảo hành bao lâu?', a: 'Thời hạn bảo hành tùy thiết bị, thông thường từ 12 đến 24 tháng. Xem báo giá hoặc chứng từ bảo hành của từng thiết bị để biết thời hạn cụ thể.' },
      { q: 'Gửi yêu cầu báo giá có đồng nghĩa với đặt mua không?', a: 'Không. AgriBeacon gửi báo giá để quý khách xem trước. Đơn hàng chỉ có hiệu lực khi quý khách xác nhận đồng ý báo giá hoặc ký hợp đồng.' },
    ],
  },
  en: {
    title: 'Policies & Terms', taxId: 'Tax ID', representative: 'Responsible representative', director: 'Director',
    privacy: 'Website Privacy Policy', complaints: 'Feedback and Complaints', pricing: 'Pricing Policy',
    payment: 'Payment Policy', supply: 'Terms of Supply', refunds: 'Delivery, Returns and Refunds', appPrivacy: 'App Privacy Policy',
    quoteLead: 'By submitting a request, you agree to the', quoteAnd: 'and the', quoteRefunds: 'Refund Policy',
    vat: 'Listed prices exclude value-added tax (VAT).', languageNote: 'The policy text is provided in Vietnamese.',
    faq: [
      { q: 'How do Sutagrow plans and billing terms differ?', a: 'See the comparison above for plan rates and limits. Select a term to see its rate. Plans marked “Contact” are quoted separately.' },
      { q: 'How are the AI assistant and other add-ons priced?', a: 'See the add-ons section above for the price and billing unit of each add-on, including the AI farm assistant. Prices depend on the add-on and term selected.' },
      { q: 'How long is the hardware warranty?', a: 'Warranty varies by device, typically from 12 to 24 months. Check the quote or warranty documents for your device for the exact term.' },
      { q: 'Does requesting a quote place an order?', a: 'No. AgriBeacon sends a quote for review first. An order takes effect only when you accept the quote or sign a contract.' },
    ],
  },
  ja: {
    title: 'ポリシーと利用条件', taxId: '税務登録番号', representative: '責任者', director: '取締役',
    privacy: 'ウェブサイトのプライバシーポリシー', complaints: 'ご意見・苦情への対応', pricing: '価格ポリシー',
    payment: '支払いポリシー', supply: '提供条件', refunds: '配送・返品・返金', appPrivacy: 'アプリのプライバシーポリシー',
    quoteLead: '見積もりを依頼すると、', quoteAnd: 'および', quoteRefunds: '返金ポリシーに同意したことになります',
    vat: '表示価格には付加価値税（VAT）が含まれていません。', languageNote: 'ポリシー本文はベトナム語で掲載しています。',
    faq: [
      { q: 'プランや契約期間によって何が変わりますか？', a: '上の比較表で各プランの価格と利用上限をご確認ください。契約期間を選ぶと該当する価格が表示されます。「お問い合わせ」のプランは個別見積もりです。' },
      { q: 'AIアシスタントや追加機能の料金はどう決まりますか？', a: '上の追加機能欄でAIアシスタントを含む各機能の価格と課金単位をご確認ください。選んだ機能や契約期間によって異なります。' },
      { q: '機器の保証期間はどのくらいですか？', a: '機器によって異なりますが、通常は12～24か月です。正確な期間は見積書や保証書をご確認ください。' },
      { q: '見積もりを依頼すると注文になりますか？', a: 'いいえ。まず見積もりをお送りします。見積もりへの同意または契約への署名により注文が成立します。' },
    ],
  },
} as const;
