// MISSION_072 · ERP Functional Consultant tại NOVA Software, khách hàng NOVA Home.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Dự án, khách hàng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_072',
  role: 'ERP Functional Consultant',
  roleVi: 'Tư vấn nghiệp vụ ERP',
  company: 'NOVA Software',
  manager: 'Anh Tùng · Trưởng nhóm Tư vấn ERP',
  managerShort: 'anh Tùng',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'fitgap',
    slug: 'erp-functional-consulting',
    storageKey: 'vaoviec-workspace-mission-072-v1',
    caseName: 'NOVA Software · Khách hàng muốn 37 tuỳ chỉnh cho phân hệ mua hàng và kho',
    topic: 'tư vấn nghiệp vụ ERP',
    tabs: { brief: 'Yêu cầu từ anh Tùng', data: 'Phân tích yêu cầu, dữ liệu & hợp đồng', evp: 'Phát hiện chính', post: 'Email khách hàng', plan: 'Phạm vi & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc bảng phân tích 37 yêu cầu của khách, kết quả kiểm tra dữ liệu và hợp đồng. Tư vấn ERP tốt tận dụng tính năng chuẩn, đề xuất đổi quy trình khi hợp lý, chỉ tuỳ chỉnh khi thật cần, và làm sạch dữ liệu trước khi chuyển.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất để chốt phạm vi và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “22/37 yêu cầu làm được bằng cấu hình chuẩn…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Tư vấn ERP, NOVA Software', quoteSource: 'files', lead: 'Viết email gửi chị Hoa, Giám đốc Chuỗi cung ứng NOVA Home, để chốt phạm vi. Câu đầu nêu việc chị cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề xuất chốt phạm vi: 22 cấu hình, 9 đổi quy trình, 6 tuỳ chỉnh', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, phân loại yêu cầu, ngày công, ảnh hưởng, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Phạm vi', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc để chốt phạm vi và chuẩn bị chạy, và đúng 2 chỉ số theo dõi.', channelLegend: 'Phạm vi', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: ngày công tuỳ chỉnh không vượt 150', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Software là công ty triển khai phần mềm quản trị doanh nghiệp (ERP) giả lập. NOVA Home (nội thất giả lập) là khách hàng.',
    'Dự án triển khai phân hệ mua hàng và kho, chạy chính thức 1/4. Ngân sách còn 150 ngày công cho tuỳ chỉnh.',
    'Sau các buổi khảo sát, khách hàng gửi 37 yêu cầu tuỳ chỉnh. Anh Tùng giao bạn phân tích và đề xuất chốt phạm vi.'
  ],
  roleIntro: [
    'Tư vấn nghiệp vụ ERP hiểu quy trình của khách (mua hàng, kho, kế toán…), đối chiếu với tính năng chuẩn của phần mềm, cấu hình hệ thống, viết yêu cầu cho lập trình viên và hướng dẫn người dùng.',
    'Khi khách nói "phần mềm phải giống cách chúng tôi đang làm", phản xạ là "làm hết cho khách vui". Nghề này phân loại từng yêu cầu: dùng chuẩn, đổi quy trình, hay tuỳ chỉnh thật, vì mỗi tuỳ chỉnh tốn tiền và làm khó nâng cấp.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho khách hàng, chọn phạm vi và 2 chỉ số, rồi trả lời anh Tùng.'
  ],
  brief: {
    from: 'Anh Tùng',
    subject: 'Chốt phạm vi NOVA Home',
    body: [
      'Chào em,',
      'Em giúp anh: (1) chọn 3 phát hiện, có số; (2) viết email cho chị Hoa bên NOVA Home; (3) chọn phạm vi và 2 chỉ số.',
      'Lưu ý: có bạn nói "khách trả tiền thì cứ làm đủ 37 cho khách vui". Có bạn muốn "chuyển nguyên dữ liệu cũ sang, lỗi sửa sau".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'fitgap',
      title: 'Phân tích 37 yêu cầu',
      meta: 'So với tính năng chuẩn',
      head: ['Loại', 'Số yêu cầu', 'Ngày công ước tính'],
      rows: [
        ['Làm được bằng cấu hình chuẩn', '22', 'Nằm trong gói triển khai'],
        ['Nên đổi quy trình (cách cũ do làm bằng Excel)', '9', 'Hội thảo với người dùng'],
        ['Cần tuỳ chỉnh thật (mẫu hoá đơn riêng, duyệt nhiều cấp theo quy chế)', '6', '~72'],
        ['Nếu tuỳ chỉnh cả 37', '37', '~444']
      ]
    },
    {
      id: 'data',
      title: 'Kiểm tra dữ liệu cũ',
      meta: 'Danh mục 4.300 mã hàng',
      facts: [
        '473 mã hàng (11%) không có đơn vị tính chuẩn, ví dụ cùng một loại ốc ghi "cái", "con", "bộ".',
        'Bộ phận kho chưa cử người dùng chính để kiểm thử và duyệt cấu hình.'
      ]
    },
    {
      id: 'contract',
      title: 'Hợp đồng',
      meta: 'Điều khoản giả lập',
      facts: [
        'Phạm vi vượt 150 ngày công cần phụ lục hợp đồng và lùi lịch chạy.',
        'Mỗi tuỳ chỉnh phải được kiểm thử lại ở mỗi lần nâng cấp phần mềm.',
        'Tài liệu của khách hàng khác là bảo mật.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch dự án',
      facts: [
        'Hôm nay 13/1. Chạy chính thức 1/4.',
        'Phải chốt phạm vi trước 20/1 để kịp lập trình và kiểm thử.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi khách hàng', 'Không gửi'],
      quotes: [
        { id: 'fitgapfile', name: 'Bảng phân tích 37 yêu cầu: có sẵn, đổi quy trình, tuỳ chỉnh, ngày công', role: 'Tài liệu dự án', text: 'Làm từ khảo sát của NOVA Home.', consent: true },
        { id: 'otherconfig', name: 'Tài liệu cấu hình của một khách hàng ERP khác để tham khảo', role: 'Tài liệu khách hàng khác', text: 'Tài liệu của khách hàng khác là bảo mật.', consent: false }
      ],
      note: 'Không dùng tài liệu của khách hàng khác.'
    }
  ],
  pillars: [
    { id: 'standard', label: 'Phần lớn yêu cầu có sẵn trong chuẩn', meta: '22/37 làm bằng cấu hình' },
    { id: 'process', label: 'Một phần yêu cầu là thói quen từ Excel', meta: '9 yêu cầu nên đổi quy trình' },
    { id: 'realgap', label: 'Chỉ 6 yêu cầu cần tuỳ chỉnh thật', meta: '~72 ngày công, trong 150' },
    { id: 'dataquality', label: 'Dữ liệu mã hàng chưa sạch, thiếu người dùng chính', meta: '473 mã (11%) sai đơn vị tính' },
    { id: 'all37', label: 'Làm đủ 37 tuỳ chỉnh cho khách vui', meta: 'Khách trả tiền' },
    { id: 'copyexcel', label: 'Làm ERP giống hệt file Excel cũ', meta: 'Người dùng quen' },
    { id: 'migrateasis', label: 'Chuyển nguyên dữ liệu cũ, lỗi sửa sau', meta: 'Kịp tiến độ' },
    { id: 'noconsult', label: 'Tư vấn tự cấu hình, không cần người dùng chính', meta: 'Nhanh hơn' }
  ],
  postChannels: [
    ['hoa', 'Chị Hoa · Giám đốc Chuỗi cung ứng NOVA Home, đồng gửi anh Tùng'],
    ['devs', 'Nhóm lập trình, bắt đầu làm cả 37 yêu cầu'],
    ['allusers', 'Toàn bộ nhân viên kho NOVA Home'],
    ['sales', 'Phòng Kinh doanh NOVA Software để báo giá thêm']
  ],
  planChannels: [
    ['configure', 'Cấu hình 22 yêu cầu có sẵn, demo cho người dùng chính tuần sau'],
    ['workshop', 'Hội thảo với kho về 9 thay đổi quy trình; chỉ làm 6 tuỳ chỉnh thật (~72 ngày công)'],
    ['cleandata', 'Kho cử người dùng chính; chuẩn hoá đơn vị tính 473 mã trước khi chuyển dữ liệu'],
    ['buildall', 'Làm cả 37 tuỳ chỉnh'],
    ['moveasis', 'Chuyển nguyên dữ liệu cũ, sửa sau khi chạy']
  ],
  kpis: [
    ['customdays', 'Số ngày công tuỳ chỉnh so với ngân sách 150'],
    ['uat', 'Tỷ lệ kịch bản kiểm thử người dùng đạt'],
    ['dataq', 'Tỷ lệ mã hàng đạt chuẩn trước khi chuyển dữ liệu'],
    ['screens', 'Số màn hình đã làm'],
    ['docs', 'Số trang tài liệu']
  ],
  event: {
    id: 'E72-lam-du-37',
    at: '15:20',
    from: 'Anh Tùng',
    subject: 'Chị Hoa nhắn',
    body: [
      'Em ơi, chị Hoa nhắn: "Bên chị trả tiền thì cứ làm đủ 37 cho anh em quen tay, không đổi quy trình gì cả."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Hoa thế nào?',
    hint: 'Gợi ý: 37 tuỳ chỉnh ~444 ngày công, gấp 3 ngân sách, phải lùi ngày chạy và làm khó nâng cấp; mời chị xem demo 22 yêu cầu có sẵn; quyết định 9 thay đổi quy trình cùng người dùng.',
    min: 60
  },
  handoff: {
    subject: 'Chốt phạm vi NOVA Home',
    question: 'Nên chốt phạm vi thế nào để chạy đúng 1/4? Em trả lời thế nào với ý kiến "làm đủ 37 cho khách vui" và "chuyển nguyên dữ liệu cũ"?',
    hint: 'Nêu phân loại bằng số, ngày công, dữ liệu, hợp đồng, hạn chốt, chỉ số.'
  },
  stages: [['research', 'Phân tích'], ['create', 'Phát hiện & email'], ['handoff', 'Phạm vi & bàn giao']],
  assistant: {
    research: {
      title: 'Phân tích yêu cầu',
      guided: [
        'Bao nhiêu yêu cầu đã có sẵn trong phần mềm chuẩn?',
        'Yêu cầu nào thật ra là thói quen cũ?',
        'Dữ liệu có sẵn sàng để chuyển không?'
      ],
      sample: 'Ghi chú mẫu — 37 yêu cầu: 22 cấu hình chuẩn; 9 nên đổi quy trình; 6 tuỳ chỉnh thật ~72 ngày công. Làm cả 37 ~444 ngày công, ngân sách 150. 473/4.300 mã (11%) sai đơn vị tính; kho chưa có người dùng chính. Chốt trước 20/1, chạy 1/4. Vượt 150 ngày công cần phụ lục và lùi lịch.',
      self: [
        'Có bao nhiêu yêu cầu thật sự cần lập trình?',
        'Làm hết thì tốn bao nhiêu so với ngân sách?',
        'Dữ liệu sai sẽ gây gì sau khi chạy?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và ảnh hưởng, ví dụ "6 tuỳ chỉnh ~72 ngày công trong 150".',
        'Làm cả 37 tốn ~444 ngày công, gấp 3 ngân sách.',
        'Chuyển dữ liệu bẩn làm tồn kho sai ngay từ ngày đầu.'
      ],
      sample: 'Ví dụ cho phát hiện "tuỳ chỉnh thật" — Số liệu: chỉ 6/37 yêu cầu cần tuỳ chỉnh (mẫu hoá đơn riêng, duyệt nhiều cấp theo quy chế), khoảng 72 ngày công, nằm trong ngân sách 150.',
      self: [
        'Phát hiện có số không?',
        'Có so với ngân sách không?',
        'Có nhắc tới dữ liệu và người dùng không?'
      ]
    },
    post: {
      title: 'Viết email khách hàng',
      guided: [
        'Gửi chị Hoa, đồng gửi anh Tùng. Câu đầu: việc chị cần làm và hạn 20/1.',
        'Nêu phân loại 37 yêu cầu, ngày công, ảnh hưởng nếu làm hết, việc dữ liệu.',
        'Chỉ đính kèm bảng phân tích của NOVA Home.'
      ],
      sample: 'Tiêu đề: Đề xuất chốt phạm vi: 22 cấu hình, 9 đổi quy trình, 6 tuỳ chỉnh, cần chốt trước 20/1. Nội dung: Chị Hoa ơi, chị xem và chốt giúp em phạm vi trước 20/1 để kịp chạy 1/4. Trong 37 yêu cầu: 22 làm được bằng cấu hình chuẩn, 9 là cách làm cũ trên Excel nên đổi quy trình, 6 cần tuỳ chỉnh thật khoảng 72 ngày công. Làm cả 37 tốn khoảng 444 ngày công, gấp 3 ngân sách và phải lùi ngày chạy. Chị cử giúp em một người dùng chính bên kho; 473 mã hàng cần chuẩn hoá đơn vị tính trước khi chuyển. Em gửi kèm bảng phân tích.',
      self: [
        'Chị Hoa đọc câu đầu có biết phải làm gì không?',
        'Có so với ngân sách không?',
        'Có dùng tài liệu khách hàng khác không?'
      ]
    },
    plan: {
      title: 'Phạm vi và chỉ số',
      guided: [
        'Phạm vi tốt: chuẩn trước, đổi quy trình khi hợp lý, tuỳ chỉnh khi thật cần.',
        'Làm cả 37 và chuyển dữ liệu bẩn đều đẩy rủi ro sang sau ngày chạy.',
        'Chỉ số tốt đo ngày công, kiểm thử người dùng và chất lượng dữ liệu.'
      ],
      sample: 'Phạm vi: cấu hình 22 yêu cầu, demo tuần sau; hội thảo 9 thay đổi quy trình, làm 6 tuỳ chỉnh; người dùng chính và chuẩn hoá 473 mã. Chỉ số: ngày công tuỳ chỉnh (không vượt 150) và tỷ lệ mã hàng đạt chuẩn (100% trước khi chuyển).',
      self: [
        'Có trong ngân sách không?',
        'Người dùng có tham gia không?',
        'Dữ liệu có sạch trước khi chuyển không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Tùng',
      guided: [
        'Trả lời thẳng: chốt phạm vi thế nào.',
        'Trả lời 2 ý kiến bằng số liệu và hợp đồng.',
        'Nêu chỉ số.'
      ],
      sample: 'Trong 37 yêu cầu, 22 có sẵn bằng cấu hình, 9 nên đổi quy trình, chỉ 6 cần tuỳ chỉnh (~72 ngày công trong 150). Làm đủ 37 tốn ~444 ngày công, gấp 3 ngân sách, cần phụ lục và lùi ngày chạy, và mỗi tuỳ chỉnh phải kiểm thử lại khi nâng cấp. Chuyển nguyên dữ liệu cũ thì 473 mã sai đơn vị tính làm tồn kho sai từ ngày đầu. Em đề xuất demo 22 yêu cầu tuần sau, hội thảo 9 thay đổi quy trình, kho cử người dùng chính; chốt trước 20/1. Em theo dõi ngày công tuỳ chỉnh và tỷ lệ mã hàng đạt chuẩn.',
      self: [
        'Bạn có nêu phân loại bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có hạn chốt không?'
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
        'Nếu là nhân viên kho NOVA Home, điều gì giúp bạn chịu đổi cách làm?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('all37')) notes.push('Làm cả 37 tốn ~444 ngày công, gấp 3 ngân sách 150.');
    if (has('copyexcel')) notes.push('9 yêu cầu là thói quen từ Excel; nên đổi quy trình thay vì sao chép.');
    if (has('migrateasis')) notes.push('473 mã sai đơn vị tính sẽ làm tồn kho sai ngay từ ngày đầu.');
    if (has('noconsult')) notes.push('Thiếu người dùng chính thì không ai kiểm thử và duyệt cấu hình.');
    if (!has('realgap') && !has('standard')) notes.push('Kiểm tra lại phân loại: 22 cấu hình chuẩn, chỉ 6 tuỳ chỉnh thật.');
    if (p.post.channel === 'devs') notes.push('Chưa chốt phạm vi thì chưa giao lập trình.');
    if (p.post.channel === 'allusers') notes.push('Chị Hoa là người chốt phạm vi.');
    if (p.post.channel === 'sales') notes.push('Việc cần làm là chốt phạm vi với khách, không phải báo giá thêm.');
    if (p.post.quote === 'otherconfig') notes.push('Tài liệu của khách hàng khác là bảo mật.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/20\/1|chốt|hạn/.test(text)) notes.push('Email chưa nêu việc cần chốt và hạn.');
    if (!/ngày công|22|6 tuỳ|6 tùy/.test(text)) notes.push('Email chưa nêu phân loại yêu cầu và ngày công.');
    if (p.plan.channels.includes('buildall')) notes.push('Làm cả 37 vượt ngân sách và phải lùi ngày chạy.');
    if (p.plan.channels.includes('moveasis')) notes.push('Dữ liệu bẩn sau khi chạy khó sửa hơn nhiều.');
    if (p.plan.kpis.every(k => ['screens', 'docs'].includes(k))) notes.push('Số màn hình và số trang tài liệu không đo được dự án có sẵn sàng không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích 37 yêu cầu tuỳ chỉnh ERP mua hàng và kho: 22 dùng cấu hình chuẩn, 9 đổi quy trình, 6 tuỳ chỉnh (~72 thay vì ~444 ngày công); phát hiện 473 mã hàng sai đơn vị tính trước khi chuyển dữ liệu (dự án mô phỏng VAOVIEC.).'
};
