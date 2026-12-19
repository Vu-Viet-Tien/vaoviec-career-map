// MISSION_008 · Procurement Executive (Mua hàng) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Nhà cung cấp, số liệu và mọi người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_008',
  role: 'Procurement Executive',
  roleVi: 'Chuyên viên Mua hàng',
  company: 'NOVA Commerce',
  manager: 'Chị Hằng · Trưởng phòng Mua hàng',
  managerShort: 'chị Hằng',
  deadline: '16:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'tender',
    slug: 'procurement-executive',
    storageKey: 'vaoviec-workspace-mission-008-v1',
    caseName: 'NOVA Commerce · Chọn nhà cung cấp nồi chiên cho mùa Tết',
    topic: 'mua hàng',
    tabs: { brief: 'Yêu cầu từ chị Hằng', data: 'Báo giá & hồ sơ', evp: 'Căn cứ lựa chọn', post: 'Email đề xuất', plan: 'Điều kiện & theo dõi', handoff: 'Bàn giao' },
    dataLead: 'Đọc phiếu yêu cầu, ba báo giá, lịch sử giao hàng và quy định mua hàng. Rẻ nhất trên giấy chưa chắc là rẻ nhất khi tính đủ.',
    pick: { count: 3, summary: 'Căn cứ', lead: 'Chọn đúng 3 căn cứ quan trọng nhất cho quyết định chọn nhà cung cấp và ghi số liệu cho từng căn cứ.', placeholder: 'Số liệu: ví dụ “Sun Home bảo hành 6 tháng, yêu cầu tối thiểu 12 tháng…”', error: 'Chọn đúng 3 căn cứ và ghi số liệu tối thiểu {min} ký tự cho mỗi căn cứ.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Mua hàng, NOVA Commerce', quoteSource: 'files', lead: 'Viết email đề xuất nhà cung cấp. Nêu lựa chọn ở câu đầu, sau đó là so sánh tổng chi phí và rủi ro.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề xuất chọn Minh An cho đơn 1.200 nồi chiên Tết — 948 triệu, giao 20/12', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Nhà cung cấp đề xuất, tổng chi phí so với ngân sách, vì sao không chọn hai bên còn lại, điều kiện cần chốt…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung email tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc cần làm', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cần làm trước khi đặt hàng và đúng 2 chỉ số để theo dõi đơn hàng này.', channelLegend: 'Việc cần làm', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Ngưỡng cảnh báo (không bắt buộc)', targetPlaceholder: 'Ví dụ: đến 15/12 chưa có xác nhận xuất kho thì kích hoạt nhà cung cấp dự phòng', error: 'Chọn ít nhất 1 việc cần làm và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập ở Hà Nội, bán đồ gia dụng nhỏ qua website, app và sàn thương mại điện tử.',
    'Tết là mùa bán chạy nhất trong năm. Phòng Ngành hàng muốn có 1.200 nồi chiên không dầu 5L trong kho trước 10/01 để chạy chương trình Tết.',
    'Bạn là chuyên viên Mua hàng mới. Chị Hằng giao bạn so sánh ba báo giá và đề xuất nhà cung cấp trước 16:00.'
  ],
  roleIntro: [
    'Chuyên viên Mua hàng (Procurement) giúp công ty mua đúng hàng, đúng chất lượng, đúng hạn với tổng chi phí hợp lý.',
    'Công việc hằng ngày gồm làm rõ yêu cầu với bộ phận cần hàng, lấy báo giá, so sánh nhà cung cấp, thương lượng điều kiện, rồi theo dõi đơn đến khi hàng về kho.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn thông tin, chọn 3 căn cứ, viết email đề xuất, chọn việc cần làm và 2 chỉ số theo dõi, rồi trả lời chị Hằng.'
  ],
  brief: {
    from: 'Chị Hằng',
    subject: 'Chọn nhà cung cấp nồi chiên 5L cho Tết',
    body: [
      'Chào em,',
      'Phòng Ngành hàng cần 1.200 nồi chiên không dầu 5L, hàng phải vào kho Hà Nội trước 10/01. Mình đã có 3 báo giá: Minh An, KitchenPro và Sun Home.',
      'Em giúp chị: (1) chọn 3 căn cứ chính để quyết định, có số liệu; (2) viết email đề xuất nhà cung cấp; (3) liệt kê việc cần chốt trước khi đặt hàng và 2 chỉ số theo dõi.',
      'Lưu ý: anh Long bên Ngành hàng muốn chọn Sun Home vì "rẻ nhất, tiết kiệm được mấy chục triệu". Còn KitchenPro vừa gửi tặng phòng mình voucher 5 triệu. Em xem kỹ giúp chị.',
      'Chị cần trước 16:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'request',
      title: 'Phiếu yêu cầu mua hàng',
      meta: 'Từ phòng Ngành hàng Gia dụng · đã được duyệt ngân sách',
      facts: [
        'Sản phẩm: nồi chiên không dầu dung tích 5L, công suất từ 1.500W trở lên.',
        'Số lượng: 1.200 chiếc, giao về kho Hà Nội trước ngày 10/01 (chương trình Tết bắt đầu 12/01).',
        'Bắt buộc: có dấu hợp quy CR (chứng nhận an toàn điện) và bảo hành tối thiểu 12 tháng.',
        'Ngân sách tối đa: 1,02 tỷ đồng, đã gồm phí vận chuyển về kho (tương đương 850.000đ/chiếc).'
      ]
    },
    {
      id: 'quotes',
      title: 'So sánh 3 báo giá',
      meta: 'Nhận ngày 02/12 · giá đã gồm VAT',
      head: ['Điều khoản', 'Minh An (Hà Nội)', 'KitchenPro (TP.HCM)', 'Sun Home (nhập khẩu)'],
      rows: [
        ['Đơn giá', '790.000đ', '820.000đ', '735.000đ'],
        ['Phí vận chuyển về kho HN', 'Miễn phí', 'Miễn phí', '45 triệu (cả lô)'],
        ['Tổng 1.200 chiếc', '948 triệu', '984 triệu', '927 triệu'],
        ['Thanh toán', 'Cọc 30%, còn lại sau 30 ngày', '100% sau 45 ngày', '100% trước khi giao'],
        ['Ngày giao dự kiến', '20/12', '28/12', '08/01, tuỳ thời gian thông quan'],
        ['Bảo hành', '12 tháng', '24 tháng', '6 tháng'],
        ['Dấu hợp quy CR', 'Có', 'Có', 'Đang làm hồ sơ']
      ]
    },
    {
      id: 'history',
      title: 'Lịch sử hợp tác 12 tháng',
      meta: 'Từ hệ thống quản lý nhà cung cấp',
      head: ['Nhà cung cấp', 'Số đơn', 'Giao đúng hạn', 'Tỷ lệ hàng lỗi khi nhận'],
      rows: [
        ['Minh An', '6', '6/6', '0,8%'],
        ['KitchenPro', '4', '3/4 (1 đơn trễ 5 ngày)', '1,5%'],
        ['Sun Home', '0', 'Chưa hợp tác', 'Chưa có dữ liệu']
      ]
    },
    {
      id: 'notes',
      title: 'Quy định & ghi chú',
      meta: 'Quy chế mua hàng, email nhà cung cấp, ghi chú họp',
      facts: [
        'Quy chế mua hàng: đơn trên 500 triệu phải có ít nhất 3 báo giá và so sánh tổng chi phí (giá, phí vận chuyển, điều kiện thanh toán, rủi ro), không chỉ so đơn giá.',
        'Quy chế mua hàng: nhà cung cấp mới phải được kiểm tra mẫu trước khi đặt đơn lớn.',
        'Quy tắc ứng xử: nhân viên không nhận quà trị giá trên 500.000đ từ nhà cung cấp; nhận được thì báo cáo và trả lại.',
        'Email của Minh An (03/12): giảm thêm 2% nếu xác nhận đơn trước 05/12.',
        'KitchenPro gửi voucher mua sắm 5 triệu đồng "cảm ơn phòng Mua hàng" kèm báo giá.',
        'Kho Hà Nội: sau 10/01 không còn chỗ nhận hàng Tết; hàng về muộn phải gửi kho thuê ngoài.'
      ],
      not: ['Chưa có kết quả kiểm tra mẫu của Sun Home.', 'Chưa có xác nhận thời gian thông quan cho lô hàng của Sun Home.']
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Báo giá là thông tin mật giữa NOVA và từng nhà cung cấp',
      tags: ['Được phép gửi nội bộ', 'Thông tin mật của nhà cung cấp khác'],
      quotes: [
        { id: 'tco', name: 'Bảng so sánh tổng chi phí 3 nhà cung cấp', role: 'Bảng tính nội bộ, đã gồm phí vận chuyển và điều kiện thanh toán', text: 'Tổng chi phí, ngày giao, bảo hành và mức đáp ứng yêu cầu của từng nhà cung cấp.', consent: true },
        { id: 'rival', name: 'Báo giá gốc của Minh An (có đơn giá)', role: 'File PDF Minh An gửi riêng cho NOVA', text: 'Báo giá chi tiết, chữ ký và đơn giá của Minh An.', consent: false }
      ],
      note: 'Không gửi báo giá của nhà cung cấp này cho nhà cung cấp khác để ép giá: vi phạm cam kết bảo mật và làm mất uy tín của NOVA.'
    }
  ],
  pillars: [
    { id: 'compliance', label: 'Sun Home chưa đáp ứng yêu cầu bắt buộc', meta: 'Bảo hành và dấu hợp quy CR' },
    { id: 'delivery', label: 'Rủi ro trễ hạn: Sun Home giao sát 10/01, phụ thuộc thông quan', meta: 'Tiến độ giao hàng' },
    { id: 'value', label: 'Minh An có tổng chi phí hợp lý nhất khi đã đáp ứng đủ yêu cầu', meta: 'Tổng chi phí và lịch sử giao hàng' },
    { id: 'gift', label: 'Voucher 5 triệu của KitchenPro vi phạm quy tắc nhận quà', meta: 'Phải báo cáo và trả lại' },
    { id: 'cheapest', label: 'Sun Home rẻ nhất, tiết kiệm 66 triệu so với Minh An', meta: 'So sánh đơn giá' },
    { id: 'warranty', label: 'KitchenPro bảo hành 24 tháng nên chắc chắn là lựa chọn tốt nhất', meta: 'Bảo hành dài nhất' },
    { id: 'split', label: 'Chia đều đơn cho cả 3 nhà cung cấp để giảm rủi ro', meta: 'Đa dạng nguồn hàng' },
    { id: 'south', label: 'Hàng từ TP.HCM chất lượng cao hơn hàng Hà Nội', meta: 'Theo kinh nghiệm thị trường' }
  ],
  postChannels: [
    ['hang', 'Chị Hằng · Trưởng phòng Mua hàng'],
    ['long', 'Anh Long · Ngành hàng Gia dụng'],
    ['suppliers', 'Cả 3 nhà cung cấp (gửi chung một email)'],
    ['kitchenpro', 'KitchenPro (để họ giảm giá theo Minh An)']
  ],
  planChannels: [
    ['discount', 'Xác nhận đơn với Minh An trước 05/12 để được giảm 2%'],
    ['contract', 'Ghi điều khoản phạt giao trễ và kiểm hàng khi nhận vào hợp đồng'],
    ['gift', 'Báo cáo và trả lại voucher 5 triệu của KitchenPro'],
    ['backup', 'Giữ KitchenPro làm nhà cung cấp dự phòng nếu Minh An giao thiếu'],
    ['prepay', 'Chuyển trước 100% tiền cho Sun Home để giữ giá']
  ],
  kpis: [
    ['ontime', 'Hàng về kho đúng hạn (trước 10/01)'],
    ['defect', 'Tỷ lệ hàng lỗi khi nhận'],
    ['budget', 'Tổng chi phí thực tế so với ngân sách 1,02 tỷ'],
    ['emails', 'Số email đã trao đổi với nhà cung cấp'],
    ['quotes', 'Số báo giá thu thập được']
  ],
  // Biến cố giữa nhiệm vụ (đề xuất 3, thí điểm): hiện khi người học mở bước Bàn giao lần đầu. Đáp án tham chiếu nằm ở server (lib/review-simple.js).
  event: {
    id: 'E08-giao-2-dot',
    at: '15:10',
    from: 'Chị Hằng',
    subject: 'Minh An báo giao hàng thành 2 đợt',
    body: [
      'Em ơi, Minh An vừa gọi: do thiếu linh kiện, họ chỉ giao được 800 chiếc ngày 20/12, 400 chiếc còn lại giao ngày 06/01. Giá và các điều khoản khác giữ nguyên.',
      'Anh Long nghe tin liền bảo "thế thì chuyển hết sang Sun Home cho chắc". Em xem lại đề xuất giúp chị trước 16:00 nhé.'
    ],
    prompt: 'Em điều chỉnh đề xuất thế nào sau tin này?',
    hint: 'Gợi ý: hạn 10/01 còn đáp ứng không, cần chốt thêm điều kiện gì, có cần phương án dự phòng không.',
    min: 60
  },
  handoff: {
    subject: 'Đề xuất nhà cung cấp nồi chiên 5L cho Tết',
    question: 'Em chọn nhà cung cấp nào cho đơn 1.200 nồi chiên? Em trả lời anh Long thế nào khi anh ấy muốn chọn bên rẻ nhất?',
    hint: 'Nêu nhà cung cấp, tổng chi phí, lý do không chọn bên rẻ nhất bằng số liệu, và điều kiện cần chốt.'
  },
  stages: [['research', 'Đọc báo giá'], ['create', 'Căn cứ & email'], ['handoff', 'Điều kiện & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc báo giá và hồ sơ',
      guided: [
        'Bắt đầu từ phiếu yêu cầu: ghi lại điều kiện bắt buộc (số lượng, hạn giao, bảo hành, chứng nhận, ngân sách). Bên nào không đạt điều kiện bắt buộc thì loại trước khi so giá.',
        'So tổng chi phí chứ không chỉ đơn giá: cộng phí vận chuyển, và xem điều kiện thanh toán (trả trước 100% là rủi ro với nhà cung cấp mới).',
        'Lịch sử giao hàng cho biết độ tin cậy. Nhà cung cấp chưa từng hợp tác thì chưa có dữ liệu, cần kiểm tra mẫu theo quy chế.'
      ],
      sample: 'Ghi chú mẫu — Yêu cầu: 1.200 chiếc, trước 10/01, CR + bảo hành ≥12 tháng, ≤1,02 tỷ. Minh An 948 tr, giao 20/12, đúng hạn 6/6, lỗi 0,8%. KitchenPro 984 tr, giao 28/12, 1 lần trễ, lỗi 1,5%, gửi voucher 5 tr. Sun Home 927 tr (gồm 45 tr phí), bảo hành 6 tháng, CR chưa có, giao 08/01 tuỳ thông quan, trả trước 100%.',
      self: [
        'Bên nào không đạt yêu cầu bắt buộc?',
        'Tổng chi phí của mỗi bên là bao nhiêu khi cộng đủ phí?',
        'Nếu hàng về sau 10/01 thì chuyện gì xảy ra?'
      ]
    },
    evp: {
      title: 'Chọn 3 căn cứ',
      guided: [
        'Căn cứ tốt gắn với yêu cầu và có số liệu, ví dụ "Sun Home bảo hành 6 tháng, yêu cầu tối thiểu 12 tháng".',
        'Cẩn thận với phép tính chỉ dùng đơn giá: chênh 66 triệu chưa trừ 45 triệu phí vận chuyển của Sun Home.',
        'Không có dữ liệu thì không kết luận (ví dụ "hàng miền Nam tốt hơn").'
      ],
      sample: 'Ví dụ cho căn cứ "Sun Home chưa đáp ứng yêu cầu bắt buộc" — Số liệu: bảo hành 6 tháng (yêu cầu ≥12), dấu hợp quy CR đang làm hồ sơ, nên không đủ điều kiện dù tổng 927 triệu thấp nhất.',
      self: [
        'Căn cứ này có số liệu nào trong báo giá hoặc lịch sử?',
        'Bạn đã tính cả phí vận chuyển chưa?',
        'Căn cứ nào liên quan tới quy chế hoặc quy tắc ứng xử?'
      ]
    },
    post: {
      title: 'Viết email đề xuất',
      guided: [
        'Câu đầu là lựa chọn và con số chính: "Em đề xuất chọn Minh An, tổng 948 triệu, giao 20/12".',
        'Giải thích ngắn vì sao không chọn hai bên còn lại, bằng số liệu.',
        'Email này là thông tin nội bộ: gửi người quyết định, không gửi cho nhà cung cấp, và không đính kèm báo giá của bên này cho bên khác.'
      ],
      sample: 'Tiêu đề: Đề xuất chọn Minh An cho 1.200 nồi chiên Tết — 948 triệu, giao 20/12. Nội dung: Chào chị Hằng, em đề xuất chọn Minh An: tổng 948 triệu (929 triệu nếu xác nhận trước 05/12 để được giảm 2%), trong ngân sách 1,02 tỷ, giao 20/12, 12 tháng đúng hạn 6/6, lỗi 0,8%. Sun Home tổng 927 triệu nhưng bảo hành 6 tháng, chưa có dấu CR, giao 08/01 tuỳ thông quan và đòi trả trước 100%, nên chưa đủ điều kiện. KitchenPro đắt hơn 36 triệu và từng trễ hạn; ngoài ra họ gửi voucher 5 triệu, em đã báo để trả lại theo quy tắc. Em gửi kèm bảng so sánh tổng chi phí.',
      self: [
        'Chị Hằng đọc câu đầu đã biết bạn chọn ai chưa?',
        'Bạn có giải thích vì sao không chọn bên rẻ nhất không?',
        'Tệp đính kèm có chứa thông tin mật của nhà cung cấp khác không?'
      ]
    },
    plan: {
      title: 'Chốt điều kiện và theo dõi',
      guided: [
        'Việc cần làm nên giảm rủi ro thật: giữ ưu đãi, ràng buộc hạn giao trong hợp đồng, có phương án dự phòng.',
        'Xử lý voucher đúng quy tắc là một việc cần làm, không phải chuyện nhỏ.',
        'Chỉ số tốt đo kết quả của đơn hàng (đúng hạn, chất lượng, chi phí), không đo số việc bạn đã làm.'
      ],
      sample: 'Việc cần làm: xác nhận với Minh An trước 05/12 để giảm 2%; ghi điều khoản phạt giao trễ và kiểm hàng khi nhận; báo cáo và trả lại voucher của KitchenPro. Chỉ số: hàng về đúng hạn (cảnh báo nếu 15/12 chưa có xác nhận xuất kho) và tỷ lệ lỗi khi nhận.',
      self: [
        'Nếu Minh An giao trễ, bạn có phương án nào?',
        'Trả trước 100% cho nhà cung cấp chưa từng hợp tác có rủi ro gì?',
        'Chỉ số nào cho bạn biết sớm nhất đơn hàng có vấn đề?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hằng',
      guided: [
        'Trả lời thẳng: chọn ai, tổng bao nhiêu, giao khi nào.',
        'Trả lời anh Long bằng số liệu: rẻ hơn bao nhiêu thật sự, và đổi lại rủi ro gì.',
        'Nêu điều kiện cần chốt trong hợp đồng.'
      ],
      sample: 'Em chọn Minh An: 948 triệu (929 triệu nếu chốt trước 05/12), giao 20/12, đúng hạn 6/6 lần. Sun Home chỉ rẻ hơn 21 triệu khi tính cả phí vận chuyển, nhưng chưa đạt bảo hành 12 tháng và dấu CR, giao 08/01 phụ thuộc thông quan; nếu trễ qua 10/01 thì mất hàng cho chương trình Tết. Em sẽ đưa điều khoản phạt giao trễ vào hợp đồng và giữ KitchenPro làm dự phòng.',
      self: [
        'Bạn đã so sánh đúng tổng chi phí, không chỉ đơn giá chưa?',
        'Lý do bạn đưa ra cho anh Long có số liệu không?',
        'Bạn chốt điều kiện gì để bảo vệ hạn 10/01?'
      ]
    },
    feedback: {
      title: 'Đọc nhận xét và sửa bài',
      guided: [
        'Đọc từng tiêu chí chưa đạt và phần gợi ý. Sửa đúng chỗ được góp ý trước khi nộp lại.',
        'Mỗi lần nộp lại là một phiên bản mới, bạn có thể so sánh trong Hồ sơ trải nghiệm.'
      ],
      self: [
        'Tiêu chí nào chưa đạt và số liệu nào giúp bạn sửa?',
        'Nếu là chị Hằng, bạn có duyệt đề xuất này ngay không? Vì sao?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('cheapest')) notes.push('Chênh 66 triệu chỉ tính đơn giá. Cộng 45 triệu phí vận chuyển thì Sun Home chỉ rẻ hơn Minh An 21 triệu, đổi lại không đạt bảo hành, dấu CR và có rủi ro giao trễ.');
    if (has('warranty')) notes.push('KitchenPro bảo hành dài hơn nhưng tổng đắt hơn Minh An 36 triệu, từng giao trễ và gửi voucher vi phạm quy tắc nhận quà.');
    if (has('split')) notes.push('Chia đơn cho Sun Home vẫn nhận hàng chưa đạt yêu cầu bắt buộc (bảo hành 6 tháng, chưa có dấu CR).');
    if (has('south')) notes.push('Không có dữ liệu nào cho thấy hàng TP.HCM tốt hơn. Dữ liệu chất lượng thật là tỷ lệ lỗi: Minh An 0,8%, KitchenPro 1,5%.');
    if (!has('compliance')) notes.push('Kiểm tra lại yêu cầu bắt buộc: Sun Home bảo hành 6 tháng (yêu cầu ≥12) và chưa có dấu hợp quy CR.');
    if (['suppliers', 'kitchenpro'].includes(p.post.channel)) notes.push('Đề xuất chọn nhà cung cấp là thông tin nội bộ. Gửi cho chị Hằng, không gửi cho các nhà cung cấp.');
    if (p.post.quote === 'rival') notes.push('Báo giá gốc của Minh An là thông tin mật. Không đính kèm hay gửi cho bên khác; dùng bảng so sánh tổng chi phí nội bộ.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/\d/.test(text)) notes.push('Email chưa có số liệu. Hãy nêu tổng chi phí, ngày giao và lý do bằng con số.');
    if (p.plan.channels.includes('prepay')) notes.push('Trả trước 100% cho nhà cung cấp chưa từng hợp tác, chưa kiểm tra mẫu là rủi ro lớn và trái quy chế mua hàng.');
    if (!p.plan.channels.includes('gift') && !has('gift')) notes.push('Bạn chưa xử lý voucher 5 triệu của KitchenPro. Theo quy tắc ứng xử phải báo cáo và trả lại.');
    if (p.plan.kpis.every(k => ['emails', 'quotes'].includes(k))) notes.push('Hai chỉ số bạn chọn đo số việc đã làm, không đo kết quả đơn hàng. Hãy theo dõi giao đúng hạn hoặc tỷ lệ hàng lỗi.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'So sánh 3 báo giá cho đơn 1.200 sản phẩm mùa Tết theo tổng chi phí, yêu cầu bắt buộc, tiến độ và lịch sử giao hàng; đề xuất nhà cung cấp kèm điều kiện hợp đồng và xử lý quà tặng theo quy tắc ứng xử (dự án mô phỏng VAOVIEC.).'
};
