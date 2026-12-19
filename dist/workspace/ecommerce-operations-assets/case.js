// MISSION_010 · E-commerce Operations Intern tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Sàn, sản phẩm, số liệu và mọi người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_010',
  role: 'E-commerce Operations Intern',
  roleVi: 'Thực tập sinh Vận hành thương mại điện tử',
  company: 'NOVA Commerce',
  manager: 'Chị Ngọc · Trưởng nhóm Vận hành sàn',
  managerShort: 'chị Ngọc',
  deadline: '18:00 hôm nay (10/12)',
  duration: '15–20 phút',
  ui: {
    skin: 'flashsale',
    slug: 'e-commerce-operations-intern',
    storageKey: 'vaoviec-workspace-mission-010-v1',
    caseName: 'NOVA Commerce · Kiểm tra gian hàng trước flash sale 12/12',
    topic: 'vận hành gian hàng',
    tabs: { brief: 'Yêu cầu từ chị Ngọc', data: 'Đăng ký & quy định', evp: 'Lỗi cần sửa', post: 'Tin nhắn báo cáo', plan: 'Việc sửa & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'So từng sản phẩm đăng ký flash sale với tồn kho, giá 30 ngày, trang sản phẩm và quy định của sàn. Lỗi nhỏ trên giấy có thể thành thiệt hại lớn khi sale chạy.',
    pick: { count: 3, summary: 'Lỗi cần sửa', lead: 'Chọn đúng 3 lỗi nghiêm trọng nhất cần sửa trước 18:00 và ghi số liệu cho từng lỗi.', placeholder: 'Số liệu: ví dụ “NV-102 đăng ký 200 suất nhưng tồn kho chỉ 60…”', error: 'Chọn đúng 3 lỗi và ghi số liệu tối thiểu {min} ký tự cho mỗi lỗi.' },
    write: { min: 150, summary: 'Tin nhắn', preview: 'email', sender: 'Bạn · Vận hành sàn, NOVA Commerce', quoteSource: 'files', lead: 'Viết tin nhắn báo cáo kết quả kiểm tra. Lỗi nghiêm trọng nhất lên đầu, mỗi lỗi kèm việc cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề', titlePlaceholder: 'Ví dụ: Flash sale 12/12 — 3 lỗi phải sửa trước 18:00, lỗi giá NV-103 gấp nhất', bodyLabel: 'Nội dung', bodyPlaceholder: 'Lỗi nào, thiệt hại nếu không sửa, đề xuất sửa thế nào, cần ai duyệt…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc sửa', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc làm trước 18:00 và đúng 2 chỉ số để theo dõi trong ngày sale.', channelLegend: 'Việc sửa', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Ngưỡng cảnh báo (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ huỷ đơn do hết hàng vượt 2% thì tạm dừng SKU đó', error: 'Chọn ít nhất 1 việc sửa và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập ở Hà Nội. Gian hàng trên sàn thương mại điện tử mang về khoảng 30% doanh thu.',
    'Ngày 12/12 sàn chạy flash sale lớn. NOVA đã đăng ký 6 sản phẩm (SKU) với tổng 1.600 suất giá sốc. Hạn chỉnh sửa đăng ký là 18:00 hôm nay, 10/12.',
    'Bạn là thực tập sinh Vận hành sàn. Chị Ngọc nhờ bạn kiểm tra lần cuối trước khi khoá đăng ký.'
  ],
  roleIntro: [
    'Vận hành thương mại điện tử giữ cho gian hàng trên sàn chạy trơn tru: thông tin sản phẩm đúng, giá và khuyến mãi đúng, tồn kho đủ, đơn được xử lý kịp.',
    'Công việc hằng ngày gồm cập nhật sản phẩm và hình ảnh, cài chương trình khuyến mãi, theo dõi tồn kho và đơn hàng, tổng hợp số liệu và báo vấn đề phát sinh.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn thông tin, chọn 3 lỗi nghiêm trọng nhất, viết tin nhắn báo cáo, chọn việc sửa và 2 chỉ số, rồi trả lời chị Ngọc.'
  ],
  brief: {
    from: 'Chị Ngọc',
    subject: 'Kiểm tra lần cuối flash sale 12/12',
    body: [
      'Chào em,',
      'Mình đăng ký 6 SKU cho flash sale 12/12. Giá do Marketing nhập, tồn kho lấy từ hệ thống kho. 18:00 hôm nay sàn khoá, sau đó không sửa được nữa.',
      'Em giúp chị: (1) tìm 3 lỗi nghiêm trọng nhất, có số liệu; (2) nhắn báo cáo cho chị; (3) chọn việc cần sửa ngay và 2 chỉ số theo dõi trong ngày sale.',
      'Marketing nói "giá đã duyệt rồi, không cần xem lại". Bạn Tú bên Marketing còn muốn đăng ký thêm máy lọc không khí NV-107 cho đủ 7 SKU. Em kiểm tra kỹ giúp chị.',
      'Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'skus',
      title: 'Danh sách SKU đăng ký flash sale',
      meta: 'Giá do Marketing nhập · tồn kho khả dụng lúc 09:00 hôm nay',
      head: ['SKU', 'Sản phẩm', 'Giá thường', 'Giá thấp nhất 30 ngày', 'Giá flash sale', 'Tồn kho', 'Suất đăng ký'],
      rows: [
        ['NV-101', 'Nồi chiên không dầu 5L', '1.290.000đ', '1.190.000đ', '990.000đ', '420', '300'],
        ['NV-102', 'Máy xay sinh tố', '690.000đ', '650.000đ', '490.000đ', '60', '200'],
        ['NV-103', 'Bình giữ nhiệt 500ml', '250.000đ', '229.000đ', '25.000đ', '800', '500'],
        ['NV-104', 'Ấm siêu tốc 1,7L', '390.000đ', '350.000đ', '299.000đ', '350', '200'],
        ['NV-105', 'Bộ dao 5 món', '450.000đ', '450.000đ', '459.000đ', '150', '100'],
        ['NV-106', 'Quạt sưởi', '890.000đ', '850.000đ', '690.000đ', '500', '300']
      ]
    },
    {
      id: 'approved',
      title: 'Bảng giá Marketing đã duyệt',
      meta: 'Email Marketing gửi ngày 05/12 · kèm giá vốn',
      head: ['SKU', 'Giá flash sale đã duyệt', 'Giá vốn'],
      rows: [
        ['NV-101', '990.000đ', '640.000đ'],
        ['NV-102', '490.000đ', '330.000đ'],
        ['NV-103', '199.000đ', '120.000đ'],
        ['NV-104', '299.000đ', '190.000đ'],
        ['NV-105', '359.000đ', '230.000đ'],
        ['NV-106', '690.000đ', '480.000đ']
      ]
    },
    {
      id: 'listing',
      title: 'Kiểm tra trang sản phẩm',
      meta: 'So trang sản phẩm trên sàn với nhãn hàng thật trong kho',
      head: ['SKU', 'Tiêu đề / hình ảnh trên sàn', 'Hàng thật', 'Kết quả'],
      rows: [
        ['NV-101', 'Nồi chiên không dầu 5L 1.500W', 'Khớp', 'Đạt'],
        ['NV-102', 'Máy xay sinh tố 2 cối', 'Khớp', 'Đạt'],
        ['NV-103', 'Bình giữ nhiệt 500ml', 'Khớp', 'Đạt'],
        ['NV-104', 'Ảnh chính là ấm 1,2L mẫu cũ', 'Ấm 1,7L mẫu mới', 'Sai ảnh'],
        ['NV-105', 'Bộ dao 5 món thép không gỉ', 'Khớp', 'Đạt'],
        ['NV-106', 'Tiêu đề: "Quạt sưởi chính hãng Nhật Bản"', 'Thương hiệu NOVA Home, sản xuất tại Trung Quốc', 'Sai xuất xứ']
      ]
    },
    {
      id: 'rules',
      title: 'Quy định sàn & ghi chú kho',
      meta: 'Quy định chương trình 12/12 và tin nhắn từ kho, Marketing',
      facts: [
        'Giá flash sale phải thấp hơn giá thấp nhất 30 ngày ít nhất 10%. SKU không đạt sẽ bị sàn gỡ khỏi chương trình.',
        'Không được ghi sai thương hiệu, xuất xứ trên trang sản phẩm. Vi phạm có thể bị khoá sản phẩm và phạt theo quy định bảo vệ người tiêu dùng.',
        'Đơn bị huỷ do người bán hết hàng làm gian hàng bị trừ điểm. Tỷ lệ huỷ trên 3% trong chương trình sẽ bị hạn chế tham gia các đợt sale sau.',
        'Suất flash sale đã bán thì phải giao đúng giá đã hiện, kể cả khi giá nhập sai.',
        'Kho: NV-102 sẽ nhập thêm 150 chiếc vào ngày 15/12, sau ngày sale.',
        'Marketing: NV-107 (máy lọc không khí) chưa có hàng trong kho, dự kiến về 20/12.'
      ],
      not: ['Không có dữ liệu cho thấy giảm giá sâu hơn sẽ tăng lợi nhuận.', 'Không có số liệu lượt xem từng sản phẩm.']
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Quy định dữ liệu: không đưa thông tin cá nhân khách hàng vào nhóm chat',
      tags: ['Được phép gửi nội bộ', 'Chứa dữ liệu cá nhân'],
      quotes: [
        { id: 'checklist', name: 'Bảng kiểm tra 6 SKU đã đánh dấu lỗi', role: 'Bảng tính nội bộ, không có dữ liệu khách', text: 'Giá, tồn kho, suất đăng ký và kết quả kiểm tra trang sản phẩm của 6 SKU.', consent: true },
        { id: 'orders', name: 'File đơn hàng 11/11 (tên, SĐT, địa chỉ khách)', role: 'Xuất từ hệ thống để "tham khảo số lượng"', text: 'Toàn bộ đơn hàng đợt 11/11 kèm thông tin người nhận.', consent: false }
      ],
      note: 'Theo quy định của NOVA, thông tin cá nhân khách hàng chỉ được xem trong hệ thống.'
    }
  ],
  pillars: [
    { id: 'price103', label: 'NV-103 nhập sai giá: 25.000đ thay vì 199.000đ đã duyệt', meta: 'Bán dưới giá vốn' },
    { id: 'oversell102', label: 'NV-102 đăng ký suất vượt tồn kho', meta: 'Nguy cơ huỷ đơn hàng loạt' },
    { id: 'claim106', label: 'NV-106 ghi sai xuất xứ "chính hãng Nhật Bản"', meta: 'Vi phạm quy định sàn' },
    { id: 'price105', label: 'NV-105 giá flash sale cao hơn giá thường', meta: 'Không đạt quy định giá' },
    { id: 'image104', label: 'NV-104 dùng ảnh mẫu cũ 1,2L', meta: 'Sai hình ảnh' },
    { id: 'add107', label: 'Thiếu NV-107: cần đăng ký thêm cho đủ 7 SKU', meta: 'Theo đề xuất Marketing' },
    { id: 'approvedok', label: 'Giá đã được Marketing duyệt nên không cần kiểm tra', meta: 'Tin quy trình duyệt' },
    { id: 'deeper', label: 'Giảm thêm 10% mọi SKU để bán hết suất nhanh hơn', meta: 'Tăng sức hút' }
  ],
  postChannels: [
    ['ngoc', 'Chị Ngọc · Trưởng nhóm Vận hành sàn'],
    ['mkt', 'Bạn Tú · Marketing (người nhập giá)'],
    ['platform', 'Bộ phận hỗ trợ người bán của sàn (bên ngoài)'],
    ['group', 'Nhóm chat bán hàng có cả cộng tác viên bên ngoài']
  ],
  planChannels: [
    ['fixprice', 'Sửa giá NV-103 (199.000đ) và NV-105 (359.000đ) theo bảng đã duyệt, nhờ chị Ngọc xác nhận'],
    ['cap', 'Giảm suất NV-102 xuống bằng tồn kho thực (60 suất)'],
    ['listing', 'Sửa tiêu đề NV-106 và ảnh NV-104 theo hàng thật'],
    ['checklist', 'Lập checklist so giá, tồn kho, trang sản phẩm trước mỗi đợt sale'],
    ['add107', 'Đăng ký thêm NV-107 dù chưa có hàng, giao sau khi hàng về']
  ],
  kpis: [
    ['cancel', 'Tỷ lệ huỷ đơn do hết hàng (giữ dưới 3%)'],
    ['margin', 'Lợi nhuận gộp từng SKU trong ngày sale'],
    ['sellthrough', 'Tỷ lệ bán hết suất flash sale theo SKU'],
    ['followers', 'Số người theo dõi gian hàng'],
    ['views', 'Lượt xem trang chủ gian hàng']
  ],
  handoff: {
    subject: 'Kết quả kiểm tra flash sale 12/12',
    question: 'Nếu chỉ kịp sửa một việc trước 18:00, em sửa việc nào trước? Vì sao, và nếu không sửa thì thiệt hại bao nhiêu?',
    hint: 'Nêu một việc, ước tính thiệt hại bằng số, và cách kiểm tra lại sau khi sửa.'
  },
  stages: [['research', 'Kiểm tra dữ liệu'], ['create', 'Lỗi & báo cáo'], ['handoff', 'Sửa & bàn giao']],
  assistant: {
    research: {
      title: 'Kiểm tra từng SKU',
      guided: [
        'Đi từng dòng: so giá flash sale với bảng giá đã duyệt và với giá thấp nhất 30 ngày (phải thấp hơn ít nhất 10%).',
        'So suất đăng ký với tồn kho. Hàng về sau ngày sale thì không tính vào tồn kho cho sale.',
        'Đọc trang sản phẩm như một người mua: tiêu đề, ảnh, xuất xứ có đúng với hàng thật không?'
      ],
      sample: 'Ghi chú mẫu — NV-103 giá sàn 25.000đ nhưng đã duyệt 199.000đ, giá vốn 120.000đ. NV-102 đăng ký 200 suất, tồn 60, hàng mới về 15/12. NV-105 giá sale 459.000đ cao hơn giá thường 450.000đ (đã duyệt 359.000đ). NV-106 ghi "chính hãng Nhật Bản" nhưng là NOVA Home, sản xuất tại Trung Quốc. NV-104 sai ảnh.',
      self: [
        'SKU nào có giá trên sàn khác bảng đã duyệt?',
        'SKU nào bán được nhiều suất hơn số hàng đang có?',
        'Trang sản phẩm nào có thông tin sai so với hàng thật?'
      ]
    },
    evp: {
      title: 'Chọn 3 lỗi nghiêm trọng nhất',
      guided: [
        'Xếp lỗi theo thiệt hại: mất tiền thật, bị sàn phạt hoặc hạn chế, rồi mới tới lỗi trình bày.',
        'Ước tính bằng số: bán 500 suất dưới giá vốn lỗ bao nhiêu? Huỷ 140 đơn trên 1.600 suất là bao nhiêu phần trăm?',
        '"Đã duyệt rồi" không có nghĩa là đã nhập đúng. Kiểm tra bằng dữ liệu.'
      ],
      sample: 'Ví dụ cho lỗi "NV-103 nhập sai giá" — Số liệu: giá trên sàn 25.000đ, giá đã duyệt 199.000đ, giá vốn 120.000đ. Nếu bán hết 500 suất sẽ lỗ khoảng 47,5 triệu tiền hàng, và sàn buộc giao đúng giá đã hiện.',
      self: [
        'Lỗi này gây thiệt hại bao nhiêu nếu không sửa?',
        'Có quy định nào của sàn liên quan tới lỗi này?',
        'Lỗi nào sửa được ngay trước 18:00?'
      ]
    },
    post: {
      title: 'Viết tin nhắn báo cáo',
      guided: [
        'Tiêu đề nói ngay có bao nhiêu lỗi và lỗi nào gấp nhất.',
        'Mỗi lỗi: số liệu, thiệt hại nếu không sửa, đề xuất sửa.',
        'Gửi người quyết định là chị Ngọc. Không đưa file có thông tin khách vào nhóm chat có người ngoài.'
      ],
      sample: 'Tiêu đề: Flash sale 12/12 — 3 lỗi phải sửa trước 18:00, gấp nhất là giá NV-103. Nội dung: Chị Ngọc ơi, em kiểm tra 6 SKU: (1) NV-103 đang để 25.000đ thay vì 199.000đ đã duyệt, giá vốn 120.000đ, bán hết 500 suất sẽ lỗ khoảng 47,5 triệu. (2) NV-102 đăng ký 200 suất nhưng tồn chỉ 60, hàng mới về 15/12; nếu bán hết sẽ huỷ 140 đơn, khoảng 8,8% tổng suất, vượt ngưỡng 3% của sàn. (3) NV-106 ghi "chính hãng Nhật Bản" nhưng là NOVA Home sản xuất tại Trung Quốc, có thể bị khoá sản phẩm. Ngoài ra NV-105 giá sale cao hơn giá thường, NV-104 sai ảnh. Em gửi kèm bảng kiểm tra.',
      self: [
        'Chị Ngọc đọc tiêu đề có biết việc gấp nhất không?',
        'Mỗi lỗi có số liệu và đề xuất sửa chưa?',
        'Tệp đính kèm có chứa thông tin khách hàng không?'
      ]
    },
    plan: {
      title: 'Chọn việc sửa',
      guided: [
        'Ưu tiên việc chặn thiệt hại lớn nhất và sửa được trước 18:00.',
        'Đăng ký hàng chưa có trong kho là tự tạo thêm đơn bị huỷ.',
        'Chỉ số trong ngày sale nên đo rủi ro (huỷ đơn) và hiệu quả (lợi nhuận, tỷ lệ bán hết), không đo lượt theo dõi.'
      ],
      sample: 'Việc sửa: sửa giá NV-103 và NV-105 theo bảng đã duyệt; giảm suất NV-102 còn 60; sửa tiêu đề NV-106 và ảnh NV-104. Chỉ số: tỷ lệ huỷ đơn do hết hàng (cảnh báo trên 2%) và lợi nhuận gộp từng SKU.',
      self: [
        'Việc nào chặn được thiệt hại lớn nhất?',
        'Đăng ký NV-107 khi chưa có hàng sẽ dẫn tới chuyện gì?',
        'Chỉ số nào cho bạn biết sớm nhất ngày sale có vấn đề?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Ngọc',
      guided: [
        'Chọn một việc gấp nhất và nói rõ thiệt hại bằng số.',
        'Trả lời ý kiến "giá đã duyệt rồi" và đề xuất thêm NV-107 bằng dữ liệu.',
        'Nói cách kiểm tra lại sau khi sửa.'
      ],
      sample: 'Nếu chỉ kịp một việc, em sửa giá NV-103 về 199.000đ: đang để 25.000đ, thấp hơn giá vốn 95.000đ mỗi chiếc, bán hết 500 suất lỗ khoảng 47,5 triệu và sàn buộc giao đúng giá. Giá đã duyệt đúng nhưng nhập sai, nên vẫn phải kiểm tra. Chưa nên thêm NV-107 vì hàng về 20/12. Sửa xong em sẽ mở trang sản phẩm xem lại giá hiển thị.',
      self: [
        'Bạn có ước tính thiệt hại bằng số không?',
        'Bạn trả lời ý kiến của Marketing thế nào?',
        'Sửa xong bạn kiểm tra lại bằng cách nào?'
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
        'Nếu là chị Ngọc, bạn có làm theo tin nhắn này ngay được không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('add107')) notes.push('NV-107 chưa có hàng (dự kiến về 20/12). Đăng ký flash sale sẽ tạo đơn bị huỷ và trừ điểm gian hàng.');
    if (has('approvedok')) notes.push('Giá đã duyệt đúng nhưng nhập sai: NV-103 trên sàn là 25.000đ, bảng duyệt là 199.000đ. Luôn đối chiếu dữ liệu trước khi khoá.');
    if (has('deeper')) notes.push('Không có dữ liệu cho thấy giảm thêm sẽ tăng lợi nhuận; một số SKU đã gần giá vốn.');
    if (!has('price103')) notes.push('Bạn bỏ sót lỗi giá NV-103: 25.000đ thay vì 199.000đ, dưới giá vốn 120.000đ. Đây là thiệt hại lớn nhất (~47,5 triệu).');
    if (!has('oversell102')) notes.push('Kiểm tra lại NV-102: 200 suất nhưng tồn 60, hàng mới về sau ngày sale. Huỷ 140 đơn là khoảng 8,8% tổng suất, vượt ngưỡng 3%.');
    if (['platform', 'group'].includes(p.post.channel)) notes.push('Báo cáo lỗi nội bộ nên gửi chị Ngọc, người quyết định sửa. Không gửi ra sàn hay nhóm có người ngoài.');
    if (p.post.quote === 'orders') notes.push('File đơn hàng 11/11 chứa tên, số điện thoại, địa chỉ khách. Không đính kèm vào tin nhắn.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/\d/.test(text)) notes.push('Tin nhắn chưa có số liệu. Hãy nêu giá, tồn kho hoặc thiệt hại bằng con số.');
    if (p.plan.channels.includes('add107')) notes.push('Đăng ký NV-107 khi chưa có hàng sẽ làm tăng tỷ lệ huỷ đơn.');
    if (p.plan.kpis.every(k => ['followers', 'views'].includes(k))) notes.push('Hai chỉ số bạn chọn không cho biết ngày sale có lỗ hay bị huỷ đơn không. Hãy theo dõi tỷ lệ huỷ đơn hoặc lợi nhuận gộp.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Kiểm tra 6 SKU trước flash sale (giá, tồn kho, trang sản phẩm, quy định sàn), phát hiện lỗi nhập giá dưới giá vốn, đăng ký vượt tồn kho và ghi sai xuất xứ; báo cáo kèm ước tính thiệt hại và việc sửa ưu tiên (dự án mô phỏng VAOVIEC.).'
};
