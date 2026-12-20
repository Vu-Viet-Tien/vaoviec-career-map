// MISSION_070 · IT Project Coordinator tại NOVA Software.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Dự án, đối tác và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_070',
  role: 'IT Project Coordinator',
  roleVi: 'Điều phối dự án CNTT',
  company: 'NOVA Software',
  manager: 'Chị Vân · Quản lý dự án',
  managerShort: 'chị Vân',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'status',
    slug: 'it-project-coordinator',
    storageKey: 'vaoviec-workspace-mission-070-v1',
    caseName: 'NOVA Software · Dự án app bán hàng cho 120 cửa hàng có kịp ngày chạy?',
    topic: 'điều phối dự án CNTT',
    tabs: { brief: 'Yêu cầu từ chị Vân', data: 'Tiến độ, rủi ro & quy định', evp: 'Rủi ro chính', post: 'Email nhà tài trợ dự án', plan: 'Phương án & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc bảng tiến độ, đường găng, lịch nhân sự và quy định dự án. Điều phối dự án tốt nhìn đúng việc nào quyết định ngày chạy, báo trạng thái thật sớm, và đưa phương án thay vì chỉ báo tin xấu.',
    pick: { count: 3, summary: 'Rủi ro chính', lead: 'Chọn đúng 3 rủi ro quan trọng nhất cho ngày chạy và ghi số liệu cho từng rủi ro.', placeholder: 'Số liệu: ví dụ “Tích hợp thanh toán trễ 8 ngày, nằm trên đường găng…”', error: 'Chọn đúng 3 rủi ro và ghi số liệu tối thiểu {min} ký tự cho mỗi rủi ro.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Văn phòng dự án, NOVA Software', quoteSource: 'files', lead: 'Viết email báo cáo tình trạng gửi anh Hải, Giám đốc Vận hành, nhà tài trợ dự án. Câu đầu nêu trạng thái và quyết định anh cần đưa ra.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Dự án app bán hàng: trạng thái vàng, cần anh chọn phương án trước 9/1', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Trạng thái, rủi ro kèm số, phương án, quyết định cần, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Phương án', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc để giữ dự án đi đúng hướng và đúng 2 chỉ số theo dõi.', channelLegend: 'Phương án', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 lỗi nghiêm trọng còn mở trước ngày chạy', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Software là công ty phần mềm giả lập, đang làm app bán hàng tại quầy cho chuỗi 120 cửa hàng.',
    'Ngày chạy dự kiến 27/1. Bảng tiến độ có 46 việc: 31 xong, 9 đang làm, 6 trễ.',
    'Bạn là điều phối dự án mới. Chị Vân giao bạn rà rủi ro và chuẩn bị báo cáo cho nhà tài trợ dự án.'
  ],
  roleIntro: [
    'Điều phối dự án CNTT theo dõi tiến độ, rủi ro, lịch họp, tài liệu, và giữ mọi bên cùng nắm một bức tranh thật về dự án.',
    'Khi dự án có vấn đề, phản xạ là "báo xanh cho yên" hoặc "bỏ bớt kiểm thử cho kịp". Nghề này tìm đúng việc quyết định ngày chạy, báo sớm, và đưa phương án.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 rủi ro, viết email cho nhà tài trợ dự án, chọn phương án và 2 chỉ số, rồi trả lời chị Vân.'
  ],
  brief: {
    from: 'Chị Vân',
    subject: 'Báo cáo tình trạng dự án',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 rủi ro, có số; (2) viết email báo cáo cho anh Hải; (3) chọn phương án và 2 chỉ số.',
      'Lưu ý: có bạn nói "bỏ tuần kiểm thử cho kịp 27/1". Có bạn muốn "thêm 5 lập trình viên mới vào tuần cuối".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'schedule',
      title: 'Các việc quan trọng',
      meta: '46 việc: 31 xong, 9 đang làm, 6 trễ',
      head: ['Việc', 'Kế hoạch', 'Dự kiến mới', 'Trên đường găng?'],
      rows: [
        ['Tích hợp cổng thanh toán thẻ', 'Xong 10/1', 'Xong 18/1 (trễ 8 ngày)', 'Có'],
        ['Kiểm thử toàn luồng (2 tuần)', '13–24/1', '19–30/1', 'Có'],
        ['Đào tạo 120 cửa hàng (cần 2 tuần)', 'Chưa lên lịch', 'Chưa lên lịch', 'Có'],
        ['Báo cáo doanh thu cuối ngày', 'Xong 20/1', 'Xong 22/1', 'Không']
      ]
    },
    {
      id: 'people',
      title: 'Nhân sự và đối tác',
      meta: 'Lịch nhóm',
      facts: [
        '2 trên 5 lập trình viên đã được duyệt nghỉ phép 20–24/1, trùng tuần kiểm thử.',
        'Đối tác cổng thanh toán trễ vì chờ cấp môi trường thử; họ hẹn 18/1 nhưng chưa có cam kết bằng văn bản.',
        'Lập trình viên mới cần khoảng 2 tuần để làm quen mã nguồn.'
      ]
    },
    {
      id: 'option',
      title: 'Phương án có thể',
      meta: 'Ghi chú của bạn',
      facts: [
        'Nếu chờ thanh toán xong rồi kiểm thử đủ 2 tuần, ngày chạy lùi sang 4/2 (trễ 8 ngày).',
        'Có thể chạy thử 10 cửa hàng đúng 27/1 với máy quẹt thẻ cũ, chưa cần tích hợp mới; 110 cửa hàng còn lại chạy sau 2 tuần.',
        'Quy định dự án: không chạy chính thức khi còn lỗi nghiêm trọng mở; trạng thái báo cáo phải phản ánh đúng tiến độ.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch họp',
      facts: [
        'Hôm nay 6/1. Họp ban giám đốc 12/1.',
        'Anh Hải cần chọn phương án trước 9/1 để kịp báo cửa hàng và lên lịch đào tạo.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi nhà tài trợ', 'Không gửi'],
      quotes: [
        { id: 'status', name: 'Bảng tiến độ 46 việc, đường găng và danh sách rủi ro', role: 'Tài liệu dự án', text: 'Bản tóm tắt một trang và bảng chi tiết.', consent: true },
        { id: 'apikeys', name: 'File cấu hình có khoá truy cập cổng thanh toán thật', role: 'Thông tin bảo mật', text: 'Khoá truy cập không gửi qua email.', consent: false }
      ],
      note: 'Không gửi khoá truy cập, mật khẩu qua email.'
    }
  ],
  pillars: [
    { id: 'payment', label: 'Tích hợp thanh toán trễ, nằm trên đường găng', meta: 'Trễ 8 ngày, ngày chạy lùi sang 4/2' },
    { id: 'training', label: 'Đào tạo 120 cửa hàng chưa lên lịch', meta: 'Cần 2 tuần' },
    { id: 'leave', label: 'Thiếu người trong tuần kiểm thử', meta: '2/5 lập trình viên nghỉ 20–24/1' },
    { id: 'pilot', label: 'Có thể chạy thử 10 cửa hàng đúng 27/1', meta: 'Dùng máy quẹt thẻ cũ' },
    { id: 'green', label: 'Báo trạng thái xanh cho ban giám đốc yên tâm', meta: 'Còn 3 tuần' },
    { id: 'skiptest', label: 'Bỏ tuần kiểm thử cho kịp', meta: 'Kịp 27/1' },
    { id: 'add5', label: 'Thêm 5 lập trình viên mới vào tuần cuối', meta: 'Tăng tốc' },
    { id: 'allstores', label: 'Chạy cả 120 cửa hàng cùng ngày', meta: 'Một lần cho xong' }
  ],
  postChannels: [
    ['hai', 'Anh Hải · Giám đốc Vận hành, nhà tài trợ dự án, đồng gửi chị Vân'],
    ['stores', 'Toàn bộ 120 cửa hàng'],
    ['vendor', 'Đối tác cổng thanh toán, kèm file cấu hình'],
    ['devteam', 'Toàn bộ nhóm lập trình']
  ],
  planChannels: [
    ['pilot10', 'Chạy thử 10 cửa hàng đúng 27/1 với máy quẹt cũ; 110 cửa hàng còn lại sau 2 tuần'],
    ['payfix', 'Họp hằng ngày với đối tác thanh toán, xin cam kết 18/1 bằng văn bản, báo ngay nếu trễ thêm'],
    ['traincal', 'Lên lịch đào tạo theo đợt từ tuần sau; bố trí người thay cho 2 lập trình viên nghỉ'],
    ['skiptesting', 'Bỏ tuần kiểm thử để kịp 27/1'],
    ['addfive', 'Thêm 5 lập trình viên mới vào tuần cuối']
  ],
  kpis: [
    ['critical', 'Số ngày trễ của các việc trên đường găng'],
    ['defects', 'Số lỗi nghiêm trọng còn mở'],
    ['trained', 'Tỷ lệ cửa hàng đã đào tạo trước ngày chạy'],
    ['tasksdone', 'Số việc đã đóng'],
    ['meetings', 'Số cuộc họp dự án']
  ],
  event: {
    id: 'E70-bao-xanh',
    at: '15:20',
    from: 'Chị Vân',
    subject: 'Anh Hải nhắn',
    body: [
      'Em ơi, anh Hải nhắn: "Họp ban giám đốc 12/1 em cứ báo xanh, anh không muốn bị hỏi nhiều."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Hải thế nào?',
    hint: 'Gợi ý: quy định yêu cầu báo đúng tiến độ; báo sớm còn kịp chọn phương án; báo trạng thái vàng kèm phương án chạy thử 10 cửa hàng.',
    min: 60
  },
  handoff: {
    subject: 'Báo cáo tình trạng dự án',
    question: 'Dự án có kịp 27/1 không, rủi ro gì, nên làm gì? Em trả lời thế nào với ý kiến "bỏ tuần kiểm thử" và "thêm 5 lập trình viên"?',
    hint: 'Nêu rủi ro bằng số, đường găng, phương án, quy định, hạn quyết định, chỉ số.'
  },
  stages: [['research', 'Rà tiến độ'], ['create', 'Rủi ro & email'], ['handoff', 'Phương án & bàn giao']],
  assistant: {
    research: {
      title: 'Rà tiến độ',
      guided: [
        'Việc nào nằm trên đường găng, tức trễ là ngày chạy trễ theo?',
        'Có đủ người cho tuần kiểm thử không?',
        'Có cách nào vẫn ra được một phần vào 27/1 không?'
      ],
      sample: 'Ghi chú mẫu — Thanh toán xong 18/1 thay vì 10/1, trên đường găng; kiểm thử 2 tuần dời sang 19–30/1; ngày chạy lùi 4/2. Đào tạo 120 cửa hàng cần 2 tuần, chưa có lịch. 2/5 lập trình viên nghỉ 20–24/1. Người mới cần 2 tuần làm quen. Có thể chạy thử 10 cửa hàng 27/1 với máy quẹt cũ. Anh Hải chọn trước 9/1.',
      self: [
        'Việc nào quyết định ngày chạy?',
        'Đâu là rủi ro chưa ai để ý?',
        'Có phương án nào thay cho "trễ cả dự án" không?'
      ]
    },
    evp: {
      title: 'Chọn 3 rủi ro',
      guided: [
        'Rủi ro tốt có số ngày và cho biết ảnh hưởng tới ngày chạy.',
        'Bỏ kiểm thử trái quy định không chạy khi còn lỗi nghiêm trọng mở.',
        'Người mới cần 2 tuần làm quen, vào tuần cuối không kịp giúp.'
      ],
      sample: 'Ví dụ cho rủi ro "thanh toán" — Số liệu: tích hợp cổng thanh toán dự kiến xong 18/1 thay vì 10/1, trễ 8 ngày, nằm trên đường găng; nếu kiểm thử đủ 2 tuần, ngày chạy lùi sang 4/2.',
      self: [
        'Rủi ro có số ngày không?',
        'Có ảnh hưởng tới ngày chạy không?',
        'Có phương án đi kèm không?'
      ]
    },
    post: {
      title: 'Viết email nhà tài trợ',
      guided: [
        'Gửi anh Hải, đồng gửi chị Vân. Câu đầu: trạng thái thật và quyết định anh cần đưa ra trước 9/1.',
        'Nêu rủi ro kèm số, các phương án và hệ quả.',
        'Chỉ đính kèm bảng tiến độ. Không gửi khoá truy cập.'
      ],
      sample: 'Tiêu đề: App bán hàng: trạng thái vàng, cần anh chọn phương án trước 9/1. Nội dung: Anh Hải ơi, dự án đang ở trạng thái vàng và em cần anh chọn phương án trước 9/1. Tích hợp thanh toán trễ 8 ngày (xong 18/1), nằm trên đường găng; nếu kiểm thử đủ 2 tuần, ngày chạy cả 120 cửa hàng lùi sang 4/2. Đào tạo cửa hàng cần 2 tuần chưa có lịch, và 2/5 lập trình viên nghỉ trùng tuần kiểm thử. Em đề xuất chạy thử 10 cửa hàng đúng 27/1 với máy quẹt cũ, 110 cửa hàng còn lại sau 2 tuần. Em gửi kèm bảng tiến độ và danh sách rủi ro.',
      self: [
        'Anh Hải đọc câu đầu có biết trạng thái và việc cần quyết không?',
        'Có phương án không?',
        'Có gửi thông tin bảo mật không?'
      ]
    },
    plan: {
      title: 'Phương án và chỉ số',
      guided: [
        'Phương án tốt giữ được một phần ngày chạy, gỡ rủi ro trên đường găng, và lo đào tạo.',
        'Bỏ kiểm thử và thêm người mới vào tuần cuối đều làm rủi ro tăng.',
        'Chỉ số tốt đo đường găng, lỗi nghiêm trọng và độ sẵn sàng của cửa hàng.'
      ],
      sample: 'Phương án: chạy thử 10 cửa hàng 27/1; họp hằng ngày với đối tác thanh toán, xin cam kết bằng văn bản; lên lịch đào tạo, bố trí người thay. Chỉ số: số ngày trễ trên đường găng và số lỗi nghiêm trọng còn mở (0 trước ngày chạy).',
      self: [
        'Có gỡ rủi ro trên đường găng không?',
        'Cửa hàng có được đào tạo kịp không?',
        'Chỉ số có cho biết sẵn sàng chạy không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Vân',
      guided: [
        'Trả lời thẳng: có kịp không, rủi ro gì, làm gì.',
        'Trả lời 2 ý kiến bằng số liệu và quy định.',
        'Nêu chỉ số.'
      ],
      sample: 'Chạy cả 120 cửa hàng 27/1 là không kịp: thanh toán trễ 8 ngày trên đường găng, nếu kiểm thử đủ thì lùi sang 4/2; đào tạo 2 tuần chưa có lịch; 2/5 lập trình viên nghỉ tuần kiểm thử. Bỏ kiểm thử thì trái quy định không chạy khi còn lỗi nghiêm trọng, và lỗi thanh toán ở 120 cửa hàng rất khó xử lý. Thêm 5 người mới vào tuần cuối không kịp vì cần 2 tuần làm quen. Em đề xuất chạy thử 10 cửa hàng đúng 27/1 với máy quẹt cũ, còn lại sau 2 tuần; anh Hải cần chọn trước 9/1. Em theo dõi số ngày trễ trên đường găng và lỗi nghiêm trọng còn mở.',
      self: [
        'Bạn có nêu rủi ro bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có phương án và hạn quyết định không?'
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
        'Nếu là anh Hải, bạn muốn biết tin xấu hôm nay hay vào ngày 27/1?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('green')) notes.push('Quy định yêu cầu trạng thái phản ánh đúng tiến độ; báo sớm còn kịp chọn phương án.');
    if (has('skiptest')) notes.push('Không chạy chính thức khi còn lỗi nghiêm trọng mở.');
    if (has('add5')) notes.push('Người mới cần 2 tuần làm quen, vào tuần cuối không kịp giúp.');
    if (has('allstores')) notes.push('Chạy cả 120 cửa hàng cùng lúc khi thanh toán chưa kiểm thử là rủi ro lớn.');
    if (!has('payment')) notes.push('Kiểm tra lại đường găng: thanh toán trễ 8 ngày, ngày chạy lùi sang 4/2.');
    if (p.post.channel === 'stores') notes.push('Chưa có quyết định thì chưa báo cửa hàng.');
    if (p.post.channel === 'vendor') notes.push('Không gửi file cấu hình có khoá truy cập.');
    if (p.post.channel === 'devteam') notes.push('Anh Hải là người cần quyết định phương án.');
    if (p.post.quote === 'apikeys') notes.push('Khoá truy cập cổng thanh toán không gửi qua email.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/9\/1|quyết định|chọn|hạn/.test(text)) notes.push('Email chưa nêu quyết định cần đưa ra và hạn.');
    if (!/thanh toán|8 ngày|4\/2/.test(text)) notes.push('Email chưa nêu rủi ro trên đường găng.');
    if (p.plan.channels.includes('skiptesting')) notes.push('Bỏ kiểm thử trái quy định dự án.');
    if (p.plan.channels.includes('addfive')) notes.push('Thêm người mới vào tuần cuối làm chậm nhóm hiện tại.');
    if (p.plan.kpis.every(k => ['tasksdone', 'meetings'].includes(k))) notes.push('Số việc đã đóng và số cuộc họp không cho biết dự án có sẵn sàng chạy không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà tiến độ dự án app bán hàng cho 120 cửa hàng: chỉ ra tích hợp thanh toán trễ 8 ngày trên đường găng, đào tạo chưa có lịch, thiếu người tuần kiểm thử; báo trạng thái thật và đề xuất chạy thử 10 cửa hàng đúng hạn (dự án mô phỏng VAOVIEC.).'
};
