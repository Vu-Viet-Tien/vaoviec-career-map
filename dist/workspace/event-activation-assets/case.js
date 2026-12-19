// MISSION_077 · Event & Brand Activation Executive tại NOVA Foods.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Sự kiện, đối tác và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_077',
  role: 'Event & Brand Activation Executive',
  roleVi: 'Chuyên viên Sự kiện và kích hoạt thương hiệu',
  company: 'NOVA Foods',
  manager: 'Chị Trang · Trưởng phòng Marketing',
  managerShort: 'chị Trang',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'eventhub',
    slug: 'event-brand-activation',
    storageKey: 'vaoviec-workspace-mission-077-v1',
    caseName: 'NOVA Foods · Kế hoạch dùng thử sản phẩm mùa Tết 400 triệu',
    topic: 'sự kiện và kích hoạt thương hiệu',
    tabs: { brief: 'Yêu cầu từ chị Trang', data: 'Kết quả mùa trước, an toàn & quy định', evp: 'Phát hiện chính', post: 'Email đơn vị tổ chức', plan: 'Phân bổ & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả các hoạt động mùa trước, báo cáo sự cố và quy định. Kích hoạt thương hiệu tốt đo kết quả bằng đơn mua chứ không chỉ lượt ghé, giữ an toàn cho người tham gia, và chỉ thu dữ liệu khi người dùng đồng ý.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất cho kế hoạch mùa này và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Dùng thử ở trường 187.500đ/đơn, lễ hội 1,67 triệu/đơn…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Marketing, NOVA Foods', quoteSource: 'files', lead: 'Viết email gửi chị Phương, Giám đốc đơn vị tổ chức sự kiện. Câu đầu nêu việc chị cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Brief Tết: 10 buổi ở trường, phương án an toàn và form có ô đồng ý', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, phân bổ, yêu cầu an toàn, form đăng ký, xin phép, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Phân bổ', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cho kế hoạch mùa này và đúng 2 chỉ số theo dõi.', channelLegend: 'Phân bổ', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: chi phí mỗi đơn dưới 200.000đ, 0 sự cố an toàn', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Foods là công ty đồ uống giả lập, ra mắt dòng trà mới cho dịp Tết.',
    'Ngân sách dùng thử sản phẩm (sampling) mùa này 400 triệu, chạy 1/12–15/1.',
    'Bạn là chuyên viên sự kiện mới. Chị Trang giao bạn rút kinh nghiệm mùa trước và lên kế hoạch.'
  ],
  roleIntro: [
    'Chuyên viên Sự kiện và kích hoạt thương hiệu (Brand Activation) tổ chức hoạt động gặp người dùng trực tiếp: dùng thử, booth, roadshow, sự kiện ra mắt, và làm việc với đơn vị tổ chức, địa điểm, giấy phép.',
    'Khi chọn sự kiện, phản xạ là "chọn chỗ đông nhất cho nổi". Nghề này đo người tham gia có mua không, giữ an toàn, và làm đúng thủ tục.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho đơn vị tổ chức, chọn phân bổ và 2 chỉ số, rồi trả lời chị Trang.'
  ],
  brief: {
    from: 'Chị Trang',
    subject: 'Kế hoạch dùng thử mùa Tết',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho chị Phương bên đơn vị tổ chức; (3) chọn phân bổ và 2 chỉ số.',
      'Lưu ý: có bạn muốn "dồn 300 triệu cho lễ hội âm nhạc cho nổi". Kinh doanh muốn "dùng 4.200 số điện thoại năm ngoái gửi tin khuyến mãi".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'results',
      title: 'Kết quả mùa trước',
      meta: 'Đơn mua trong 14 ngày sau khi nhận mã',
      head: ['Hoạt động', 'Chi', 'Quét mã', 'Đơn mua', 'Chi phí mỗi đơn'],
      rows: [
        ['Dùng thử ở trường đại học (6 buổi)', '120 triệu', '2.100', '640', '~187.500đ'],
        ['Dùng thử ở siêu thị cuối tuần', '80 triệu', '900', '480', '~167.000đ'],
        ['Booth lễ hội âm nhạc (1 ngày)', '250 triệu', '1.200', '150', '~1,67 triệu']
      ]
    },
    {
      id: 'incident',
      title: 'Báo cáo sự cố',
      meta: 'Lễ hội âm nhạc mùa trước',
      facts: [
        'Booth quá đông, không giới hạn số người cùng lúc; 2 người ngất vì nóng.',
        'Không có lối thoát riêng, không có điểm y tế gần booth.'
      ]
    },
    {
      id: 'data',
      title: 'Dữ liệu và thủ tục',
      meta: 'Ghi chú của bạn',
      facts: [
        'Form quét mã mùa trước thu 4.200 số điện thoại nhưng không có ô đồng ý nhận tin quảng cáo.',
        'Phát mẫu trong trường đại học phải đăng ký với trường trước 15 ngày.',
        'Quy định giả lập: chỉ gửi tin quảng cáo cho người đã đồng ý; sự kiện đông người phải có phương án an toàn.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch mùa này',
      facts: [
        'Hôm nay 1/11. Hoạt động chạy 1/12–15/1.',
        'Đơn vị tổ chức cần brief trước 8/11 để kịp xin phép trường và đặt địa điểm.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi đơn vị tổ chức', 'Không gửi'],
      quotes: [
        { id: 'brief', name: 'Brief: lịch, ngân sách theo hạng mục, yêu cầu an toàn, mẫu form có ô đồng ý', role: 'Tài liệu sự kiện', text: 'Không có dữ liệu cá nhân.', consent: true },
        { id: 'phonelist', name: 'Danh sách 4.200 số điện thoại thu mùa trước', role: 'Dữ liệu cá nhân', text: 'Không có đồng ý nhận tin; đơn vị tổ chức không cần.', consent: false }
      ],
      note: 'Không chia sẻ dữ liệu cá nhân thu khi chưa có đồng ý.'
    }
  ],
  pillars: [
    { id: 'cpo', label: 'Dùng thử ở trường, siêu thị rẻ hơn lễ hội rất nhiều', meta: '~187.500đ và ~167.000đ so với ~1,67 triệu mỗi đơn' },
    { id: 'safety', label: 'Lễ hội mùa trước có sự cố an toàn', meta: '2 người ngất, không giới hạn người, không lối thoát' },
    { id: 'consent', label: 'Số điện thoại thu mà không có đồng ý', meta: '4.200 số, không có ô đồng ý' },
    { id: 'permit', label: 'Phát mẫu ở trường cần xin phép sớm', meta: 'Trước 15 ngày, brief trước 8/11' },
    { id: 'festival300', label: 'Dồn 300 triệu cho lễ hội cho nổi', meta: 'Đông người' },
    { id: 'nolimit', label: 'Không giới hạn người tham gia cho đông vui', meta: 'Càng đông càng tốt' },
    { id: 'usephones', label: 'Gửi tin khuyến mãi cho 4.200 số năm ngoái', meta: 'Có sẵn dữ liệu' },
    { id: 'skippermit', label: 'Phát mẫu ở trường không xin phép cho kịp', meta: 'Nhanh' }
  ],
  postChannels: [
    ['phuong', 'Chị Phương · Giám đốc đơn vị tổ chức sự kiện, đồng gửi chị Trang'],
    ['students', 'Nhóm sinh viên các trường trên mạng xã hội'],
    ['festivalorg', 'Ban tổ chức lễ hội, kèm danh sách số điện thoại'],
    ['allsales', 'Toàn bộ phòng Kinh doanh']
  ],
  planChannels: [
    ['shift', 'Trường đại học 200 triệu (10 buổi), siêu thị 120 triệu, lễ hội 80 triệu chỉ khi có đủ phương án an toàn'],
    ['safetyplan', 'Giới hạn 150 người cùng lúc ở booth, lối thoát riêng, nước, điểm y tế'],
    ['consentform', 'Form có ô đồng ý nhận tin riêng, không đánh dấu sẵn; xin phép trường trước 15 ngày'],
    ['allfest', 'Dồn 300 triệu cho lễ hội âm nhạc'],
    ['smsall', 'Gửi tin khuyến mãi Tết cho 4.200 số năm ngoái']
  ],
  kpis: [
    ['cpo', 'Chi phí mỗi đơn mua sau hoạt động'],
    ['scan', 'Tỷ lệ người nhận mẫu quét mã'],
    ['incidents', 'Số sự cố an toàn'],
    ['visits', 'Tổng lượt ghé booth (ước tính)'],
    ['photos', 'Số ảnh check-in']
  ],
  event: {
    id: 'E77-tin-nhan',
    at: '15:20',
    from: 'Chị Trang',
    subject: 'Kinh doanh nhắn',
    body: [
      'Em ơi, anh Khoa bên Kinh doanh nhắn: "Có 4.200 số điện thoại năm ngoái rồi, gửi tin khuyến mãi Tết luôn đi."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Khoa thế nào?',
    hint: 'Gợi ý: số này thu khi không có ô đồng ý nên không gửi tin quảng cáo; mùa này form có ô đồng ý riêng; người đồng ý mới nhận tin.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch dùng thử mùa Tết',
    question: 'Nên phân bổ 400 triệu thế nào và chuẩn bị gì? Em trả lời thế nào với ý kiến "dồn 300 triệu cho lễ hội" và "gửi tin cho 4.200 số"?',
    hint: 'Nêu chi phí mỗi đơn, sự cố an toàn, đồng ý dữ liệu, giấy phép, phân bổ, chỉ số.'
  },
  stages: [['research', 'Rút kinh nghiệm'], ['create', 'Phát hiện & email'], ['handoff', 'Phân bổ & bàn giao']],
  assistant: {
    research: {
      title: 'Rút kinh nghiệm mùa trước',
      guided: [
        'Tính chi phí mỗi đơn của từng hoạt động.',
        'Có sự cố nào cần tránh?',
        'Dữ liệu thu được có dùng hợp lệ không, cần thủ tục gì?'
      ],
      sample: 'Ghi chú mẫu — Trường: 120 triệu, 640 đơn, ~187.500đ/đơn. Siêu thị: 80 triệu, 480 đơn, ~167.000đ. Lễ hội: 250 triệu, 150 đơn, ~1,67 triệu. Lễ hội: 2 người ngất, không giới hạn người, không lối thoát. 4.200 số điện thoại không có đồng ý. Trường cần xin phép trước 15 ngày; brief trước 8/11.',
      self: [
        'Hoạt động nào ra đơn rẻ nhất?',
        'Có rủi ro an toàn nào?',
        'Dữ liệu đã thu dùng được không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có chi phí mỗi đơn, không chỉ lượt ghé.',
        'Lễ hội đắt gấp gần 9–10 lần mỗi đơn và có sự cố an toàn.',
        'Số điện thoại không có đồng ý không dùng để gửi quảng cáo.'
      ],
      sample: 'Ví dụ cho phát hiện "an toàn" — Số liệu: booth lễ hội mùa trước không giới hạn người cùng lúc, không có lối thoát riêng hay điểm y tế; 2 người ngất vì nóng.',
      self: [
        'Phát hiện có số không?',
        'Có tính tới an toàn và dữ liệu không?',
        'Có giúp phân bổ ngân sách không?'
      ]
    },
    post: {
      title: 'Viết email đơn vị tổ chức',
      guided: [
        'Gửi chị Phương, đồng gửi chị Trang. Câu đầu: việc chị cần làm và hạn 8/11.',
        'Nêu phân bổ, yêu cầu an toàn, form có ô đồng ý, lịch xin phép trường.',
        'Chỉ đính kèm brief. Không gửi danh sách số điện thoại.'
      ],
      sample: 'Tiêu đề: Brief Tết: 10 buổi ở trường, phương án an toàn và form có ô đồng ý, cần trước 8/11. Nội dung: Chị Phương ơi, chị gửi giúp em lịch 10 buổi ở trường đại học và 8 cuối tuần ở siêu thị trước 8/11 để kịp xin phép trường trước 15 ngày. Mùa trước dùng thử ở trường và siêu thị ra đơn khoảng 167.000–187.500đ, lễ hội khoảng 1,67 triệu, nên mùa này lễ hội chỉ 80 triệu nếu có đủ phương án an toàn: tối đa 150 người cùng lúc, lối thoát riêng, nước, điểm y tế. Form quét mã cần ô đồng ý nhận tin riêng, không đánh dấu sẵn. Em gửi kèm brief.',
      self: [
        'Chị Phương đọc câu đầu có biết phải làm gì không?',
        'Yêu cầu an toàn có cụ thể không?',
        'Có gửi dữ liệu cá nhân không?'
      ]
    },
    plan: {
      title: 'Phân bổ và chỉ số',
      guided: [
        'Phân bổ tốt dồn vào hoạt động ra đơn rẻ, giữ lễ hội nhỏ và an toàn.',
        'Dồn cho lễ hội và gửi tin không đồng ý đều sai.',
        'Chỉ số tốt đo đơn mua và an toàn, không chỉ lượt ghé.'
      ],
      sample: 'Phân bổ: trường 200 triệu, siêu thị 120 triệu, lễ hội 80 triệu có phương án an toàn; giới hạn 150 người, lối thoát, y tế; form có ô đồng ý, xin phép trường sớm. Chỉ số: chi phí mỗi đơn (dưới 200.000đ) và số sự cố an toàn (0).',
      self: [
        'Tổng có đúng 400 triệu không?',
        'Có an toàn cho người tham gia không?',
        'Chỉ số có đo đơn mua không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Trang',
      guided: [
        'Trả lời thẳng: phân bổ thế nào, chuẩn bị gì.',
        'Trả lời 2 ý kiến bằng số liệu và quy định.',
        'Nêu chỉ số.'
      ],
      sample: 'Mùa trước, dùng thử ở trường và siêu thị ra đơn khoảng 167.000–187.500đ, lễ hội khoảng 1,67 triệu, đắt gần 10 lần, và có 2 người ngất vì booth quá đông. Dồn 300 triệu cho lễ hội là chi nhiều nhất cho kênh ra đơn đắt nhất. 4.200 số điện thoại thu khi không có ô đồng ý, nên không được gửi tin quảng cáo. Em đề xuất trường 200 triệu, siêu thị 120 triệu, lễ hội 80 triệu kèm phương án an toàn; form có ô đồng ý; brief cho đơn vị tổ chức trước 8/11. Em theo dõi chi phí mỗi đơn và số sự cố an toàn.',
      self: [
        'Bạn có nêu chi phí mỗi đơn không?',
        'Có trả lời 2 ý kiến không?',
        'Có tính tới an toàn không?'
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
        'Nếu là sinh viên quét mã nhận mẫu, bạn có muốn bị nhắn tin quảng cáo mà không được hỏi không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('festival300')) notes.push('Lễ hội ~1,67 triệu mỗi đơn, đắt gần 10 lần dùng thử ở trường và siêu thị.');
    if (has('nolimit')) notes.push('Mùa trước 2 người ngất vì booth quá đông; phải giới hạn người.');
    if (has('usephones')) notes.push('4.200 số thu khi không có ô đồng ý; không gửi tin quảng cáo.');
    if (has('skippermit')) notes.push('Phát mẫu ở trường phải xin phép trước 15 ngày.');
    if (!has('cpo')) notes.push('Kiểm tra lại chi phí mỗi đơn của từng hoạt động.');
    if (p.post.channel === 'students') notes.push('Kế hoạch chưa có lịch, giấy phép thì chưa đăng cho sinh viên.');
    if (p.post.channel === 'festivalorg') notes.push('Không gửi danh sách số điện thoại cho bên thứ ba.');
    if (p.post.channel === 'allsales') notes.push('Đơn vị tổ chức cần brief để chuẩn bị.');
    if (p.post.quote === 'phonelist') notes.push('Danh sách số điện thoại không có đồng ý không chia sẻ.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/8\/11|hạn|15 ngày/.test(text)) notes.push('Email chưa nêu hạn hoặc lịch xin phép.');
    if (!/an toàn|lối thoát|150 người/.test(text)) notes.push('Email chưa nêu yêu cầu an toàn.');
    if (p.plan.channels.includes('allfest')) notes.push('300 triệu cho lễ hội là kênh ra đơn đắt nhất.');
    if (p.plan.channels.includes('smsall')) notes.push('Gửi tin cho người chưa đồng ý trái quy định.');
    if (p.plan.kpis.every(k => ['visits', 'photos'].includes(k))) notes.push('Lượt ghé và ảnh check-in không đo được đơn mua.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Lập kế hoạch dùng thử sản phẩm 400 triệu dựa trên chi phí mỗi đơn mùa trước (~167.000–187.500đ so với ~1,67 triệu ở lễ hội), bổ sung phương án an toàn sau sự cố đông người và form có ô đồng ý nhận tin (dự án mô phỏng VAOVIEC.).'
};
