// MISSION_074 · Organizational Development Specialist tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Sơ đồ tổ chức, quy trình và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_074',
  role: 'Organizational Development Specialist',
  roleVi: 'Chuyên viên Phát triển tổ chức',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'orgchart',
    slug: 'organizational-development',
    storageKey: 'vaoviec-workspace-mission-074-v1',
    caseName: 'NOVA Commerce · Phòng Kinh doanh online duyệt báo giá quá chậm',
    topic: 'phát triển tổ chức',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Sơ đồ, quy trình duyệt & chính sách', evp: 'Phát hiện chính', post: 'Email Tổng giám đốc', plan: 'Thiết kế lại & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc sơ đồ phòng, quy trình duyệt báo giá, khảo sát thời gian của quản lý và chính sách thay đổi tổ chức. Phát triển tổ chức tốt tìm chỗ cơ cấu làm chậm công việc, thiết kế lại quyền quyết định, và thay đổi một cách tôn trọng người bị ảnh hưởng.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Báo giá giảm giá qua 4 cấp duyệt, trung bình 3,5 ngày…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Nhân sự, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi anh Bảo, Tổng giám đốc, trước họp 9/3. Câu đầu nêu đề xuất và quyết định anh cần đưa ra.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Rút duyệt báo giá từ 4 cấp xuống 2, không cắt người', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Đề xuất, vấn đề bằng số, thiết kế mới, cách chuyển đổi, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Thiết kế lại', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc thiết kế lại và đúng 2 chỉ số theo dõi.', channelLegend: 'Thiết kế lại', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: duyệt báo giá dưới 1 ngày', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập. Phòng Kinh doanh online có 64 người, bán cho khách doanh nghiệp nhỏ qua báo giá.',
    'Khách phàn nàn chờ báo giá quá lâu. Tổng giám đốc muốn "cắt 20 người cho gọn".',
    'Bạn là chuyên viên phát triển tổ chức mới. Chị Hạnh giao bạn phân tích và đề xuất thiết kế lại phòng.'
  ],
  roleIntro: [
    'Chuyên viên Phát triển tổ chức (Organizational Development) giúp tổ chức làm việc tốt hơn: cơ cấu, vai trò, quyền quyết định, quy trình, và cách thay đổi.',
    'Khi tổ chức chậm, phản xạ là "cắt người" hoặc "thêm một cấp để kiểm soát". Nghề này tìm chỗ cơ cấu gây chậm, trao quyền đúng chỗ, và chuyển đổi sao cho giữ được người giỏi.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho Tổng giám đốc, chọn việc thiết kế lại và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Thiết kế lại phòng Kinh doanh online',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho anh Bảo; (3) chọn việc thiết kế lại và 2 chỉ số.',
      'Lưu ý: anh Bảo muốn "cắt 20 người cho gọn". Có người lại muốn "thêm cấp phó phòng để kiểm soát chặt hơn".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'structure',
      title: 'Sơ đồ phòng Kinh doanh online',
      meta: '64 người, 5 cấp',
      head: ['Cấp', 'Số người', 'Quản lý trực tiếp'],
      rows: [
        ['Giám đốc', '1', '2 trưởng phòng'],
        ['Trưởng phòng', '2', '2 trưởng nhóm mỗi người'],
        ['Trưởng nhóm', '4', '2 trưởng ca mỗi người'],
        ['Trưởng ca', '8', '~6 nhân viên mỗi người'],
        ['Nhân viên bán hàng', '49', '']
      ]
    },
    {
      id: 'approval',
      title: 'Quy trình duyệt báo giá có giảm giá',
      meta: 'Số liệu 3 tháng',
      facts: [
        'Mọi mức giảm giá đều phải qua trưởng ca, trưởng nhóm, trưởng phòng, giám đốc: 4 cấp, trung bình 3,5 ngày.',
        '82% báo giá có giảm giá từ 5% trở xuống.',
        '22% yêu cầu báo giá bị khách huỷ vì chờ quá 2 ngày.'
      ]
    },
    {
      id: 'time',
      title: 'Khảo sát thời gian của trưởng ca',
      meta: '8 người',
      facts: [
        'Trưởng ca dành khoảng 60% thời gian chuyển tiếp email và duyệt, 15% kèm cặp nhân viên.',
        '6/8 trưởng ca là người bán giỏi nhất trước khi được đề bạt.'
      ]
    },
    {
      id: 'policy',
      title: 'Chính sách và thời gian',
      meta: 'Chính sách giả lập',
      facts: [
        'Thay đổi vị trí phải trao đổi riêng với người bị ảnh hưởng trước khi công bố.',
        'Đánh giá hiệu suất, lương từng người là thông tin bảo mật.',
        'Hôm nay 2/3. Anh Bảo cần đề xuất trước họp 9/3.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Tổng giám đốc', 'Không gửi'],
      quotes: [
        { id: 'design', name: 'Đề xuất sơ đồ mới và bảng phân quyền duyệt theo mức giảm giá', role: 'Tài liệu thiết kế tổ chức', text: 'Theo vị trí, không có đánh giá cá nhân.', consent: true },
        { id: 'perf', name: 'Bảng đánh giá hiệu suất và lương từng người trong phòng', role: 'Thông tin bảo mật', text: 'Thiết kế tổ chức không cần dữ liệu cá nhân.', consent: false }
      ],
      note: 'Đề xuất theo vị trí, không theo cá nhân.'
    }
  ],
  pillars: [
    { id: 'layers', label: 'Báo giá phải qua quá nhiều cấp duyệt', meta: '4 cấp, trung bình 3,5 ngày' },
    { id: 'lost', label: 'Khách huỷ vì chờ lâu', meta: '22% yêu cầu báo giá' },
    { id: 'smalldiscount', label: 'Phần lớn báo giá chỉ giảm giá nhỏ', meta: '82% giảm từ 5% trở xuống' },
    { id: 'shiftleads', label: 'Trưởng ca giỏi bị dùng để chuyển tiếp', meta: '60% thời gian chuyển email và duyệt' },
    { id: 'cut20', label: 'Cắt 20 người cho gọn', meta: 'Giảm chi phí' },
    { id: 'addlayer', label: 'Thêm cấp phó phòng để kiểm soát', meta: 'Chặt hơn' },
    { id: 'announce', label: 'Công bố sơ đồ mới cho cả phòng trước', meta: 'Minh bạch' },
    { id: 'copy', label: 'Sao chép sơ đồ của một công ty khác', meta: 'Nhanh' }
  ],
  postChannels: [
    ['bao', 'Anh Bảo · Tổng giám đốc, đồng gửi chị Hạnh'],
    ['wholedept', 'Toàn bộ 64 người phòng Kinh doanh online'],
    ['shiftleads', '8 trưởng ca'],
    ['headhunter', 'Công ty săn đầu người']
  ],
  planChannels: [
    ['authority', 'Nhân viên tự duyệt giảm giá đến 5%; trên 5% trưởng nhóm duyệt; trên 10% giám đốc duyệt'],
    ['delayer', 'Bỏ cấp trưởng ca: 8 người thành chuyên viên chính, giữ lương, kèm cặp người mới; không ai mất việc'],
    ['transition', 'Nói chuyện riêng với 8 trưởng ca trước, chuyển đổi trong 6 tuần, đo lại sau 3 tháng'],
    ['cutstaff', 'Cắt 20 người'],
    ['newlayer', 'Thêm cấp phó phòng']
  ],
  kpis: [
    ['decision', 'Thời gian duyệt báo giá trung bình'],
    ['cancel', 'Tỷ lệ báo giá bị huỷ vì chờ'],
    ['retention', 'Tỷ lệ giữ chân 8 trưởng ca sau 6 tháng'],
    ['charts', 'Số phiên bản sơ đồ'],
    ['headcut', 'Số người bị cắt giảm']
  ],
  event: {
    id: 'E74-cat-nguoi',
    at: '15:20',
    from: 'Chị Hạnh',
    subject: 'Anh Bảo hỏi',
    body: [
      'Em ơi, anh Bảo hỏi: "Sao không cắt luôn 20 người cho gọn chi phí?"',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Bảo thế nào?',
    hint: 'Gợi ý: chậm vì số cấp duyệt chứ không vì số người; 49 người đang bán hàng; cắt người không rút ngắn duyệt; trưởng ca là người bán giỏi, nên dùng lại thay vì mất.',
    min: 60
  },
  handoff: {
    subject: 'Thiết kế lại phòng Kinh doanh online',
    question: 'Vì sao phòng chậm và nên thiết kế lại thế nào? Em trả lời thế nào với ý kiến "cắt 20 người" và "thêm cấp phó phòng"?',
    hint: 'Nêu phát hiện bằng số, quyền duyệt, cách chuyển đổi, chính sách, hạn, chỉ số.'
  },
  stages: [['research', 'Phân tích'], ['create', 'Phát hiện & email'], ['handoff', 'Thiết kế & bàn giao']],
  assistant: {
    research: {
      title: 'Phân tích cơ cấu',
      guided: [
        'Một báo giá phải qua bao nhiêu người, mất bao lâu?',
        'Phần lớn báo giá có cần nhiều cấp duyệt như vậy không?',
        'Quản lý cấp dưới đang dành thời gian vào việc gì?'
      ],
      sample: 'Ghi chú mẫu — 64 người, 5 cấp: 1 giám đốc, 2 trưởng phòng, 4 trưởng nhóm, 8 trưởng ca, 49 nhân viên. Duyệt giảm giá qua 4 cấp, 3,5 ngày; 82% chỉ giảm ≤5%; 22% báo giá bị huỷ vì chờ >2 ngày. Trưởng ca: 60% thời gian chuyển email và duyệt, 15% kèm cặp; 6/8 là người bán giỏi nhất. Họp 9/3.',
      self: [
        'Chậm vì thiếu người hay vì nhiều cấp?',
        'Quyết định nào nên giao xuống dưới?',
        'Người bị ảnh hưởng sẽ cảm thấy thế nào?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và nói rõ cơ cấu gây chậm ra sao.',
        'Cắt người không rút ngắn 4 cấp duyệt; thêm cấp phó còn làm chậm hơn.',
        'Công bố trước khi nói với 8 trưởng ca trái chính sách.'
      ],
      sample: 'Ví dụ cho phát hiện "cấp duyệt" — Số liệu: mọi báo giá có giảm giá phải qua 4 cấp, trung bình 3,5 ngày, dù 82% chỉ giảm từ 5% trở xuống; 22% yêu cầu bị khách huỷ vì chờ quá 2 ngày.',
      self: [
        'Phát hiện có số không?',
        'Có chỉ ra nguyên nhân do cơ cấu không?',
        'Có tính tới người bị ảnh hưởng không?'
      ]
    },
    post: {
      title: 'Viết email Tổng giám đốc',
      guided: [
        'Gửi anh Bảo, đồng gửi chị Hạnh. Câu đầu: đề xuất và quyết định anh cần đưa ra trước 9/3.',
        'Nêu vấn đề bằng số, thiết kế mới, cách chuyển đổi.',
        'Chỉ đính kèm đề xuất sơ đồ và phân quyền. Không gửi đánh giá cá nhân.'
      ],
      sample: 'Tiêu đề: Rút duyệt báo giá từ 4 cấp xuống tối đa 2, không cắt người, cần anh quyết trước 9/3. Nội dung: Anh Bảo ơi, em đề xuất anh duyệt thiết kế lại phòng Kinh doanh online trước họp 9/3. Báo giá có giảm giá phải qua 4 cấp, trung bình 3,5 ngày, và 22% yêu cầu bị khách huỷ vì chờ; trong khi 82% báo giá chỉ giảm từ 5% trở xuống. Em đề xuất nhân viên tự duyệt đến 5%, trưởng nhóm duyệt trên 5%; bỏ cấp trưởng ca, 8 người thành chuyên viên chính giữ lương và kèm cặp. Em sẽ nói chuyện riêng với 8 trưởng ca trước khi công bố. Em gửi kèm sơ đồ mới và bảng phân quyền.',
      self: [
        'Anh Bảo đọc câu đầu có biết phải quyết gì không?',
        'Có số liệu về chậm và mất khách không?',
        'Có gửi thông tin cá nhân không?'
      ]
    },
    plan: {
      title: 'Thiết kế lại và chỉ số',
      guided: [
        'Thiết kế tốt trao quyền duyệt theo mức rủi ro, bớt cấp trung gian, và chuyển đổi tôn trọng người.',
        'Cắt người và thêm cấp đều không giải quyết chỗ chậm.',
        'Chỉ số tốt đo tốc độ duyệt, khách bị mất và giữ chân người.'
      ],
      sample: 'Thiết kế: nhân viên duyệt đến 5%, trưởng nhóm trên 5%, giám đốc trên 10%; bỏ cấp trưởng ca, 8 người thành chuyên viên chính; nói chuyện riêng trước, chuyển trong 6 tuần. Chỉ số: thời gian duyệt (3,5 ngày xuống dưới 1 ngày) và tỷ lệ báo giá bị huỷ vì chờ (22% xuống dưới 8%).',
      self: [
        'Quyền duyệt có theo mức rủi ro không?',
        'Có ai mất việc không cần thiết không?',
        'Chỉ số có đo được tốc độ không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: vì sao chậm, thiết kế lại thế nào.',
        'Trả lời 2 ý kiến bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Phòng chậm vì cơ cấu, không vì thừa người: báo giá có giảm giá qua 4 cấp, mất 3,5 ngày, 22% yêu cầu bị huỷ, dù 82% chỉ giảm từ 5% trở xuống. Trưởng ca, phần lớn là người bán giỏi nhất, mất 60% thời gian chuyển email. Cắt 20 người không bớt được cấp duyệt nào, mà mất người đang bán. Thêm cấp phó phòng thành 5 cấp duyệt. Em đề xuất nhân viên duyệt đến 5%, bỏ cấp trưởng ca, 8 người thành chuyên viên chính giữ lương; nói chuyện riêng với họ trước. Em theo dõi thời gian duyệt và tỷ lệ báo giá bị huỷ.',
      self: [
        'Bạn có nêu phát hiện bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có tính tới người bị ảnh hưởng không?'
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
        'Nếu là một trưởng ca, bạn muốn được báo tin này thế nào?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('cut20')) notes.push('Cắt người không bớt được cấp duyệt nào; chậm vì 4 cấp duyệt.');
    if (has('addlayer')) notes.push('Thêm cấp phó phòng làm duyệt thành 5 cấp, chậm hơn.');
    if (has('announce')) notes.push('Chính sách yêu cầu nói riêng với người bị ảnh hưởng trước khi công bố.');
    if (has('copy')) notes.push('Sơ đồ của công ty khác không giải quyết đúng chỗ chậm ở đây.');
    if (!has('layers')) notes.push('Kiểm tra lại quy trình duyệt: 4 cấp, trung bình 3,5 ngày.');
    if (p.post.channel === 'wholedept') notes.push('Chưa nói với 8 trưởng ca thì chưa công bố cho cả phòng.');
    if (p.post.channel === 'shiftleads') notes.push('Đề xuất cần anh Bảo duyệt trước; trưởng ca cần được nói chuyện riêng.');
    if (p.post.channel === 'headhunter') notes.push('Không cần tuyển ngoài; vấn đề là cơ cấu.');
    if (p.post.quote === 'perf') notes.push('Đánh giá và lương từng người là thông tin bảo mật.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/9\/3|quyết|duyệt/.test(text)) notes.push('Email chưa nêu quyết định cần đưa ra và hạn.');
    if (!/cấp|3,5|22%/.test(text)) notes.push('Email chưa nêu số cấp duyệt hoặc khách bị mất.');
    if (p.plan.channels.includes('cutstaff')) notes.push('Cắt 20 người làm mất người đang bán hàng.');
    if (p.plan.channels.includes('newlayer')) notes.push('Thêm cấp làm duyệt chậm hơn.');
    if (p.plan.kpis.every(k => ['charts', 'headcut'].includes(k))) notes.push('Số phiên bản sơ đồ và số người bị cắt không đo được phòng có nhanh hơn không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích cơ cấu phòng 64 người: chỉ ra báo giá qua 4 cấp duyệt mất 3,5 ngày làm 22% khách huỷ; đề xuất trao quyền duyệt theo mức giảm giá, bỏ một cấp quản lý mà không cắt người, chuyển đổi trong 6 tuần (dự án mô phỏng VAOVIEC.).'
};
