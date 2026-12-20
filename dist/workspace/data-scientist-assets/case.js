// MISSION_042 · Data Scientist (Khoa học dữ liệu) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Mô hình, số đơn và kết quả trong case đều là giả lập.
const CASE = {
  id: 'MISSION_042',
  role: 'Data Scientist',
  roleVi: 'Chuyên viên Khoa học dữ liệu',
  company: 'NOVA Commerce',
  manager: 'Anh Hưng · Trưởng nhóm Khoa học dữ liệu',
  managerShort: 'anh Hưng',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'mlrun',
    slug: 'data-scientist',
    storageKey: 'vaoviec-workspace-mission-042-v1',
    caseName: 'NOVA Commerce · Đưa mô hình dự đoán đơn bị "bom" vào sử dụng',
    topic: 'khoa học dữ liệu',
    tabs: { brief: 'Yêu cầu từ anh Hưng', data: 'Kết quả mô hình & chi phí', evp: 'Nhận định', post: 'Email đội Vận hành', plan: 'Triển khai & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả hai phiên bản mô hình, chi phí của đơn bị bom và của từng cách xử lý. Mô hình tốt là mô hình mang lại lợi ích thật khi dùng, không chỉ có điểm số đẹp.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất trước khi đưa mô hình vào sử dụng và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Bản 1 có AUC 0,99 nhưng dùng biến trạng thái giao hàng cuối, chỉ biết sau khi đơn bị bom…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Khoa học dữ liệu, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi anh Phong, trưởng nhóm Vận hành giao hàng. Câu đầu nêu đề xuất thử nghiệm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề xuất thử 4 tuần: gọi xác nhận 10% đơn COD rủi ro cao nhất', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Đề xuất, nhóm đơn áp dụng, nhóm đối chứng, lợi ích ước tính, việc cần Vận hành làm, cách đo…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc triển khai', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc triển khai và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc triển khai', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tiết kiệm ròng ≥ 25 triệu/tháng so với nhóm đối chứng', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, có 100.000 đơn trả tiền khi nhận hàng (COD) mỗi tháng.',
    '6% đơn COD bị "bom" (khách không nhận), mỗi đơn NOVA mất khoảng 45.000đ phí giao và hoàn.',
    'Bạn là chuyên viên khoa học dữ liệu mới. Anh Hưng giao bạn đánh giá mô hình dự đoán đơn bị bom trước khi dùng.'
  ],
  roleIntro: [
    'Chuyên viên Khoa học dữ liệu xây dựng và đánh giá mô hình học máy, chọn ngưỡng theo chi phí và lợi ích, kiểm tra rò rỉ dữ liệu và tác động không công bằng, rồi cùng đội nghiệp vụ thử nghiệm trước khi dùng rộng.',
    'Điểm số mô hình cao chưa chắc mang lại lợi ích khi dùng thật. Nghề này hỏi mô hình dùng để quyết định gì, sai thì tốn bao nhiêu, và đo kết quả bằng thử nghiệm.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho đội Vận hành, chọn việc triển khai và 2 chỉ số, rồi trả lời anh Hưng.'
  ],
  brief: {
    from: 'Anh Hưng',
    subject: 'Đánh giá mô hình đơn bị bom',
    body: [
      'Chào em,',
      'Nhóm có hai phiên bản mô hình. Em giúp anh: (1) chọn 3 nhận định, có số; (2) viết email đề xuất cho anh Phong bên Vận hành; (3) chọn việc triển khai và 2 chỉ số.',
      'Lưu ý: có bạn muốn dùng ngay bản 1 vì "độ chính xác 99%". Có bạn đề xuất bắt trả trước cho mọi đơn mô hình gắn cờ, hoặc chặn COD ở 3 tỉnh có tỷ lệ bom cao.',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'models',
      title: 'Kết quả hai phiên bản mô hình',
      meta: 'Đánh giá trên dữ liệu tháng 10 (không dùng khi huấn luyện)',
      head: ['Phiên bản', 'AUC', 'Accuracy', 'Ghi chú'],
      rows: [
        ['Bản 1', '0,99', '99%', 'Có biến "trạng thái giao hàng cuối" và "số lần gọi giao không thành"'],
        ['Bản 2', '0,81', '94%', 'Chỉ dùng thông tin có lúc khách đặt hàng'],
        ['Đoán "không ai bom"', '0,50', '94%', 'Mốc so sánh']
      ]
    },
    {
      id: 'threshold',
      title: 'Bản 2 tại ngưỡng gắn cờ 10% đơn rủi ro nhất',
      meta: 'Trên 100.000 đơn/tháng',
      facts: [
        'Gắn cờ 10.000 đơn; trong đó 2.700 đơn thật sự bị bom (độ chính xác của cờ 27%), bắt được 45% trong 6.000 đơn bom.',
        '7.300 đơn bị gắn cờ là khách thật sẽ nhận hàng.'
      ]
    },
    {
      id: 'costs',
      title: 'Chi phí và lợi ích từng cách xử lý',
      meta: 'Ước tính của nhóm từ thử nghiệm nhỏ trước đây',
      facts: [
        'Bắt trả trước: 30% khách thật bỏ đơn; mỗi đơn mất lãi gộp khoảng 120.000đ. Tiết kiệm 2.700 × 45.000đ ≈ 121,5 triệu, mất 7.300 × 30% × 120.000đ ≈ 263 triệu → lỗ ròng khoảng 141 triệu/tháng.',
        'Gọi xác nhận trước khi giao: 3.000đ/cuộc, giảm 50% đơn bom trong nhóm gắn cờ, khách thật không bỏ đơn. Tiết kiệm 1.350 × 45.000đ ≈ 61 triệu, chi 30 triệu → lợi ròng khoảng 31 triệu/tháng.'
      ]
    },
    {
      id: 'fairness',
      title: 'Kiểm tra biến nhạy cảm',
      meta: 'Ghi chú của bạn',
      facts: [
        '3 tỉnh có tỷ lệ bom 11%, nhưng 89% đơn ở đó là khách thật; chặn COD cả tỉnh ảnh hưởng khoảng 8.000 khách thật mỗi tháng.',
        'Bản 2 có dùng tỉnh làm một biến; khi bỏ biến tỉnh, AUC giảm từ 0,81 xuống 0,80.',
        'Nguyên tắc của NOVA: không dùng quy tắc chặn theo khu vực; quyết định ảnh hưởng tới khách phải giải thích được.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ đội Vận hành cần',
      tags: ['Phù hợp gửi Vận hành', 'Không gửi'],
      quotes: [
        { id: 'pilot', name: 'Kế hoạch thử nghiệm 4 tuần và cách chia nhóm đối chứng', role: 'Tài liệu thử nghiệm', text: 'Không chứa dữ liệu khách.', consent: true },
        { id: 'rawdata', name: 'Bảng 100.000 đơn kèm tên, số điện thoại, địa chỉ và điểm rủi ro từng khách', role: 'Dữ liệu cá nhân', text: 'Không cần cho kế hoạch.', consent: false }
      ],
      note: 'Danh sách đơn cần gọi được đưa vào hệ thống của Vận hành mỗi ngày, không gửi qua email.'
    }
  ],
  pillars: [
    { id: 'leakage', label: 'Bản 1 bị rò rỉ dữ liệu, không dùng được khi khách đặt hàng', meta: 'AUC 0,99 nhờ biến chỉ biết sau khi giao' },
    { id: 'baseline', label: 'Accuracy 94% không nói lên gì vì đoán "không ai bom" cũng đạt 94%', meta: 'Tỷ lệ bom 6%' },
    { id: 'action', label: 'Gọi xác nhận có lợi ròng, bắt trả trước lỗ ròng', meta: '+31 triệu so với −141 triệu/tháng' },
    { id: 'fair', label: 'Không chặn theo tỉnh; bỏ biến tỉnh chỉ giảm AUC 0,01', meta: '89% đơn ở 3 tỉnh là khách thật' },
    { id: 'use99', label: 'Dùng bản 1 vì độ chính xác 99%', meta: 'Điểm cao nhất' },
    { id: 'prepay', label: 'Bắt trả trước cho mọi đơn bị gắn cờ', meta: 'Chặn bom triệt để' },
    { id: 'blockprov', label: 'Chặn COD ở 3 tỉnh có tỷ lệ bom cao', meta: 'Đơn giản' },
    { id: 'rollall', label: 'Dùng cho toàn bộ đơn ngay, không cần thử nghiệm', meta: 'Cho nhanh' }
  ],
  postChannels: [
    ['phong', 'Anh Phong · Trưởng nhóm Vận hành giao hàng, đồng gửi anh Hưng'],
    ['allstaff', 'Toàn công ty'],
    ['customers', 'Khách bị gắn cờ rủi ro'],
    ['partner', 'Đối tác giao hàng bên ngoài']
  ],
  planChannels: [
    ['pilot', 'Thử 4 tuần: gọi xác nhận 10% đơn rủi ro nhất, giữ ngẫu nhiên một nửa làm đối chứng'],
    ['dropvar', 'Dùng bản 2, bỏ biến tỉnh, ghi lý do gắn cờ cho từng đơn để giải thích được'],
    ['monitor', 'Theo dõi hằng tuần độ chính xác của cờ và tỷ lệ bom, huấn luyện lại khi lệch'],
    ['prepayall', 'Bắt trả trước cho mọi đơn bị gắn cờ'],
    ['blockcod', 'Tắt COD ở 3 tỉnh có tỷ lệ bom cao']
  ],
  kpis: [
    ['netsave', 'Tiết kiệm ròng mỗi tháng so với nhóm đối chứng'],
    ['bombrate', 'Tỷ lệ bom trong nhóm được gọi so với nhóm đối chứng'],
    ['goodloss', 'Tỷ lệ khách thật bị gắn cờ bỏ đơn'],
    ['auc', 'AUC trên dữ liệu huấn luyện'],
    ['features', 'Số biến trong mô hình']
  ],
  event: {
    id: 'E42-giam-doc-hoi',
    at: '15:30',
    from: 'Anh Hưng',
    subject: 'Giám đốc hỏi',
    body: [
      'Em ơi, Giám đốc hỏi: "Mô hình chỉ đúng 27% đơn bị gắn cờ, vậy là sai 73%, sao còn đề xuất dùng?"',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời Giám đốc thế nào?',
    hint: 'Gợi ý: so với tỷ lệ bom gốc 6%, chi phí gọi nhầm khách thật rất thấp, lợi ích ròng ước tính, thử nghiệm có đối chứng sẽ đo chính xác.',
    min: 60
  },
  handoff: {
    subject: 'Đề xuất đưa mô hình đơn bị bom vào thử nghiệm',
    question: 'Mình nên dùng mô hình thế nào, vì sao? Em trả lời thế nào với đề xuất dùng bản 1, bắt trả trước và chặn 3 tỉnh?',
    hint: 'Nêu phiên bản dùng và lý do, cách xử lý đơn gắn cờ, lợi ích ròng, công bằng, thử nghiệm có đối chứng, chỉ số.'
  },
  stages: [['research', 'Đánh giá mô hình'], ['create', 'Nhận định & email'], ['handoff', 'Triển khai & bàn giao']],
  assistant: {
    research: {
      title: 'Đánh giá mô hình',
      guided: [
        'Kiểm tra biến đầu vào: lúc khách đặt hàng mình đã biết biến đó chưa?',
        'So với mốc đơn giản: đoán "không ai bom" đạt bao nhiêu?',
        'Tính lợi ích ròng của từng cách xử lý, không chỉ nhìn điểm mô hình.'
      ],
      sample: 'Ghi chú mẫu — Bản 1 AUC 0,99 dùng trạng thái giao cuối, chỉ có sau khi giao → rò rỉ. Bản 2 AUC 0,81; accuracy 94% bằng mốc "không ai bom". Ngưỡng 10%: 10.000 cờ, 2.700 bom thật (27%), bắt 45%. Trả trước: lỗ ròng ~141 triệu/tháng. Gọi xác nhận: lợi ròng ~31 triệu/tháng. Bỏ biến tỉnh: AUC 0,81 → 0,80; chặn 3 tỉnh ảnh hưởng ~8.000 khách thật.',
      self: [
        'Mô hình có dùng thông tin chỉ biết sau khi giao không?',
        'Điểm số so với mốc đơn giản thế nào?',
        'Cách xử lý nào có lợi ròng?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "gọi xác nhận lợi ròng ~31 triệu, trả trước lỗ ~141 triệu/tháng".',
        '"99%" của bản 1 đến từ rò rỉ dữ liệu.',
        'Chặn theo tỉnh ảnh hưởng nhiều khách thật và trái nguyên tắc.'
      ],
      sample: 'Ví dụ cho nhận định "mốc so sánh" — Số liệu: tỷ lệ bom 6%, nên đoán mọi đơn đều nhận hàng đã đạt accuracy 94%, bằng bản 2; cần đánh giá bằng AUC và lợi ích ròng tại ngưỡng sử dụng.',
      self: [
        'Nhận định có số không?',
        'Nó có giúp chọn cách dùng mô hình không?',
        'Nó có xét tới khách thật bị ảnh hưởng không?'
      ]
    },
    post: {
      title: 'Viết email đội Vận hành',
      guided: [
        'Gửi anh Phong, đồng gửi anh Hưng. Câu đầu: đề xuất thử nghiệm.',
        'Nêu nhóm áp dụng, nhóm đối chứng, lợi ích ước tính, việc Vận hành cần làm, cách đo.',
        'Chỉ đính kèm kế hoạch thử nghiệm. Không gửi bảng dữ liệu khách qua email.'
      ],
      sample: 'Tiêu đề: Đề xuất thử 4 tuần: gọi xác nhận 10% đơn COD rủi ro cao nhất. Nội dung: Chào anh Phong, nhóm em đề xuất thử 4 tuần: mỗi ngày mô hình gắn cờ khoảng 330 đơn COD rủi ro nhất; một nửa được gọi xác nhận trước khi giao, một nửa giữ nguyên làm đối chứng. Ước tính lợi ròng khoảng 31 triệu/tháng khi dùng đầy đủ, khách thật không phải trả trước. Bên anh cần 1 người gọi khoảng 165 cuộc/ngày. Danh sách đơn sẽ hiện trong hệ thống Vận hành, kèm lý do gắn cờ. Sau 4 tuần mình so tỷ lệ bom và chi phí hai nhóm. Em gửi kèm kế hoạch thử nghiệm.',
      self: [
        'Anh Phong đọc câu đầu có biết đề xuất gì không?',
        'Việc Vận hành cần làm có rõ không?',
        'Email có gửi dữ liệu cá nhân khách không?'
      ]
    },
    plan: {
      title: 'Triển khai và chỉ số',
      guided: [
        'Thử nghiệm có đối chứng, mô hình giải thích được, theo dõi để huấn luyện lại.',
        'Trả trước cho mọi cờ lỗ ròng; tắt COD theo tỉnh ảnh hưởng khách thật.',
        'Chỉ số tốt đo kết quả kinh doanh và tác động lên khách: tiết kiệm ròng, tỷ lệ bom so với đối chứng, khách thật bỏ đơn.'
      ],
      sample: 'Triển khai: thử 4 tuần gọi xác nhận với nhóm đối chứng; dùng bản 2 bỏ biến tỉnh, có lý do gắn cờ; theo dõi hằng tuần. Chỉ số: tiết kiệm ròng so với đối chứng (≥ 25 triệu/tháng) và tỷ lệ bom nhóm được gọi so với đối chứng.',
      self: [
        'Có nhóm đối chứng không?',
        'Khách thật có bị đối xử bất lợi không?',
        'Chỉ số có đo tiền thật không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Hưng',
      guided: [
        'Trả lời thẳng: dùng bản nào, xử lý đơn gắn cờ thế nào.',
        'Trả lời 3 đề xuất bằng số liệu.',
        'Nêu thử nghiệm và chỉ số.'
      ],
      sample: 'Em đề xuất dùng bản 2 (AUC 0,81), bỏ biến tỉnh (chỉ giảm còn 0,80), gắn cờ 10% đơn rủi ro nhất và gọi xác nhận trước khi giao; ước tính lợi ròng khoảng 31 triệu/tháng. Bản 1 đạt 99% vì dùng thông tin chỉ có sau khi giao, nên không dùng được lúc đặt hàng. Bắt trả trước lỗ ròng khoảng 141 triệu/tháng vì 30% khách thật bỏ đơn. Chặn 3 tỉnh ảnh hưởng khoảng 8.000 khách thật và trái nguyên tắc. Em thử 4 tuần có đối chứng và đo tiết kiệm ròng, tỷ lệ bom hai nhóm.',
      self: [
        'Bạn có giải thích vì sao không dùng bản 1 không?',
        'Câu trả lời có lợi ích ròng không?',
        'Anh Hưng có biết cách kiểm chứng không?'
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
        'Nếu là khách thật bị gắn cờ, bạn có thấy được đối xử công bằng không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('use99')) notes.push('Bản 1 dùng biến chỉ biết sau khi giao (rò rỉ dữ liệu), không dùng được lúc khách đặt hàng.');
    if (has('prepay')) notes.push('Bắt trả trước làm 30% khách thật bỏ đơn, lỗ ròng khoảng 141 triệu/tháng.');
    if (has('blockprov')) notes.push('89% đơn ở 3 tỉnh là khách thật; chặn theo khu vực trái nguyên tắc của NOVA.');
    if (has('rollall')) notes.push('Cần thử nghiệm có đối chứng để biết lợi ích thật trước khi dùng rộng.');
    if (!has('leakage')) notes.push('Kiểm tra lại bản 1: AUC 0,99 nhờ biến "trạng thái giao hàng cuối".');
    if (p.post.channel === 'allstaff') notes.push('Đề xuất thử nghiệm gửi đội Vận hành phụ trách, không gửi toàn công ty.');
    if (p.post.channel === 'customers') notes.push('Không thông báo cho khách rằng họ bị gắn cờ rủi ro.');
    if (p.post.channel === 'partner') notes.push('Thử nghiệm cần đội Vận hành của NOVA thống nhất trước.');
    if (p.post.quote === 'rawdata') notes.push('Không gửi dữ liệu cá nhân khách qua email.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/đối chứng|so sánh|nhóm/.test(text)) notes.push('Email chưa nêu nhóm đối chứng để đo kết quả.');
    if (/trả trước/.test(text) && !/không/.test(text)) notes.push('Email có vẻ đề xuất bắt trả trước, cách này lỗ ròng.');
    if (p.plan.channels.includes('prepayall')) notes.push('Trả trước cho mọi cờ lỗ ròng khoảng 141 triệu/tháng.');
    if (p.plan.channels.includes('blockcod')) notes.push('Tắt COD theo tỉnh ảnh hưởng khoảng 8.000 khách thật mỗi tháng.');
    if (p.plan.kpis.every(k => ['auc', 'features'].includes(k))) notes.push('AUC trên dữ liệu huấn luyện và số biến không cho biết mô hình có mang lại lợi ích thật.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đánh giá mô hình dự đoán đơn COD bị bom: phát hiện rò rỉ dữ liệu ở phiên bản AUC 0,99, chọn ngưỡng và cách xử lý theo lợi ích ròng (gọi xác nhận thay vì bắt trả trước), loại biến khu vực và đề xuất thử nghiệm có đối chứng (dự án mô phỏng VAOVIEC.).'
};
