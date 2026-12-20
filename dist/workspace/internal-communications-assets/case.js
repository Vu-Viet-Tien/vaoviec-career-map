// MISSION_036 · Internal Communications Executive (Truyền thông nội bộ) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khảo sát, chính sách ca và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_036',
  role: 'Internal Communications Executive',
  roleVi: 'Chuyên viên Truyền thông nội bộ',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '16:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'bulletin',
    slug: 'internal-communications',
    storageKey: 'vaoviec-workspace-mission-036-v1',
    caseName: 'NOVA Commerce · Thông báo lịch ca kho mùa Tết giữa lúc có tin đồn',
    topic: 'truyền thông nội bộ',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Khảo sát, chính sách & kênh', evp: 'Nhận định', post: 'Thông báo', plan: 'Kênh & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc khảo sát nhanh, chính sách ca Tết đã duyệt, thói quen nhận tin của nhân viên kho và kết quả thông báo trước. Thông báo tốt là thông báo đến đúng người, qua kênh họ thật sự dùng.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho đợt thông báo và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “72% nhân viên kho không dùng email công ty; thông báo trước qua email chỉ 18% mở…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Thông báo', preview: 'email', sender: 'Phòng Nhân sự · NOVA Commerce', quoteSource: 'files', lead: 'Viết thông báo gửi nhân viên kho qua kênh bạn chọn. Câu đầu nói điều quan trọng nhất với người đọc.', channelLegend: 'Gửi qua', titleLabel: 'Tiêu đề thông báo', titlePlaceholder: 'Ví dụ: Ca kho Tết: thêm ca đêm tự nguyện, phụ cấp 30%, thưởng Tết giữ nguyên', bodyLabel: 'Nội dung thông báo', bodyPlaceholder: 'Điều gì thay đổi, từ khi nào, ai bị ảnh hưởng, quyền lợi, cách đăng ký, hạn, hỏi ai, đính chính tin đồn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn kênh, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Kênh & hoạt động', summaryKpis: 'Chỉ số đo', lead: 'Chọn 1–3 kênh hoặc hoạt động truyền thông và đúng 2 chỉ số đo hiệu quả.', channelLegend: 'Kênh & hoạt động', kpiLegend: 'Chỉ số đo', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 90% nhân viên kho xác nhận đã nhận tin trước 20/12', error: 'Chọn ít nhất 1 kênh và đúng 2 chỉ số đo.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, có 420 nhân viên, trong đó 260 người làm ở kho theo ca.',
    'Mùa Tết, kho chuyển từ 2 ca sang 3 ca từ 2/1 đến 25/1. Ban Giám đốc đã duyệt chính sách hôm qua.',
    'Bạn là chuyên viên truyền thông nội bộ mới. Chị Hạnh giao bạn thông báo cho nhân viên kho.'
  ],
  roleIntro: [
    'Chuyên viên Truyền thông nội bộ truyền tải thông tin tới nhân viên, chọn kênh phù hợp từng nhóm, phối hợp với quản lý trực tiếp, lắng nghe phản hồi và đo việc thông tin có được hiểu đúng hay không.',
    'Thông tin chậm hoặc mập mờ tạo khoảng trống cho tin đồn. Nghề này nói rõ, nói sớm, qua kênh người đọc dùng, và giúp quản lý trả lời câu hỏi.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết thông báo, chọn kênh và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Thông báo ca kho Tết',
    body: [
      'Chào em,',
      'Chính sách ca Tết đã duyệt. Em giúp chị: (1) chọn 3 nhận định, có số; (2) viết thông báo cho nhân viên kho; (3) chọn kênh, hoạt động và 2 chỉ số đo.',
      'Lưu ý: trong kho đang có tin đồn "Tết năm nay cắt thưởng, bắt tăng ca". Anh Toàn bên Vận hành muốn "gửi một email toàn công ty là xong" và viết "tăng ca bắt buộc" cho nhanh.',
      'Chị cần trước 16:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'pulse',
      title: 'Khảo sát nhanh nhân viên kho',
      meta: '180/260 người trả lời, tuần này',
      head: ['Câu hỏi', 'Kết quả'],
      rows: [
        ['Đã nghe tin "cắt thưởng Tết"', '58%'],
        ['Nghe tin công ty đầu tiên qua', 'Trưởng ca 46%, Zalo nhóm ca 38%, email 6%'],
        ['Không dùng email công ty hằng ngày', '72%'],
        ['Muốn biết lịch ca Tết trước', '15/12 (81%)']
      ]
    },
    {
      id: 'policy',
      title: 'Chính sách ca Tết đã duyệt',
      meta: 'Ban Giám đốc duyệt ngày 13/12',
      facts: [
        'Từ 2/1 đến 25/1, kho chạy 3 ca; ca đêm 22:00–6:00 là tự nguyện đăng ký, phụ cấp thêm 30% lương giờ.',
        'Mỗi người làm tối đa 6 ngày/tuần, được nghỉ bù sau Tết.',
        'Thưởng Tết giữ nguyên theo quy chế, chi trả ngày 20/1.',
        'Đăng ký ca đêm trước 22/12 với trưởng ca hoặc qua biểu mẫu.'
      ]
    },
    {
      id: 'history',
      title: 'Kết quả thông báo trước',
      meta: 'Thông báo lịch nghỉ lễ 2/9',
      facts: [
        'Chỉ gửi email toàn công ty: 18% nhân viên kho mở; HR nhận 140 câu hỏi lặp lại trong 3 ngày.',
        'Thông báo đổi giờ ăn ca tháng 10 qua trưởng ca đọc ở họp đầu ca + Zalo nhóm ca + bảng tin: 94% xác nhận đã biết sau 2 ngày.'
      ]
    },
    {
      id: 'leads',
      title: 'Ghi chú về trưởng ca',
      meta: 'Từ phòng Vận hành',
      facts: [
        '12 trưởng ca họp đầu ca mỗi ngày 5–10 phút.',
        'Trưởng ca chưa được nhận bản tóm tắt chính sách và câu hỏi thường gặp; 3 trưởng ca nói không biết trả lời thế nào về thưởng Tết.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ nhân viên cần',
      tags: ['Phù hợp gửi nhân viên', 'Không gửi'],
      quotes: [
        { id: 'schedule', name: 'Lịch 3 ca, biểu mẫu đăng ký ca đêm và câu hỏi thường gặp', role: 'Tài liệu cho nhân viên', text: 'Giờ ca, phụ cấp, cách đăng ký, nghỉ bù.', consent: true },
        { id: 'payroll', name: 'Bảng thưởng Tết dự kiến của từng nhân viên kho', role: 'Dữ liệu cá nhân', text: 'Tên, mức thưởng từng người.', consent: false }
      ],
      note: 'Mức thưởng của từng người là thông tin cá nhân. Chỉ nói thưởng Tết giữ nguyên theo quy chế.'
    }
  ],
  pillars: [
    { id: 'rumor', label: 'Cần đính chính tin đồn bằng thông tin chính thức', meta: '58% đã nghe "cắt thưởng"; thưởng giữ nguyên, trả 20/1' },
    { id: 'channel', label: 'Nhân viên kho nhận tin qua trưởng ca và Zalo nhóm ca, không qua email', meta: 'Trưởng ca 46%, Zalo 38%, email 6%; 72% không dùng email' },
    { id: 'leadsfirst', label: 'Trưởng ca cần được chuẩn bị trước', meta: '12 trưởng ca họp đầu ca; 3 người chưa biết trả lời về thưởng' },
    { id: 'voluntary', label: 'Ca đêm là tự nguyện, có phụ cấp 30%', meta: 'Chính sách đã duyệt' },
    { id: 'onemail', label: 'Một email toàn công ty là đủ', meta: 'Đề xuất của Vận hành' },
    { id: 'mandatory', label: 'Viết "tăng ca bắt buộc" cho nhanh', meta: 'Đề xuất' },
    { id: 'ignore', label: 'Không nhắc tới tin đồn để khỏi lan thêm', meta: 'Im lặng' },
    { id: 'later', label: 'Chờ sau 22/12 mới thông báo cho chắc', meta: 'Thận trọng' }
  ],
  postChannels: [
    ['leads', 'Trưởng ca đọc ở họp đầu ca + Zalo chính thức các nhóm ca + bảng tin kho'],
    ['allemail', 'Chỉ email toàn công ty'],
    ['rumorgroup', 'Trả lời trong nhóm Zalo tự phát đang lan tin đồn'],
    ['fanpage', 'Fanpage công khai của NOVA']
  ],
  planChannels: [
    ['brief', 'Họp 15 phút với 12 trưởng ca trước, phát bản tóm tắt và câu hỏi thường gặp'],
    ['multi', 'Trưởng ca đọc ở họp đầu ca, đăng Zalo nhóm ca và dán bảng tin trước 15/12'],
    ['qa', 'Mở kênh hỏi đáp với HR trong 1 tuần, tổng hợp câu hỏi lặp lại'],
    ['emailonly', 'Gửi một email toàn công ty'],
    ['silent', 'Không nói gì về thưởng Tết đến khi chi trả']
  ],
  kpis: [
    ['ack', 'Tỷ lệ nhân viên kho xác nhận đã nhận và hiểu thông tin'],
    ['repeatq', 'Số câu hỏi lặp lại gửi HR'],
    ['signup', 'Tỷ lệ đăng ký đủ ca đêm trước 22/12'],
    ['sent', 'Số thông báo đã gửi'],
    ['likes', 'Số lượt thích bài đăng nội bộ']
  ],
  event: {
    id: 'E36-video-than-phien',
    at: '14:40',
    from: 'Chị Hạnh',
    subject: 'Có video than phiền',
    body: [
      'Em ơi, một nhân viên kho đăng video lên mạng xã hội cá nhân: "Tết này bị bắt làm đêm, còn bị cắt thưởng". Video có 3.000 lượt xem.',
      'Em đề xuất xử lý thế nào?'
    ],
    prompt: 'Em đề xuất xử lý thế nào?',
    hint: 'Gợi ý: thông tin trong video có đúng chính sách không, ai nên nói chuyện với nhân viên đó, thông báo chính thức đã tới đúng người chưa, tránh phản ứng gì.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch thông báo ca kho Tết',
    question: 'Mình thông báo thế nào để nhân viên kho hiểu đúng? Em trả lời thế nào với đề xuất "một email toàn công ty" và viết "tăng ca bắt buộc"?',
    hint: 'Nêu thông điệp chính, đính chính tin đồn, thứ tự trưởng ca trước, kênh, thời gian, chỉ số.'
  },
  stages: [['research', 'Hiểu người nghe'], ['create', 'Nhận định & thông báo'], ['handoff', 'Kênh & bàn giao']],
  assistant: {
    research: {
      title: 'Hiểu người nghe',
      guided: [
        'Ai cần biết, họ đang nghe gì, họ nhận tin qua đâu?',
        'Đọc chính sách đã duyệt: điều gì đúng, điều gì là tin đồn.',
        'So hai lần thông báo trước: kênh nào hiệu quả với nhân viên kho.'
      ],
      sample: 'Ghi chú mẫu — 260 người ở kho. 58% nghe "cắt thưởng"; thực tế thưởng giữ nguyên, trả 20/1. Nhận tin qua trưởng ca 46%, Zalo 38%, email 6%; 72% không dùng email. Email đại trà: 18% mở, 140 câu hỏi lặp lại; trưởng ca + Zalo + bảng tin: 94% biết sau 2 ngày. Ca đêm tự nguyện, phụ cấp 30%, đăng ký trước 22/12. 81% muốn biết trước 15/12.',
      self: [
        'Người kho nhận tin qua đâu?',
        'Tin đồn nào sai so với chính sách?',
        'Ai trả lời câu hỏi đầu tiên của nhân viên?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "email chỉ 18% mở, trưởng ca + Zalo đạt 94%".',
        '"Tăng ca bắt buộc" sai chính sách: ca đêm là tự nguyện.',
        'Im lặng hay chờ lâu để tin đồn lan thêm.'
      ],
      sample: 'Ví dụ cho nhận định "chuẩn bị trưởng ca" — Số liệu: 46% nhân viên kho nghe tin đầu tiên từ trưởng ca; 12 trưởng ca họp đầu ca mỗi ngày nhưng chưa có bản tóm tắt, 3 người chưa biết trả lời về thưởng Tết.',
      self: [
        'Nhận định có số không?',
        'Nó có đúng chính sách không?',
        'Nó giúp thông tin đến đúng người không?'
      ]
    },
    post: {
      title: 'Viết thông báo',
      guided: [
        'Gửi qua trưởng ca, Zalo nhóm ca, bảng tin. Câu đầu: điều quan trọng nhất với người đọc.',
        'Nêu thay đổi, thời gian, quyền lợi, cách đăng ký, hạn, hỏi ai; đính chính tin đồn bằng thông tin chính thức.',
        'Chỉ đính kèm lịch ca, biểu mẫu, câu hỏi thường gặp. Không gửi mức thưởng từng người.'
      ],
      sample: 'Tiêu đề: Ca kho Tết: thêm ca đêm tự nguyện, phụ cấp 30%, thưởng Tết giữ nguyên. Nội dung: Chào anh chị kho, thưởng Tết năm nay giữ nguyên theo quy chế và chi trả ngày 20/1. Từ 2/1 đến 25/1 kho chạy 3 ca; ca đêm 22:00–6:00 là tự nguyện đăng ký, phụ cấp thêm 30% lương giờ. Mỗi người làm tối đa 6 ngày/tuần và được nghỉ bù sau Tết. Anh chị muốn làm ca đêm vui lòng đăng ký với trưởng ca hoặc qua biểu mẫu trước 22/12. Có câu hỏi, anh chị hỏi trưởng ca hoặc nhắn HR (chị Hạnh).',
      self: [
        'Người đọc câu đầu có yên tâm về thưởng không?',
        'Có nói rõ ca đêm là tự nguyện không?',
        'Có lộ mức thưởng từng người không?'
      ]
    },
    plan: {
      title: 'Kênh và chỉ số',
      guided: [
        'Chuẩn bị trưởng ca trước, rồi dùng nhiều kênh người kho thật sự dùng, mở kênh hỏi đáp.',
        'Một email toàn công ty chỉ tới khoảng 18% người kho; im lặng làm tin đồn lan.',
        'Chỉ số tốt đo việc hiểu đúng: tỷ lệ xác nhận, câu hỏi lặp lại, đăng ký ca.'
      ],
      sample: 'Kênh: họp 12 trưởng ca trước; trưởng ca đọc ở họp đầu ca + Zalo nhóm ca + bảng tin trước 15/12; hỏi đáp với HR 1 tuần. Chỉ số: tỷ lệ xác nhận đã nhận và hiểu (90%) và số câu hỏi lặp lại gửi HR.',
      self: [
        'Trưởng ca có biết trả lời trước khi nhân viên hỏi không?',
        'Kênh có tới người không dùng email không?',
        'Chỉ số có đo được hiểu đúng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: thông điệp, kênh, thứ tự, thời gian.',
        'Trả lời đề xuất "một email" và "bắt buộc" bằng số liệu và chính sách.',
        'Nêu chỉ số.'
      ],
      sample: 'Thông điệp chính: thưởng Tết giữ nguyên, trả 20/1; ca đêm tự nguyện, phụ cấp 30%, đăng ký trước 22/12. Em họp 12 trưởng ca trước, rồi thông báo qua họp đầu ca, Zalo nhóm ca và bảng tin trước 15/12. Một email toàn công ty không đủ: 72% người kho không dùng email, lần trước chỉ 18% mở và HR nhận 140 câu hỏi lặp lại. Không viết "tăng ca bắt buộc" vì sai chính sách và làm tin đồn mạnh thêm. Em đo tỷ lệ xác nhận đã hiểu và số câu hỏi lặp lại.',
      self: [
        'Bạn có nêu thông điệp chính không?',
        'Câu trả lời cho Vận hành có dựa vào số liệu không?',
        'Chị Hạnh có biết đo thế nào không?'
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
        'Nếu là nhân viên kho, đọc xong bạn còn lo điều gì?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('onemail')) notes.push('72% nhân viên kho không dùng email; email lần trước chỉ 18% mở.');
    if (has('mandatory')) notes.push('Chính sách đã duyệt ghi ca đêm là tự nguyện. "Bắt buộc" sai và làm tin đồn mạnh thêm.');
    if (has('ignore')) notes.push('58% đã nghe tin đồn. Im lặng để khoảng trống cho tin đồn lan.');
    if (has('later')) notes.push('81% muốn biết lịch ca trước 15/12; hạn đăng ký là 22/12.');
    if (!has('channel')) notes.push('Kiểm tra lại kênh: trưởng ca 46%, Zalo nhóm ca 38%, email 6%.');
    if (p.post.channel === 'allemail') notes.push('Email toàn công ty không tới phần lớn nhân viên kho.');
    if (p.post.channel === 'rumorgroup') notes.push('Thông báo chính thức đi qua kênh chính thức; nhóm tự phát không do HR quản lý.');
    if (p.post.channel === 'fanpage') notes.push('Thông tin nội bộ về ca và thưởng không đăng công khai.');
    if (p.post.quote === 'payroll') notes.push('Mức thưởng từng người là thông tin cá nhân.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/thưởng/.test(text)) notes.push('Thông báo chưa đính chính tin đồn về thưởng Tết.');
    if (/bắt buộc/.test(text) && !/không bắt buộc/.test(text)) notes.push('Thông báo dùng "bắt buộc" trong khi ca đêm là tự nguyện.');
    if (!/22\/12/.test(text)) notes.push('Thông báo chưa nêu hạn đăng ký 22/12.');
    if (p.plan.channels.includes('emailonly')) notes.push('Một email toàn công ty chỉ tới khoảng 18% người kho.');
    if (p.plan.channels.includes('silent')) notes.push('Im lặng về thưởng Tết làm tin đồn lan thêm.');
    if (p.plan.kpis.every(k => ['sent', 'likes'].includes(k))) notes.push('Số thông báo gửi và lượt thích không cho biết nhân viên có hiểu đúng không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Lên kế hoạch thông báo chính sách ca Tết cho 260 nhân viên kho dựa trên khảo sát kênh nhận tin: chuẩn bị trưởng ca trước, dùng họp đầu ca, Zalo nhóm ca, bảng tin, đính chính tin đồn và đo tỷ lệ xác nhận đã hiểu (dự án mô phỏng VAOVIEC.).'
};
