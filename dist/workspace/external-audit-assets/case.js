// MISSION_068 · Audit Associate tại NOVA Audit (công ty kiểm toán), khách hàng NOVA Home.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Công ty, khách hàng, chứng từ và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_068',
  role: 'Audit Associate',
  roleVi: 'Trợ lý Kiểm toán độc lập',
  company: 'NOVA Audit',
  manager: 'Anh Minh · Trưởng nhóm kiểm toán',
  managerShort: 'anh Minh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'workpaper',
    slug: 'external-audit',
    storageKey: 'vaoviec-workspace-mission-068-v1',
    caseName: 'NOVA Audit · Kiểm toán phải thu và doanh thu cuối năm của NOVA Home',
    topic: 'kiểm toán độc lập',
    tabs: { brief: 'Yêu cầu từ anh Minh', data: 'Thư xác nhận, chứng từ & chuẩn mực', evp: 'Phát hiện kiểm toán', post: 'Email khách hàng', plan: 'Thủ tục tiếp theo & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả thư xác nhận công nợ, kiểm tra chứng từ cuối năm và chuẩn mực áp dụng. Kiểm toán viên tốt so sai sót với mức trọng yếu, không coi "không trả lời" là "khớp", và giữ độc lập khi khách hàng muốn bỏ qua.',
    pick: { count: 3, summary: 'Phát hiện kiểm toán', lead: 'Chọn đúng 3 phát hiện quan trọng nhất và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “12 hoá đơn 5,4 tỷ xuất 28–31/12 nhưng giao hàng 3–5/1…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm kiểm toán NOVA Audit', quoteSource: 'files', lead: 'Viết email gửi chị Phượng, Kế toán trưởng NOVA Home. Câu đầu nêu việc chị cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề nghị điều chỉnh doanh thu 5,4 tỷ và bổ sung chứng từ trước 27/2', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, phát hiện kèm chứng từ, số tiền, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Thủ tục', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 thủ tục tiếp theo và đúng 2 chỉ số theo dõi.', channelLegend: 'Thủ tục', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 100% số dư được chọn có bằng chứng trước 6/3', error: 'Chọn ít nhất 1 thủ tục và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Audit là công ty kiểm toán giả lập. NOVA Home (nội thất giả lập) là khách hàng, đang được kiểm toán báo cáo tài chính năm.',
    'Phải thu khách hàng cuối năm 50 tỷ. Mức trọng yếu nhóm đặt cho toàn bộ báo cáo là 3 tỷ.',
    'Bạn là trợ lý kiểm toán mới. Anh Minh giao bạn phần phải thu và doanh thu cuối năm.'
  ],
  roleIntro: [
    'Trợ lý Kiểm toán độc lập kiểm tra báo cáo tài chính của khách hàng: gửi thư xác nhận, đối chiếu chứng từ, chọn mẫu, ghi hồ sơ, và báo phát hiện cho trưởng nhóm.',
    'Khi sát hạn và khách hàng thân thiện, phản xạ là "bỏ qua cho xong". Nghề này đo sai sót bằng mức trọng yếu, tìm đủ bằng chứng, và giữ độc lập vì nhiều người dựa vào báo cáo.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho khách hàng, chọn thủ tục và 2 chỉ số, rồi trả lời anh Minh.'
  ],
  brief: {
    from: 'Anh Minh',
    subject: 'Phải thu và doanh thu NOVA Home',
    body: [
      'Chào em,',
      'Em giúp anh: (1) chọn 3 phát hiện, có số; (2) viết email cho chị Phượng bên NOVA Home; (3) chọn thủ tục tiếp theo và 2 chỉ số.',
      'Lưu ý: khách hàng xin "bỏ qua 5,4 tỷ vì đang cần vay ngân hàng, năm sau sửa". Có bạn trong nhóm nói "9 khách không trả lời thư thì coi như khớp cho kịp".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'confirm',
      title: 'Kết quả thư xác nhận công nợ',
      meta: '40 khách hàng, 40 tỷ trên 50 tỷ phải thu',
      head: ['Kết quả', 'Số khách', 'Số dư'],
      rows: [
        ['Trả lời, khớp sổ', '28', '27,5 tỷ'],
        ['Trả lời, lệch (khách ghi thấp hơn)', '3', 'Lệch 2,6 tỷ'],
        ['Không trả lời', '9', '6,8 tỷ']
      ]
    },
    {
      id: 'cutoff',
      title: 'Kiểm tra doanh thu cuối năm',
      meta: 'Hoá đơn 20/12–10/1',
      facts: [
        '12 hoá đơn xuất ngày 28–31/12, tổng 5,4 tỷ, nhưng phiếu giao hàng có chữ ký khách ngày 3–5/1.',
        'Theo hợp đồng, hàng chuyển quyền cho khách khi giao. Doanh thu 5,4 tỷ thuộc năm sau.'
      ]
    },
    {
      id: 'aging',
      title: 'Tuổi nợ và dự phòng',
      meta: 'Sổ chi tiết phải thu',
      facts: [
        'Khách hàng Phú An nợ 1,8 tỷ, quá hạn 270 ngày, không có khoản thu nào trong 6 tháng, chưa trích dự phòng.',
        'NOVA Home trích dự phòng cho nợ quá hạn trên 180 ngày theo chính sách của chính họ.'
      ]
    },
    {
      id: 'rules',
      title: 'Chuẩn mực và lịch',
      meta: 'Quy định giả lập của công ty kiểm toán',
      facts: [
        'Sai sót vượt mức trọng yếu mà khách không điều chỉnh sẽ ảnh hưởng tới ý kiến kiểm toán.',
        'Thư không trả lời phải làm thủ tục thay thế (tiền thu sau ngày khoá sổ, hợp đồng, phiếu giao hàng).',
        'Hồ sơ làm việc của nhóm là tài liệu nội bộ của công ty kiểm toán.',
        'Hôm nay 20/2. Khách cần gửi chứng từ trước 27/2; phát hành báo cáo 15/3.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi khách hàng', 'Không gửi'],
      quotes: [
        { id: 'adjust', name: 'Bảng đề xuất điều chỉnh kèm số hoá đơn, ngày giao hàng, danh sách chứng từ cần bổ sung', role: 'Tài liệu gửi khách hàng', text: 'Dựa trên chứng từ của chính NOVA Home.', consent: true },
        { id: 'workpaper', name: 'Toàn bộ hồ sơ làm việc của nhóm, có đánh giá rủi ro gian lận', role: 'Tài liệu nội bộ', text: 'Hồ sơ làm việc không gửi khách hàng.', consent: false }
      ],
      note: 'Hồ sơ làm việc là tài liệu nội bộ của công ty kiểm toán.'
    }
  ],
  pillars: [
    { id: 'cutoff', label: 'Doanh thu ghi sớm vào năm nay', meta: '12 hoá đơn, 5,4 tỷ, vượt trọng yếu 3 tỷ' },
    { id: 'differences', label: '3 khách xác nhận lệch', meta: 'Lệch 2,6 tỷ' },
    { id: 'noreply', label: '9 khách không trả lời cần thủ tục thay thế', meta: '6,8 tỷ chưa có bằng chứng' },
    { id: 'provision', label: 'Nợ quá hạn chưa trích dự phòng', meta: 'Phú An 1,8 tỷ, quá hạn 270 ngày' },
    { id: 'waive', label: 'Bỏ qua 5,4 tỷ vì khách cần vay', meta: 'Năm sau sửa' },
    { id: 'assume', label: 'Coi 9 khách không trả lời là khớp', meta: 'Cho kịp' },
    { id: 'smallsample', label: 'Giảm số mẫu kiểm tra cho kịp hạn', meta: 'Tiết kiệm thời gian' },
    { id: 'gift', label: 'Nhận quà Tết của khách để giữ quan hệ', meta: 'Lịch sự' }
  ],
  postChannels: [
    ['phuong', 'Chị Phượng · Kế toán trưởng NOVA Home, đồng gửi anh Minh'],
    ['bank', 'Ngân hàng đang xét cho NOVA Home vay'],
    ['board', 'Toàn bộ Ban giám đốc và Hội đồng quản trị NOVA Home'],
    ['allacc', 'Toàn bộ nhân viên phòng Kế toán NOVA Home']
  ],
  planChannels: [
    ['adjustcut', 'Đề nghị điều chỉnh 5,4 tỷ doanh thu sang năm sau, kèm hoá đơn và phiếu giao hàng'],
    ['altproc', 'Thủ tục thay thế cho 9 khách: tiền thu sau 31/12, hợp đồng, phiếu giao hàng'],
    ['reconcile', 'Yêu cầu đối chiếu 3 khoản lệch 2,6 tỷ; đánh giá dự phòng 1,8 tỷ Phú An'],
    ['skip', 'Bỏ qua điều chỉnh vì khách cần vay ngân hàng'],
    ['assumematch', 'Ghi 9 khách không trả lời là khớp']
  ],
  kpis: [
    ['coverage', 'Tỷ lệ số dư được chọn có bằng chứng (xác nhận hoặc thủ tục thay thế)'],
    ['unadjusted', 'Tổng sai sót chưa điều chỉnh so với mức trọng yếu'],
    ['evidence', 'Tỷ lệ phát hiện có chứng từ đầy đủ'],
    ['hours', 'Số giờ làm việc'],
    ['pages', 'Số trang hồ sơ']
  ],
  event: {
    id: 'E68-khach-xin',
    at: '15:20',
    from: 'Anh Minh',
    subject: 'Chị Phượng gọi',
    body: [
      'Em ơi, chị Phượng gọi: "Em bỏ qua 5,4 tỷ giúp chị nhé, bên chị đang cần ký hợp đồng vay, năm sau chị sửa."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Phượng thế nào?',
    hint: 'Gợi ý: 5,4 tỷ vượt mức trọng yếu; nếu không điều chỉnh sẽ ảnh hưởng ý kiến kiểm toán; ngân hàng cũng dựa vào báo cáo; đưa chứng từ để chị trao đổi với Ban giám đốc.',
    min: 60
  },
  handoff: {
    subject: 'Phải thu và doanh thu NOVA Home',
    question: 'Phát hiện gì, vượt trọng yếu không, cần làm gì tiếp? Em trả lời thế nào với ý kiến "bỏ qua vì khách cần vay" và "không trả lời thì coi như khớp"?',
    hint: 'Nêu phát hiện bằng số, so với trọng yếu, chứng từ, chuẩn mực, thủ tục, hạn, chỉ số.'
  },
  stages: [['research', 'Kiểm tra'], ['create', 'Phát hiện & email'], ['handoff', 'Thủ tục & bàn giao']],
  assistant: {
    research: {
      title: 'Kiểm tra',
      guided: [
        'Thư xác nhận: bao nhiêu khớp, lệch, không trả lời?',
        'Doanh thu cuối năm: ngày hoá đơn có khớp ngày giao hàng không?',
        'So từng sai sót với mức trọng yếu 3 tỷ.'
      ],
      sample: 'Ghi chú mẫu — 40 khách, 40 tỷ: 28 khớp 27,5 tỷ; 3 lệch 2,6 tỷ; 9 không trả lời 6,8 tỷ. 12 hoá đơn 5,4 tỷ xuất 28–31/12, giao 3–5/1, thuộc năm sau, vượt trọng yếu 3 tỷ. Phú An 1,8 tỷ quá hạn 270 ngày chưa dự phòng. Chứng từ trước 27/2; phát hành 15/3.',
      self: [
        'Sai sót nào vượt mức trọng yếu?',
        'Số dư nào chưa có bằng chứng?',
        'Chính sách của khách có được áp dụng đúng không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số tiền và chứng từ, ví dụ "12 hoá đơn 5,4 tỷ, giao 3–5/1".',
        '"Không trả lời" không phải bằng chứng; 6,8 tỷ cần thủ tục thay thế.',
        'Bỏ qua vì khách cần vay là mất độc lập.'
      ],
      sample: 'Ví dụ cho phát hiện "doanh thu ghi sớm" — Số liệu: 12 hoá đơn tổng 5,4 tỷ xuất ngày 28–31/12 nhưng phiếu giao hàng có chữ ký khách ngày 3–5/1; hàng chuyển quyền khi giao nên doanh thu thuộc năm sau; vượt mức trọng yếu 3 tỷ.',
      self: [
        'Phát hiện có số tiền và chứng từ không?',
        'Có so với mức trọng yếu không?',
        'Có giữ độc lập không?'
      ]
    },
    post: {
      title: 'Viết email khách hàng',
      guided: [
        'Gửi chị Phượng, đồng gửi anh Minh. Câu đầu: việc chị cần làm và hạn 27/2.',
        'Nêu phát hiện kèm chứng từ và số tiền; chứng từ cần bổ sung.',
        'Chỉ đính kèm bảng đề xuất điều chỉnh. Không gửi hồ sơ làm việc nội bộ.'
      ],
      sample: 'Tiêu đề: Đề nghị điều chỉnh doanh thu 5,4 tỷ và bổ sung chứng từ trước 27/2. Nội dung: Chị Phượng ơi, chị xem và gửi giúp em chứng từ dưới đây trước 27/2 để kịp phát hành báo cáo 15/3. 12 hoá đơn tổng 5,4 tỷ xuất 28–31/12 nhưng phiếu giao hàng ngày 3–5/1, nên doanh thu thuộc năm sau; nhóm đề nghị điều chỉnh. 3 khách xác nhận lệch 2,6 tỷ, chị gửi giúp bảng đối chiếu. 9 khách chưa trả lời thư, chị gửi giúp chứng từ thu tiền sau 31/12. Khoản Phú An 1,8 tỷ quá hạn 270 ngày chưa trích dự phòng theo chính sách của công ty. Em gửi kèm bảng đề xuất điều chỉnh.',
      self: [
        'Chị Phượng đọc câu đầu có biết phải làm gì không?',
        'Phát hiện có kèm chứng từ không?',
        'Có gửi tài liệu nội bộ không?'
      ]
    },
    plan: {
      title: 'Thủ tục tiếp theo và chỉ số',
      guided: [
        'Thủ tục tốt tìm đủ bằng chứng cho phần còn thiếu và đề nghị điều chỉnh sai sót trọng yếu.',
        'Bỏ qua và coi là khớp đều làm hồ sơ thiếu bằng chứng.',
        'Chỉ số tốt đo độ phủ bằng chứng và sai sót chưa điều chỉnh.'
      ],
      sample: 'Thủ tục: đề nghị điều chỉnh 5,4 tỷ; thủ tục thay thế cho 9 khách; đối chiếu 3 khoản lệch và đánh giá dự phòng Phú An. Chỉ số: tỷ lệ số dư có bằng chứng (100%) và tổng sai sót chưa điều chỉnh so với trọng yếu (dưới 3 tỷ).',
      self: [
        'Số dư nào vẫn chưa có bằng chứng?',
        'Sai sót chưa điều chỉnh có dưới trọng yếu không?',
        'Có kịp 15/3 không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Minh',
      guided: [
        'Trả lời thẳng: phát hiện gì, vượt trọng yếu không, làm gì tiếp.',
        'Trả lời 2 ý kiến bằng chuẩn mực và số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Doanh thu ghi sớm 5,4 tỷ (12 hoá đơn, giao 3–5/1), vượt mức trọng yếu 3 tỷ. 3 khách lệch 2,6 tỷ. 9 khách không trả lời, 6,8 tỷ chưa có bằng chứng. Phú An 1,8 tỷ quá hạn 270 ngày chưa dự phòng. Bỏ qua 5,4 tỷ vì khách cần vay là mất độc lập; nếu không điều chỉnh sẽ ảnh hưởng ý kiến kiểm toán, và chính ngân hàng dựa vào báo cáo này. Không trả lời không phải là khớp; em làm thủ tục thay thế bằng tiền thu sau 31/12. Em đã gửi chị Phượng, hạn 27/2. Em theo dõi tỷ lệ số dư có bằng chứng và sai sót chưa điều chỉnh.',
      self: [
        'Bạn có so với trọng yếu không?',
        'Có trả lời 2 ý kiến không?',
        'Có kịp hạn không?'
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
        'Nếu là ngân hàng cho NOVA Home vay, bạn mong kiểm toán viên làm gì?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('waive')) notes.push('5,4 tỷ vượt mức trọng yếu; bỏ qua vì khách cần vay là mất độc lập.');
    if (has('assume')) notes.push('Không trả lời không phải bằng chứng; 6,8 tỷ cần thủ tục thay thế.');
    if (has('smallsample')) notes.push('Giảm mẫu làm thiếu bằng chứng; hạn 15/3 vẫn đủ để làm thủ tục thay thế.');
    if (has('gift')) notes.push('Nhận quà của khách hàng ảnh hưởng tới tính độc lập.');
    if (!has('cutoff')) notes.push('Kiểm tra lại doanh thu cuối năm: 5,4 tỷ ghi sớm, vượt trọng yếu.');
    if (p.post.channel === 'bank') notes.push('Kiểm toán viên không gửi phát hiện chưa hoàn tất cho ngân hàng của khách.');
    if (p.post.channel === 'board') notes.push('Việc bổ sung chứng từ thuộc Kế toán trưởng; trao đổi với Ban giám đốc qua anh Minh.');
    if (p.post.channel === 'allacc') notes.push('Chị Phượng là người nhận phù hợp.');
    if (p.post.quote === 'workpaper') notes.push('Hồ sơ làm việc là tài liệu nội bộ của công ty kiểm toán.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/27\/2|hạn|15\/3/.test(text)) notes.push('Email chưa nêu hạn gửi chứng từ.');
    if (!/5,4|giao hàng|hoá đơn|hóa đơn/.test(text)) notes.push('Email chưa nêu phát hiện doanh thu kèm chứng từ.');
    if (p.plan.channels.includes('skip')) notes.push('Không điều chỉnh sai sót trọng yếu sẽ ảnh hưởng ý kiến kiểm toán.');
    if (p.plan.channels.includes('assumematch')) notes.push('Ghi "khớp" khi không có bằng chứng là sai hồ sơ.');
    if (p.plan.kpis.every(k => ['hours', 'pages'].includes(k))) notes.push('Số giờ và số trang không đo được bằng chứng có đủ không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Kiểm toán phải thu 50 tỷ và doanh thu cuối năm: phát hiện 5,4 tỷ doanh thu ghi sớm vượt trọng yếu, 2,6 tỷ lệch xác nhận, 1,8 tỷ nợ quá hạn chưa dự phòng; làm thủ tục thay thế cho 6,8 tỷ chưa xác nhận (dự án mô phỏng VAOVIEC.).'
};
