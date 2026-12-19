// MISSION_054 · Project Coordinator tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Dự án, đầu việc và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_054',
  role: 'Project Coordinator',
  roleVi: 'Chuyên viên Điều phối dự án',
  company: 'NOVA Commerce',
  manager: 'Chị Vân · Quản lý dự án',
  managerShort: 'chị Vân',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'gantt',
    slug: 'project-coordination',
    storageKey: 'vaoviec-workspace-mission-054-v1',
    caseName: 'NOVA Commerce · Dự án khai trương cửa hàng mới đang chậm 2 tuần',
    topic: 'điều phối dự án',
    tabs: { brief: 'Yêu cầu từ chị Vân', data: 'Tiến độ, rủi ro & nguồn lực', evp: 'Nhận định', post: 'Email nhóm dự án', plan: 'Phương án & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc bảng tiến độ, đường găng, rủi ro và nguồn lực của dự án khai trương. Điều phối tốt tìm đúng việc đang giữ ngày khai trương và làm rõ ai làm gì, khi nào.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất về tiến độ khai trương và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Giấy phép PCCC chậm 12 ngày, nằm trên đường găng, kéo ngày khai trương từ 15/3 sang 27/3…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Văn phòng dự án, NOVA Commerce', quoteSource: 'files', lead: 'Viết email cập nhật gửi nhóm dự án. Câu đầu nêu tình trạng ngày khai trương và việc cần làm ngay.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Khai trương có nguy cơ lùi sang 27/3; 3 việc cần chốt trước thứ Sáu', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Tình trạng, việc trên đường găng, ai làm gì, hạn, quyết định cần, lịch họp…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Phương án', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 phương án và đúng 2 chỉ số theo dõi.', channelLegend: 'Phương án', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: khai trương không muộn hơn 20/3', error: 'Chọn ít nhất 1 phương án và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, đang mở cửa hàng thứ 31 ở Đà Nẵng, dự kiến khai trương 15/3.',
    'Dự án có 5 nhóm: Xây dựng, Pháp lý, IT, Nhân sự, Marketing; ngân sách dự phòng còn 120 triệu.',
    'Bạn là chuyên viên điều phối dự án mới. Chị Vân giao bạn rà tiến độ và đề xuất.'
  ],
  roleIntro: [
    'Chuyên viên Điều phối dự án theo dõi tiến độ, cập nhật kế hoạch, tổ chức họp, ghi biên bản, theo dõi rủi ro và đầu việc, báo cáo cho quản lý dự án và các bên liên quan.',
    'Khi dự án chậm, mọi nhóm đều xin thêm người. Nghề này tìm việc nằm trên đường găng (chậm việc đó thì chậm cả dự án) và tập trung nguồn lực vào đó.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho nhóm dự án, chọn phương án và 2 chỉ số, rồi trả lời chị Vân.'
  ],
  brief: {
    from: 'Chị Vân',
    subject: 'Tiến độ khai trương Đà Nẵng',
    body: [
      'Chào em,',
      'Dự án đang chậm. Em giúp chị: (1) chọn 3 nhận định, có số; (2) viết email cập nhật cho nhóm dự án; (3) chọn phương án và 2 chỉ số.',
      'Lưu ý: Marketing đã in thư mời khai trương 15/3 và muốn "giữ ngày, làm gì thì làm". Có bạn đề xuất "tăng ca tất cả các nhóm".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'schedule',
      title: 'Tiến độ các đầu việc',
      meta: 'Cập nhật sáng nay',
      head: ['Đầu việc', 'Nhóm', 'Chậm', 'Trên đường găng?'],
      rows: [
        ['Nghiệm thu PCCC và giấy phép', 'Pháp lý', '12 ngày', 'Có'],
        ['Hoàn thiện nội thất', 'Xây dựng', '5 ngày', 'Không (dư 8 ngày)'],
        ['Lắp máy tính tiền, kết nối hệ thống', 'IT', '3 ngày', 'Không (dư 10 ngày)'],
        ['Tuyển 18 nhân viên', 'Nhân sự', '0', 'Không']
      ]
    },
    {
      id: 'pccc',
      title: 'Chi tiết vướng PCCC',
      meta: 'Từ nhóm Pháp lý',
      facts: [
        'Hồ sơ PCCC bị trả lại vì thiếu bản vẽ hệ thống phun nước cập nhật; nhóm Xây dựng giữ bản vẽ nhưng chưa gửi.',
        'Nộp lại đủ hồ sơ, cơ quan chức năng xử lý khoảng 10 ngày làm việc.',
        'Nếu nộp trước 25/2, có thể nghiệm thu khoảng 11/3; nếu chậm 1 tuần nữa thì sau 18/3.'
      ]
    },
    {
      id: 'tracker',
      title: 'Theo dõi đầu việc và họp',
      meta: 'Bảng theo dõi dự án',
      facts: [
        '14 đầu việc không có người chịu trách nhiệm rõ ràng.',
        'Họp dự án 2 lần gần nhất không có biên bản; việc "gửi bản vẽ phun nước" được nhắc nhưng không ghi ai làm, hạn khi nào.',
        'Marketing chưa được báo nguy cơ lùi ngày.'
      ]
    },
    {
      id: 'options',
      title: 'Phương án và chi phí',
      meta: 'Ước tính',
      facts: [
        'Tăng ca tất cả các nhóm 2 tuần: khoảng 180 triệu, vượt dự phòng; không rút ngắn thời gian cơ quan chức năng xử lý PCCC.',
        'Thuê đơn vị tư vấn PCCC rà hồ sơ trước khi nộp lại: 25 triệu, giảm rủi ro bị trả lần 2.',
        'Đổi ngày trên thư mời: in lại khoảng 8 triệu; nhắn tin khách mời miễn phí.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi nhóm dự án', 'Không gửi'],
      quotes: [
        { id: 'tracker', name: 'Bảng theo dõi đầu việc đã cập nhật: người phụ trách, hạn, đường găng', role: 'Tài liệu dự án', text: 'Dùng chung cho nhóm dự án.', consent: true },
        { id: 'lease', name: 'Hợp đồng thuê mặt bằng kèm giá thuê và điều khoản phạt', role: 'Tài liệu bảo mật', text: 'Chỉ Ban giám đốc và Pháp lý.', consent: false }
      ],
      note: 'Hợp đồng thuê có giá thuê và điều khoản bảo mật.'
    }
  ],
  pillars: [
    { id: 'critical', label: 'Giấy phép PCCC trên đường găng đang giữ ngày khai trương', meta: 'Chậm 12 ngày; nộp trước 25/2 thì nghiệm thu ~11/3' },
    { id: 'drawing', label: 'Nguyên nhân là bản vẽ phun nước chưa được gửi giữa 2 nhóm', meta: 'Xây dựng giữ bản vẽ, Pháp lý cần để nộp' },
    { id: 'owners', label: 'Nhiều đầu việc không có người chịu trách nhiệm, họp không biên bản', meta: '14 đầu việc; 2 cuộc họp không biên bản' },
    { id: 'float', label: 'Nội thất và IT chậm nhưng vẫn còn thời gian dự trữ', meta: 'Dư 8 và 10 ngày' },
    { id: 'keepdate', label: 'Giữ ngày 15/3 bằng mọi giá vì đã in thư mời', meta: 'Ý kiến Marketing' },
    { id: 'overtime', label: 'Tăng ca tất cả các nhóm', meta: '~180 triệu' },
    { id: 'openwithout', label: 'Khai trương trước, làm giấy phép sau', meta: 'Kịp ngày' },
    { id: 'blamelegal', label: 'Lỗi của nhóm Pháp lý', meta: 'Nhóm làm hồ sơ' }
  ],
  postChannels: [
    ['team', 'Trưởng 5 nhóm dự án, đồng gửi chị Vân'],
    ['guests', 'Khách mời khai trương'],
    ['legalonly', 'Chỉ nhóm Pháp lý, trách nhiệm hồ sơ'],
    ['allstaff', 'Toàn công ty']
  ],
  planChannels: [
    ['drawing48', 'Xây dựng gửi bản vẽ phun nước trong 48 giờ; Pháp lý nộp lại trước 25/2'],
    ['consult', 'Thuê tư vấn PCCC 25 triệu rà hồ sơ trước khi nộp; họp dự án hằng tuần có biên bản, người phụ trách và hạn cho mọi đầu việc'],
    ['comms', 'Báo Marketing ngay về nguy cơ; chốt ngày khai trương mới vào 26/2 sau khi nộp hồ sơ'],
    ['otall', 'Tăng ca tất cả các nhóm 2 tuần'],
    ['opennow', 'Khai trương 15/3 dù chưa có giấy phép PCCC']
  ],
  kpis: [
    ['criticaldays', 'Số ngày chậm của việc trên đường găng'],
    ['owned', 'Tỷ lệ đầu việc có người phụ trách và hạn'],
    ['contingency', 'Ngân sách dự phòng còn lại'],
    ['meetings', 'Số cuộc họp đã tổ chức'],
    ['emails', 'Số email cập nhật đã gửi']
  ],
  event: {
    id: 'E54-marketing-hoi',
    at: '15:20',
    from: 'Chị Vân',
    subject: 'Marketing hỏi',
    body: [
      'Em ơi, chị Hà bên Marketing hỏi: "Có chắc lùi ngày không? Đổi bây giờ hay chờ thêm?"',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Hà thế nào?',
    hint: 'Gợi ý: chưa chắc, mốc quyết định là ngày nộp hồ sơ 25/2; chuẩn bị sẵn phương án đổi ngày (nhắn tin miễn phí, in lại ~8 triệu), chốt 26/2.',
    min: 60
  },
  handoff: {
    subject: 'Tiến độ khai trương Đà Nẵng',
    question: 'Việc gì đang giữ ngày khai trương và mình làm gì? Em trả lời thế nào với ý kiến giữ 15/3 bằng mọi giá và tăng ca tất cả các nhóm?',
    hint: 'Nêu đường găng, nguyên nhân, người phụ trách, mốc quyết định, chi phí phương án, chỉ số.'
  },
  stages: [['research', 'Rà tiến độ'], ['create', 'Nhận định & email'], ['handoff', 'Phương án & bàn giao']],
  assistant: {
    research: {
      title: 'Rà tiến độ',
      guided: [
        'Tìm việc trên đường găng: chậm việc nào thì chậm cả dự án.',
        'Tìm nguyên nhân thật của việc chậm.',
        'Xem cách đội đang theo dõi việc: ai phụ trách, có biên bản không.'
      ],
      sample: 'Ghi chú mẫu — PCCC chậm 12 ngày, trên đường găng; hồ sơ thiếu bản vẽ phun nước do Xây dựng giữ chưa gửi; xử lý 10 ngày làm việc; nộp trước 25/2 → nghiệm thu ~11/3; chậm thêm 1 tuần → sau 18/3. Nội thất chậm 5 (dư 8), IT chậm 3 (dư 10). 14 đầu việc không người phụ trách, 2 cuộc họp không biên bản, Marketing chưa được báo. Tăng ca 180 triệu (dự phòng 120 triệu); tư vấn PCCC 25 triệu; đổi thư mời ~8 triệu.',
      self: [
        'Việc nào giữ ngày khai trương?',
        'Vì sao việc đó chậm?',
        'Ai chịu trách nhiệm?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "PCCC chậm 12 ngày, trên đường găng".',
        'Tăng ca mọi nhóm không rút ngắn được thời gian cơ quan xử lý PCCC.',
        'Mở cửa khi chưa nghiệm thu PCCC là trái quy định và nguy hiểm.'
      ],
      sample: 'Ví dụ cho nhận định "nguyên nhân" — Số liệu: hồ sơ PCCC bị trả lại vì thiếu bản vẽ phun nước cập nhật; nhóm Xây dựng giữ bản vẽ nhưng chưa gửi; 2 cuộc họp gần nhất nhắc việc này mà không ghi ai làm, hạn khi nào.',
      self: [
        'Nhận định có số không?',
        'Nó chỉ ra việc cần làm không?',
        'Bạn có đổ lỗi cho một nhóm thay vì sửa quy trình không?'
      ]
    },
    post: {
      title: 'Viết email nhóm dự án',
      guided: [
        'Gửi trưởng 5 nhóm, đồng gửi chị Vân. Câu đầu: tình trạng ngày khai trương và việc cần làm ngay.',
        'Nêu việc trên đường găng, ai làm gì, hạn, mốc quyết định ngày khai trương, lịch họp.',
        'Chỉ đính kèm bảng theo dõi đầu việc. Không gửi hợp đồng thuê.'
      ],
      sample: 'Tiêu đề: Khai trương 15/3 có nguy cơ lùi; 2 việc cần xong trước 25/2. Nội dung: Chào các anh chị, ngày khai trương 15/3 đang phụ thuộc vào nghiệm thu PCCC, hiện chậm 12 ngày. Để kịp: (1) nhóm Xây dựng gửi bản vẽ phun nước cập nhật cho Pháp lý trước 17:00 thứ Năm; (2) Pháp lý nộp lại hồ sơ, có tư vấn rà trước, trước 25/2. Nộp kịp thì nghiệm thu khoảng 11/3. Nội thất và IT đang chậm nhưng còn thời gian dự trữ, giữ nguyên kế hoạch. Ngày 26/2 mình chốt ngày khai trương; Marketing chuẩn bị sẵn phương án đổi ngày. Từ tuần này họp thứ Hai, có biên bản và người phụ trách từng việc. Em gửi kèm bảng theo dõi đã cập nhật.',
      self: [
        'Trưởng nhóm đọc câu đầu có biết tình trạng không?',
        'Mỗi việc có người và hạn không?',
        'Tệp đính kèm có tài liệu bảo mật không?'
      ]
    },
    plan: {
      title: 'Phương án và chỉ số',
      guided: [
        'Phương án tốt tập trung vào đường găng, làm rõ trách nhiệm và báo sớm cho các bên.',
        'Tăng ca mọi nhóm vượt dự phòng mà không rút ngắn PCCC; mở cửa không giấy phép là trái quy định.',
        'Chỉ số tốt đo tiến độ việc quan trọng và kỷ luật dự án.'
      ],
      sample: 'Phương án: bản vẽ trong 48 giờ, nộp trước 25/2; tư vấn PCCC 25 triệu, họp hằng tuần có biên bản; báo Marketing, chốt ngày 26/2. Chỉ số: số ngày chậm của việc trên đường găng và tỷ lệ đầu việc có người phụ trách (100%).',
      self: [
        'Phương án có nhắm đúng đường găng không?',
        'Có trong dự phòng 120 triệu không?',
        'Chỉ số có cho biết dự án có kịp không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Vân',
      guided: [
        'Trả lời thẳng: việc gì giữ ngày khai trương, làm gì.',
        'Trả lời ý kiến giữ ngày bằng mọi giá và tăng ca bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Ngày khai trương phụ thuộc nghiệm thu PCCC, đang chậm 12 ngày vì bản vẽ phun nước chưa được Xây dựng gửi cho Pháp lý. Em đề xuất bản vẽ gửi trong 48 giờ, thuê tư vấn 25 triệu rà hồ sơ, nộp trước 25/2 để nghiệm thu khoảng 11/3, kịp 15/3. Không giữ 15/3 bằng mọi giá: không thể khai trương khi chưa nghiệm thu PCCC; em chốt ngày vào 26/2 và Marketing chuẩn bị sẵn phương án đổi (nhắn tin miễn phí, in lại khoảng 8 triệu). Tăng ca mọi nhóm tốn khoảng 180 triệu, vượt dự phòng 120 triệu, mà không rút ngắn được thời gian xử lý PCCC. Em theo dõi số ngày chậm của việc trên đường găng và tỷ lệ đầu việc có người phụ trách.',
      self: [
        'Bạn có nêu đường găng và nguyên nhân không?',
        'Có mốc quyết định ngày khai trương không?',
        'Phương án có trong ngân sách không?'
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
        'Nếu là trưởng nhóm Xây dựng, bạn có biết phải làm gì ngay không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('keepdate')) notes.push('Không thể khai trương khi chưa nghiệm thu PCCC; cần mốc quyết định ngày rõ ràng.');
    if (has('overtime')) notes.push('Tăng ca mọi nhóm tốn ~180 triệu, vượt dự phòng 120 triệu, không rút ngắn thời gian xử lý PCCC.');
    if (has('openwithout')) notes.push('Mở cửa khi chưa nghiệm thu PCCC là trái quy định và nguy hiểm.');
    if (has('blamelegal')) notes.push('Nguyên nhân là bản vẽ chưa được chuyển giữa 2 nhóm và họp không ghi người phụ trách.');
    if (!has('critical')) notes.push('Kiểm tra lại đường găng: giấy phép PCCC chậm 12 ngày là việc giữ ngày khai trương.');
    if (p.post.channel === 'guests') notes.push('Ngày chưa chốt; cập nhật cần gửi nhóm dự án trước.');
    if (p.post.channel === 'legalonly') notes.push('Việc cần cả Xây dựng và Pháp lý; trách một nhóm không giúp xong việc.');
    if (p.post.channel === 'allstaff') notes.push('Cập nhật dự án gửi đúng nhóm dự án.');
    if (p.post.quote === 'lease') notes.push('Hợp đồng thuê có giá thuê, chỉ Ban giám đốc và Pháp lý được xem.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/pccc/.test(text)) notes.push('Email chưa nêu việc PCCC đang giữ ngày khai trương.');
    if (!/bản vẽ/.test(text)) notes.push('Email chưa giao việc gửi bản vẽ cho người cụ thể.');
    if (p.plan.channels.includes('otall')) notes.push('Tăng ca mọi nhóm vượt dự phòng và không nhắm đúng đường găng.');
    if (p.plan.channels.includes('opennow')) notes.push('Khai trương khi chưa có giấy phép PCCC là trái quy định.');
    if (p.plan.kpis.every(k => ['meetings', 'emails'].includes(k))) notes.push('Số cuộc họp và số email không cho biết dự án có kịp không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Điều phối dự án khai trương cửa hàng chậm 2 tuần: xác định giấy phép PCCC trên đường găng và nguyên nhân bản vẽ chưa được chuyển, giao việc có người phụ trách và hạn, đặt mốc quyết định ngày khai trương thay vì tăng ca mọi nhóm (dự án mô phỏng VAOVIEC.).'
};
