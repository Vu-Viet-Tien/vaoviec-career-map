// MISSION_031 · Accounts Payable Accountant (Kế toán phải trả) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Nhà cung cấp, hoá đơn, tài khoản và email trong case đều là giả lập.
const CASE = {
  id: 'MISSION_031',
  role: 'AP Accountant',
  roleVi: 'Kế toán phải trả',
  company: 'NOVA Commerce',
  manager: 'Chị Thu · Kế toán trưởng',
  managerShort: 'chị Thu',
  deadline: '15:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    desk: {
      domain: 'novacommerce.example', color: '#1d4f91', appIcon: 'sheet',
      app: { name: 'NOVA ERP · Kế toán', host: 'erp.novacommerce.example/ap', dataPath: 'documents', flagPath: 'payment-run', flagTab: 'ERP · Rà soát đợt chi', section: 'Chứng từ đợt chi', search: 'Tìm hoá đơn, nhà cung cấp…' },
      flag: { title: 'Rà soát đợt thanh toán thứ Sáu', prefix: 'TT', colItem: 'Khoản / ý kiến', colMeta: 'Đối chiếu', colAction: 'Cần xử lý', noteLabel: 'Ghi chú đối chiếu (số tiền, số chứng từ)' },
      mails: [
        ['Ngân hàng NOVA Bank (giả lập)', 'Thông báo tự động', 'Sao kê tài khoản tuần 50', '07:30', ['Sao kê tài khoản thanh toán tuần 50 đã sẵn sàng trên cổng ngân hàng doanh nghiệp.', 'Đây là thư tự động, vui lòng không trả lời.']],
        ['Phòng Hành chính', 'NOVA Commerce', 'Nhắc nộp chứng từ tạm ứng trước 25/12', 'Hôm qua', ['Chào các phòng,', 'Các khoản tạm ứng công tác tháng 12 cần nộp chứng từ quyết toán trước 25/12.']]
      ]
    },
    slug: 'accounts-payable-accounting',
    storageKey: 'vaoviec-workspace-mission-031-v1',
    caseName: 'NOVA Commerce · Duyệt đợt thanh toán nhà cung cấp cuối tuần',
    topic: 'công nợ phải trả',
    tabs: { brief: 'Yêu cầu từ chị Thu', data: 'Hoá đơn, phiếu nhập & email', evp: 'Khoản cần xử lý', post: 'Email xác minh', plan: 'Xử lý & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đối chiếu đơn đặt hàng, phiếu nhập kho và hoá đơn của từng khoản, kiểm tra lịch sử thanh toán và các email đề nghị thay đổi. Không chuyển tiền khi chưa đủ căn cứ.',
    pick: { count: 3, summary: 'Khoản cần xử lý', lead: 'Chọn đúng 3 khoản cần xử lý trước khi chuyển tiền và ghi số liệu cho từng khoản.', placeholder: 'Số liệu: ví dụ “Hưng Phát xuất hoá đơn 500 nồi chiên nhưng phiếu nhập chỉ có 480, chênh 26 triệu…”', error: 'Chọn đúng 3 khoản và ghi số liệu tối thiểu {min} ký tự cho mỗi khoản.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Kế toán, NOVA Commerce', quoteSource: 'files', lead: 'Viết email xác minh gửi đầu mối Kim Long theo địa chỉ trong hợp đồng. Câu đầu nêu việc cần xác minh.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: NOVA xin xác minh đề nghị đổi số tài khoản và hoá đơn 1102', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Email đáng ngờ nhận được, đề nghị xác minh qua kênh đã đăng ký, hoá đơn trùng, khoản đang giữ…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý và đúng 2 chỉ số theo dõi chất lượng thanh toán.', channelLegend: 'Việc xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 khoản thanh toán sai hoặc trùng mỗi quý', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập. Mỗi thứ Sáu, phòng Kế toán lập đợt thanh toán nhà cung cấp, Kế toán trưởng duyệt trước 15:00 để ngân hàng xử lý trong ngày.',
    'Đợt tuần này gồm 4 khoản, tổng 1.055 triệu.',
    'Bạn là kế toán phải trả mới. Chị Thu giao bạn kiểm tra trước khi trình duyệt.'
  ],
  roleIntro: [
    'Kế toán phải trả đối chiếu đơn đặt hàng, phiếu nhập kho và hoá đơn, theo dõi hạn thanh toán, lập đề nghị thanh toán, quản lý thông tin tài khoản nhà cung cấp và phát hiện thanh toán sai, trùng.',
    'Tiền đã chuyển sai rất khó lấy lại. Lừa đảo giả danh nhà cung cấp đổi số tài khoản là rủi ro có thật với mọi doanh nghiệp, nên nghề này cần cẩn thận và xác minh qua kênh tin cậy.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 khoản cần xử lý, viết email xác minh, chọn việc xử lý và 2 chỉ số, rồi trả lời chị Thu.'
  ],
  brief: {
    from: 'Chị Thu',
    subject: 'Kiểm tra đợt thanh toán thứ Sáu',
    body: [
      'Chào em,',
      'Đợt thanh toán tuần này 1.055 triệu. Em giúp chị: (1) đối chiếu và chọn 3 khoản cần xử lý, có số; (2) viết email xác minh với Kim Long; (3) chọn việc xử lý và 2 chỉ số theo dõi.',
      'Lưu ý: bên Mua hàng nhắn "cứ trả hết cho kịp, nhà cung cấp đang giục". Sáng nay còn có email "Kim Long" đề nghị chuyển tiền vào số tài khoản mới vì "tài khoản cũ đang bảo trì".',
      'Chị cần trước 15:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'batch',
      title: 'Đợt thanh toán đề xuất thứ Sáu',
      meta: 'Đơn vị: triệu đồng',
      head: ['Nhà cung cấp', 'Hoá đơn', 'Số tiền', 'Hạn thanh toán', 'Ghi chú'],
      rows: [
        ['Hưng Phát', 'HĐ 2207: 500 nồi chiên × 1,3 triệu', '650', 'Hôm nay', ''],
        ['Kim Long', 'HĐ 1102: ấm AT-17', '85', 'Hôm nay', ''],
        ['Kim Long', 'HĐ 1131: ấm AT-17', '120', 'Hôm nay', 'Có email đề nghị đổi số tài khoản'],
        ['An Khang', 'HĐ 0590: máy làm sữa hạt', '200', '30/12', 'Chiết khấu 2% nếu trả trước 20/12']
      ]
    },
    {
      id: 'receipts',
      title: 'Đơn đặt hàng & phiếu nhập kho',
      meta: 'Từ hệ thống mua hàng và Kho',
      facts: [
        'Hưng Phát: đơn đặt 500 nồi chiên; phiếu nhập kho ngày 10/12 ghi nhận 480 chiếc, biên bản giao nhận ghi thiếu 20 chiếc.',
        'Kim Long HĐ 1131: đơn đặt và phiếu nhập khớp, 120 triệu.',
        'An Khang HĐ 0590: đơn đặt, phiếu nhập, hoá đơn khớp, 200 triệu.'
      ]
    },
    {
      id: 'history',
      title: 'Lịch sử thanh toán',
      meta: 'Từ phần mềm kế toán',
      facts: [
        'HĐ 1102 của Kim Long (85 triệu) đã thanh toán ngày 6/12, ủy nhiệm chi số UNC-6612.',
        'Số tài khoản Kim Long đã đăng ký trong hợp đồng chưa thay đổi từ năm 2024.'
      ]
    },
    {
      id: 'email',
      title: 'Email đề nghị đổi số tài khoản',
      meta: 'Nhận lúc 8:12 sáng nay',
      facts: [
        'Người gửi: "Kim Long Ke Toan" <ketoan@kimlong-vn.co>. Địa chỉ trong hợp đồng là @kimlong.vn.',
        'Nội dung: tài khoản cũ đang bảo trì, đề nghị chuyển HĐ 1131 vào tài khoản mới ở ngân hàng khác, "cần gấp trong hôm nay", kèm số điện thoại mới.',
        'Quy định NOVA: thay đổi số tài khoản nhà cung cấp phải xác minh bằng cuộc gọi tới số điện thoại đã đăng ký trong hợp đồng và có văn bản đóng dấu; không dùng số điện thoại trong email đề nghị.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi Kim Long', 'Không gửi'],
      quotes: [
        { id: 'proof', name: 'Ảnh chụp email đáng ngờ và chứng từ UNC-6612 đã trả HĐ 1102', role: 'Bằng chứng liên quan tới Kim Long', text: 'Để Kim Long đối chiếu.', consent: true },
        { id: 'allpay', name: 'Lịch thanh toán toàn bộ nhà cung cấp kèm số tài khoản', role: 'Tài liệu nội bộ', text: 'Số tiền, số tài khoản của mọi nhà cung cấp.', consent: false }
      ],
      note: 'Lịch thanh toán toàn bộ nhà cung cấp có số tài khoản và số tiền của bên khác. Không gửi ra ngoài.'
    }
  ],
  pillars: [
    { id: 'short', label: 'Hưng Phát xuất hoá đơn 500 chiếc nhưng chỉ nhập 480', meta: 'Chênh 20 × 1,3 triệu = 26 triệu' },
    { id: 'dup', label: 'HĐ 1102 của Kim Long đã thanh toán ngày 6/12', meta: '85 triệu, UNC-6612' },
    { id: 'fraud', label: 'Email đổi số tài khoản đến từ tên miền lạ', meta: 'kimlong-vn.co so với kimlong.vn, hối thúc trong ngày' },
    { id: 'discount', label: 'Trả An Khang trước 20/12 được chiết khấu 2%', meta: '4 triệu' },
    { id: 'payall', label: 'Trả hết 1.055 triệu cho kịp vì nhà cung cấp giục', meta: 'Ý kiến Mua hàng' },
    { id: 'trustemail', label: 'Email ghi tên Kim Long nên đổi số tài khoản luôn', meta: 'Để kịp hạn' },
    { id: 'holdall', label: 'Giữ lại toàn bộ đợt thanh toán cho chắc', meta: 'Tạm dừng hết' },
    { id: 'smalldiff', label: 'Chênh 20 chiếc là nhỏ, trả đủ rồi tính sau', meta: 'Bỏ qua chênh lệch' }
  ],
  postChannels: [
    ['contract', 'Anh Hùng · Kim Long, theo email trong hợp đồng (@kimlong.vn)'],
    ['reply', 'Trả lời thẳng email ketoan@kimlong-vn.co'],
    ['phone', 'Gọi số điện thoại mới ghi trong email đề nghị'],
    ['purchasing', 'Nhóm chat Mua hàng']
  ],
  planChannels: [
    ['payverified', 'Trả An Khang 196 triệu trước 20/12 và Hưng Phát 624 triệu theo số thực nhận'],
    ['holdkl', 'Giữ HĐ 1131 tới khi xác minh số tài khoản qua số điện thoại trong hợp đồng; không trả lại HĐ 1102'],
    ['creditnote', 'Đề nghị Hưng Phát xuất hoá đơn điều chỉnh giảm 20 chiếc hoặc giao bù'],
    ['changebank', 'Đổi số tài khoản Kim Long theo email để kịp hạn'],
    ['payasis', 'Trả nguyên đợt 1.055 triệu như đề xuất']
  ],
  kpis: [
    ['errors', 'Số khoản thanh toán sai hoặc trùng'],
    ['discountrate', 'Tỷ lệ khoản được hưởng chiết khấu thanh toán sớm'],
    ['ontime', 'Tỷ lệ thanh toán đúng hạn cho khoản đã đủ căn cứ'],
    ['invoices', 'Số hoá đơn nhập mỗi ngày'],
    ['emails', 'Số email gửi nhà cung cấp']
  ],
  event: {
    id: 'E31-goi-hoi-thuc',
    at: '14:10',
    from: 'Chị Thu',
    subject: 'Có người gọi xưng là anh Hùng',
    body: [
      'Em ơi, vừa có người gọi từ số lạ, xưng là anh Hùng bên Kim Long, hối thúc chuyển HĐ 1131 vào tài khoản mới trong hôm nay, nói "chậm là Kim Long dừng giao hàng Tết".',
      'Em đề xuất xử lý thế nào?'
    ],
    prompt: 'Em đề xuất xử lý cuộc gọi này thế nào?',
    hint: 'Gợi ý: số điện thoại có phải số trong hợp đồng không, quy định yêu cầu gì, gọi lại ai để xác minh, có chuyển tiền hôm nay không, báo ai.',
    min: 60
  },
  handoff: {
    subject: 'Kết quả kiểm tra đợt thanh toán thứ Sáu',
    question: 'Đợt này trả được bao nhiêu, giữ khoản nào, vì sao? Em trả lời thế nào với đề nghị "trả hết cho kịp" và email đổi số tài khoản?',
    hint: 'Nêu từng khoản và số tiền trả, khoản giữ, lý do theo chứng từ và quy định, rủi ro lừa đảo, chỉ số theo dõi.'
  },
  stages: [['research', 'Đối chiếu chứng từ'], ['create', 'Khoản cần xử lý & email'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Đối chiếu chứng từ',
      guided: [
        'Với mỗi khoản, đối chiếu 3 chứng từ: đơn đặt hàng, phiếu nhập kho, hoá đơn.',
        'Kiểm tra lịch sử: hoá đơn này đã trả chưa?',
        'Mọi thay đổi số tài khoản phải được xác minh theo quy định, nhất là khi có hối thúc.'
      ],
      sample: 'Ghi chú mẫu — Hưng Phát HĐ 2207 650 triệu, nhập 480/500, thiếu 20 × 1,3 = 26 → trả 624. Kim Long HĐ 1102 85 triệu đã trả 6/12 (UNC-6612) → trùng. HĐ 1131 120 triệu khớp, nhưng email đổi tài khoản từ kimlong-vn.co (lạ), hối thúc → giữ, xác minh qua số trong hợp đồng. An Khang 200, hạn 30/12, trả trước 20/12 được 2% = 4 triệu → trả 196. Trả hôm nay được: 624 + 196 = 820 triệu.',
      self: [
        'Khoản nào chứng từ không khớp?',
        'Khoản nào đã trả rồi?',
        'Dấu hiệu nào cho thấy email có thể là lừa đảo?'
      ]
    },
    evp: {
      title: 'Chọn 3 khoản',
      guided: [
        'Khoản tốt có số tiền và căn cứ, ví dụ "HĐ 1102 đã trả 6/12 bằng UNC-6612".',
        'Tên hiển thị trong email có thể giả mạo; hãy nhìn địa chỉ thật và quy định xác minh.',
        'Giữ toàn bộ đợt làm trễ cả khoản đúng và mất chiết khấu.'
      ],
      sample: 'Ví dụ cho khoản "email đổi tài khoản" — Số liệu: email từ ketoan@kimlong-vn.co trong khi hợp đồng dùng @kimlong.vn, đề nghị chuyển 120 triệu vào tài khoản mới ở ngân hàng khác "trong hôm nay"; quy định yêu cầu gọi số trong hợp đồng và văn bản đóng dấu.',
      self: [
        'Khoản có số tiền và chứng từ không?',
        'Bạn có kiểm tra địa chỉ email thật không?',
        'Bạn có đang chặn cả khoản đã đủ căn cứ không?'
      ]
    },
    post: {
      title: 'Viết email xác minh',
      guided: [
        'Gửi đầu mối Kim Long theo email trong hợp đồng, không trả lời email đáng ngờ.',
        'Câu đầu: NOVA nhận đề nghị đổi số tài khoản từ địa chỉ lạ, xin xác minh. Nêu HĐ 1102 đã trả.',
        'Chỉ đính kèm bằng chứng liên quan tới Kim Long. Không gửi lịch thanh toán toàn bộ.'
      ],
      sample: 'Tiêu đề: NOVA xin xác minh đề nghị đổi số tài khoản và HĐ 1102. Nội dung: Chào anh Hùng, sáng nay NOVA nhận email từ ketoan@kimlong-vn.co (khác tên miền kimlong.vn trong hợp đồng) đề nghị chuyển HĐ 1131 (120 triệu) vào tài khoản mới. Theo quy định, NOVA sẽ gọi số điện thoại trong hợp đồng để xác minh và cần văn bản đóng dấu trước khi đổi; trong lúc chờ, khoản này tạm giữ. HĐ 1102 (85 triệu) NOVA đã thanh toán ngày 6/12 (UNC-6612), nhờ anh kiểm tra lại. Em gửi kèm ảnh chụp email và chứng từ.',
      self: [
        'Email có gửi đúng địa chỉ trong hợp đồng không?',
        'Kim Long có biết khoản nào đang giữ và vì sao không?',
        'Tệp đính kèm có lộ thông tin nhà cung cấp khác không?'
      ]
    },
    plan: {
      title: 'Việc xử lý và chỉ số',
      guided: [
        'Trả ngay khoản đủ căn cứ, giữ khoản chưa đủ, sửa chứng từ sai.',
        'Đổi tài khoản theo email hay trả nguyên đợt là rủi ro mất tiền thật.',
        'Chỉ số tốt đo chất lượng thanh toán: khoản sai, trùng; chiết khấu được hưởng; thanh toán đúng hạn.'
      ],
      sample: 'Việc: trả An Khang 196 triệu và Hưng Phát 624 triệu; giữ HĐ 1131, xác minh qua số trong hợp đồng, không trả lại HĐ 1102; đề nghị Hưng Phát xuất hoá đơn điều chỉnh. Chỉ số: số khoản thanh toán sai hoặc trùng (0) và tỷ lệ hưởng chiết khấu sớm.',
      self: [
        'Khoản đủ căn cứ có được trả kịp không?',
        'Có khoản nào có thể chuyển nhầm cho kẻ gian không?',
        'Chỉ số có đo được tiền không bị mất không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Thu',
      guided: [
        'Trả lời thẳng: trả bao nhiêu, giữ khoản nào.',
        'Trả lời "trả hết cho kịp" bằng chứng từ; trả lời email đổi tài khoản bằng dấu hiệu lừa đảo và quy định.',
        'Nêu chỉ số.'
      ],
      sample: 'Đợt này em đề xuất trả 820 triệu: Hưng Phát 624 triệu (nhập 480/500 chiếc) và An Khang 196 triệu (trả trước 20/12 được chiết khấu 4 triệu). Không trả HĐ 1102 vì đã trả 6/12 (UNC-6612). Giữ HĐ 1131 (120 triệu) vì email đổi tài khoản đến từ kimlong-vn.co, khác hợp đồng, và có hối thúc; em sẽ gọi số trong hợp đồng để xác minh. Trả hết như đề xuất sẽ mất 26 triệu thiếu hàng, 85 triệu trùng và có thể 120 triệu vào tay kẻ gian. Em theo dõi số khoản sai, trùng và tỷ lệ hưởng chiết khấu.',
      self: [
        'Bạn có nêu số tiền trả và giữ không?',
        'Câu trả lời cho Mua hàng có dựa vào chứng từ không?',
        'Chị Thu có biết rủi ro lừa đảo không?'
      ]
    },
    feedback: {
      title: 'Đọc nhận xét và sửa bài',
      guided: [
        'Đọc từng tiêu chí chưa đạt và phần gợi ý. Sửa đúng chỗ được góp ý trước khi nộp lại.',
        'Mỗi lần nộp lại là một phiên bản mới, bạn có thể so sánh trong Hồ sơ trải nghiệm.'
      ],
      self: [
        'Tiêu chí nào chưa đạt và chứng từ nào giúp bạn sửa?',
        'Nếu là chị Thu, bạn có ký duyệt đợt thanh toán này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('payall')) notes.push('Trả hết 1.055 triệu sẽ trả thừa 26 triệu cho hàng chưa nhận, trả trùng 85 triệu và có thể chuyển 120 triệu cho kẻ gian.');
    if (has('trustemail')) notes.push('Tên hiển thị có thể giả mạo. Địa chỉ thật là kimlong-vn.co, khác hợp đồng; quy định yêu cầu gọi số trong hợp đồng.');
    if (has('holdall')) notes.push('Giữ toàn bộ làm trễ cả khoản đã đủ căn cứ và mất chiết khấu 2% của An Khang.');
    if (has('smalldiff')) notes.push('Chênh 20 chiếc là 26 triệu. Trả theo số thực nhận hoặc chờ hoá đơn điều chỉnh.');
    if (!has('fraud')) notes.push('Kiểm tra lại email đổi tài khoản: tên miền kimlong-vn.co khác kimlong.vn trong hợp đồng, có hối thúc.');
    if (p.post.channel === 'reply') notes.push('Không trả lời email đáng ngờ. Gửi đầu mối theo địa chỉ trong hợp đồng.');
    if (p.post.channel === 'phone') notes.push('Không dùng số điện thoại trong email đề nghị. Gọi số đã đăng ký trong hợp đồng.');
    if (p.post.channel === 'purchasing') notes.push('Xác minh cần làm trực tiếp với Kim Long qua kênh trong hợp đồng.');
    if (p.post.quote === 'allpay') notes.push('Lịch thanh toán toàn bộ có số tài khoản nhà cung cấp khác. Chỉ gửi bằng chứng liên quan Kim Long.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/1102|6\/12|unc/.test(text)) notes.push('Email chưa nêu HĐ 1102 đã thanh toán ngày 6/12.');
    if (p.plan.channels.includes('changebank')) notes.push('Đổi số tài khoản theo email chưa xác minh trái quy định và là con đường phổ biến của lừa đảo.');
    if (p.plan.channels.includes('payasis')) notes.push('Trả nguyên đợt bỏ qua 3 lỗi: thiếu hàng, hoá đơn trùng, tài khoản nghi giả mạo.');
    if (p.plan.kpis.every(k => ['invoices', 'emails'].includes(k))) notes.push('Số hoá đơn nhập và số email chỉ đo khối lượng việc. Hãy đo số khoản sai, trùng hoặc chiết khấu được hưởng.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Kiểm tra đợt thanh toán nhà cung cấp 1.055 triệu bằng đối chiếu đơn hàng, phiếu nhập, hoá đơn; phát hiện hàng thiếu 26 triệu, hoá đơn trả trùng 85 triệu và email giả danh đổi số tài khoản; trả đúng 820 triệu và xác minh qua kênh trong hợp đồng (dự án mô phỏng VAOVIEC.).'
};
