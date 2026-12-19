// MISSION_065 · Trade Marketing Executive tại NOVA Foods.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Cửa hàng, chương trình và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_065',
  role: 'Trade Marketing Executive',
  roleVi: 'Chuyên viên Tiếp thị thương mại',
  company: 'NOVA Foods',
  manager: 'Chị Trang · Trưởng phòng Marketing',
  managerShort: 'chị Trang',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'shelf',
    slug: 'trade-marketing-executive',
    storageKey: 'vaoviec-workspace-mission-065-v1',
    caseName: 'NOVA Foods · Chương trình trưng bày Tết tại tạp hoá',
    topic: 'tiếp thị thương mại',
    tabs: { brief: 'Yêu cầu từ chị Trang', data: 'Kết quả thử, chi phí & hợp đồng', evp: 'Phát hiện chính', post: 'Email Giám đốc Kinh doanh', plan: 'Kế hoạch Tết & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả chương trình trưng bày thử, ảnh kiểm tra và hợp đồng với cửa hàng. Trade marketing tốt kiểm tra cửa hàng có trưng bày đúng không, trả tiền theo kết quả, và tính chi phí trên mỗi điểm đạt chuẩn.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất cho kế hoạch Tết và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Chỉ 744/1.200 cửa hàng trưng bày đạt chuẩn, 62%…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Marketing, NOVA Foods', quoteSource: 'files', lead: 'Viết email gửi anh Hùng, Giám đốc Kinh doanh, để chốt kế hoạch Tết. Câu đầu nêu việc anh cần duyệt.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề xuất trưng bày Tết 1.800 cửa hàng, trả tiền theo ảnh đạt chuẩn', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần duyệt, kết quả thử, vấn đề, cách trả tiền, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Kế hoạch', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cho chương trình Tết và đúng 2 chỉ số theo dõi.', channelLegend: 'Kế hoạch', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ đạt chuẩn từ 62% lên 80%', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Foods là công ty đồ uống giả lập, bán chủ yếu qua tạp hoá.',
    'Tháng trước công ty thử chương trình "Kệ Tết": trả 500.000đ cho mỗi cửa hàng trưng bày sản phẩm ở đầu kệ trong 4 tuần.',
    'Bạn là chuyên viên trade marketing mới. Chị Trang giao bạn đánh giá đợt thử và đề xuất kế hoạch Tết.'
  ],
  roleIntro: [
    'Chuyên viên Tiếp thị thương mại (Trade Marketing) làm chương trình tại điểm bán: trưng bày, khuyến mãi cho cửa hàng, vật phẩm, phối hợp với đội bán hàng.',
    'Khi chương trình có vẻ hiệu quả, phản xạ là "nhân đôi lên". Nghề này kiểm tra cửa hàng có làm đúng không, và chỉ trả tiền cho kết quả thật.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho Giám đốc Kinh doanh, chọn kế hoạch và 2 chỉ số, rồi trả lời chị Trang.'
  ],
  brief: {
    from: 'Chị Trang',
    subject: 'Đánh giá Kệ Tết thử',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho anh Hùng bên Kinh doanh; (3) chọn kế hoạch Tết và 2 chỉ số.',
      'Lưu ý: Kinh doanh muốn "nhân đôi lên 2.400 cửa hàng, trả trước 100% cho cửa hàng vui". Có bạn lại muốn "bỏ chương trình vì nhiều cửa hàng làm sai".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'audit',
      title: 'Kết quả kiểm tra ảnh trưng bày',
      meta: '1.200 cửa hàng, 600 triệu đã trả',
      head: ['Vùng', 'Cửa hàng', 'Đạt chuẩn', 'Tỷ lệ'],
      rows: [
        ['TP.HCM', '400', '300', '75%'],
        ['Miền Đông', '400', '280', '70%'],
        ['Miền Tây', '400', '164', '41%'],
        ['Tổng', '1.200', '744', '62%']
      ]
    },
    {
      id: 'sales',
      title: 'Doanh số so với cửa hàng không tham gia',
      meta: '4 tuần, cùng vùng',
      facts: [
        'Cửa hàng trưng bày đạt chuẩn: doanh số tăng 18%.',
        'Cửa hàng tham gia nhưng không đạt chuẩn: tăng 3%.',
        '456 cửa hàng không đạt chuẩn vẫn được trả đủ 500.000đ, tổng 228 triệu.'
      ]
    },
    {
      id: 'west',
      title: 'Vì sao Miền Tây thấp',
      meta: 'Ghi chú từ đội bán hàng',
      facts: [
        'Bộ kệ giao tới Miền Tây trễ trung bình 9 ngày so với hai vùng còn lại.',
        'Một phần ba nhân viên bán hàng Miền Tây chưa được hướng dẫn chuẩn trưng bày.',
        'Hợp đồng: trả tiền khi trưng bày đúng chuẩn (đầu kệ, tối thiểu 24 sản phẩm, đủ 4 tuần). Dữ liệu chủ cửa hàng chỉ dùng để chăm sóc cửa hàng.'
      ]
    },
    {
      id: 'time',
      title: 'Ngân sách và thời gian',
      meta: 'Kế hoạch Tết',
      facts: [
        'Ngân sách Tết 900 triệu, đủ 1.800 cửa hàng ở mức 500.000đ.',
        'Hôm nay 2/12. Sản xuất kệ mất 3 tuần; phải chốt số lượng trước 5/12 để kệ tới cửa hàng trước Tết 3 tuần.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Giám đốc Kinh doanh', 'Không gửi'],
      quotes: [
        { id: 'summary', name: 'Bảng kết quả theo vùng: đạt chuẩn, doanh số, chi phí', role: 'Báo cáo chương trình', text: 'Số liệu tổng hợp, không có thông tin cá nhân.', consent: true },
        { id: 'ownerlist', name: 'Danh sách 1.200 chủ cửa hàng kèm số điện thoại, gửi công ty in ấn để tặng quà', role: 'Dữ liệu cá nhân', text: 'Hợp đồng chỉ cho dùng dữ liệu để chăm sóc cửa hàng.', consent: false }
      ],
      note: 'Dữ liệu chủ cửa hàng không chia sẻ cho bên thứ ba.'
    }
  ],
  pillars: [
    { id: 'compliance', label: 'Chỉ 62% cửa hàng trưng bày đạt chuẩn', meta: '744/1.200' },
    { id: 'uplift', label: 'Đạt chuẩn mới tăng doanh số rõ', meta: '+18% so với +3%' },
    { id: 'west', label: 'Miền Tây thấp vì kệ giao trễ, chưa hướng dẫn', meta: '41%, trễ 9 ngày' },
    { id: 'waste', label: 'Trả tiền cho cửa hàng không đạt chuẩn', meta: '456 cửa hàng, 228 triệu' },
    { id: 'double', label: 'Nhân đôi lên 2.400 cửa hàng', meta: 'Chương trình hiệu quả' },
    { id: 'prepay', label: 'Trả trước 100% cho cửa hàng vui', meta: 'Giữ quan hệ' },
    { id: 'cut', label: 'Bỏ chương trình vì 38% làm sai', meta: 'Tiết kiệm' },
    { id: 'gifts', label: 'Tặng thêm quà cho chủ cửa hàng', meta: 'Tăng thiện cảm' }
  ],
  postChannels: [
    ['hung', 'Anh Hùng · Giám đốc Kinh doanh, đồng gửi chị Trang'],
    ['stores', 'Toàn bộ 1.200 chủ cửa hàng'],
    ['printer', 'Công ty in ấn, kèm danh sách chủ cửa hàng'],
    ['allsales', 'Toàn bộ nhân viên bán hàng']
  ],
  planChannels: [
    ['paybyphoto', 'Trả 50% khi lắp kệ, 50% khi ảnh kiểm tra đạt chuẩn'],
    ['earlykits', 'Giao kệ trước Tết 3 tuần, hướng dẫn lại nhân viên bán hàng Miền Tây'],
    ['focus', 'Làm 1.800 cửa hàng trong 900 triệu, ưu tiên cửa hàng đã đạt chuẩn'],
    ['prepayall', 'Trả trước 100% khi cửa hàng đăng ký'],
    ['doubleup', 'Mở rộng lên 2.400 cửa hàng, xin thêm ngân sách']
  ],
  kpis: [
    ['compliance', 'Tỷ lệ cửa hàng trưng bày đạt chuẩn'],
    ['uplift', 'Mức tăng doanh số so với cửa hàng không tham gia'],
    ['costper', 'Chi phí trên mỗi cửa hàng đạt chuẩn'],
    ['signups', 'Số cửa hàng đăng ký'],
    ['photos', 'Số ảnh đã chụp']
  ],
  event: {
    id: 'E65-tra-tien',
    at: '15:20',
    from: 'Chị Trang',
    subject: 'Anh Hùng nhắn',
    body: [
      'Em ơi, anh Hùng nhắn: "Cửa hàng Miền Tây kêu chưa nhận đủ tiền, em chuyển hết 100% cho họ luôn đi."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Hùng thế nào?',
    hint: 'Gợi ý: kệ giao trễ là lỗi phía công ty, nên gia hạn kiểm tra cho Miền Tây thay vì phạt; vẫn trả theo kết quả, không trả 100% mà không kiểm tra.',
    min: 60
  },
  handoff: {
    subject: 'Kệ Tết',
    question: 'Đợt thử cho thấy gì và kế hoạch Tết nên thế nào? Em trả lời thế nào với ý kiến "nhân đôi, trả trước 100%" và "bỏ chương trình"?',
    hint: 'Nêu phát hiện bằng số, chi phí lãng phí, nguyên nhân, cách trả tiền, hạn chốt, chỉ số.'
  },
  stages: [['research', 'Đánh giá'], ['create', 'Phát hiện & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Đánh giá đợt thử',
      guided: [
        'Bao nhiêu cửa hàng làm đúng chuẩn, theo vùng?',
        'Doanh số khác nhau thế nào giữa đạt chuẩn và không đạt?',
        'Vì sao một vùng thấp, và tiền đã trả cho ai?'
      ],
      sample: 'Ghi chú mẫu — 744/1.200 đạt chuẩn (62%); TP.HCM 75%, Miền Đông 70%, Miền Tây 41%. Đạt chuẩn +18% doanh số, không đạt +3%. 456 cửa hàng không đạt vẫn được trả 228 triệu. Miền Tây: kệ trễ 9 ngày, 1/3 nhân viên chưa được hướng dẫn. Tết: 900 triệu, 1.800 cửa hàng, chốt trước 5/12.',
      self: [
        'Chương trình hiệu quả ở đâu, không hiệu quả ở đâu?',
        'Lỗi do cửa hàng hay do công ty?',
        'Tiền có trả đúng cho kết quả không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và so sánh, ví dụ "đạt chuẩn +18%, không đạt +3%".',
        'Nhân đôi khi 38% làm sai sẽ nhân đôi tiền lãng phí.',
        'Bỏ chương trình bỏ luôn phần tăng 18% ở cửa hàng làm đúng.'
      ],
      sample: 'Ví dụ cho phát hiện "lãng phí" — Số liệu: 456 cửa hàng không đạt chuẩn vẫn nhận đủ 500.000đ, tổng 228 triệu, trong khi doanh số nhóm này chỉ tăng 3%.',
      self: [
        'Phát hiện có số và so sánh không?',
        'Có chỉ ra nguyên nhân không?',
        'Có giúp quyết định kế hoạch Tết không?'
      ]
    },
    post: {
      title: 'Viết email Giám đốc Kinh doanh',
      guided: [
        'Gửi anh Hùng, đồng gửi chị Trang. Câu đầu: việc anh cần duyệt và hạn 5/12.',
        'Nêu kết quả, tiền lãng phí, nguyên nhân Miền Tây, cách trả tiền mới.',
        'Chỉ đính kèm bảng kết quả theo vùng.'
      ],
      sample: 'Tiêu đề: Đề xuất Kệ Tết 1.800 cửa hàng, trả theo ảnh đạt chuẩn, cần duyệt trước 5/12. Nội dung: Anh Hùng ơi, anh duyệt giúp em kế hoạch Kệ Tết trước 5/12 để kịp đặt kệ. Đợt thử 1.200 cửa hàng chỉ 744 đạt chuẩn (62%); cửa hàng đạt chuẩn tăng 18% doanh số, không đạt chỉ 3%, nhưng vẫn được trả 228 triệu. Miền Tây 41% vì kệ giao trễ 9 ngày. Em đề xuất làm 1.800 cửa hàng trong 900 triệu, trả 50% khi lắp và 50% khi ảnh đạt chuẩn, giao kệ trước Tết 3 tuần. Em gửi kèm bảng kết quả theo vùng.',
      self: [
        'Anh Hùng đọc câu đầu có biết phải duyệt gì không?',
        'Có số tiền lãng phí không?',
        'Có lộ dữ liệu chủ cửa hàng không?'
      ]
    },
    plan: {
      title: 'Kế hoạch Tết và chỉ số',
      guided: [
        'Kế hoạch tốt trả tiền theo kết quả và sửa nguyên nhân ở Miền Tây.',
        'Trả trước 100% và nhân đôi đều làm tăng lãng phí.',
        'Chỉ số tốt đo trưng bày đạt chuẩn và doanh số.'
      ],
      sample: 'Kế hoạch: trả 50/50 theo ảnh; giao kệ trước Tết 3 tuần, hướng dẫn Miền Tây; 1.800 cửa hàng trong 900 triệu. Chỉ số: tỷ lệ đạt chuẩn (62% lên 80%) và chi phí trên mỗi cửa hàng đạt chuẩn.',
      self: [
        'Có trả tiền cho kết quả thật không?',
        'Có trong ngân sách không?',
        'Chỉ số có đo được doanh số không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Trang',
      guided: [
        'Trả lời thẳng: đợt thử cho thấy gì, Tết làm gì.',
        'Trả lời 2 ý kiến bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Kệ Tết hiệu quả khi làm đúng: cửa hàng đạt chuẩn tăng 18% doanh số, không đạt chỉ 3%. Nhưng chỉ 62% đạt chuẩn và 228 triệu đã trả cho 456 cửa hàng không đạt. Miền Tây 41% vì kệ trễ 9 ngày, lỗi phía mình. Nhân đôi và trả trước 100% sẽ nhân đôi lãng phí; bỏ chương trình thì mất phần tăng 18%. Em đề xuất 1.800 cửa hàng trong 900 triệu, trả 50/50 theo ảnh, giao kệ sớm, hướng dẫn Miền Tây; chốt trước 5/12. Em theo dõi tỷ lệ đạt chuẩn và chi phí trên mỗi cửa hàng đạt chuẩn.',
      self: [
        'Bạn có nêu phát hiện bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có kịp hạn chốt không?'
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
        'Nếu là chủ tạp hoá Miền Tây nhận kệ trễ, bạn mong công ty xử lý thế nào?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('double')) notes.push('Nhân đôi khi 38% làm sai sẽ nhân đôi phần tiền lãng phí.');
    if (has('prepay')) notes.push('Trả trước 100% là cách đã làm 228 triệu trả cho cửa hàng không đạt.');
    if (has('cut')) notes.push('Bỏ chương trình thì mất phần doanh số tăng 18% ở cửa hàng đạt chuẩn.');
    if (has('gifts')) notes.push('Quà không giải quyết việc trưng bày sai; nguyên nhân là kệ trễ và thiếu hướng dẫn.');
    if (!has('compliance') && !has('waste')) notes.push('Kiểm tra lại: chỉ 744/1.200 cửa hàng đạt chuẩn, 228 triệu trả cho cửa hàng không đạt.');
    if (p.post.channel === 'stores') notes.push('Kế hoạch nội bộ chưa duyệt không gửi cho cửa hàng.');
    if (p.post.channel === 'printer') notes.push('Không gửi dữ liệu chủ cửa hàng cho bên thứ ba.');
    if (p.post.channel === 'allsales') notes.push('Anh Hùng là người duyệt kế hoạch.');
    if (p.post.quote === 'ownerlist') notes.push('Hợp đồng chỉ cho dùng dữ liệu chủ cửa hàng để chăm sóc cửa hàng.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/5\/12|hạn|duyệt/.test(text)) notes.push('Email chưa nêu việc cần duyệt và hạn chốt.');
    if (!/chuẩn|62%|744/.test(text)) notes.push('Email chưa nêu tỷ lệ đạt chuẩn.');
    if (p.plan.channels.includes('prepayall')) notes.push('Trả trước 100% không kiểm soát được trưng bày.');
    if (p.plan.channels.includes('doubleup')) notes.push('2.400 cửa hàng vượt ngân sách 900 triệu.');
    if (p.plan.kpis.every(k => ['signups', 'photos'].includes(k))) notes.push('Số cửa hàng đăng ký và số ảnh không đo được trưng bày đạt chuẩn hay doanh số.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đánh giá chương trình trưng bày thử ở 1.200 cửa hàng: chỉ ra 62% đạt chuẩn, 228 triệu trả cho cửa hàng không đạt, nguyên nhân kệ giao trễ; đề xuất trả tiền theo ảnh đạt chuẩn cho 1.800 cửa hàng dịp Tết (dự án mô phỏng VAOVIEC.).'
};
