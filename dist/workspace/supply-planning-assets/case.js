// MISSION_037 · Supply Planner (Hoạch định cung ứng) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Dự báo, năng lực nhà cung cấp và số liệu kho trong case đều là giả lập.
const CASE = {
  id: 'MISSION_037',
  role: 'Supply Planner',
  roleVi: 'Chuyên viên Hoạch định cung ứng',
  company: 'NOVA Commerce',
  manager: 'Anh Phong · Trưởng nhóm Chuỗi cung ứng',
  managerShort: 'anh Phong',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'supply',
    slug: 'supply-planning',
    storageKey: 'vaoviec-workspace-mission-037-v1',
    caseName: 'NOVA Commerce · Kế hoạch cung ứng nồi chiên NC-5L cho mùa Tết',
    topic: 'hoạch định cung ứng',
    tabs: { brief: 'Yêu cầu từ anh Phong', data: 'Dự báo, tồn kho & năng lực', evp: 'Nhận định', post: 'Email nhà cung cấp', plan: 'Kế hoạch & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc dự báo theo tuần, tồn kho, hàng đang về, năng lực và thời gian giao của nhà cung cấp, chỗ trống trong kho. Kế hoạch tốt vừa đủ hàng, vừa vừa kho, vừa không tồn sau Tết.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho kế hoạch và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Cần thêm 4.500 máy = 9.000 nhu cầu + 1.000 an toàn − 2.500 tồn − 3.000 đang về…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Chuỗi cung ứng, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi đầu mối cung ứng của Hưng Phát. Câu đầu nêu số lượng, lịch giao đề nghị.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: NOVA đặt thêm 4.500 NC-5L, giao 2 đợt 8/1 và 16/1', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Số lượng, lịch giao từng đợt, hạn xác nhận, lý do chia đợt, điều cần Hưng Phát xác nhận…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong kế hoạch', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cho kế hoạch cung ứng và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc trong kế hoạch', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ đáp ứng đơn ≥ 98%, tồn sau Tết dưới 30 ngày bán', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Nồi chiên NC-5L là sản phẩm bán chạy nhất, năm ngoái hết hàng 9 ngày trước Tết.',
    'Tết năm nay rơi vào cuối tháng 1. Nhà cung cấp duy nhất của NC-5L là Hưng Phát.',
    'Bạn là chuyên viên hoạch định cung ứng mới. Anh Phong giao bạn lập kế hoạch nhập hàng.'
  ],
  roleIntro: [
    'Chuyên viên Hoạch định cung ứng chuyển dự báo nhu cầu thành kế hoạch đặt hàng, cân với tồn kho, thời gian giao, năng lực nhà cung cấp, chỗ kho và vốn, rồi theo dõi để điều chỉnh.',
    'Thiếu hàng thì mất doanh thu; thừa hàng thì giữ vốn và chật kho. Nghề này tính kỹ con số và lịch, không đặt theo cảm giác.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email nhà cung cấp, chọn việc trong kế hoạch và 2 chỉ số, rồi trả lời anh Phong.'
  ],
  brief: {
    from: 'Anh Phong',
    subject: 'Kế hoạch cung ứng NC-5L cho Tết',
    body: [
      'Chào em,',
      'Năm nay không được hết hàng NC-5L trước Tết nữa. Em giúp anh: (1) chọn 3 nhận định, có số; (2) viết email đặt hàng với anh Khoa bên Hưng Phát; (3) chọn việc trong kế hoạch và 2 chỉ số.',
      'Lưu ý: anh Dũng bên Kinh doanh nói "cứ đặt 15.000 máy một lần cho chắc". Có bạn đề xuất chuyển hết sang đường hàng không cho nhanh.',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'forecast',
      title: 'Dự báo nhu cầu NC-5L',
      meta: 'Từ nhóm Hoạch định nhu cầu; sai số trung bình ±10%',
      head: ['Giai đoạn', 'Nhu cầu dự báo (máy)'],
      rows: [
        ['26/12 – 7/1', '2.500'],
        ['8/1 – 15/1', '3.000'],
        ['16/1 – 25/1 (cao điểm)', '3.500'],
        ['Tháng 2 (sau Tết)', '1.800 cả tháng, giảm khoảng 50%']
      ]
    },
    {
      id: 'stock',
      title: 'Tồn kho & hàng đang về',
      meta: 'Hệ thống kho, sáng nay',
      facts: [
        'Tồn kho NC-5L: 2.500 máy.',
        'Đơn đang về: 3.000 máy, giao ngày 26/12.',
        'Tồn kho an toàn theo quy định: 1.000 máy (khoảng 3 ngày bán cao điểm).'
      ]
    },
    {
      id: 'supplier',
      title: 'Năng lực Hưng Phát',
      meta: 'Xác nhận qua điện thoại hôm qua',
      facts: [
        'Thời gian giao 21 ngày kể từ khi xác nhận đơn.',
        'Năng lực thêm cho NOVA: tối đa 3.000 máy mỗi 2 tuần.',
        'Đặt trước 18/12 có thể giao 3.000 máy ngày 8/1 và 1.500 máy ngày 16/1.',
        'Vận chuyển hàng không: chi phí gấp 4 lần đường bộ, chỉ dùng cho lô gấp.'
      ]
    },
    {
      id: 'space',
      title: 'Chỗ kho & tính nhanh',
      meta: 'Ghi chú của bạn',
      facts: [
        'Chỗ kho dành cho NC-5L: tối đa khoảng 6.000 máy cùng lúc.',
        'Cần thêm: 9.000 nhu cầu + 1.000 an toàn − 2.500 tồn − 3.000 đang về = 4.500 máy.',
        'Nếu đặt 15.000 máy: dư khoảng 10.500 máy sau Tết, bằng gần 6 tháng bán tháng 2, vượt chỗ kho.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ nhà cung cấp cần',
      tags: ['Được phép gửi Hưng Phát', 'Không gửi'],
      quotes: [
        { id: 'weekly', name: 'Lịch nhận hàng NC-5L theo tuần đến hết tháng 1', role: 'Kế hoạch giao nhận', text: 'Chỉ số lượng NC-5L cần nhận mỗi đợt.', consent: true },
        { id: 'allfc', name: 'Dự báo toàn bộ sản phẩm kèm biên lợi nhuận và giá nhập các nhà cung cấp', role: 'Tài liệu nội bộ', text: 'Biên lợi nhuận, giá nhập nhà cung cấp khác.', consent: false }
      ],
      note: 'Biên lợi nhuận và giá nhập của nhà cung cấp khác là bí mật thương mại.'
    }
  ],
  pillars: [
    { id: 'gap', label: 'Cần đặt thêm 4.500 máy để đủ nhu cầu và tồn an toàn', meta: '9.000 + 1.000 − 2.500 − 3.000' },
    { id: 'split', label: 'Chia 2 đợt 8/1 và 16/1 để vừa chỗ kho và năng lực', meta: 'Kho tối đa ~6.000; Hưng Phát 3.000 mỗi 2 tuần' },
    { id: 'deadline', label: 'Phải xác nhận đơn trước 18/12', meta: 'Giao trong 21 ngày' },
    { id: 'posttet', label: 'Nhu cầu sau Tết giảm khoảng 50%, không nên đặt dư', meta: 'Tháng 2 chỉ 1.800 máy' },
    { id: 'order15k', label: 'Đặt 15.000 máy một lần cho chắc', meta: 'Ý kiến Kinh doanh' },
    { id: 'allair', label: 'Chuyển hết sang hàng không cho nhanh', meta: 'Đề xuất' },
    { id: 'nosafety', label: 'Bỏ tồn kho an toàn để đỡ chật kho', meta: 'Tiết kiệm chỗ' },
    { id: 'waitjan', label: 'Đợi xem bán tuần đầu tháng 1 rồi mới đặt', meta: 'Cho chắc số' }
  ],
  postChannels: [
    ['khoa', 'Anh Khoa · Đầu mối cung ứng Hưng Phát'],
    ['hpsales', 'Nhóm chat bán hàng chung của Hưng Phát với nhiều nhà bán lẻ'],
    ['rival', 'Đối thủ cạnh tranh của Hưng Phát để hỏi giá'],
    ['warehouse', 'Kho NOVA']
  ],
  planChannels: [
    ['po2', 'Đặt 4.500 máy, giao 3.000 ngày 8/1 và 1.500 ngày 16/1; xác nhận trước 18/12'],
    ['weekly', 'Họp hằng tuần với Kinh doanh so bán thực tế với dự báo, điều chỉnh lô 16/1 nếu lệch hơn 10%'],
    ['airbackup', 'Giữ phương án hàng không chỉ cho lô bù gấp nếu bán vượt dự báo'],
    ['big15k', 'Đặt 15.000 máy giao một lần'],
    ['airall', 'Chuyển toàn bộ sang hàng không']
  ],
  kpis: [
    ['fill', 'Tỷ lệ đáp ứng đơn NC-5L (không hết hàng)'],
    ['dos', 'Số ngày tồn kho NC-5L sau Tết'],
    ['accuracy', 'Sai lệch giữa dự báo và bán thực tế theo tuần'],
    ['pos', 'Số đơn mua hàng đã tạo'],
    ['calls', 'Số cuộc gọi với nhà cung cấp']
  ],
  event: {
    id: 'E37-tre-dot-1',
    at: '15:30',
    from: 'Anh Phong',
    subject: 'Hưng Phát báo có thể trễ',
    body: [
      'Em ơi, anh Khoa báo đợt 8/1 có thể trễ 4 ngày vì thiếu linh kiện. Kinh doanh lo hết hàng trong tuần 8/1–15/1.',
      'Em đề xuất xử lý thế nào?'
    ],
    prompt: 'Em đề xuất xử lý thế nào?',
    hint: 'Gợi ý: tồn kho dự kiến ngày 8/1 là bao nhiêu, thiếu bao nhiêu nếu trễ 4 ngày, dùng hàng không cho phần thiếu, giao một phần trước, theo dõi hằng ngày.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch cung ứng NC-5L mùa Tết',
    question: 'Mình đặt bao nhiêu, giao lúc nào, vì sao? Em trả lời thế nào với đề xuất đặt 15.000 máy và chuyển hết sang hàng không?',
    hint: 'Nêu cách tính số lượng, lịch giao, hạn đặt, chỗ kho, tồn sau Tết, chi phí hàng không, cách theo dõi và chỉ số.'
  },
  stages: [['research', 'Tính cung – cầu'], ['create', 'Nhận định & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Tính cung – cầu',
      guided: [
        'Cộng nhu cầu đến Tết và tồn an toàn, trừ tồn hiện có và hàng đang về.',
        'Đặt lịch giao theo thời gian giao, năng lực nhà cung cấp và chỗ kho.',
        'Nhìn cả sau Tết: hàng dư sẽ nằm bao lâu?'
      ],
      sample: 'Ghi chú mẫu — Nhu cầu 26/12–25/1: 2.500 + 3.000 + 3.500 = 9.000; an toàn 1.000; có 2.500 + 3.000 đang về 26/12 → thiếu 4.500. Hưng Phát giao 21 ngày, 3.000 mỗi 2 tuần; đặt trước 18/12 → 3.000 ngày 8/1, 1.500 ngày 16/1. Kho tối đa ~6.000. 15.000 máy → dư ~10.500 sau Tết, tháng 2 chỉ bán 1.800.',
      self: [
        'Bạn có trừ hàng đang về không?',
        'Lịch giao có kịp trước cao điểm không?',
        'Kho có chứa nổi mỗi đợt không?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có phép tính, ví dụ "9.000 + 1.000 − 2.500 − 3.000 = 4.500".',
        'Đặt 15.000 máy dư gần 6 tháng bán sau Tết.',
        'Bỏ tồn an toàn hay đợi đến tháng 1 làm tăng nguy cơ hết hàng.'
      ],
      sample: 'Ví dụ cho nhận định "hạn đặt hàng" — Số liệu: Hưng Phát cần 21 ngày; để có 3.000 máy ngày 8/1 trước tuần nhu cầu 3.000 máy, NOVA phải xác nhận đơn trước 18/12.',
      self: [
        'Nhận định có phép tính không?',
        'Nó có tính tới thời gian giao không?',
        'Nó có tính tới sau Tết không?'
      ]
    },
    post: {
      title: 'Viết email nhà cung cấp',
      guided: [
        'Gửi anh Khoa. Câu đầu: số lượng và lịch giao từng đợt.',
        'Nêu hạn xác nhận, lý do chia đợt, điều cần Hưng Phát xác nhận lại.',
        'Chỉ đính kèm lịch nhận NC-5L. Không gửi dự báo toàn bộ sản phẩm.'
      ],
      sample: 'Tiêu đề: NOVA đặt thêm 4.500 NC-5L, giao 2 đợt 8/1 và 16/1. Nội dung: Chào anh Khoa, NOVA đặt thêm 4.500 nồi chiên NC-5L, giao 3.000 máy ngày 8/1 và 1.500 máy ngày 16/1 tại kho Bình Dương. Em gửi đơn chính thức hôm nay để kịp mốc 18/12. Nhờ anh xác nhận năng lực và ngày giao trước 17/12, và báo sớm nếu có rủi ro trễ để NOVA chuẩn bị phương án. Em gửi kèm lịch nhận hàng theo tuần.',
      self: [
        'Anh Khoa đọc câu đầu có biết số lượng và lịch không?',
        'Có hạn xác nhận rõ không?',
        'Tệp đính kèm có lộ biên lợi nhuận không?'
      ]
    },
    plan: {
      title: 'Kế hoạch và chỉ số',
      guided: [
        'Đặt đúng số, chia đợt, theo dõi hằng tuần, giữ hàng không làm phương án dự phòng.',
        'Đặt 15.000 hay chuyển hết hàng không tốn vốn và chi phí.',
        'Chỉ số tốt đo cả thiếu và thừa: tỷ lệ đáp ứng, số ngày tồn sau Tết, sai lệch dự báo.'
      ],
      sample: 'Kế hoạch: đặt 4.500 máy, 3.000 ngày 8/1 và 1.500 ngày 16/1; họp hằng tuần với Kinh doanh, điều chỉnh lô 16/1 nếu lệch hơn 10%; hàng không chỉ cho lô bù gấp. Chỉ số: tỷ lệ đáp ứng đơn (≥ 98%) và số ngày tồn sau Tết (< 30 ngày).',
      self: [
        'Kế hoạch có kịp cao điểm không?',
        'Kho có chứa nổi không?',
        'Chỉ số có bắt được cả thiếu lẫn thừa không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Phong',
      guided: [
        'Trả lời thẳng: đặt bao nhiêu, giao lúc nào.',
        'Trả lời đề xuất 15.000 máy và hàng không bằng số liệu.',
        'Nêu cách theo dõi và chỉ số.'
      ],
      sample: 'Em đề xuất đặt thêm 4.500 máy (9.000 nhu cầu + 1.000 an toàn − 2.500 tồn − 3.000 đang về), giao 3.000 ngày 8/1 và 1.500 ngày 16/1, xác nhận trước 18/12. Chia đợt để vừa chỗ kho khoảng 6.000 máy và năng lực Hưng Phát 3.000 mỗi 2 tuần. Đặt 15.000 sẽ dư khoảng 10.500 máy sau Tết, gần 6 tháng bán. Hàng không gấp 4 lần chi phí, chỉ giữ cho lô bù gấp. Em theo dõi tỷ lệ đáp ứng đơn và số ngày tồn sau Tết, họp hằng tuần với Kinh doanh.',
      self: [
        'Bạn có nêu phép tính không?',
        'Câu trả lời cho Kinh doanh có số liệu không?',
        'Anh Phong có biết khi nào cần điều chỉnh không?'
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
        'Nếu bán vượt dự báo 10%, kế hoạch của bạn xử lý thế nào?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('order15k')) notes.push('Đặt 15.000 máy dư khoảng 10.500 sau Tết, gần 6 tháng bán và vượt chỗ kho.');
    if (has('allair')) notes.push('Hàng không gấp 4 lần chi phí; đường bộ vẫn kịp nếu đặt trước 18/12.');
    if (has('nosafety')) notes.push('Tồn an toàn 1.000 máy giúp chống sai số dự báo ±10%; năm ngoái đã hết hàng.');
    if (has('waitjan')) notes.push('Hưng Phát cần 21 ngày. Đợi đến tháng 1 thì hàng về sau Tết.');
    if (!has('gap')) notes.push('Kiểm tra lại phép tính: 9.000 + 1.000 − 2.500 − 3.000 = 4.500 máy.');
    if (p.post.channel === 'hpsales') notes.push('Số lượng, lịch đặt hàng của NOVA là thông tin riêng, không gửi nhóm chung.');
    if (p.post.channel === 'rival') notes.push('Email cần gửi Hưng Phát để đặt hàng, không gửi đối thủ.');
    if (p.post.channel === 'warehouse') notes.push('Đơn đặt hàng cần gửi nhà cung cấp; Kho nhận lịch sau khi xác nhận.');
    if (p.post.quote === 'allfc') notes.push('Dự báo toàn bộ có biên lợi nhuận và giá nhập nhà cung cấp khác.');
    const text = `${p.post.title}\n${p.post.body}`;
    if (!/4\.?500/.test(text)) notes.push('Email chưa nêu số lượng 4.500 máy.');
    if (!/8\/1|16\/1/.test(text)) notes.push('Email chưa nêu lịch giao từng đợt.');
    if (p.plan.channels.includes('big15k')) notes.push('Đặt 15.000 máy một lần vượt chỗ kho và dư sau Tết.');
    if (p.plan.channels.includes('airall')) notes.push('Chuyển hết sang hàng không tốn gấp 4 lần chi phí không cần thiết.');
    if (p.plan.kpis.every(k => ['pos', 'calls'].includes(k))) notes.push('Số đơn mua và số cuộc gọi không cho biết có đủ hàng hay dư hàng.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Lập kế hoạch cung ứng sản phẩm chủ lực mùa Tết: tính lượng cần đặt từ dự báo, tồn kho, hàng đang về và tồn an toàn; chia đợt giao theo năng lực nhà cung cấp và chỗ kho; tránh đặt dư sau Tết (dự án mô phỏng VAOVIEC.).'
};
