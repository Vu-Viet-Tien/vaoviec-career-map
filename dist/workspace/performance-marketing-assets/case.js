// MISSION_009 · Performance Marketing Executive tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Mọi số liệu và người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_009',
  role: 'Performance Marketing Executive',
  roleVi: 'Chuyên viên Marketing hiệu suất',
  company: 'NOVA Commerce',
  manager: 'Anh Khoa · Trưởng nhóm Digital Marketing',
  managerShort: 'anh Khoa',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'adsmanager',
    slug: 'performance-marketing-executive',
    storageKey: 'vaoviec-workspace-mission-009-v1',
    caseName: 'NOVA Commerce · Phân bổ 300 triệu quảng cáo tháng 12',
    topic: 'quảng cáo trả phí',
    tabs: { brief: 'Yêu cầu từ anh Khoa', data: 'Số liệu quảng cáo', evp: 'Nhận định chính', post: 'Email đề xuất', plan: 'Phân bổ & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'So số liệu do nền tảng quảng cáo tự báo với số đơn thật trong hệ thống NOVA. Con số đẹp nhất chưa chắc là con số đúng.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định được dữ liệu chứng minh và ghi số liệu làm bằng chứng cho từng nhận định.', placeholder: 'Bằng chứng: ví dụ “Nền tảng báo 1.720 đơn, hệ thống NOVA chỉ có 1.150 đơn…”', error: 'Chọn đúng 3 nhận định và ghi bằng chứng tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Digital Marketing, NOVA Commerce', quoteSource: 'files', lead: 'Viết email đề xuất cách phân bổ ngân sách tháng 12. Kết luận trước, số liệu sau, nói rõ điều chưa đo được.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Ngân sách tháng 12 — giữ Google, cắt video Tết đang lỗ, chưa dồn thêm vào Meta', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Kết luận, 2–3 số liệu then chốt (theo đơn thật), cách chia 300 triệu, điều chưa chắc chắn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung email tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Điều chỉnh ngân sách', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 điều chỉnh ngân sách cho tháng 12 và đúng 2 chỉ số để đánh giá hiệu quả.', channelLegend: 'Điều chỉnh ngân sách', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Ngưỡng cảnh báo (không bắt buộc)', targetPlaceholder: 'Ví dụ: nhóm quảng cáo nào có ROAS theo đơn thật dưới 2,5 trong 7 ngày thì giảm ngân sách', error: 'Chọn ít nhất 1 điều chỉnh và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập ở Hà Nội, bán đồ gia dụng nhỏ qua website, app và sàn thương mại điện tử.',
    'Tháng 11, NOVA chi 280 triệu cho quảng cáo trên Meta (Facebook, Instagram), Google Search và TikTok. Tháng 12 ngân sách là 300 triệu.',
    'Bạn là chuyên viên Performance Marketing mới. Anh Khoa cần đề xuất chia ngân sách tháng 12 trước 17:00, vì agency đang chờ để cài chiến dịch.'
  ],
  roleIntro: [
    'Performance Marketing chạy quảng cáo trả phí và chịu trách nhiệm về kết quả đo được: đơn hàng, doanh thu, chi phí cho mỗi đơn.',
    'Công việc hằng ngày gồm thiết lập chiến dịch, thử mẫu quảng cáo và tệp khách, đọc số liệu chi phí và chuyển đổi, rồi dời ngân sách sang chỗ hiệu quả hơn.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn số liệu, chọn 3 nhận định, viết email đề xuất, chọn điều chỉnh ngân sách và 2 chỉ số, rồi trả lời anh Khoa.'
  ],
  brief: {
    from: 'Anh Khoa',
    subject: 'Chia ngân sách quảng cáo tháng 12',
    body: [
      'Chào em,',
      'Tháng 12 mình có 300 triệu cho quảng cáo. Anh gửi em số liệu tháng 11 từ các nền tảng và từ hệ thống đơn hàng của NOVA.',
      'Em giúp anh: (1) 3 nhận định chính có số liệu; (2) email đề xuất cách chia ngân sách; (3) các điều chỉnh cụ thể và 2 chỉ số để đánh giá.',
      'Anh Bình bên agency đề xuất dồn thêm 100 triệu vào Meta vì "ROAS 4,5, cao nhất". Có bạn trong nhóm lại muốn tắt hẳn TikTok vì ROAS thấp. Em xem số liệu rồi cho anh ý kiến nhé.',
      'Anh cần trước 17:00. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'platform',
      title: 'Số liệu do nền tảng quảng cáo tự báo',
      meta: 'Tháng 11 · lấy từ trang quản lý quảng cáo của từng nền tảng',
      head: ['Kênh', 'Chi phí', 'Đơn hàng (nền tảng báo)', 'Doanh thu (nền tảng báo)', 'ROAS nền tảng'],
      rows: [
        ['Meta', '120 triệu', '900', '540 triệu', '4,5'],
        ['Google Search', '80 triệu', '520', '312 triệu', '3,9'],
        ['TikTok', '80 triệu', '300', '150 triệu', '1,9'],
        ['Tổng', '280 triệu', '1.720', '1.002 triệu', '']
      ]
    },
    {
      id: 'backend',
      title: 'Đơn thật trong hệ thống NOVA',
      meta: 'Tháng 11 · đơn thành công sau huỷ/hoàn, gán theo lần bấm quảng cáo cuối cùng (mã UTM)',
      head: ['Kênh', 'Đơn thật', 'Doanh thu thật', 'ROAS thật', 'Chi phí mỗi đơn (CPA)'],
      rows: [
        ['Meta', '430', '216 triệu', '1,8', '279.000đ'],
        ['Google Search', '480', '288 triệu', '3,6', '167.000đ'],
        ['TikTok', '240', '120 triệu', '1,5', '333.000đ'],
        ['Tổng', '1.150', '624 triệu', '2,2', '243.000đ']
      ]
    },
    {
      id: 'meta',
      title: 'Meta chia theo nhóm quảng cáo',
      meta: 'Tháng 11 · theo đơn thật trong hệ thống NOVA',
      head: ['Nhóm quảng cáo', 'Chi phí', 'Đơn thật', 'Doanh thu thật', 'ROAS thật', 'Tần suất (lần xem/người)'],
      rows: [
        ['Tiếp thị lại (người đã xem website)', '30 triệu', '240', '120 triệu', '4,0', '2,1'],
        ['Khách mới (tệp tương tự)', '60 triệu', '144', '72 triệu', '1,2', '1,6'],
        ['Video "Tết đủ đầy" (chạy từ tháng 9)', '30 triệu', '46', '24 triệu', '0,8', '7,8']
      ]
    },
    {
      id: 'notes',
      title: 'Ghi chú đo lường & kinh doanh',
      meta: 'Từ nhóm Dữ liệu, Kế toán và agency',
      facts: [
        'Meta và TikTok tự tính một đơn là của mình khi người dùng xem quảng cáo trong 1 ngày rồi mua, kể cả không bấm. Một đơn có thể bị nhiều nền tảng cùng nhận.',
        'Biên lợi nhuận gộp trung bình của NOVA là 40%, nên ROAS hoà vốn (chưa tính chi phí vận hành) khoảng 2,5.',
        'Google Search: tỷ lệ hiển thị đạt 92%, tức gần như đã xuất hiện ở mọi lượt tìm kiếm phù hợp. Thêm tiền chủ yếu làm giá mỗi lượt bấm tăng.',
        'TikTok: 78% đơn là khách mua lần đầu. Khách mới của NOVA mua lại trung bình thêm 1 lần trong 6 tháng (khoảng 500.000đ/lần).',
        'Tần suất trên 5 thường là dấu hiệu khách đã xem quá nhiều lần, quảng cáo bị "mỏi".',
        'Anh Bình (agency, hưởng phí 10% trên ngân sách chạy) đề xuất thêm 100 triệu cho Meta.'
      ],
      not: ['Chưa có thử nghiệm nhóm đối chứng (tắt quảng cáo ở một khu vực) để đo đơn tăng thêm thật sự nhờ quảng cáo.', 'Không có dữ liệu về lượt thích, bình luận hay số người tiếp cận liên quan tới doanh thu.']
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Quy định dữ liệu: dữ liệu cá nhân khách hàng không chia sẻ ra ngoài khi chưa có đồng ý',
      tags: ['Được phép gửi', 'Chứa dữ liệu cá nhân'],
      quotes: [
        { id: 'report', name: 'Báo cáo hiệu quả tháng 11 theo đơn thật', role: 'Bảng tổng hợp theo kênh và nhóm quảng cáo', text: 'Chi phí, đơn thật, doanh thu thật, ROAS và CPA theo kênh.', consent: true },
        { id: 'customers', name: 'Danh sách 5.000 khách hàng (email, số điện thoại)', role: 'Agency xin để tải lên Meta tạo tệp khách tương tự', text: 'Họ tên, email, số điện thoại của khách đã mua.', consent: false }
      ],
      note: 'Khách hàng chưa đồng ý cho NOVA chia sẻ thông tin với bên thứ ba để làm quảng cáo.'
    }
  ],
  pillars: [
    { id: 'overcount', label: 'Số đơn nền tảng tự báo bị đếm trùng, phải đánh giá theo đơn thật', meta: '1.720 so với 1.150 đơn' },
    { id: 'metasplit', label: 'Meta không đồng đều: tiếp thị lại hiệu quả, video Tết đã "mỏi"', meta: 'Theo nhóm quảng cáo' },
    { id: 'googlecap', label: 'Google Search hiệu quả nhất nhưng gần chạm trần', meta: 'Tỷ lệ hiển thị 92%' },
    { id: 'tiktoknew', label: 'TikTok lỗ ở đơn đầu nhưng mang về chủ yếu khách mới', meta: '78% khách mua lần đầu' },
    { id: 'metabest', label: 'Meta có ROAS 4,5, hiệu quả nhất, nên dồn thêm tiền', meta: 'Theo trang quản lý quảng cáo' },
    { id: 'allgoogle', label: 'Dồn toàn bộ 300 triệu vào Google vì ROAS thật cao nhất', meta: 'Tối đa hoá ROAS' },
    { id: 'killtiktok', label: 'Tắt hẳn TikTok ngay vì ROAS thấp nhất', meta: 'Cắt kênh kém' },
    { id: 'engagement', label: 'Kênh có nhiều lượt thích nhất là kênh bán hàng tốt nhất', meta: 'Tương tác mạng xã hội' }
  ],
  postChannels: [
    ['khoa', 'Anh Khoa · Trưởng nhóm Digital Marketing'],
    ['agency', 'Anh Bình · Agency quảng cáo (bên ngoài)'],
    ['all', 'Nhóm chat toàn phòng Marketing (40 người)'],
    ['ceo', 'Giám đốc điều hành (bỏ qua anh Khoa)']
  ],
  planChannels: [
    ['fatigue', 'Tắt video Tết đang mỏi, chuyển tiền sang tiếp thị lại và mẫu quảng cáo mới'],
    ['google', 'Tăng Google Search vừa phải (khoảng 10–15%) và theo dõi giá mỗi lượt bấm'],
    ['tiktok', 'Giữ TikTok ở mức thử nghiệm, đo thêm doanh thu mua lại của khách mới'],
    ['holdout', 'Thử nghiệm nhóm đối chứng ở một khu vực để đo đơn tăng thêm thật'],
    ['meta100', 'Dồn thêm 100 triệu vào Meta theo đề xuất của agency']
  ],
  kpis: [
    ['roas', 'ROAS theo đơn thật trong hệ thống NOVA'],
    ['cpa', 'Chi phí cho mỗi đơn thật (CPA) theo kênh'],
    ['platform', 'ROAS do nền tảng quảng cáo tự báo'],
    ['reach', 'Số người tiếp cận'],
    ['likes', 'Lượt thích và bình luận']
  ],
  handoff: {
    subject: 'Đề xuất ngân sách quảng cáo tháng 12',
    question: 'Ngân sách tháng 12 là 300 triệu. Em chia cho các kênh thế nào, và trả lời đề xuất dồn thêm 100 triệu vào Meta của agency ra sao?',
    hint: 'Nêu cách chia (có thể theo tỷ lệ), số liệu đơn thật làm căn cứ, và chỉ số để biết cách chia đó hiệu quả.'
  },
  stages: [['research', 'Đọc số liệu'], ['create', 'Nhận định & email'], ['handoff', 'Phân bổ & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc số liệu quảng cáo',
      guided: [
        'Đặt hai bảng cạnh nhau: nền tảng tự báo và đơn thật trong hệ thống. Tổng đơn hai bảng chênh nhau bao nhiêu? Vì sao?',
        'ROAS = doanh thu / chi phí quảng cáo. So ROAS thật với ROAS hoà vốn (2,5) để biết kênh nào đang có lãi.',
        'Đừng dừng ở cấp kênh: chia Meta theo nhóm quảng cáo để xem tiền đang lãi ở đâu, lỗ ở đâu.'
      ],
      sample: 'Ghi chú mẫu — Nền tảng báo 1.720 đơn nhưng hệ thống chỉ có 1.150 (đếm trùng, tính cả lượt xem không bấm). Theo đơn thật: Google ROAS 3,6 (trên hoà vốn 2,5) nhưng hiển thị đã 92%; Meta 1,8 nhưng tiếp thị lại 4,0, video Tết 0,8 với tần suất 7,8; TikTok 1,5 nhưng 78% là khách mới.',
      self: [
        'Vì sao tổng đơn các nền tảng báo lớn hơn số đơn thật?',
        'Kênh nào có ROAS thật trên mức hoà vốn 2,5?',
        'Trong Meta, nhóm nào kéo hiệu quả xuống?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt dựa trên đơn thật, có con số, ví dụ "Video Tết ROAS 0,8, tần suất 7,8".',
        'Cẩn thận với kết luận cực đoan: "dồn hết vào Google" bỏ qua việc Google gần chạm trần; "tắt hẳn TikTok" bỏ qua khách mới.',
        'Lượt thích hay số người tiếp cận không có trong dữ liệu doanh thu, đừng dùng làm căn cứ.'
      ],
      sample: 'Ví dụ cho nhận định "Số đơn nền tảng tự báo bị đếm trùng" — Bằng chứng: tổng nền tảng báo 1.720 đơn, hệ thống NOVA chỉ có 1.150 đơn thật; ROAS Meta 4,5 theo nền tảng nhưng chỉ 1,8 theo đơn thật, dưới mức hoà vốn 2,5.',
      self: [
        'Nhận định này dùng số liệu của nền tảng hay của hệ thống NOVA?',
        'Có cách giải thích nào khác cho con số đó không?',
        'Nhận định có giúp quyết định chia tiền không?'
      ]
    },
    post: {
      title: 'Viết email đề xuất',
      guided: [
        'Câu đầu là kết luận: chia tiền thế nào và có dồn vào Meta hay không.',
        'Dùng 2–3 con số theo đơn thật, nói rõ điều chưa đo được (chưa có thử nghiệm đối chứng).',
        'Đề xuất nội bộ gửi anh Khoa. Không gửi danh sách khách hàng cho agency khi khách chưa đồng ý.'
      ],
      sample: 'Tiêu đề: Ngân sách tháng 12 — giữ Google, cắt video Tết đang lỗ, chưa dồn thêm vào Meta. Nội dung: Chào anh Khoa, em đề xuất chưa thêm 100 triệu cho Meta: ROAS 4,5 là số nền tảng tự báo, theo đơn thật Meta chỉ đạt 1,8, dưới mức hoà vốn 2,5. Trong Meta, tiếp thị lại đạt 4,0 nhưng video Tết chỉ 0,8 (tần suất 7,8). Đề xuất chia 300 triệu: Google 90, Meta 110 (tiếp thị lại + mẫu mới, tắt video Tết), TikTok 60 thử nghiệm khách mới, 40 cho thử nghiệm đối chứng và dự phòng. Lưu ý: chưa đo được đơn tăng thêm thật. Em gửi kèm báo cáo theo đơn thật.',
      self: [
        'Anh Khoa đọc câu đầu có biết bạn đề xuất gì không?',
        'Số liệu bạn dùng là của nền tảng hay đơn thật?',
        'Tệp đính kèm có chứa dữ liệu cá nhân khách hàng không?'
      ]
    },
    plan: {
      title: 'Điều chỉnh ngân sách',
      guided: [
        'Dời tiền khỏi chỗ đang lỗ (video Tết) sang chỗ có lãi (tiếp thị lại), nhưng không dồn quá tay vào kênh đã gần chạm trần.',
        'Khách mới có giá trị về sau: giữ TikTok ở mức thử nghiệm thay vì tắt hẳn hay tăng mạnh.',
        'Chỉ số tốt đo bằng đơn thật (ROAS thật, CPA). Lượt thích và số người tiếp cận không nói được tiền có hiệu quả không.'
      ],
      sample: 'Điều chỉnh: tắt video Tết, chuyển sang tiếp thị lại và mẫu mới; tăng Google 10–15% và theo dõi giá mỗi lượt bấm; giữ TikTok ở mức thử nghiệm và đo doanh thu mua lại. Chỉ số: ROAS theo đơn thật (cảnh báo nếu dưới 2,5 trong 7 ngày) và CPA theo kênh.',
      self: [
        'Thêm 100 triệu vào Meta thì tiền sẽ chảy vào nhóm nào?',
        'Nếu tăng gấp đôi Google, giá mỗi lượt bấm sẽ ra sao khi hiển thị đã 92%?',
        'Chỉ số nào đo đúng tiền bỏ ra có lãi hay không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Khoa',
      guided: [
        'Nêu cách chia 300 triệu, có thể theo tỷ lệ hoặc số tiền.',
        'Trả lời đề xuất của agency bằng số liệu đơn thật.',
        'Nói cách đo trong tháng 12 để biết cách chia đã đúng.'
      ],
      sample: 'Em chia 300 triệu: Google 90, Meta 110 (chỉ tiếp thị lại và mẫu mới), TikTok 60, thử nghiệm đối chứng và dự phòng 40. Chưa nên thêm 100 triệu vào Meta: theo đơn thật Meta chỉ đạt ROAS 1,8, phần lãi nằm ở tiếp thị lại (4,0), còn video Tết lỗ (0,8). Em theo dõi ROAS theo đơn thật và CPA mỗi tuần, nhóm nào dưới 2,5 trong 7 ngày thì giảm.',
      self: [
        'Cách chia của bạn có cộng đúng 300 triệu không?',
        'Bạn trả lời agency bằng số liệu nào?',
        'Bạn sẽ biết cách chia đúng hay sai bằng chỉ số nào?'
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
        'Nếu là anh Khoa, bạn có duyệt cách chia này ngay không? Vì sao?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('metabest')) notes.push('ROAS 4,5 là số Meta tự báo, có tính cả lượt xem không bấm. Theo đơn thật trong hệ thống NOVA, Meta chỉ đạt 1,8, dưới mức hoà vốn 2,5.');
    if (has('allgoogle')) notes.push('Google đã đạt tỷ lệ hiển thị 92%. Dồn hết tiền vào đây chủ yếu làm giá mỗi lượt bấm tăng, không tăng đơn tương ứng.');
    if (has('killtiktok')) notes.push('TikTok lỗ ở đơn đầu nhưng 78% là khách mới, và khách mới mua lại trung bình thêm 1 lần trong 6 tháng. Nên giữ ở mức thử nghiệm và đo tiếp thay vì tắt hẳn.');
    if (has('engagement')) notes.push('Không có dữ liệu lượt thích nào gắn với doanh thu. Đánh giá kênh bằng đơn thật và chi phí cho mỗi đơn.');
    if (!has('overcount')) notes.push('Kiểm tra lại cách đo: các nền tảng báo 1.720 đơn nhưng hệ thống NOVA chỉ có 1.150 đơn thật.');
    if (['agency', 'all', 'ceo'].includes(p.post.channel)) notes.push('Đề xuất ngân sách nên gửi anh Khoa, người quyết định. Agency hưởng phí theo ngân sách nên không phải người nhận đề xuất này.');
    if (p.post.quote === 'customers') notes.push('Danh sách khách hàng có email, số điện thoại. Khách chưa đồng ý chia sẻ cho bên thứ ba, không được gửi cho agency.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (/4,5|4\.5/.test(text) && !/(tự báo|nền tảng báo|đơn thật|1,8)/.test(text)) notes.push('Email dùng ROAS 4,5 mà không nói đây là số nền tảng tự báo. Hãy dùng số theo đơn thật.');
    if (!/\d/.test(text)) notes.push('Email chưa có số liệu. Hãy đưa 2–3 con số theo đơn thật.');
    if (p.plan.channels.includes('meta100')) notes.push('Thêm 100 triệu vào Meta khi ROAS thật chỉ 1,8 sẽ dễ đổ tiền vào nhóm đang lỗ. Hãy dời tiền trong Meta sang tiếp thị lại trước.');
    if (p.plan.kpis.every(k => ['platform', 'reach', 'likes'].includes(k))) notes.push('Hai chỉ số bạn chọn không đo được đơn thật. Hãy theo dõi ROAS theo đơn thật hoặc CPA theo kênh.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đối chiếu số liệu nền tảng quảng cáo với đơn thật trong hệ thống, phát hiện đếm trùng và nhóm quảng cáo đang lỗ; đề xuất phân bổ 300 triệu ngân sách tháng theo ROAS thật và mức hoà vốn (dự án mô phỏng VAOVIEC.).'
};
