// MISSION_056 · AML / Financial Crime Compliance tại NOVA Bank.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khách hàng, giao dịch và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_056',
  role: 'AML / Financial Crime Compliance Analyst',
  roleVi: 'Chuyên viên Phòng chống rửa tiền',
  company: 'NOVA Bank',
  manager: 'Chị Diệp · Trưởng bộ phận Tuân thủ',
  managerShort: 'chị Diệp',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'casefile',
    slug: 'aml-financial-crime-compliance',
    storageKey: 'vaoviec-workspace-mission-056-v1',
    caseName: 'NOVA Bank · Cảnh báo giao dịch bất thường của một công ty thương mại',
    topic: 'phòng chống rửa tiền',
    tabs: { brief: 'Yêu cầu từ chị Diệp', data: 'Giao dịch, hồ sơ khách & quy trình', evp: 'Dấu hiệu', post: 'Email Trưởng bộ phận Tuân thủ', plan: 'Xử lý & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc giao dịch 60 ngày, hồ sơ khách hàng và quy trình nội bộ. Phòng chống rửa tiền tốt dựa trên dấu hiệu có số liệu, ghi lại lập luận, và không để lộ việc rà soát cho khách.',
    pick: { count: 3, summary: 'Dấu hiệu', lead: 'Chọn đúng 3 dấu hiệu bất thường quan trọng nhất và ghi số liệu cho từng dấu hiệu.', placeholder: 'Số liệu: ví dụ “43 khoản nộp tiền mặt 280–295 triệu, ngay dưới ngưỡng 300 triệu…”', error: 'Chọn đúng 3 dấu hiệu và ghi số liệu tối thiểu {min} ký tự cho mỗi dấu hiệu.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Bộ phận Tuân thủ, NOVA Bank', quoteSource: 'files', lead: 'Viết email nội bộ đề xuất xử lý gửi chị Diệp. Câu đầu nêu kết luận rà soát và đề xuất.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề xuất báo cáo giao dịch đáng ngờ với khách hàng Thương mại Hưng Long', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Kết luận, dấu hiệu kèm số liệu, thông tin đã đối chiếu, đề xuất, việc cần làm, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý và đúng 2 chỉ số theo dõi.', channelLegend: 'Xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 100% cảnh báo mức cao được rà trong 5 ngày làm việc', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Bank là ngân hàng giả lập. Hệ thống giám sát vừa cảnh báo mức cao với tài khoản của Công ty Thương mại Hưng Long.',
    'Hưng Long đăng ký kinh doanh đồ gia dụng, mở tài khoản 8 tháng, do chi nhánh Gò Vấp quản lý.',
    'Bạn là chuyên viên phòng chống rửa tiền mới. Chị Diệp giao bạn rà soát cảnh báo này.'
  ],
  roleIntro: [
    'Chuyên viên Phòng chống rửa tiền rà soát cảnh báo giao dịch, tìm hiểu khách hàng, đánh giá dấu hiệu đáng ngờ, ghi hồ sơ và đề xuất báo cáo cho cơ quan có thẩm quyền theo quy trình nội bộ.',
    'Nghề này không kết luận ai phạm tội, mà đánh giá dấu hiệu dựa trên bằng chứng, ghi lại lập luận, và giữ bí mật việc rà soát để không cảnh báo cho đối tượng.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 dấu hiệu, viết email đề xuất, chọn việc xử lý và 2 chỉ số, rồi trả lời chị Diệp.'
  ],
  brief: {
    from: 'Chị Diệp',
    subject: 'Cảnh báo Hưng Long',
    body: [
      'Chào em,',
      'Em rà giúp chị cảnh báo của Hưng Long: (1) chọn 3 dấu hiệu, có số; (2) viết email đề xuất cho chị; (3) chọn việc xử lý và 2 chỉ số.',
      'Lưu ý: chi nhánh Gò Vấp nói "khách lớn, đừng làm khó, đóng cảnh báo đi". Có bạn khác muốn "gọi hỏi thẳng khách cho nhanh".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'tx',
      title: 'Giao dịch 60 ngày',
      meta: 'Tài khoản Hưng Long',
      head: ['Loại giao dịch', 'Số lần', 'Tổng'],
      rows: [
        ['Nộp tiền mặt 280–295 triệu (ngưỡng báo cáo nội bộ giả lập: 300 triệu)', '43', '12,3 tỷ'],
        ['Chuyển đi trong 24 giờ sau khi nộp, tới 3 công ty ở nước ngoài', '38', '11,6 tỷ'],
        ['Thanh toán cho nhà cung cấp đồ gia dụng, lương, thuế', '4', '0,2 tỷ']
      ]
    },
    {
      id: 'kyc',
      title: 'Hồ sơ khách hàng',
      meta: 'Lúc mở tài khoản',
      facts: [
        'Doanh thu dự kiến khai báo: 1,5 tỷ/tháng; thực tế dòng tiền vào khoảng 6 tỷ/tháng.',
        'Địa chỉ trụ sở trùng với 7 công ty khác mở tài khoản tại 2 chi nhánh trong 6 tháng.',
        'Chưa cập nhật thông tin người chủ sở hữu hưởng lợi sau khi đổi giám đốc 3 tháng trước.'
      ]
    },
    {
      id: 'explain',
      title: 'Giải thích của chi nhánh',
      meta: 'Email chi nhánh Gò Vấp',
      facts: [
        '"Khách bán hàng tạp hoá thu tiền mặt nên nộp nhiều."',
        'Chi nhánh không có hoá đơn hay hợp đồng chứng minh; đăng ký kinh doanh là đồ gia dụng, không phải tạp hoá.',
        'Doanh số chi nhánh được tính một phần theo số dư của Hưng Long.'
      ]
    },
    {
      id: 'policy',
      title: 'Quy trình nội bộ',
      meta: 'Quy chế giả lập của NOVA Bank',
      facts: [
        'Cảnh báo mức cao phải rà soát trong 5 ngày làm việc, ghi đầy đủ lập luận dù kết luận thế nào.',
        'Khi có cơ sở nghi ngờ, Tuân thủ quyết định báo cáo giao dịch đáng ngờ theo quy định; không thông báo cho khách hàng về việc rà soát hay báo cáo.',
        'Có thể yêu cầu khách bổ sung chứng từ qua kênh thông thường (cập nhật hồ sơ định kỳ) mà không nêu lý do rà soát.',
        'Quyết định đóng cảnh báo không được do bộ phận kinh doanh đưa ra.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm trong kênh Tuân thủ',
      tags: ['Hồ sơ rà soát nội bộ Tuân thủ', 'Không gửi'],
      quotes: [
        { id: 'casefile', name: 'Hồ sơ rà soát: bảng giao dịch, đối chiếu hồ sơ khách, lập luận', role: 'Hồ sơ Tuân thủ', text: 'Lưu trong hệ thống quản lý cảnh báo.', consent: true },
        { id: 'branchshare', name: 'Bản sao hồ sơ rà soát gửi chi nhánh để chi nhánh giải thích với khách', role: 'Không được chia sẻ', text: 'Có thể làm lộ việc rà soát.', consent: false }
      ],
      note: 'Thông tin rà soát chỉ chia sẻ trong bộ phận Tuân thủ và người có thẩm quyền.'
    }
  ],
  pillars: [
    { id: 'structuring', label: 'Nộp tiền mặt chia nhỏ ngay dưới ngưỡng báo cáo', meta: '43 lần 280–295 triệu, tổng 12,3 tỷ' },
    { id: 'passthrough', label: 'Tiền vào rồi chuyển ra nước ngoài ngay, gần như không dùng cho kinh doanh', meta: '38 lần trong 24 giờ, 11,6 tỷ; chi kinh doanh 0,2 tỷ' },
    { id: 'profile', label: 'Dòng tiền không khớp hồ sơ khách hàng', meta: '6 tỷ/tháng so với khai 1,5 tỷ; giải thích "tạp hoá" không khớp đăng ký' },
    { id: 'network', label: 'Địa chỉ trùng nhiều công ty, chưa cập nhật chủ sở hữu hưởng lợi', meta: '7 công ty cùng địa chỉ; đổi giám đốc 3 tháng chưa cập nhật' },
    { id: 'closealert', label: 'Đóng cảnh báo vì khách lớn', meta: 'Đề nghị của chi nhánh' },
    { id: 'askclient', label: 'Gọi hỏi thẳng khách vì sao bị cảnh báo', meta: 'Cho nhanh' },
    { id: 'conclude', label: 'Kết luận khách đang rửa tiền và khoá tài khoản ngay', meta: 'Mạnh tay' },
    { id: 'trustbranch', label: 'Chấp nhận giải thích bán tạp hoá của chi nhánh', meta: 'Chi nhánh hiểu khách' }
  ],
  postChannels: [
    ['diep', 'Chị Diệp · Trưởng bộ phận Tuân thủ'],
    ['branch', 'Giám đốc chi nhánh Gò Vấp'],
    ['client', 'Công ty Hưng Long'],
    ['allbank', 'Nhóm chat nội bộ toàn ngân hàng']
  ],
  planChannels: [
    ['str', 'Trình Trưởng bộ phận Tuân thủ quyết định báo cáo giao dịch đáng ngờ theo quy định, lưu đầy đủ lập luận'],
    ['edd', 'Rà soát tăng cường: cập nhật chủ sở hữu hưởng lợi qua kênh hồ sơ định kỳ, xem 7 công ty cùng địa chỉ'],
    ['monitor', 'Theo dõi chặt tài khoản; điều chỉnh quy tắc giám sát để phát hiện nộp tiền chia nhỏ dưới ngưỡng'],
    ['close', 'Đóng cảnh báo theo đề nghị chi nhánh'],
    ['tellclient', 'Gửi thư cho khách giải thích tài khoản đang bị rà soát']
  ],
  kpis: [
    ['sla', 'Tỷ lệ cảnh báo mức cao rà soát trong 5 ngày làm việc'],
    ['quality', 'Tỷ lệ hồ sơ rà soát có đủ lập luận khi kiểm tra chất lượng'],
    ['kycupdate', 'Tỷ lệ khách rủi ro cao được cập nhật chủ sở hữu hưởng lợi'],
    ['closed', 'Số cảnh báo đã đóng'],
    ['calls', 'Số cuộc gọi tới khách hàng']
  ],
  event: {
    id: 'E56-chi-nhanh-ep',
    at: '15:20',
    from: 'Chị Diệp',
    subject: 'Chi nhánh gọi',
    body: [
      'Em ơi, giám đốc chi nhánh Gò Vấp gọi: "Khách hỏi sao có giao dịch bị giữ lâu. Em cho anh biết có chuyện gì để anh trả lời khách."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời giám đốc chi nhánh thế nào?',
    hint: 'Gợi ý: không chia sẻ chi tiết rà soát, nhắc quy định không để lộ cho khách, hướng dẫn trả lời chung theo quy trình, chuyển thắc mắc về Tuân thủ.',
    min: 60
  },
  handoff: {
    subject: 'Kết quả rà soát Hưng Long',
    question: 'Cảnh báo có cơ sở không và nên xử lý thế nào? Em trả lời thế nào với đề nghị đóng cảnh báo và ý kiến gọi hỏi thẳng khách?',
    hint: 'Nêu dấu hiệu bằng số, đối chiếu hồ sơ, đề xuất theo quy trình, giữ bí mật rà soát, chỉ số.'
  },
  stages: [['research', 'Rà soát'], ['create', 'Dấu hiệu & email'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Rà soát',
      guided: [
        'Xem mẫu giao dịch: số tiền, tần suất, tiền đi đâu, đi nhanh thế nào.',
        'Đối chiếu với hồ sơ khách: ngành nghề, doanh thu khai báo, chủ sở hữu.',
        'Đánh giá giải thích của chi nhánh bằng chứng từ, không bằng lời nói.'
      ],
      sample: 'Ghi chú mẫu — 43 lần nộp tiền mặt 280–295 triệu (ngưỡng 300), 12,3 tỷ; 38 lần chuyển ra nước ngoài trong 24 giờ, 11,6 tỷ; chi kinh doanh 0,2 tỷ. Khai 1,5 tỷ/tháng, thực tế ~6 tỷ. 7 công ty cùng địa chỉ. Đổi giám đốc 3 tháng chưa cập nhật chủ sở hữu. Chi nhánh: "tạp hoá" nhưng đăng ký đồ gia dụng, không chứng từ; doanh số chi nhánh tính theo số dư của khách.',
      self: [
        'Mẫu giao dịch có khớp với một công ty đồ gia dụng không?',
        'Giải thích có chứng từ không?',
        'Ai có lợi ích khi đóng cảnh báo?'
      ]
    },
    evp: {
      title: 'Chọn 3 dấu hiệu',
      guided: [
        'Dấu hiệu tốt có số, ví dụ "43 lần nộp ngay dưới ngưỡng 300 triệu".',
        'Đóng cảnh báo theo chi nhánh trái quy trình và có xung đột lợi ích.',
        'Kết luận rửa tiền là việc của cơ quan có thẩm quyền; ngân hàng đánh giá dấu hiệu và báo cáo.'
      ],
      sample: 'Ví dụ cho dấu hiệu "tiền đi qua" — Số liệu: 38 lần tiền được chuyển tới 3 công ty ở nước ngoài trong 24 giờ sau khi nộp, tổng 11,6 tỷ, trong khi chi cho nhà cung cấp, lương, thuế chỉ 0,2 tỷ.',
      self: [
        'Dấu hiệu có số không?',
        'Bạn đánh giá dấu hiệu hay đang kết luận tội?',
        'Bạn có dùng chứng từ để kiểm tra giải thích không?'
      ]
    },
    post: {
      title: 'Viết email đề xuất',
      guided: [
        'Gửi chị Diệp trong kênh Tuân thủ. Câu đầu: kết luận rà soát và đề xuất.',
        'Nêu dấu hiệu kèm số, đối chiếu hồ sơ, đánh giá giải thích chi nhánh, đề xuất và hạn.',
        'Chỉ đính kèm hồ sơ rà soát trong hệ thống. Không gửi chi nhánh.'
      ],
      sample: 'Tiêu đề: Đề xuất báo cáo giao dịch đáng ngờ với khách hàng Thương mại Hưng Long. Nội dung: Chị Diệp, sau rà soát em thấy cảnh báo có cơ sở và đề xuất chị xem xét báo cáo giao dịch đáng ngờ theo quy định. Trong 60 ngày có 43 lần nộp tiền mặt 280–295 triệu, ngay dưới ngưỡng 300 triệu (12,3 tỷ), và 38 lần chuyển ra 3 công ty nước ngoài trong 24 giờ (11,6 tỷ), chi kinh doanh chỉ 0,2 tỷ. Dòng tiền khoảng 6 tỷ/tháng so với khai báo 1,5 tỷ; giải thích "bán tạp hoá" không có chứng từ và không khớp đăng ký. Em đề xuất rà soát tăng cường, cập nhật chủ sở hữu qua kênh hồ sơ định kỳ, và không thông báo cho khách. Hồ sơ rà soát em đã lưu trong hệ thống.',
      self: [
        'Chị Diệp đọc câu đầu có biết đề xuất gì không?',
        'Email có dùng từ "dấu hiệu" thay vì kết luận tội không?',
        'Thông tin có bị gửi ra ngoài kênh Tuân thủ không?'
      ]
    },
    plan: {
      title: 'Xử lý và chỉ số',
      guided: [
        'Xử lý tốt đi đúng quy trình: trình quyết định báo cáo, rà soát tăng cường, chỉnh quy tắc giám sát.',
        'Đóng cảnh báo hay báo cho khách đều trái quy trình.',
        'Chỉ số tốt đo chất lượng và kịp thời của rà soát.'
      ],
      sample: 'Xử lý: trình quyết định báo cáo, lưu lập luận; rà soát tăng cường và xem 7 công ty cùng địa chỉ; chỉnh quy tắc phát hiện nộp chia nhỏ. Chỉ số: tỷ lệ cảnh báo mức cao rà soát trong 5 ngày (100%) và tỷ lệ hồ sơ đủ lập luận khi kiểm tra.',
      self: [
        'Xử lý có đúng quy trình không?',
        'Có giữ bí mật rà soát không?',
        'Chỉ số có đo chất lượng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Diệp',
      guided: [
        'Trả lời thẳng: cảnh báo có cơ sở không, đề xuất gì.',
        'Trả lời đề nghị đóng cảnh báo và gọi hỏi khách bằng quy trình.',
        'Nêu chỉ số.'
      ],
      sample: 'Cảnh báo có cơ sở: 43 lần nộp tiền mặt ngay dưới ngưỡng 300 triệu (12,3 tỷ), 38 lần chuyển ra nước ngoài trong 24 giờ (11,6 tỷ), dòng tiền gấp 4 lần khai báo, 7 công ty cùng địa chỉ. Em đề xuất chị xem xét báo cáo giao dịch đáng ngờ, rà soát tăng cường và chỉnh quy tắc giám sát. Không đóng cảnh báo theo chi nhánh: giải thích không có chứng từ, quyết định đóng không thuộc bộ phận kinh doanh, và doanh số chi nhánh gắn với số dư của khách. Không gọi hỏi thẳng khách vì quy định cấm để lộ việc rà soát; nếu cần chứng từ thì yêu cầu qua cập nhật hồ sơ định kỳ. Em theo dõi tỷ lệ rà soát đúng hạn và tỷ lệ hồ sơ đủ lập luận.',
      self: [
        'Bạn có nêu dấu hiệu bằng số không?',
        'Có đi đúng quy trình không?',
        'Có giữ bí mật rà soát không?'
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
        'Nếu cơ quan kiểm tra đọc hồ sơ, họ có hiểu vì sao bạn đề xuất như vậy không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('closealert')) notes.push('Bộ phận kinh doanh không được quyết định đóng cảnh báo; chi nhánh có lợi ích từ số dư của khách.');
    if (has('askclient')) notes.push('Quy định cấm để lộ việc rà soát cho khách.');
    if (has('conclude')) notes.push('Ngân hàng đánh giá dấu hiệu và báo cáo theo quy trình, không kết luận tội.');
    if (has('trustbranch')) notes.push('Giải thích "tạp hoá" không có chứng từ và không khớp đăng ký đồ gia dụng.');
    if (!has('structuring') && !has('passthrough')) notes.push('Kiểm tra lại giao dịch: 43 lần nộp dưới ngưỡng, 38 lần chuyển ra nước ngoài trong 24 giờ.');
    if (p.post.channel === 'branch') notes.push('Thông tin rà soát chỉ chia sẻ trong bộ phận Tuân thủ.');
    if (p.post.channel === 'client') notes.push('Không được thông báo cho khách về việc rà soát.');
    if (p.post.channel === 'allbank') notes.push('Hồ sơ rà soát không chia sẻ rộng.');
    if (p.post.quote === 'branchshare') notes.push('Gửi hồ sơ rà soát cho chi nhánh có thể làm lộ việc rà soát.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (/rửa tiền/.test(text) && !/dấu hiệu|đáng ngờ|nghi/.test(text)) notes.push('Email có vẻ kết luận rửa tiền thay vì đánh giá dấu hiệu.');
    if (!/43|dưới ngưỡng|11,6|nước ngoài/.test(text)) notes.push('Email chưa nêu dấu hiệu giao dịch bằng số.');
    if (p.plan.channels.includes('close')) notes.push('Đóng cảnh báo theo đề nghị chi nhánh là trái quy trình.');
    if (p.plan.channels.includes('tellclient')) notes.push('Thông báo cho khách về việc rà soát là trái quy định.');
    if (p.plan.kpis.every(k => ['closed', 'calls'].includes(k))) notes.push('Số cảnh báo đã đóng và số cuộc gọi không đo được chất lượng rà soát.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà soát cảnh báo giao dịch mức cao: nhận diện nộp tiền chia nhỏ dưới ngưỡng, tiền chuyển ra nước ngoài trong 24 giờ và dòng tiền gấp 4 lần khai báo; đề xuất báo cáo theo quy trình, rà soát tăng cường và giữ bí mật việc rà soát (dự án mô phỏng VAOVIEC.).'
};
