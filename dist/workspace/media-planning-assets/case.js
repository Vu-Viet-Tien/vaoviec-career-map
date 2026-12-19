// MISSION_066 · Media Planner tại NOVA Media (agency), khách hàng NOVA Air.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Agency, khách hàng, chiến dịch và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_066',
  role: 'Media Planner',
  roleVi: 'Chuyên viên Hoạch định truyền thông',
  company: 'NOVA Media',
  manager: 'Chị Mai · Giám đốc Media',
  managerShort: 'chị Mai',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'flowchart',
    slug: 'media-planning',
    storageKey: 'vaoviec-workspace-mission-066-v1',
    caseName: 'NOVA Media · Phân bổ 500 triệu quảng cáo mùa khói bụi cho NOVA Air',
    topic: 'hoạch định truyền thông',
    tabs: { brief: 'Yêu cầu từ chị Mai', data: 'Kết quả kỳ trước, giới hạn & quy định', evp: 'Phát hiện chính', post: 'Email khách hàng', plan: 'Phân bổ & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả chiến dịch kỳ trước theo kênh, giới hạn của từng kênh và quy định của agency. Media planner tốt so chi phí trên kết quả thật, biết kênh nào hết dư địa, và không dùng dữ liệu của khách hàng này cho khách hàng khác.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất để phân bổ ngân sách và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Tìm kiếm 192.000đ/đơn, rẻ nhất, nhưng chỉ tiêu được tối đa khoảng 250 triệu…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · NOVA Media', quoteSource: 'files', lead: 'Viết email gửi chị Linh, Trưởng Marketing NOVA Air, để chị duyệt kế hoạch. Câu đầu nêu việc chị cần duyệt.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Kế hoạch 500 triệu mùa khói bụi: dồn vào tìm kiếm và video, bỏ banner', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần duyệt, phân bổ, lý do bằng số, mục tiêu, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Phân bổ', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 dòng phân bổ ngân sách và đúng 2 chỉ số theo dõi.', channelLegend: 'Phân bổ', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: chi phí mỗi đơn dưới 400.000đ', error: 'Chọn ít nhất 1 dòng và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Media là agency quảng cáo giả lập. NOVA Air (máy lọc không khí giả lập) là khách hàng.',
    'Mùa khói bụi năm ngoái NOVA Air chi 600 triệu, được 1.080 đơn, khoảng 556.000đ mỗi đơn. Năm nay ngân sách 500 triệu cho 4 tuần, mục tiêu dưới 400.000đ mỗi đơn.',
    'Bạn là media planner mới. Chị Mai giao bạn đề xuất phân bổ ngân sách.'
  ],
  roleIntro: [
    'Chuyên viên Hoạch định truyền thông (Media Planner) quyết định đặt quảng cáo ở đâu, khi nào, bao nhiêu tiền, để tiếp cận đúng người với chi phí hợp lý.',
    'Khi có ngân sách, phản xạ là "chọn kênh to nhất, nhiều người xem nhất". Nghề này so chi phí trên kết quả thật, và biết mỗi kênh chỉ tiêu được đến một mức trước khi đắt lên.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho khách hàng, chọn phân bổ và 2 chỉ số, rồi trả lời chị Mai.'
  ],
  brief: {
    from: 'Chị Mai',
    subject: 'Kế hoạch NOVA Air mùa khói bụi',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho chị Linh bên NOVA Air; (3) chọn phân bổ và 2 chỉ số.',
      'Lưu ý: khách hàng thích "thuê một KOL thật lớn cho nổi". Có bạn muốn "giữ banner báo điện tử vì nhiều người thấy".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'last',
      title: 'Kết quả mùa khói bụi năm ngoái',
      meta: '600 triệu, 1.080 đơn',
      head: ['Kênh', 'Chi', 'Đơn hàng', 'Chi phí mỗi đơn'],
      rows: [
        ['Quảng cáo tìm kiếm', '100 triệu', '520', '~192.000đ'],
        ['Video ngắn mạng xã hội', '200 triệu', '410', '~488.000đ'],
        ['1 KOL lớn (3 triệu người theo dõi)', '150 triệu', '90', '~1,67 triệu'],
        ['Banner báo điện tử', '150 triệu', '60', '2,5 triệu']
      ]
    },
    {
      id: 'insight',
      title: 'Hành trình mua và giới hạn kênh',
      meta: 'Phân tích của agency',
      facts: [
        '71% đơn hàng có người mua xem video rồi tìm kiếm trong 7 ngày trước khi mua.',
        'Lượng tìm kiếm "máy lọc không khí" chỉ đủ để tiêu tối đa khoảng 250 triệu trong 4 tuần; vượt mức đó giá mỗi lượt nhấp tăng mạnh.',
        'Video xem hơn 6 lần mỗi tuần mỗi người thì tỷ lệ nhấp giảm 40%.',
        'Ngày chỉ số không khí AQI trên 150, lượt tìm kiếm tăng gấp 3.'
      ]
    },
    {
      id: 'rules',
      title: 'Quy định của agency',
      meta: 'Hợp đồng giả lập',
      facts: [
        'Dữ liệu của mỗi khách hàng là bảo mật, không chia sẻ hay dùng cho khách hàng khác.',
        'Kế hoạch gửi khách hàng phải nêu rõ giả định và mục tiêu đo được.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch chiến dịch',
      facts: [
        'Hôm nay 1/12. Chiến dịch chạy 8/12 đến 4/1.',
        'Chị Linh cần kế hoạch trước 17:00 ngày 3/12 để duyệt; sau đó cần 3 ngày dựng quảng cáo.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi khách hàng', 'Không gửi'],
      quotes: [
        { id: 'mediaplan', name: 'Bảng phân bổ theo kênh và theo tuần, kèm giả định', role: 'Tài liệu kế hoạch', text: 'Dựa trên dữ liệu của chính NOVA Air.', consent: true },
        { id: 'otherclient', name: 'Báo cáo chiến dịch của một hãng máy lọc khác cũng chạy ở agency', role: 'Dữ liệu khách hàng khác', text: 'Dữ liệu của khách hàng khác là bảo mật.', consent: false }
      ],
      note: 'Không dùng dữ liệu khách hàng này cho khách hàng khác.'
    }
  ],
  pillars: [
    { id: 'search', label: 'Tìm kiếm rẻ nhất nhưng có trần', meta: '~192.000đ/đơn, tối đa ~250 triệu' },
    { id: 'journey', label: 'Video và tìm kiếm đi cùng nhau', meta: '71% đơn xem video rồi tìm kiếm trong 7 ngày' },
    { id: 'waste', label: 'Banner và KOL lớn quá đắt', meta: '2,5 triệu và ~1,67 triệu mỗi đơn' },
    { id: 'aqi', label: 'Nhu cầu tăng theo ngày khói bụi', meta: 'Tìm kiếm gấp 3 khi AQI trên 150' },
    { id: 'bigkol', label: 'Thuê một KOL thật lớn cho nổi', meta: 'Khách hàng thích' },
    { id: 'banner', label: 'Giữ banner vì nhiều người thấy', meta: 'Tiếp cận rộng' },
    { id: 'reach', label: 'Tối đa lượt hiển thị', meta: 'Càng nhiều càng tốt' },
    { id: 'allsearch', label: 'Dồn cả 500 triệu vào tìm kiếm', meta: 'Kênh rẻ nhất' }
  ],
  postChannels: [
    ['linh', 'Chị Linh · Trưởng Marketing NOVA Air, đồng gửi chị Mai'],
    ['kol', 'Quản lý của KOL'],
    ['allclient', 'Toàn bộ phòng Marketing và Kinh doanh NOVA Air'],
    ['publisher', 'Báo điện tử đang bán banner']
  ],
  planChannels: [
    ['searchplan', 'Tìm kiếm ~250 triệu, tăng giá thầu những ngày AQI trên 150'],
    ['videoplan', 'Video ngắn ~200 triệu nhắm người 25–44 ở Hà Nội, tối đa 6 lần/tuần/người'],
    ['retarget', 'Nhắc lại ~50 triệu cho người đã xem video hoặc vào trang trong 7 ngày'],
    ['kolbig', 'Dồn 300 triệu cho 1 KOL lớn'],
    ['bannerkeep', 'Giữ 150 triệu banner báo điện tử']
  ],
  kpis: [
    ['cpo', 'Chi phí mỗi đơn hàng'],
    ['orders', 'Số đơn hàng từ quảng cáo'],
    ['freq', 'Số lần xem video mỗi người mỗi tuần'],
    ['impressions', 'Tổng lượt hiển thị'],
    ['likes', 'Số lượt thích']
  ],
  event: {
    id: 'E66-du-lieu-doi-thu',
    at: '15:20',
    from: 'Chị Mai',
    subject: 'Chị Linh nhắn',
    body: [
      'Em ơi, chị Linh nhắn: "Agency cũng chạy cho hãng máy lọc X đúng không? Gửi chị số liệu bên đó tham khảo nhé."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Linh thế nào?',
    hint: 'Gợi ý: dữ liệu khách hàng khác là bảo mật, cũng như dữ liệu của NOVA Air được bảo vệ; agency có thể dùng số liệu thị trường công khai và dữ liệu của chính NOVA Air.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch NOVA Air',
    question: 'Nên phân bổ 500 triệu thế nào để đạt dưới 400.000đ mỗi đơn? Em trả lời thế nào với ý kiến "thuê KOL thật lớn" và "giữ banner vì nhiều người thấy"?',
    hint: 'Nêu chi phí mỗi đơn theo kênh, trần của tìm kiếm, hành trình mua, phân bổ, chỉ số.'
  },
  stages: [['research', 'Phân tích'], ['create', 'Phát hiện & email'], ['handoff', 'Phân bổ & bàn giao']],
  assistant: {
    research: {
      title: 'Phân tích kỳ trước',
      guided: [
        'Tính chi phí mỗi đơn của từng kênh.',
        'Kênh rẻ nhất tiêu được tối đa bao nhiêu?',
        'Các kênh có hỗ trợ nhau không?'
      ],
      sample: 'Ghi chú mẫu — Tìm kiếm ~192.000đ/đơn, video ~488.000đ, KOL ~1,67 triệu, banner 2,5 triệu. Tìm kiếm chỉ tiêu được ~250 triệu. 71% đơn xem video rồi tìm kiếm trong 7 ngày. Video quá 6 lần/tuần giảm nhấp 40%. AQI trên 150 tìm kiếm gấp 3. Mục tiêu 500 triệu, dưới 400.000đ/đơn.',
      self: [
        'Kênh nào đắt nhất trên mỗi đơn?',
        'Có kênh nào hết dư địa không?',
        'Bỏ một kênh có làm kênh khác yếu đi không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt so chi phí trên đơn hàng, không phải lượt xem.',
        'Dồn hết vào tìm kiếm vượt trần 250 triệu và bỏ mất video, nơi 71% người mua bắt đầu.',
        'KOL lớn và banner nổi nhưng đắt gấp 9–13 lần tìm kiếm mỗi đơn.'
      ],
      sample: 'Ví dụ cho phát hiện "tìm kiếm" — Số liệu: tìm kiếm chỉ ~192.000đ/đơn, rẻ nhất, nhưng lượng tìm kiếm chỉ đủ tiêu ~250 triệu trong 4 tuần; vượt mức đó giá nhấp tăng mạnh.',
      self: [
        'Phát hiện có chi phí mỗi đơn không?',
        'Có tính tới giới hạn của kênh không?',
        'Có giúp quyết định phân bổ không?'
      ]
    },
    post: {
      title: 'Viết email khách hàng',
      guided: [
        'Gửi chị Linh, đồng gửi chị Mai. Câu đầu: việc chị cần duyệt và hạn 3/12.',
        'Nêu phân bổ, lý do bằng chi phí mỗi đơn, giả định, mục tiêu.',
        'Chỉ đính kèm bảng phân bổ dựa trên dữ liệu NOVA Air.'
      ],
      sample: 'Tiêu đề: Kế hoạch 500 triệu mùa khói bụi: tìm kiếm và video, bỏ banner, cần duyệt trước 3/12. Nội dung: Chị Linh ơi, chị duyệt giúp em phân bổ dưới đây trước 17:00 ngày 3/12 để kịp dựng quảng cáo chạy 8/12. Năm ngoái tìm kiếm ~192.000đ/đơn, video ~488.000đ, KOL lớn ~1,67 triệu, banner 2,5 triệu. Em đề xuất tìm kiếm ~250 triệu (mức tối đa), video ~200 triệu vì 71% người mua xem video rồi tìm kiếm, nhắc lại ~50 triệu; bỏ banner và KOL lớn. Mục tiêu dưới 400.000đ/đơn. Em gửi kèm bảng phân bổ theo tuần và giả định.',
      self: [
        'Chị Linh đọc câu đầu có biết phải duyệt gì không?',
        'Lý do có bằng chi phí mỗi đơn không?',
        'Có dùng dữ liệu khách hàng khác không?'
      ]
    },
    plan: {
      title: 'Phân bổ và chỉ số',
      guided: [
        'Phân bổ tốt dùng hết dư địa kênh rẻ, giữ kênh hỗ trợ, cộng đúng 500 triệu.',
        'KOL lớn và banner tốn 300 triệu cho ít đơn.',
        'Chỉ số tốt đo đơn hàng và chi phí, không phải lượt hiển thị.'
      ],
      sample: 'Phân bổ: tìm kiếm ~250 triệu (tăng thầu ngày AQI cao), video ~200 triệu tối đa 6 lần/tuần, nhắc lại ~50 triệu. Chỉ số: chi phí mỗi đơn (dưới 400.000đ) và số lần xem video mỗi người mỗi tuần (không quá 6).',
      self: [
        'Tổng có đúng 500 triệu không?',
        'Có vượt trần tìm kiếm không?',
        'Chỉ số có đo đơn hàng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Mai',
      guided: [
        'Trả lời thẳng: phân bổ thế nào, vì sao.',
        'Trả lời 2 ý kiến bằng chi phí mỗi đơn.',
        'Nêu chỉ số.'
      ],
      sample: 'Em đề xuất 250 triệu tìm kiếm, 200 triệu video, 50 triệu nhắc lại. Tìm kiếm rẻ nhất (~192.000đ/đơn) nhưng chỉ tiêu được ~250 triệu; video cần giữ vì 71% người mua xem video rồi mới tìm kiếm. KOL lớn ~1,67 triệu/đơn và banner 2,5 triệu/đơn, đắt gấp 9–13 lần tìm kiếm; năm ngoái 300 triệu cho hai kênh này chỉ ra 150 đơn. Giữ banner vì nhiều người thấy là đo lượt xem chứ không đo đơn. Em theo dõi chi phí mỗi đơn và tần suất xem video.',
      self: [
        'Bạn có nêu chi phí mỗi đơn không?',
        'Có trả lời 2 ý kiến không?',
        'Có chỉ số đo đơn hàng không?'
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
        'Nếu là NOVA Air, bạn có muốn agency đưa số liệu của mình cho đối thủ không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('bigkol')) notes.push('KOL lớn năm ngoái ~1,67 triệu mỗi đơn, gấp gần 9 lần tìm kiếm.');
    if (has('banner')) notes.push('Banner 2,5 triệu mỗi đơn; nhiều người thấy không có nghĩa là mua.');
    if (has('reach')) notes.push('Mục tiêu là chi phí mỗi đơn, không phải lượt hiển thị.');
    if (has('allsearch')) notes.push('Tìm kiếm chỉ tiêu được ~250 triệu, và 71% người mua bắt đầu từ video.');
    if (!has('search')) notes.push('Kiểm tra lại kênh tìm kiếm: rẻ nhất (~192.000đ/đơn) nhưng có trần ~250 triệu.');
    if (p.post.channel === 'kol') notes.push('Kế hoạch chưa duyệt không gửi cho KOL.');
    if (p.post.channel === 'allclient') notes.push('Chị Linh là người duyệt kế hoạch.');
    if (p.post.channel === 'publisher') notes.push('Kế hoạch của khách hàng không gửi cho bên bán quảng cáo.');
    if (p.post.quote === 'otherclient') notes.push('Dữ liệu của khách hàng khác là bảo mật.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/3\/12|duyệt|hạn/.test(text)) notes.push('Email chưa nêu việc cần duyệt và hạn.');
    if (!/đơn/.test(text)) notes.push('Email chưa nêu chi phí trên mỗi đơn hàng.');
    if (p.plan.channels.includes('kolbig')) notes.push('300 triệu cho 1 KOL lớn khó đạt dưới 400.000đ mỗi đơn.');
    if (p.plan.channels.includes('bannerkeep')) notes.push('Banner là kênh đắt nhất mỗi đơn năm ngoái.');
    if (p.plan.kpis.every(k => ['impressions', 'likes'].includes(k))) notes.push('Lượt hiển thị và lượt thích không đo được đơn hàng.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân bổ 500 triệu quảng cáo 4 tuần dựa trên chi phí mỗi đơn theo kênh: dùng hết dư địa tìm kiếm (~192.000đ/đơn), giữ video theo hành trình mua, bỏ banner và KOL lớn đắt gấp 9–13 lần (dự án mô phỏng VAOVIEC.).'
};
