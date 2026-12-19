// MISSION_018 · Logistics Coordinator (Điều phối logistics) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Nhà vận chuyển, cước phí và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_018',
  role: 'Logistics Coordinator',
  roleVi: 'Chuyên viên Điều phối logistics',
  company: 'NOVA Commerce',
  manager: 'Anh Phong · Trưởng nhóm Logistics',
  managerShort: 'anh Phong',
  deadline: '16:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'dispatch',
    slug: 'logistics-coordinator',
    storageKey: 'vaoviec-workspace-mission-018-v1',
    caseName: 'NOVA Commerce · Chọn nhà vận chuyển cho 1.200 đơn đi miền Trung trước Tết',
    topic: 'điều phối vận chuyển',
    tabs: { brief: 'Yêu cầu từ anh Phong', data: 'Báo giá & hiệu suất', evp: 'Nhận định', post: 'Email xác nhận', plan: 'Phương án & theo dõi', handoff: 'Bàn giao' },
    dataLead: 'Đọc báo giá, hiệu suất giao hàng 3 tháng, năng lực xe của 3 nhà vận chuyển và điều kiện đơn hàng. Cước thấp nhất chưa chắc là tổng chi phí thấp nhất.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho quyết định và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Bên C rẻ nhất 21.000đ/đơn nhưng hoàn hàng 6%, chi phí hoàn 35.000đ/đơn…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Logistics, NOVA Commerce', quoteSource: 'files', lead: 'Viết email xác nhận đặt xe với nhà vận chuyển bạn chọn. Câu đầu nêu số đơn, ngày lấy hàng và yêu cầu giao.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Xác nhận lấy 1.200 đơn miền Trung ngày 18/12 — giao trước 23/12', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Số đơn, kho lấy hàng, thời gian, cam kết giao, hàng dễ vỡ, cách báo sự cố…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Phương án', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc trong phương án vận chuyển và đúng 2 chỉ số theo dõi.', channelLegend: 'Phương án', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: ≥ 95% đơn giao trước 23/12, hoàn hàng ≤ 2%', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, kho chính ở Bắc Ninh.',
    'Đợt sale cuối năm có 1.200 đơn đi Đà Nẵng, Huế, Quảng Nam. NOVA đã cam kết với khách giao trước ngày 23/12. Khoảng 30% đơn là đồ gia dụng dễ vỡ (ấm thuỷ tinh, bộ chén).',
    'Bạn là chuyên viên điều phối logistics mới. Anh Phong giao bạn chọn nhà vận chuyển và đặt xe lấy hàng ngày 18/12.'
  ],
  roleIntro: [
    'Chuyên viên Điều phối logistics lên kế hoạch vận chuyển, làm việc với nhà vận chuyển, theo dõi lịch trình, xử lý chậm trễ, hư hỏng và đối chiếu chi phí.',
    'Làm tốt không chỉ là chọn cước rẻ, mà là hàng tới đúng hạn, nguyên vẹn, với tổng chi phí thấp, kể cả chi phí khi có sự cố.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email xác nhận, chọn phương án và 2 chỉ số, rồi trả lời anh Phong.'
  ],
  brief: {
    from: 'Anh Phong',
    subject: 'Chọn nhà vận chuyển 1.200 đơn miền Trung',
    body: [
      'Chào em,',
      'Mình có 1.200 đơn đi miền Trung, lấy hàng ngày 18/12, phải giao trước 23/12. Em giúp anh: (1) so 3 nhà vận chuyển và chọn 3 nhận định, có số; (2) viết email xác nhận đặt xe với bên em chọn; (3) chọn phương án và 2 chỉ số theo dõi.',
      'Lưu ý: Tài chính muốn chọn bên rẻ nhất vì "cuối năm phải tiết kiệm". Sale bên vận chuyển C còn hứa "giao 2 ngày, không lo vỡ" nhưng chưa có gì trên giấy.',
      'Anh cần trước 16:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'quotes',
      title: 'Báo giá 3 nhà vận chuyển (giả lập)',
      meta: 'Cước trung bình mỗi đơn Bắc Ninh → miền Trung',
      head: ['Nhà vận chuyển', 'Cước/đơn', 'Thời gian giao', 'Bảo hiểm vỡ hỏng', 'Năng lực ngày 18/12'],
      rows: [
        ['A · Vận tải Sông Hồng', '28.000đ', '3–4 ngày', 'Có, đền theo giá trị khai báo', '1.200 đơn'],
        ['B · Giao nhanh Miền Trung', '24.000đ', '3–4 ngày', 'Có, tối đa 500.000đ/đơn', '800 đơn'],
        ['C · Chuyển phát Tiết Kiệm', '21.000đ', '4–6 ngày', 'Không', '1.200 đơn']
      ]
    },
    {
      id: 'performance',
      title: 'Hiệu suất giao hàng 3 tháng qua tuyến miền Trung',
      meta: 'Từ hệ thống theo dõi đơn của NOVA',
      head: ['Nhà vận chuyển', 'Số đơn', 'Đúng hạn', 'Vỡ hỏng', 'Hoàn hàng'],
      rows: [
        ['A', '3.400', '96%', '0,4%', '1,5%'],
        ['B', '2.100', '94%', '0,9%', '2,0%'],
        ['C', '1.500', '81%', '2,6%', '6,0%']
      ]
    },
    {
      id: 'cost',
      title: 'Chi phí khi có sự cố',
      meta: 'Từ Kế toán và CSKH',
      facts: [
        'Mỗi đơn hoàn: NOVA trả cước chiều về và xử lý lại khoảng 35.000đ/đơn.',
        'Mỗi đơn vỡ hỏng không có bảo hiểm: NOVA gửi hàng thay, chi phí trung bình 180.000đ/đơn.',
        'Mỗi đơn giao trễ sau 23/12: NOVA tặng voucher 50.000đ theo cam kết.',
        'Ước tính chi phí trung bình mỗi đơn gồm cước và sự cố: A khoảng 30.000đ, B khoảng 27.000đ, C khoảng 42.000đ.'
      ]
    },
    {
      id: 'orders',
      title: 'Điều kiện lô hàng',
      meta: 'Từ kho Bắc Ninh',
      facts: [
        '1.200 đơn, trong đó khoảng 360 đơn dễ vỡ (ấm thuỷ tinh, bộ chén), giá trị trung bình 650.000đ/đơn.',
        'Kho đóng xong hàng sáng 18/12; xe phải lấy trong ngày 18/12.',
        'Khoảng 4 ngày từ 18/12 tới 23/12, nên thời gian giao 4–6 ngày có thể trễ cam kết.',
        'Hợp đồng khung với A và B đã ký; với C chưa có hợp đồng, chỉ có tin nhắn của sale.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ nhà vận chuyển cần',
      tags: ['Được phép gửi nhà vận chuyển', 'Không gửi ra ngoài'],
      quotes: [
        { id: 'manifest', name: 'Bảng kê 1.200 kiện: mã đơn, tỉnh, khối lượng, đánh dấu hàng dễ vỡ', role: 'Thông tin cần cho lấy hàng và giao', text: 'Không gồm giá bán hay lịch sử mua của khách.', consent: true },
        { id: 'compare', name: 'Bảng so sánh báo giá của cả 3 nhà vận chuyển', role: 'Tài liệu nội bộ', text: 'Cước và đánh giá hiệu suất của từng bên.', consent: false }
      ],
      note: 'Bảng so sánh báo giá là tài liệu nội bộ, không gửi cho nhà vận chuyển.'
    }
  ],
  pillars: [
    { id: 'total', label: 'Bên C rẻ nhất về cước nhưng tổng chi phí cao nhất khi tính sự cố', meta: 'C khoảng 42.000đ/đơn so với A 30.000đ, B 27.000đ' },
    { id: 'deadline', label: 'Thời gian giao 4–6 ngày của C có thể trễ cam kết 23/12', meta: 'Đúng hạn 81%, chỉ có khoảng 4 ngày' },
    { id: 'fragile', label: '360 đơn dễ vỡ cần bên có bảo hiểm và tỷ lệ vỡ thấp', meta: 'A vỡ 0,4%, đền theo giá trị khai báo' },
    { id: 'capacity', label: 'B chỉ nhận được 800 đơn ngày 18/12', meta: 'Cần thêm phương án cho 400 đơn còn lại' },
    { id: 'cheap', label: 'Chọn C vì cước rẻ nhất giúp tiết kiệm cuối năm', meta: 'Tiết kiệm 8.400.000đ cước so với A' },
    { id: 'promise', label: 'Sale C hứa giao 2 ngày nên rủi ro trễ thấp', meta: 'Tin nhắn của sale' },
    { id: 'volume', label: 'A có nhiều đơn nhất 3 tháng qua nên chắc chắn tốt nhất', meta: '3.400 đơn' },
    { id: 'weight', label: 'Khối lượng kiện là yếu tố quyết định chính', meta: 'Chưa có số liệu khác biệt' }
  ],
  postChannels: [
    ['carrier', 'Nhà vận chuyển đã chọn (đầu mối điều phối theo hợp đồng)'],
    ['allthree', 'Gửi chung cả 3 nhà vận chuyển để họ ép giá nhau'],
    ['salec', 'Sale bên C qua Zalo cá nhân'],
    ['finance', 'Phòng Tài chính']
  ],
  planChannels: [
    ['split', 'B nhận 800 đơn thường, A nhận 400 đơn gồm 360 đơn dễ vỡ'],
    ['allA', 'A nhận cả 1.200 đơn, đánh dấu riêng 360 đơn dễ vỡ'],
    ['track', 'Theo dõi hằng ngày, báo khách ngay đơn nào có nguy cơ trễ sau 21/12'],
    ['allC', 'Giao toàn bộ cho C để tiết kiệm cước'],
    ['verbal', 'Đặt C theo lời hứa giao 2 ngày của sale, chưa cần hợp đồng']
  ],
  kpis: [
    ['ontime', 'Tỷ lệ đơn giao trước 23/12'],
    ['damage', 'Tỷ lệ đơn vỡ hỏng và hoàn hàng'],
    ['costper', 'Tổng chi phí logistics mỗi đơn (cước + sự cố)'],
    ['freight', 'Chỉ riêng cước vận chuyển mỗi đơn'],
    ['calls', 'Số cuộc gọi với nhà vận chuyển']
  ],
  event: {
    id: 'E18-xe-tre',
    at: '14:45',
    from: 'Anh Phong',
    subject: 'Xe lấy hàng có thể trễ',
    body: [
      'Em ơi, bên vận chuyển vừa báo xe lấy hàng ngày 18/12 có thể tới muộn 5 tiếng vì kẹt xe ở cửa ngõ Hà Nội, tức tới khoảng 20:00.',
      'Kho chỉ có người tới 18:00. Em đề xuất xử lý thế nào để vẫn kịp 23/12?'
    ],
    prompt: 'Em đề xuất xử lý thế nào?',
    hint: 'Gợi ý: hỏi giờ xe chắc chắn, phối hợp kho tăng ca hay chia chuyến, ưu tiên đơn nào đi trước, khi nào cần báo khách.',
    min: 60
  },
  handoff: {
    subject: 'Đề xuất nhà vận chuyển cho 1.200 đơn miền Trung',
    question: 'Mình nên đặt bên nào, vì sao? Em trả lời thế nào với đề xuất chọn bên rẻ nhất của Tài chính?',
    hint: 'Nêu bên chọn và cách chia đơn, so tổng chi phí mỗi đơn chứ không chỉ cước, rủi ro trễ hạn và vỡ hỏng, chỉ số theo dõi.'
  },
  stages: [['research', 'So nhà vận chuyển'], ['create', 'Nhận định & email'], ['handoff', 'Phương án & bàn giao']],
  assistant: {
    research: {
      title: 'So nhà vận chuyển',
      guided: [
        'So trên tổng chi phí mỗi đơn: cước cộng chi phí hoàn hàng, vỡ hỏng và giao trễ.',
        'Kiểm tra năng lực ngày 18/12 và thời gian giao so với hạn 23/12.',
        'Lời hứa của sale chưa có trên hợp đồng thì chưa phải căn cứ.'
      ],
      sample: 'Ghi chú mẫu — Cước: A 28k, B 24k, C 21k. Tổng ước tính: A ~30k, B ~27k, C ~42k (C hoàn 6%, vỡ 2,6%, không bảo hiểm). Đúng hạn: A 96%, B 94%, C 81%; C giao 4–6 ngày, chỉ còn ~4 ngày. B chỉ nhận 800 đơn. 360 đơn dễ vỡ: A vỡ 0,4%, đền theo giá trị khai báo. C chưa có hợp đồng.',
      self: [
        'Bên nào rẻ nhất khi tính cả sự cố?',
        'Bên nào có thể trễ hạn 23/12?',
        'Ai nhận được bao nhiêu đơn ngày 18/12?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số và gắn với quyết định, ví dụ "C cước 21k nhưng tổng 42k/đơn".',
        'Cẩn thận với cước rẻ: tiết kiệm 8,4 triệu cước nhưng có thể tốn hơn ở hoàn hàng và vỡ hỏng.',
        'Nhiều đơn nhất không có nghĩa là tốt nhất; hãy nhìn tỷ lệ.'
      ],
      sample: 'Ví dụ cho nhận định "tổng chi phí" — Số liệu: C cước 21.000đ nhưng hoàn 6% (35.000đ/đơn) và vỡ 2,6% không bảo hiểm (180.000đ/đơn), tổng khoảng 42.000đ/đơn, cao hơn A 30.000đ và B 27.000đ.',
      self: [
        'Nhận định có con số không?',
        'Nó giúp chọn bên nào hay chia đơn thế nào không?',
        'Bạn có đang tin lời hứa chưa có trên giấy không?'
      ]
    },
    post: {
      title: 'Viết email xác nhận',
      guided: [
        'Gửi đầu mối của nhà vận chuyển đã chọn. Câu đầu: số đơn, ngày giờ lấy hàng, hạn giao.',
        'Nêu rõ 360 đơn dễ vỡ, yêu cầu khai báo giá trị và cách báo sự cố.',
        'Chỉ đính kèm bảng kê kiện. Không gửi bảng so sánh báo giá nội bộ.'
      ],
      sample: 'Tiêu đề: Xác nhận lấy 400 đơn miền Trung ngày 18/12 — giao trước 23/12. Nội dung: Chào anh/chị, NOVA xác nhận đặt xe lấy 400 đơn tại kho Bắc Ninh ngày 18/12 từ 13:00, giao Đà Nẵng, Huế, Quảng Nam trước 23/12 theo hợp đồng khung. Trong đó 360 đơn dễ vỡ đã đánh dấu, nhờ bên mình khai báo giá trị để được bảo hiểm. Nếu đơn nào có nguy cơ trễ sau 21/12, nhờ báo em trong ngày. Em gửi kèm bảng kê kiện.',
      self: [
        'Nhà vận chuyển đọc câu đầu có biết phải làm gì, khi nào không?',
        'Hàng dễ vỡ đã được nói rõ chưa?',
        'Tệp đính kèm có lộ thông tin nội bộ không?'
      ]
    },
    plan: {
      title: 'Phương án và chỉ số',
      guided: [
        'Chọn theo tổng chi phí và rủi ro: B rẻ nhất khi tính sự cố nhưng chỉ nhận 800 đơn; A an toàn cho hàng dễ vỡ.',
        'Giao hết cho C hay đặt theo lời hứa miệng là rủi ro trễ hạn và vỡ hỏng.',
        'Chỉ số tốt đo kết quả cho khách và tổng chi phí. Chỉ đo cước hay số cuộc gọi không cho biết giao có tốt không.'
      ],
      sample: 'Phương án: B nhận 800 đơn thường, A nhận 400 đơn gồm 360 đơn dễ vỡ; theo dõi hằng ngày, báo khách sớm nếu nguy cơ trễ. Chỉ số: tỷ lệ đơn giao trước 23/12 (≥ 95%) và tổng chi phí logistics mỗi đơn (cước + sự cố).',
      self: [
        'Phương án có đủ năng lực cho 1.200 đơn ngày 18/12 không?',
        'Hàng dễ vỡ đi với bên nào?',
        'Chỉ số có đo được kết quả giao hàng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Phong',
      guided: [
        'Trả lời thẳng: đặt bên nào, chia đơn thế nào.',
        'Trả lời Tài chính bằng tổng chi phí mỗi đơn, không chỉ cước.',
        'Nêu rủi ro còn lại và cách theo dõi.'
      ],
      sample: 'Em đề xuất B nhận 800 đơn thường, A nhận 400 đơn gồm 360 đơn dễ vỡ. Tính cả sự cố, B khoảng 27.000đ/đơn, A 30.000đ, còn C rẻ nhất về cước (21.000đ) nhưng tổng khoảng 42.000đ vì hoàn 6%, vỡ 2,6% không bảo hiểm, và giao 4–6 ngày có thể trễ 23/12. Nên chọn C sẽ tốn hơn chứ không tiết kiệm. Lời hứa giao 2 ngày của sale C chưa có trên hợp đồng. Em theo dõi tỷ lệ giao trước 23/12 và tổng chi phí mỗi đơn.',
      self: [
        'Bạn có so tổng chi phí chứ không chỉ cước không?',
        'Phương án có bảo vệ hàng dễ vỡ không?',
        'Anh Phong có biết rủi ro nào còn lại không?'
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
        'Nếu là anh Phong, bạn có duyệt phương án này ngay không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('cheap')) notes.push('Cước C rẻ nhất (21.000đ) nhưng tính cả hoàn hàng, vỡ hỏng thì khoảng 42.000đ/đơn, đắt nhất trong 3 bên.');
    if (has('promise')) notes.push('Lời hứa giao 2 ngày của sale C chưa có trên hợp đồng. Số liệu 3 tháng: C đúng hạn 81%, giao 4–6 ngày.');
    if (has('volume')) notes.push('Số đơn nhiều chưa nói lên chất lượng. Hãy so tỷ lệ đúng hạn, vỡ hỏng và hoàn hàng.');
    if (has('weight')) notes.push('Tài liệu không có số liệu cho thấy khối lượng kiện quyết định lựa chọn.');
    if (!has('total')) notes.push('Kiểm tra lại tổng chi phí mỗi đơn: A ~30.000đ, B ~27.000đ, C ~42.000đ khi tính sự cố.');
    if (p.post.channel === 'allthree') notes.push('Gửi chung cả 3 bên làm lộ thông tin và không phải là email xác nhận đặt xe. Gửi đầu mối của bên đã chọn.');
    if (p.post.channel === 'salec') notes.push('Đặt xe qua Zalo cá nhân với bên chưa có hợp đồng thì không có căn cứ khi có sự cố.');
    if (p.post.channel === 'finance') notes.push('Email xác nhận đặt xe cần gửi nhà vận chuyển. Báo Tài chính ở phần bàn giao.');
    if (p.post.quote === 'compare') notes.push('Bảng so sánh báo giá là tài liệu nội bộ. Chỉ gửi bảng kê kiện.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/vỡ|dễ vỡ|fragile/.test(text)) notes.push('Email chưa nói về hàng dễ vỡ. Có khoảng 360 đơn cần đánh dấu và khai báo giá trị.');
    if (!/23\/12|23-12|23\.12/.test(text)) notes.push('Email chưa nêu hạn giao trước 23/12.');
    if (p.plan.channels.includes('allC')) notes.push('Giao toàn bộ cho C: tổng chi phí cao hơn và có thể trễ 23/12.');
    if (p.plan.channels.includes('verbal')) notes.push('Đặt theo lời hứa miệng, chưa có hợp đồng, thì không có căn cứ đòi bồi thường.');
    if (p.plan.kpis.every(k => ['freight', 'calls'].includes(k))) notes.push('Hai chỉ số bạn chọn không đo được hàng có tới đúng hạn và nguyên vẹn không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'So sánh 3 nhà vận chuyển cho 1.200 đơn theo tổng chi phí mỗi đơn (cước và sự cố), tỷ lệ đúng hạn và vỡ hỏng; đề xuất chia đơn theo năng lực và hàng dễ vỡ, viết email xác nhận đặt xe và chỉ số theo dõi (dự án mô phỏng VAOVIEC.).'
};
