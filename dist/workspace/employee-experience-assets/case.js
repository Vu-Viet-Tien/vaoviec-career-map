// MISSION_073 · Employee Experience & Engagement Specialist tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khảo sát, ý kiến và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_073',
  role: 'Employee Experience Specialist',
  roleVi: 'Chuyên viên Trải nghiệm và gắn kết nhân viên',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'pulse',
    slug: 'employee-experience-engagement',
    storageKey: 'vaoviec-workspace-mission-073-v1',
    caseName: 'NOVA Commerce · Kết quả khảo sát gắn kết và đề xuất team building 800 triệu',
    topic: 'trải nghiệm và gắn kết nhân viên',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Kết quả khảo sát, ý kiến & quy định', evp: 'Phát hiện chính', post: 'Email Giám đốc Vận hành', plan: 'Hành động & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả khảo sát theo nhóm, chủ đề ý kiến và quy định ẩn danh. Chuyên viên trải nghiệm nhân viên tốt tìm nhóm và câu hỏi thấp nhất, chọn hành động nhắm đúng chỗ, và giữ lời hứa ẩn danh.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Cửa hàng 54%, văn phòng 78%…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Nhân sự, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi anh Tuấn, Giám đốc Vận hành (phụ trách cửa hàng và kho). Câu đầu nêu việc anh cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Gắn kết ở cửa hàng thấp nhất, đề xuất 2 việc thay cho team building', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, kết quả theo nhóm, nguyên nhân, đề xuất, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Hành động', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 hành động và đúng 2 chỉ số theo dõi.', channelLegend: 'Hành động', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: "được ghi nhận" từ 41% lên 55% sau 2 quý', error: 'Chọn ít nhất 1 hành động và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, 620 nhân viên ở cửa hàng, kho và văn phòng.',
    'Khảo sát gắn kết năm nay có 520 người trả lời (84%). Tổng giám đốc đề xuất "tổ chức team building 800 triệu cho cả công ty".',
    'Bạn là chuyên viên trải nghiệm nhân viên mới. Chị Hạnh giao bạn phân tích kết quả và đề xuất hành động.'
  ],
  roleIntro: [
    'Chuyên viên Trải nghiệm và gắn kết nhân viên (Employee Experience) đo trải nghiệm của nhân viên qua khảo sát, phỏng vấn, và cùng quản lý cải thiện những điểm chạm hằng ngày.',
    'Khi điểm gắn kết thấp, phản xạ là "tổ chức sự kiện cho vui". Nghề này tìm nhóm và câu hỏi thấp nhất, sửa trải nghiệm hằng ngày, và giữ ẩn danh để lần sau nhân viên vẫn nói thật.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho Giám đốc Vận hành, chọn hành động và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Kết quả khảo sát gắn kết',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho anh Tuấn bên Vận hành; (3) chọn hành động và 2 chỉ số.',
      'Lưu ý: Tổng giám đốc muốn "team building 800 triệu". Có quản lý muốn "xem ý kiến gốc để biết ai đang kêu".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'scores',
      title: 'Điểm gắn kết theo nhóm',
      meta: '520/620 người trả lời, chung 62%',
      head: ['Nhóm', 'Gắn kết', '"Tôi được quản lý ghi nhận"', '"Lịch làm việc cho phép nghỉ ngơi"'],
      rows: [
        ['Cửa hàng', '54%', '36%', '38%'],
        ['Kho', '58%', '40%', '47%'],
        ['Văn phòng', '78%', '61%', '72%'],
        ['Toàn công ty', '62%', '41%', '48%']
      ]
    },
    {
      id: 'comments',
      title: 'Chủ đề trong 312 ý kiến viết',
      meta: 'Đã gom nhóm, không kèm tên',
      facts: [
        '46% nhắc tới quản lý trực tiếp không phản hồi, không ghi nhận.',
        '31% nhắc tới lịch ca đổi sát ngày, khó xin nghỉ.',
        '3% nhắc tới hoạt động tập thể.'
      ]
    },
    {
      id: 'history',
      title: 'Năm ngoái',
      meta: 'Hồ sơ phòng Nhân sự',
      facts: [
        'Team building 750 triệu. Điểm gắn kết 3 tháng sau: 61% lên 62%.',
        'Nhân viên được hứa nhận kết quả khảo sát và việc sẽ làm trong tháng 3, nhưng năm ngoái không ai được báo lại.'
      ]
    },
    {
      id: 'rules',
      title: 'Quy định khảo sát và thời gian',
      meta: 'Quy định giả lập',
      facts: [
        'Khảo sát ẩn danh. Không báo cáo riêng nhóm dưới 5 người trả lời (7 cửa hàng thuộc diện này).',
        'Không dùng điểm khảo sát để thưởng phạt quản lý trực tiếp.',
        'Hôm nay 10/3. Họp ban giám đốc 14/3.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Giám đốc Vận hành', 'Không gửi'],
      quotes: [
        { id: 'summary', name: 'Báo cáo theo nhóm từ 5 người trở lên và chủ đề ý kiến', role: 'Báo cáo ẩn danh', text: 'Không có tên, không có ý kiến gốc.', consent: true },
        { id: 'raw', name: 'File ý kiến gốc kèm cửa hàng và ca làm', role: 'Có thể lộ danh tính', text: 'Ghép cửa hàng và ca có thể đoán ra người viết.', consent: false }
      ],
      note: 'Giữ lời hứa ẩn danh với nhân viên.'
    }
  ],
  pillars: [
    { id: 'stores', label: 'Cửa hàng gắn kết thấp nhất', meta: '54% so với văn phòng 78%' },
    { id: 'recognition', label: 'Nhân viên không được quản lý ghi nhận', meta: '41% đồng ý; 46% ý kiến nhắc tới quản lý' },
    { id: 'rest', label: 'Lịch ca khó nghỉ ngơi ở cửa hàng', meta: '38% đồng ý; 31% ý kiến nhắc tới lịch ca' },
    { id: 'lastyear', label: 'Team building năm ngoái không đổi điểm', meta: '750 triệu, 61% lên 62%' },
    { id: 'teambuilding', label: 'Tổ chức team building 800 triệu', meta: 'Tổng giám đốc đề xuất' },
    { id: 'average', label: 'Báo điểm chung 62% là đủ', meta: 'Gọn' },
    { id: 'reveal', label: 'Cho quản lý xem ý kiến gốc', meta: 'Biết ai kêu để xử lý' },
    { id: 'rewardscore', label: 'Thưởng quản lý có điểm khảo sát cao', meta: 'Tạo động lực' }
  ],
  postChannels: [
    ['tuan', 'Anh Tuấn · Giám đốc Vận hành, đồng gửi chị Hạnh'],
    ['allstaff', 'Email toàn công ty kèm điểm từng cửa hàng'],
    ['storemgrs', 'Quản lý cửa hàng, kèm ý kiến gốc'],
    ['eventco', 'Công ty tổ chức team building']
  ],
  planChannels: [
    ['oneonone', 'Quản lý cửa hàng gặp 1–1 với nhân viên mỗi 2 tuần, có hướng dẫn cách ghi nhận'],
    ['schedule', 'Chốt lịch ca trước 2 tuần, mỗi người ít nhất 1 ngày nghỉ cố định mỗi tuần'],
    ['closeloop', 'Báo lại kết quả và việc sẽ làm cho toàn bộ nhân viên trong tháng 3; khảo sát nhanh mỗi quý'],
    ['tb800', 'Tổ chức team building 800 triệu'],
    ['rawshare', 'Gửi ý kiến gốc cho quản lý cửa hàng']
  ],
  kpis: [
    ['recog', 'Tỷ lệ đồng ý "Tôi được quản lý ghi nhận" ở cửa hàng'],
    ['storeeng', 'Điểm gắn kết ở cửa hàng'],
    ['oneonone', 'Tỷ lệ nhân viên có buổi 1–1 trong tháng'],
    ['events', 'Số sự kiện đã tổ chức'],
    ['likes', 'Số lượt thích bài đăng nội bộ']
  ],
  event: {
    id: 'E73-y-kien-goc',
    at: '15:20',
    from: 'Chị Hạnh',
    subject: 'Anh Tuấn nhắn',
    body: [
      'Em ơi, anh Tuấn nhắn: "Gửi anh ý kiến gốc của cửa hàng Quận 7 để anh biết ai đang kêu."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Tuấn thế nào?',
    hint: 'Gợi ý: khảo sát đã hứa ẩn danh; nhóm dưới 5 người không báo cáo riêng; anh nhận chủ đề và việc cần làm; nếu lộ, lần sau không ai nói thật.',
    min: 60
  },
  handoff: {
    subject: 'Kết quả khảo sát gắn kết',
    question: 'Gắn kết thấp ở đâu, vì sao, và nên làm gì? Em trả lời thế nào với ý kiến "team building 800 triệu" và "cho quản lý xem ý kiến gốc"?',
    hint: 'Nêu phát hiện bằng số, nguyên nhân, kết quả năm ngoái, quy định ẩn danh, hành động, chỉ số.'
  },
  stages: [['research', 'Phân tích'], ['create', 'Phát hiện & email'], ['handoff', 'Hành động & bàn giao']],
  assistant: {
    research: {
      title: 'Phân tích khảo sát',
      guided: [
        'Chia điểm chung theo nhóm: nhóm nào thấp nhất?',
        'Câu hỏi nào thấp nhất, và ý kiến viết nói gì?',
        'Năm ngoái đã làm gì, kết quả ra sao?'
      ],
      sample: 'Ghi chú mẫu — Chung 62%; cửa hàng 54%, kho 58%, văn phòng 78%. "Được ghi nhận" 41% (cửa hàng 36%); "lịch cho phép nghỉ ngơi" cửa hàng 38%. Ý kiến: 46% về quản lý, 31% về lịch ca, 3% về hoạt động tập thể. Team building 750 triệu năm ngoái: 61% lên 62%. 7 cửa hàng dưới 5 người trả lời. Họp 14/3.',
      self: [
        'Con số chung có che nhóm nào không?',
        'Nhân viên đang thật sự kêu về điều gì?',
        'Việc năm ngoái có hiệu quả không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và so sánh, ví dụ "cửa hàng 54%, văn phòng 78%".',
        'Chỉ 3% ý kiến nhắc tới hoạt động tập thể; 750 triệu năm ngoái chỉ thêm 1 điểm.',
        'Ý kiến gốc kèm cửa hàng và ca có thể lộ người viết.'
      ],
      sample: 'Ví dụ cho phát hiện "ghi nhận" — Số liệu: chỉ 41% đồng ý "Tôi được quản lý ghi nhận" (cửa hàng 36%), và 46% trong 312 ý kiến viết nhắc tới quản lý trực tiếp không phản hồi.',
      self: [
        'Phát hiện có số không?',
        'Có chỉ ra nguyên nhân không?',
        'Có giữ ẩn danh không?'
      ]
    },
    post: {
      title: 'Viết email Giám đốc Vận hành',
      guided: [
        'Gửi anh Tuấn, đồng gửi chị Hạnh. Câu đầu: việc anh cần làm và hạn.',
        'Nêu kết quả theo nhóm, nguyên nhân, đề xuất cụ thể cho cửa hàng.',
        'Chỉ đính kèm báo cáo theo nhóm. Không gửi ý kiến gốc.'
      ],
      sample: 'Tiêu đề: Gắn kết ở cửa hàng thấp nhất, cần anh duyệt 2 việc trước họp 14/3. Nội dung: Anh Tuấn ơi, anh duyệt giúp em 2 việc cho cửa hàng trước họp 14/3. Gắn kết ở cửa hàng 54%, văn phòng 78%. Chỉ 36% nhân viên cửa hàng thấy được quản lý ghi nhận và 38% thấy lịch ca cho phép nghỉ ngơi; ý kiến viết cũng xoay quanh quản lý (46%) và lịch ca (31%). Em đề xuất quản lý cửa hàng gặp 1–1 mỗi 2 tuần và chốt lịch ca trước 2 tuần. Em gửi kèm báo cáo theo nhóm, không có ý kiến gốc.',
      self: [
        'Anh Tuấn đọc câu đầu có biết phải làm gì không?',
        'Đề xuất có nhắm đúng cửa hàng không?',
        'Có lộ người viết ý kiến không?'
      ]
    },
    plan: {
      title: 'Hành động và chỉ số',
      guided: [
        'Hành động tốt sửa trải nghiệm hằng ngày: quản lý và lịch ca; báo lại cho nhân viên.',
        'Team building và chia sẻ ý kiến gốc đều không nhắm đúng nguyên nhân.',
        'Chỉ số tốt đo đúng câu hỏi thấp và việc quản lý có làm không.'
      ],
      sample: 'Hành động: 1–1 mỗi 2 tuần; chốt lịch ca trước 2 tuần, 1 ngày nghỉ cố định; báo lại kết quả trong tháng 3, khảo sát nhanh mỗi quý. Chỉ số: tỷ lệ "được ghi nhận" ở cửa hàng (36% lên 50%) và tỷ lệ nhân viên có 1–1 trong tháng.',
      self: [
        'Hành động có nhắm đúng nhóm thấp không?',
        'Nhân viên có được báo lại không?',
        'Chỉ số có đo được thay đổi không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: thấp ở đâu, vì sao, làm gì.',
        'Trả lời 2 ý kiến bằng số liệu và quy định.',
        'Nêu chỉ số.'
      ],
      sample: 'Gắn kết thấp nhất ở cửa hàng: 54%, so với văn phòng 78%. Nguyên nhân chính là quản lý ít ghi nhận (36% ở cửa hàng; 46% ý kiến) và lịch ca khó nghỉ (38%; 31% ý kiến); chỉ 3% ý kiến nói về hoạt động tập thể. Năm ngoái 750 triệu team building chỉ đưa điểm từ 61% lên 62%, nên 800 triệu năm nay khó khác. Ý kiến gốc không gửi vì đã hứa ẩn danh, và lộ một lần thì lần sau không ai nói thật. Em đề xuất 1–1 mỗi 2 tuần, chốt lịch ca trước 2 tuần, và báo lại cho nhân viên trong tháng 3. Em theo dõi tỷ lệ "được ghi nhận" ở cửa hàng và tỷ lệ có 1–1.',
      self: [
        'Bạn có nêu phát hiện bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có giữ ẩn danh không?'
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
        'Nếu ý kiến của bạn bị gửi cho quản lý, năm sau bạn có viết thật không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('teambuilding')) notes.push('Team building 750 triệu năm ngoái chỉ đưa điểm từ 61% lên 62%; 3% ý kiến nói về hoạt động tập thể.');
    if (has('average')) notes.push('Điểm chung 62% che mất cửa hàng 54%.');
    if (has('reveal')) notes.push('Khảo sát đã hứa ẩn danh; ý kiến gốc kèm cửa hàng và ca có thể lộ người viết.');
    if (has('rewardscore')) notes.push('Quy định không dùng điểm khảo sát để thưởng phạt quản lý; dễ dẫn tới ép nhân viên chấm cao.');
    if (!has('stores')) notes.push('Kiểm tra lại theo nhóm: cửa hàng 54%, văn phòng 78%.');
    if (p.post.channel === 'allstaff') notes.push('Điểm từng cửa hàng có thể lộ nhóm nhỏ; báo lại theo nhóm từ 5 người.');
    if (p.post.channel === 'storemgrs') notes.push('Không gửi ý kiến gốc cho quản lý cửa hàng.');
    if (p.post.channel === 'eventco') notes.push('Team building không nhắm đúng nguyên nhân.');
    if (p.post.quote === 'raw') notes.push('File ý kiến gốc có thể lộ danh tính người viết.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/14\/3|duyệt|hạn/.test(text)) notes.push('Email chưa nêu việc cần duyệt và hạn.');
    if (!/cửa hàng|54%/.test(text)) notes.push('Email chưa chỉ ra nhóm thấp nhất.');
    if (p.plan.channels.includes('tb800')) notes.push('800 triệu cho team building khó thay đổi trải nghiệm hằng ngày.');
    if (p.plan.channels.includes('rawshare')) notes.push('Chia sẻ ý kiến gốc phá lời hứa ẩn danh.');
    if (p.plan.kpis.every(k => ['events', 'likes'].includes(k))) notes.push('Số sự kiện và lượt thích không đo được nhân viên có được ghi nhận hơn không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích khảo sát gắn kết 520 nhân viên: chỉ ra cửa hàng 54% so với văn phòng 78%, nguyên nhân là ghi nhận của quản lý và lịch ca; đề xuất 1–1 và chốt lịch ca thay cho team building 800 triệu, giữ ẩn danh (dự án mô phỏng VAOVIEC.).'
};
