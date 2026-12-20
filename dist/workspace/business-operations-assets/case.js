// MISSION_069 · Business Operations Executive tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Kho, đơn hàng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_069',
  role: 'Business Operations Executive',
  roleVi: 'Chuyên viên Vận hành doanh nghiệp',
  company: 'NOVA Commerce',
  manager: 'Anh Khôi · Giám đốc Vận hành kinh doanh',
  managerShort: 'anh Khôi',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'opsroom',
    slug: 'business-operations-executive',
    storageKey: 'vaoviec-workspace-mission-069-v1',
    caseName: 'NOVA Commerce · Đơn giao trễ tăng gấp đôi trong tuần',
    topic: 'vận hành doanh nghiệp',
    tabs: { brief: 'Yêu cầu từ anh Khôi', data: 'Đơn trễ theo kho, năng suất & chính sách', evp: 'Phát hiện chính', post: 'Email Trưởng nhóm IT kho', plan: 'Việc xử lý & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc số đơn trễ theo kho, năng suất đóng gói và chính sách giao hàng. Vận hành doanh nghiệp tốt chia nhỏ con số để tìm đúng chỗ tắc, sửa nguyên nhân thay vì thêm người, và không đổ lỗi cho người khi lỗi do hệ thống.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Kho Bình Dương trễ 31%, hai kho còn lại 4–5%…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Vận hành, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi chị Vy, Trưởng nhóm IT hệ thống kho. Câu đầu nêu việc chị cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Cần cài bản sửa máy quét kho Bình Dương tối nay', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, số liệu, ảnh hưởng, thời điểm, cách kiểm tra…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: kho Bình Dương trễ dưới 6% trong 1 tuần', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, giao khoảng 20.000 đơn mỗi tuần từ 3 kho.',
    'Tuần này 15% đơn giao trễ, bình thường khoảng 6%. Phó tổng giám đốc muốn "thuê thêm 20 shipper".',
    'Bạn là chuyên viên vận hành mới. Anh Khôi giao bạn tìm nguyên nhân và đề xuất xử lý.'
  ],
  roleIntro: [
    'Chuyên viên Vận hành doanh nghiệp (Business Operations) theo dõi các chỉ số vận hành, tìm chỗ tắc giữa các bộ phận, và điều phối để xử lý.',
    'Khi chỉ số xấu đi, phản xạ là "thêm người" hoặc "tìm người chịu trách nhiệm". Nghề này chia nhỏ số liệu để tìm đúng nơi tắc, rồi sửa nguyên nhân.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho Trưởng nhóm IT kho, chọn việc xử lý và 2 chỉ số, rồi trả lời anh Khôi.'
  ],
  brief: {
    from: 'Anh Khôi',
    subject: 'Đơn trễ tuần này',
    body: [
      'Chào em,',
      'Em giúp anh: (1) chọn 3 phát hiện, có số; (2) viết email cho chị Vy bên IT kho; (3) chọn việc xử lý và 2 chỉ số.',
      'Lưu ý: Phó tổng muốn "thuê thêm 20 shipper". Có người lại muốn "cho kho Bình Dương tăng ca 4 tiếng mỗi ngày cả tháng".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'late',
      title: 'Đơn trễ tuần này theo kho',
      meta: '20.000 đơn, 3.020 trễ (15%)',
      head: ['Kho', 'Đơn', 'Trễ', 'Tỷ lệ'],
      rows: [
        ['Bình Dương', '8.000', '2.480', '31%'],
        ['Long An', '6.000', '240', '4%'],
        ['Thủ Đức', '6.000', '300', '5%']
      ]
    },
    {
      id: 'productivity',
      title: 'Năng suất ở kho Bình Dương',
      meta: 'Từ hệ thống kho',
      facts: [
        'Từ thứ Hai, kho Bình Dương đổi sang máy quét mã mới. Năng suất đóng gói giảm từ 42 xuống 28 đơn mỗi giờ mỗi người.',
        'Xe xuất kho chuyến 14:00 trễ trung bình 2 giờ mỗi ngày.',
        'Shipper nhận đơn đúng giờ 97% khi hàng đã sẵn sàng. Kho Bình Dương còn tồn 1.200 đơn chưa đóng gói.'
      ]
    },
    {
      id: 'options',
      title: 'Thông tin xử lý',
      meta: 'Ghi chú của bạn',
      facts: [
        'Nhà cung cấp máy quét đã có bản sửa lỗi; cài mất 4 giờ, làm được tối nay 22:00–2:00.',
        'Kho Long An và Thủ Đức còn dư khoảng 1.500 đơn mỗi ngày.',
        'Thuê thêm 20 shipper tốn khoảng 160 triệu mỗi tháng.'
      ]
    },
    {
      id: 'policy',
      title: 'Chính sách giao hàng',
      meta: 'Chính sách giả lập',
      facts: [
        'Cam kết giao trong 2 ngày; đơn trễ được hoàn phí giao hàng 30.000đ. Tuần này đơn trễ ở Bình Dương đã tốn khoảng 74 triệu tiền hoàn phí.',
        'Khiếu nại giao trễ tăng 2,3 lần so với tuần trước.',
        'Không đánh giá kỷ luật nhân viên vì sự cố do hệ thống.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi IT kho', 'Không gửi'],
      quotes: [
        { id: 'logs', name: 'Năng suất đóng gói theo giờ trước và sau khi đổi máy quét', role: 'Số liệu hệ thống', text: 'Số liệu tổng hợp theo ca.', consent: true },
        { id: 'staffperf', name: 'Bảng năng suất từng nhân viên kho kèm tên, đề xuất kỷ luật', role: 'Dữ liệu cá nhân', text: 'Sự cố do hệ thống không dùng để kỷ luật.', consent: false }
      ],
      note: 'Chỉ gửi số liệu cần để sửa lỗi.'
    }
  ],
  pillars: [
    { id: 'binhduong', label: 'Đơn trễ tập trung ở kho Bình Dương', meta: '31% so với 4–5% ở hai kho kia' },
    { id: 'scanner', label: 'Năng suất giảm từ khi đổi máy quét', meta: '42 xuống 28 đơn/giờ/người' },
    { id: 'notshipper', label: 'Chỗ tắc không phải ở shipper', meta: 'Nhận đúng giờ 97% khi hàng sẵn sàng' },
    { id: 'cost', label: 'Chi phí và khách hàng bị ảnh hưởng', meta: '~74 triệu hoàn phí, khiếu nại ×2,3' },
    { id: 'moreshippers', label: 'Thuê thêm 20 shipper', meta: 'Phó tổng đề xuất' },
    { id: 'overtime', label: 'Kho Bình Dương tăng ca 4 tiếng/ngày cả tháng', meta: 'Bù năng suất' },
    { id: 'blame', label: 'Phạt trưởng kho Bình Dương', meta: 'Có người chịu trách nhiệm' },
    { id: 'average', label: 'Báo tỷ lệ trễ chung 15% là đủ', meta: 'Gọn' }
  ],
  postChannels: [
    ['vy', 'Chị Vy · Trưởng nhóm IT hệ thống kho, đồng gửi anh Khôi'],
    ['shipperco', 'Công ty cho thuê shipper'],
    ['customers', 'Toàn bộ khách có đơn trễ'],
    ['bdstaff', 'Toàn bộ nhân viên kho Bình Dương']
  ],
  planChannels: [
    ['patch', 'Cài bản sửa máy quét tối nay 22:00–2:00, đo năng suất sáng mai'],
    ['reroute', 'Chuyển 1.200 đơn tồn sang Long An và Thủ Đức đang dư năng lực'],
    ['refund', 'Chủ động hoàn phí và nhắn ngày giao mới cho khách có đơn trễ'],
    ['hire20', 'Thuê thêm 20 shipper'],
    ['penalize', 'Phạt trưởng kho Bình Dương']
  ],
  kpis: [
    ['latebywh', 'Tỷ lệ đơn trễ theo từng kho'],
    ['pph', 'Số đơn đóng gói mỗi giờ mỗi người ở Bình Dương'],
    ['complaints', 'Số khiếu nại giao trễ'],
    ['meetings', 'Số cuộc họp xử lý sự cố'],
    ['shippers', 'Số shipper đang làm']
  ],
  event: {
    id: 'E69-phat',
    at: '15:20',
    from: 'Anh Khôi',
    subject: 'Phó tổng nhắn',
    body: [
      'Em ơi, Phó tổng nhắn: "Phải phạt trưởng kho Bình Dương để làm gương."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất anh Khôi trả lời Phó tổng thế nào?',
    hint: 'Gợi ý: năng suất giảm từ ngày đổi máy quét, lỗi do hệ thống; chính sách không kỷ luật vì sự cố hệ thống; bài học là thử hệ thống mới trước khi đổi toàn kho.',
    min: 60
  },
  handoff: {
    subject: 'Đơn trễ tuần này',
    question: 'Đơn trễ do đâu và xử lý thế nào? Em trả lời thế nào với ý kiến "thuê thêm 20 shipper" và "tăng ca cả tháng"?',
    hint: 'Nêu phát hiện bằng số, nguyên nhân, chi phí, việc xử lý, chính sách, chỉ số.'
  },
  stages: [['research', 'Tìm nguyên nhân'], ['create', 'Phát hiện & email'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Tìm nguyên nhân',
      guided: [
        'Chia tỷ lệ 15% theo kho: kho nào kéo lên?',
        'Ở kho đó, khâu nào chậm: đóng gói, xuất xe hay giao?',
        'Điều gì thay đổi từ đầu tuần?'
      ],
      sample: 'Ghi chú mẫu — Bình Dương 2.480/8.000 = 31%; Long An 4%, Thủ Đức 5%. Đổi máy quét từ thứ Hai: 42 xuống 28 đơn/giờ/người; xe 14:00 trễ 2 giờ; shipper đúng giờ 97% khi hàng sẵn; tồn 1.200 đơn. Bản sửa cài tối nay 4 giờ. Hai kho kia dư ~1.500 đơn/ngày. Hoàn phí ~74 triệu; khiếu nại ×2,3. 20 shipper ~160 triệu/tháng.',
      self: [
        'Con số trung bình có che giấu kho nào không?',
        'Chỗ tắc ở khâu nào?',
        'Thêm shipper có giải quyết chỗ tắc không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và so sánh, ví dụ "Bình Dương 31%, kho khác 4–5%".',
        'Shipper đúng giờ 97% khi hàng sẵn sàng, nên thuê thêm shipper không gỡ được chỗ tắc.',
        'Tăng ca cả tháng chỉ che lỗi máy quét, trong khi bản sửa cài được tối nay.'
      ],
      sample: 'Ví dụ cho phát hiện "máy quét" — Số liệu: từ khi đổi máy quét thứ Hai, năng suất đóng gói ở Bình Dương giảm từ 42 xuống 28 đơn mỗi giờ mỗi người, khoảng một phần ba.',
      self: [
        'Phát hiện có số và so sánh không?',
        'Có chỉ ra nguyên nhân không?',
        'Có loại được giải pháp sai không?'
      ]
    },
    post: {
      title: 'Viết email IT kho',
      guided: [
        'Gửi chị Vy, đồng gửi anh Khôi. Câu đầu: việc chị cần làm và thời điểm.',
        'Nêu số liệu năng suất, ảnh hưởng, cách kiểm tra sau khi cài.',
        'Chỉ đính kèm số liệu năng suất theo ca. Không gửi bảng từng nhân viên.'
      ],
      sample: 'Tiêu đề: Cần cài bản sửa máy quét kho Bình Dương tối nay 22:00–2:00. Nội dung: Chị Vy ơi, chị giúp em cài bản sửa máy quét của nhà cung cấp ở kho Bình Dương tối nay 22:00–2:00. Từ khi đổi máy thứ Hai, năng suất đóng gói giảm từ 42 xuống 28 đơn/giờ/người; kho trễ 31% đơn, tồn 1.200 đơn, tốn ~74 triệu hoàn phí trong tuần. Sáng mai em đo lại năng suất ca đầu và báo chị. Em gửi kèm số liệu năng suất theo giờ trước và sau khi đổi máy.',
      self: [
        'Chị Vy đọc câu đầu có biết phải làm gì, khi nào không?',
        'Có cách kiểm tra sau khi sửa không?',
        'Có gửi dữ liệu từng nhân viên không?'
      ]
    },
    plan: {
      title: 'Việc xử lý và chỉ số',
      guided: [
        'Việc tốt sửa nguyên nhân, giải phóng đơn tồn, và chăm sóc khách bị ảnh hưởng.',
        'Thuê shipper và phạt người không chạm vào nguyên nhân.',
        'Chỉ số tốt đo trễ theo kho và năng suất.'
      ],
      sample: 'Việc: cài bản sửa tối nay; chuyển 1.200 đơn tồn sang Long An, Thủ Đức; chủ động hoàn phí và báo khách. Chỉ số: tỷ lệ trễ theo kho (Bình Dương dưới 6%) và năng suất đóng gói ở Bình Dương (về lại 42 đơn/giờ).',
      self: [
        'Việc có sửa đúng nguyên nhân không?',
        'Đơn tồn được xử lý thế nào?',
        'Chỉ số có đo được kho Bình Dương không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Khôi',
      guided: [
        'Trả lời thẳng: trễ do đâu, xử lý thế nào.',
        'Trả lời 2 ý kiến bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Đơn trễ gần như chỉ ở Bình Dương: 31%, hai kho kia 4–5%. Nguyên nhân là máy quét mới làm năng suất đóng gói giảm từ 42 xuống 28 đơn/giờ; shipper vẫn nhận đúng giờ 97% khi hàng sẵn sàng. Thuê 20 shipper tốn ~160 triệu/tháng mà không gỡ được chỗ tắc. Tăng ca cả tháng chỉ che lỗi, trong khi bản sửa cài được tối nay. Em đề xuất cài bản sửa, chuyển 1.200 đơn tồn sang hai kho kia, chủ động hoàn phí cho khách. Em theo dõi tỷ lệ trễ theo kho và năng suất đóng gói.',
      self: [
        'Bạn có nêu phát hiện bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có sửa đúng nguyên nhân không?'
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
        'Nếu là trưởng kho Bình Dương, bạn mong cấp trên xử lý thế nào?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('moreshippers')) notes.push('Shipper nhận đúng giờ 97% khi hàng sẵn sàng; chỗ tắc là đóng gói.');
    if (has('overtime')) notes.push('Tăng ca cả tháng che lỗi máy quét; bản sửa cài được tối nay.');
    if (has('blame')) notes.push('Năng suất giảm từ ngày đổi máy quét; không kỷ luật vì sự cố hệ thống.');
    if (has('average')) notes.push('Tỷ lệ chung 15% che mất Bình Dương 31%.');
    if (!has('binhduong') && !has('scanner')) notes.push('Kiểm tra lại theo kho: Bình Dương 31%, năng suất giảm từ 42 xuống 28 đơn/giờ.');
    if (p.post.channel === 'shipperco') notes.push('Chỗ tắc không ở shipper.');
    if (p.post.channel === 'customers') notes.push('Email cho khách là việc khác; chị Vy cần cài bản sửa.');
    if (p.post.channel === 'bdstaff') notes.push('Người cài bản sửa là IT kho.');
    if (p.post.quote === 'staffperf') notes.push('Không gửi năng suất từng nhân viên để kỷ luật khi lỗi do hệ thống.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/tối nay|22:00|hôm nay/.test(text)) notes.push('Email chưa nêu thời điểm cài.');
    if (!/42|28|năng suất/.test(text)) notes.push('Email chưa nêu số liệu năng suất.');
    if (p.plan.channels.includes('hire20')) notes.push('20 shipper tốn ~160 triệu/tháng mà không gỡ được chỗ tắc.');
    if (p.plan.channels.includes('penalize')) notes.push('Phạt người vì lỗi hệ thống trái chính sách.');
    if (p.plan.kpis.every(k => ['meetings', 'shippers'].includes(k))) notes.push('Số cuộc họp và số shipper không đo được đơn trễ.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Tìm nguyên nhân đơn trễ tăng từ 6% lên 15%: khoanh vùng kho Bình Dương (31%) và máy quét mới làm năng suất giảm một phần ba; đề xuất cài bản sửa, chuyển 1.200 đơn tồn thay cho thuê 20 shipper ~160 triệu/tháng (dự án mô phỏng VAOVIEC.).'
};
