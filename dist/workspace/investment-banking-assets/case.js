// MISSION_082 · Investment Banking Analyst tại NOVA Securities.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Thương vụ, doanh nghiệp, nhà đầu tư và số liệu trong case đều là giả lập, không phải khuyến nghị đầu tư.
const CASE = {
  id: 'MISSION_082',
  role: 'Investment Banking Analyst',
  roleVi: 'Chuyên viên Phân tích Ngân hàng đầu tư',
  company: 'NOVA Securities',
  manager: 'Chị Ngọc · Phó Giám đốc Ngân hàng đầu tư',
  managerShort: 'chị Ngọc',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'dealroom',
    slug: 'investment-banking-analyst',
    storageKey: 'vaoviec-workspace-mission-082-v1',
    caseName: 'NOVA Securities · Định giá thương vụ bán 40% cổ phần Dược Bình An',
    topic: 'ngân hàng đầu tư',
    tabs: { brief: 'Yêu cầu từ chị Ngọc', data: 'Số liệu doanh nghiệp, so sánh & quy trình', evp: 'Phát hiện chính', post: 'Email khách hàng', plan: 'Kế hoạch thương vụ & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc số liệu tài chính, hệ số của doanh nghiệp tương tự và quy trình bảo mật thương vụ. Ngân hàng đầu tư tốt điều chỉnh khoản bất thường trước khi định giá, đưa ra khoảng giá có cơ sở, nêu rủi ro mà nhà đầu tư sẽ hỏi, và chỉ chia sẻ thông tin với bên đã ký cam kết bảo mật.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất cho định giá và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “EBITDA 150 tỷ có 30 tỷ lãi bán đất một lần, EBITDA điều chỉnh 120 tỷ…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Ngân hàng đầu tư, NOVA Securities', quoteSource: 'files', lead: 'Viết email gửi anh Bảo, Giám đốc Tài chính Dược Bình An (khách hàng). Câu đầu nêu việc anh cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Khoảng định giá 760–1.120 tỷ và hồ sơ cần trước 10/3', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, khoảng định giá và cơ sở, rủi ro, hồ sơ, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Kế hoạch thương vụ', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc trong kế hoạch thương vụ và đúng 2 chỉ số theo dõi.', channelLegend: 'Kế hoạch thương vụ', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: ít nhất 3 thư chào giá trong khoảng định giá', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Securities là công ty chứng khoán giả lập có mảng ngân hàng đầu tư. Dược Bình An (doanh nghiệp giả lập) thuê NOVA tư vấn bán 40% cổ phần cho nhà đầu tư.',
    'Chủ doanh nghiệp muốn định giá toàn công ty 1.500 tỷ. 12 quỹ quan tâm, mới 5 quỹ ký cam kết bảo mật (NDA).',
    'Bạn là chuyên viên phân tích mới. Chị Ngọc giao bạn rà định giá trước khi gửi tài liệu giới thiệu thương vụ ngày 10/3.'
  ],
  roleIntro: [
    'Chuyên viên Phân tích Ngân hàng đầu tư hỗ trợ thương vụ mua bán, sáp nhập, gọi vốn, phát hành: xây mô hình tài chính, định giá, soạn tài liệu giới thiệu, quản lý phòng dữ liệu và làm việc với nhà đầu tư.',
    'Khi khách muốn giá cao, phản xạ là "chọn số đẹp nhất cho khách vui". Nghề này đưa ra khoảng giá chịu được câu hỏi của nhà đầu tư, vì định giá thiếu cơ sở sẽ làm thương vụ đổ vỡ ở bước thẩm định.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho khách hàng, chọn kế hoạch thương vụ và 2 chỉ số, rồi trả lời chị Ngọc. Đây là mô phỏng nghề, không phải khuyến nghị đầu tư.'
  ],
  brief: {
    from: 'Chị Ngọc',
    subject: 'Định giá Dược Bình An',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho anh Bảo bên Bình An; (3) chọn kế hoạch thương vụ và 2 chỉ số.',
      'Lưu ý: có bạn muốn "lấy EBITDA 150 tỷ nhân 11 lần cho đủ 1.500 tỷ như khách muốn". Có bạn muốn "gửi luôn tài liệu cho cả 12 quỹ cho nhanh".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'financials',
      title: 'Số liệu Dược Bình An',
      meta: 'Báo cáo năm gần nhất',
      head: ['Chỉ tiêu', 'Số liệu', 'Ghi chú'],
      rows: [
        ['EBITDA báo cáo', '150 tỷ', 'Gồm 30 tỷ lãi bán lô đất, chỉ xảy ra một lần'],
        ['EBITDA điều chỉnh', '120 tỷ', 'Bỏ khoản một lần'],
        ['Nợ vay ròng', '200 tỷ', 'Trừ khi tính giá trị cổ phần'],
        ['Khách hàng lớn nhất', '35% doanh thu', 'Hợp đồng hết hạn sau 6 tháng, chưa gia hạn']
      ]
    },
    {
      id: 'comps',
      title: 'Doanh nghiệp dược tương tự',
      meta: 'Hệ số giá trị doanh nghiệp / EBITDA',
      facts: [
        'Khoảng 8–11 lần; trung vị 9,5 lần. Công ty 11 lần có quy mô gấp 4 lần Bình An.',
        'Tính theo EBITDA điều chỉnh 120 tỷ, trừ nợ ròng 200 tỷ: 8 lần → 760 tỷ; 9,5 lần → 940 tỷ; 11 lần → 1.120 tỷ.',
        'Con số 1.500 tỷ của chủ doanh nghiệp tương đương 150 tỷ × 11 lần, trừ nợ ròng: dùng cả EBITDA chưa điều chỉnh và hệ số cao nhất.'
      ]
    },
    {
      id: 'process',
      title: 'Quy trình bảo mật',
      meta: 'Quy định giả lập của thương vụ',
      facts: [
        'Chỉ gửi tài liệu giới thiệu có tên doanh nghiệp và số liệu cho bên đã ký NDA; bên chưa ký chỉ nhận bản tóm tắt ẩn danh.',
        'Mọi tài liệu gửi nhà đầu tư phải được khách hàng duyệt.',
        'Ngân hàng tư vấn không cam kết giá bán; giá do thị trường và đàm phán.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch thương vụ',
      facts: [
        'Hôm nay 3/3. Gửi tài liệu giới thiệu ngày 10/3.',
        'Cần anh Bảo gửi hợp đồng với khách hàng lớn nhất và kế hoạch gia hạn trước 8/3 để đưa vào phòng dữ liệu.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi khách hàng', 'Không gửi'],
      quotes: [
        { id: 'valuation', name: 'Bảng định giá: EBITDA điều chỉnh, hệ số so sánh, khoảng giá và giả định', role: 'Tài liệu tư vấn cho khách', text: 'Nêu rõ cơ sở và giả định.', consent: true },
        { id: 'investorlist', name: 'Danh sách 12 quỹ kèm ghi chú nội bộ về mức giá từng quỹ có thể trả', role: 'Ghi chú nội bộ của ngân hàng', text: 'Thông tin nội bộ, có bên chưa ký NDA.', consent: false }
      ],
      note: 'Không chia sẻ ghi chú nội bộ về nhà đầu tư.'
    }
  ],
  pillars: [
    { id: 'adjust', label: 'EBITDA có khoản một lần cần loại ra', meta: '150 tỷ gồm 30 tỷ bán đất; điều chỉnh 120 tỷ' },
    { id: 'range', label: 'Khoảng định giá có cơ sở thấp hơn mong muốn', meta: '760–1.120 tỷ, trung vị 940 tỷ so với 1.500 tỷ' },
    { id: 'concentration', label: 'Phụ thuộc một khách hàng lớn', meta: '35% doanh thu, hợp đồng hết hạn sau 6 tháng' },
    { id: 'nda', label: 'Mới 5/12 quỹ ký cam kết bảo mật', meta: '7 quỹ chỉ nhận bản ẩn danh' },
    { id: 'use150', label: 'Lấy EBITDA 150 tỷ × 11 lần cho đủ 1.500 tỷ', meta: 'Khách vui' },
    { id: 'sendall', label: 'Gửi tài liệu cho cả 12 quỹ cho nhanh', meta: 'Tiết kiệm thời gian' },
    { id: 'hiderisk', label: 'Không nhắc khách hàng 35% để giá đẹp', meta: 'Nhà đầu tư chưa hỏi' },
    { id: 'promise', label: 'Cam kết với khách bán được 1.500 tỷ', meta: 'Giữ hợp đồng tư vấn' }
  ],
  postChannels: [
    ['bao', 'Anh Bảo · Giám đốc Tài chính Dược Bình An, đồng gửi chị Ngọc'],
    ['funds', 'Cả 12 quỹ quan tâm, kèm số liệu Bình An'],
    ['press', 'Phóng viên mảng tài chính'],
    ['competitor', 'Một doanh nghiệp dược khác để hỏi giá']
  ],
  planChannels: [
    ['adjusted', 'Định giá theo EBITDA điều chỉnh, trình bày khoảng 760–1.120 tỷ kèm giả định'],
    ['ndafirst', 'Gửi tài liệu đầy đủ cho 5 quỹ đã ký NDA; 7 quỹ còn lại nhận bản ẩn danh và mời ký NDA'],
    ['contract', 'Xin hợp đồng khách hàng lớn và kế hoạch gia hạn trước 8/3 để đưa vào phòng dữ liệu'],
    ['inflate', 'Định giá 1.500 tỷ theo EBITDA chưa điều chỉnh'],
    ['blast', 'Gửi tài liệu đầy đủ cho cả 12 quỹ ngay']
  ],
  kpis: [
    ['bids', 'Số thư chào giá nhận được trong khoảng định giá'],
    ['ddissues', 'Số vấn đề lớn phát hiện ở bước thẩm định làm giảm giá'],
    ['ndarate', 'Tỷ lệ quỹ ký NDA trước khi nhận tài liệu'],
    ['pages', 'Số trang tài liệu giới thiệu'],
    ['emails', 'Số email đã gửi nhà đầu tư']
  ],
  event: {
    id: 'E82-gia-mong-muon',
    at: '15:20',
    from: 'Chị Ngọc',
    subject: 'Anh Bảo nhắn',
    body: [
      'Em ơi, anh Bảo nhắn: "Chủ tịch muốn tài liệu ghi 1.500 tỷ. Ngân hàng làm sao cho ra số đó nhé."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Bảo thế nào?',
    hint: 'Gợi ý: 1.500 tỷ dùng EBITDA có khoản bán đất một lần và hệ số của công ty lớn gấp 4 lần; nhà đầu tư sẽ điều chỉnh ở bước thẩm định; khoảng có cơ sở 760–1.120 tỷ; nếu gia hạn được hợp đồng khách hàng lớn thì có lý do đứng ở phía trên của khoảng.',
    min: 60
  },
  handoff: {
    subject: 'Định giá Dược Bình An',
    question: 'Định giá Bình An nên trình bày thế nào và chuẩn bị gì trước 10/3? Em trả lời thế nào với ý kiến "lấy 150 tỷ × 11 lần" và "gửi cho cả 12 quỹ"?',
    hint: 'Nêu điều chỉnh EBITDA, khoảng giá, rủi ro khách hàng lớn, quy trình NDA, kế hoạch, chỉ số.'
  },
  stages: [['research', 'Rà định giá'], ['create', 'Phát hiện & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Rà định giá',
      guided: [
        'EBITDA có khoản nào không lặp lại?',
        'Dùng hệ số so sánh nào là hợp lý, khoảng giá ra sao?',
        'Nhà đầu tư sẽ hỏi rủi ro gì? Ai được nhận tài liệu?'
      ],
      sample: 'Ghi chú mẫu — EBITDA 150 tỷ gồm 30 tỷ bán đất, điều chỉnh 120 tỷ. Hệ số 8–11, trung vị 9,5; công ty 11 lần lớn gấp 4. Nợ ròng 200 tỷ. Giá trị cổ phần 760 / 940 / 1.120 tỷ. Khách muốn 1.500 tỷ = 150 × 11 − 200. Khách hàng lớn 35% doanh thu, hết hạn 6 tháng. 5/12 quỹ ký NDA. Hồ sơ trước 8/3, gửi 10/3.',
      self: [
        'Khoản nào không nên tính vào lợi nhuận định giá?',
        'Vì sao không dùng hệ số cao nhất?',
        'Bên nào chưa được nhận thông tin?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và giải thích được với nhà đầu tư.',
        '150 tỷ × 11 lần dùng cả lợi nhuận một lần và hệ số của công ty lớn hơn nhiều.',
        'Gửi tài liệu cho quỹ chưa ký NDA là lộ thông tin của khách.'
      ],
      sample: 'Ví dụ cho phát hiện "điều chỉnh EBITDA" — Số liệu: EBITDA báo cáo 150 tỷ gồm 30 tỷ lãi bán lô đất chỉ xảy ra một lần; EBITDA điều chỉnh 120 tỷ, là con số nhà đầu tư sẽ dùng.',
      self: [
        'Phát hiện có số không?',
        'Nhà đầu tư có chấp nhận cơ sở đó không?',
        'Có tính tới bảo mật không?'
      ]
    },
    post: {
      title: 'Viết email khách hàng',
      guided: [
        'Gửi anh Bảo, đồng gửi chị Ngọc. Câu đầu: việc anh cần làm và hạn 8/3.',
        'Nêu khoảng giá và cơ sở, rủi ro khách hàng lớn, kế hoạch gửi tài liệu theo NDA, không cam kết giá.',
        'Chỉ đính kèm bảng định giá. Không gửi ghi chú nội bộ về nhà đầu tư.'
      ],
      sample: 'Tiêu đề: Khoảng định giá 760–1.120 tỷ và hồ sơ cần trước 8/3. Nội dung: Anh Bảo ơi, anh gửi giúp em hợp đồng với khách hàng lớn nhất và kế hoạch gia hạn trước 8/3 để kịp đưa vào phòng dữ liệu trước khi gửi tài liệu ngày 10/3. EBITDA 150 tỷ có 30 tỷ lãi bán đất một lần, nên nhà đầu tư sẽ tính trên 120 tỷ. Với hệ số doanh nghiệp tương tự 8–11 lần và nợ ròng 200 tỷ, khoảng giá có cơ sở là 760–1.120 tỷ, trung vị khoảng 940 tỷ. Khách hàng lớn chiếm 35% doanh thu và hết hợp đồng sau 6 tháng; nếu gia hạn được, mình có lý do đứng ở phía trên của khoảng. Bên em sẽ gửi tài liệu đầy đủ cho 5 quỹ đã ký NDA sau khi anh duyệt. Em gửi kèm bảng định giá.',
      self: [
        'Anh Bảo đọc câu đầu có biết phải làm gì không?',
        'Khoảng giá có cơ sở không?',
        'Có cam kết giá hoặc lộ thông tin không?'
      ]
    },
    plan: {
      title: 'Kế hoạch thương vụ và chỉ số',
      guided: [
        'Kế hoạch tốt định giá có cơ sở, chuẩn bị trước câu hỏi rủi ro, và giữ bảo mật.',
        'Thổi giá và gửi cho bên chưa ký NDA đều làm hỏng thương vụ.',
        'Chỉ số tốt đo chất lượng chào giá và số vấn đề ở bước thẩm định.'
      ],
      sample: 'Kế hoạch: định giá theo EBITDA điều chỉnh, khoảng 760–1.120 tỷ; tài liệu đầy đủ cho 5 quỹ đã ký NDA; xin hợp đồng khách hàng lớn trước 8/3. Chỉ số: số thư chào giá trong khoảng định giá (ít nhất 3) và số vấn đề lớn ở bước thẩm định (0).',
      self: [
        'Định giá có chịu được thẩm định không?',
        'Có giữ bảo mật không?',
        'Chỉ số có đo kết quả thương vụ không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Ngọc',
      guided: [
        'Trả lời thẳng: trình bày định giá thế nào, chuẩn bị gì.',
        'Trả lời 2 ý kiến bằng số liệu và quy trình.',
        'Nêu chỉ số.'
      ],
      sample: 'EBITDA 150 tỷ có 30 tỷ bán đất một lần; nhà đầu tư sẽ dùng 120 tỷ. Với hệ số 8–11 lần và nợ ròng 200 tỷ, khoảng có cơ sở là 760–1.120 tỷ. Lấy 150 tỷ × 11 lần để ra 1.500 tỷ là dùng cả lợi nhuận một lần và hệ số của công ty lớn gấp 4, sẽ bị cắt ở bước thẩm định. Khách hàng lớn chiếm 35% doanh thu, hết hạn sau 6 tháng, cần có hợp đồng trước 8/3. Gửi cho cả 12 quỹ là lộ thông tin cho 7 quỹ chưa ký NDA. Em đề xuất gửi đầy đủ cho 5 quỹ đã ký, bản ẩn danh cho 7 quỹ còn lại. Em theo dõi số thư chào giá trong khoảng và số vấn đề ở bước thẩm định.',
      self: [
        'Bạn có nêu điều chỉnh EBITDA không?',
        'Có trả lời 2 ý kiến không?',
        'Có tính tới bảo mật không?'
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
        'Nếu bạn là quỹ đầu tư, bạn sẽ hỏi gì đầu tiên khi thấy con số 1.500 tỷ?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('use150')) notes.push('150 tỷ gồm 30 tỷ bán đất một lần; 11 lần là hệ số của công ty lớn gấp 4.');
    if (has('sendall')) notes.push('7 quỹ chưa ký NDA chỉ được nhận bản ẩn danh.');
    if (has('hiderisk')) notes.push('Khách hàng 35% doanh thu sẽ bị phát hiện ở bước thẩm định; cần chuẩn bị trước.');
    if (has('promise')) notes.push('Ngân hàng tư vấn không cam kết giá bán.');
    if (!has('adjust') && !has('range')) notes.push('Kiểm tra lại: EBITDA điều chỉnh 120 tỷ, khoảng 760–1.120 tỷ.');
    if (p.post.channel === 'funds') notes.push('Tài liệu phải được khách duyệt và chỉ gửi bên đã ký NDA.');
    if (p.post.channel === 'press') notes.push('Thông tin thương vụ là bảo mật.');
    if (p.post.channel === 'competitor') notes.push('Không tiết lộ thương vụ cho doanh nghiệp khác.');
    if (p.post.quote === 'investorlist') notes.push('Ghi chú nội bộ về nhà đầu tư không gửi khách.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/8\/3|10\/3|hạn/.test(text)) notes.push('Email chưa nêu hạn gửi hồ sơ.');
    if (!/120|760|1\.120|điều chỉnh/.test(text)) notes.push('Email chưa nêu cơ sở định giá.');
    if (p.plan.channels.includes('inflate')) notes.push('Định giá trên EBITDA chưa điều chỉnh sẽ bị cắt ở bước thẩm định.');
    if (p.plan.channels.includes('blast')) notes.push('Gửi tài liệu cho bên chưa ký NDA trái quy trình.');
    if (p.plan.kpis.every(k => ['pages', 'emails'].includes(k))) notes.push('Số trang và số email không đo được kết quả thương vụ.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà định giá thương vụ bán 40% cổ phần: loại 30 tỷ lợi nhuận một lần khỏi EBITDA, đưa khoảng 760–1.120 tỷ theo doanh nghiệp tương tự thay vì 1.500 tỷ khách mong muốn, nêu rủi ro khách hàng 35% doanh thu và giữ quy trình cam kết bảo mật (dự án mô phỏng VAOVIEC.).'
};
