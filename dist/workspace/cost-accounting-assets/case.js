// MISSION_050 · Cost Accountant (Kế toán chi phí) tại NOVA Home.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Sản phẩm, chi phí và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_050',
  role: 'Cost Accountant',
  roleVi: 'Chuyên viên Kế toán chi phí',
  company: 'NOVA Home',
  manager: 'Chị Thu · Kế toán trưởng',
  managerShort: 'chị Thu',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'costsheet',
    slug: 'cost-accounting',
    storageKey: 'vaoviec-workspace-mission-050-v1',
    caseName: 'NOVA Home · Tính lại giá thành trước quyết định ngừng sản xuất dòng ghế G2',
    topic: 'kế toán chi phí',
    tabs: { brief: 'Yêu cầu từ chị Thu', data: 'Giá thành, chi phí chung & giá bán', evp: 'Nhận định', post: 'Email Giám đốc sản xuất', plan: 'Đề xuất & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc bảng giá thành hiện tại, cách phân bổ chi phí chung và dữ liệu giờ máy. Giá thành đúng giúp quyết định giữ hay bỏ sản phẩm không bị sai vì cách chia chi phí.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất trước khi quyết định về ghế G2 và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “G2 dùng 25% giờ máy nhưng đang gánh 50% chi phí chung vì chia theo giờ công…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Kế toán, NOVA Home', quoteSource: 'files', lead: 'Viết email gửi anh Bảo, Giám đốc sản xuất, trước cuộc họp quyết định ngừng G2. Câu đầu nêu kết luận chính.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: G2 vẫn có lãi khi tính giá thành theo giờ máy, đề nghị chưa ngừng', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Kết luận, cách tính cũ và mới, số liệu, tác động nếu ngừng, đề xuất, giới hạn của số liệu…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Đề xuất', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 đề xuất và đúng 2 chỉ số theo dõi.', channelLegend: 'Đề xuất', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: giá thành theo giờ máy áp dụng từ kỳ tháng 2', error: 'Chọn ít nhất 1 đề xuất và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Home là nhà máy đồ gỗ nội thất giả lập, sản xuất 2 dòng ghế: G1 (thủ công nhiều) và G2 (dùng máy CNC nhiều).',
    'Báo cáo quý trước cho thấy G2 lỗ, Ban giám đốc họp tuần sau để quyết định ngừng sản xuất G2.',
    'Bạn là chuyên viên kế toán chi phí mới. Chị Thu giao bạn kiểm tra lại giá thành.'
  ],
  roleIntro: [
    'Chuyên viên Kế toán chi phí thu thập chi phí nguyên vật liệu, nhân công, chi phí sản xuất chung, phân bổ cho từng sản phẩm, tính giá thành, phân tích chênh lệch và hỗ trợ quyết định về giá, sản phẩm.',
    'Một sản phẩm "lỗ" trên báo cáo có thể chỉ vì cách chia chi phí chung không phản ánh nguồn lực nó dùng. Nghề này kiểm tra cách tính trước khi ai đó quyết định dựa trên con số.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho Giám đốc sản xuất, chọn đề xuất và 2 chỉ số, rồi trả lời chị Thu.'
  ],
  brief: {
    from: 'Chị Thu',
    subject: 'Giá thành G2',
    body: [
      'Chào em,',
      'Trước khi Ban giám đốc quyết định ngừng G2, em kiểm tra giúp chị: (1) chọn 3 nhận định, có số; (2) viết email cho anh Bảo; (3) chọn đề xuất và 2 chỉ số.',
      'Lưu ý: anh Bảo nói "số đã rõ, G2 lỗ thì ngừng". Có bạn đề xuất "sửa nhanh bằng cách chia đôi chi phí chung cho 2 dòng".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'current',
      title: 'Giá thành quý trước (cách hiện tại)',
      meta: 'Chi phí chung 1,2 tỷ, chia theo giờ công lao động',
      head: ['Chỉ tiêu', 'G1', 'G2'],
      rows: [
        ['Sản lượng', '4.000', '4.000'],
        ['Giá bán', '900.000đ', '1.100.000đ'],
        ['Nguyên vật liệu + nhân công trực tiếp', '600.000đ', '850.000đ'],
        ['Chi phí chung được chia', '150.000đ (50%)', '150.000đ (50%)'],
        ['Lãi/lỗ mỗi ghế', '+150.000đ', '+100.000đ']
      ]
    },
    {
      id: 'report',
      title: 'Báo cáo quản trị đã trình',
      meta: 'Bảng của phòng Kế hoạch',
      facts: [
        'Bảng trình Ban giám đốc ghi G2 lỗ 50.000đ/ghế vì cộng nhầm chi phí khấu hao máy CNC 600 triệu hai lần: một lần trong chi phí chung, một lần tính riêng cho G2.',
        'Kế toán chưa được xem bảng trước khi trình.'
      ]
    },
    {
      id: 'drivers',
      title: 'Dữ liệu sử dụng nguồn lực',
      meta: 'Từ phòng Sản xuất',
      facts: [
        'Chi phí chung 1,2 tỷ gồm: khấu hao và bảo trì máy CNC 600 triệu, quản lý xưởng và điện chung 600 triệu.',
        'Giờ máy CNC: G2 dùng 80%, G1 20%. Giờ công: G1 dùng 50%, G2 50% (cách chia hiện tại theo giờ công).',
        'Chia chi phí máy theo giờ máy, phần còn lại theo giờ công: G1 nhận 105.000đ/ghế, G2 nhận 195.000đ/ghế → G1 lãi 195.000đ, G2 lãi 55.000đ.'
      ]
    },
    {
      id: 'stop',
      title: 'Nếu ngừng G2',
      meta: 'Ước tính của phòng Kế toán',
      facts: [
        'Khấu hao máy CNC (420 triệu/quý trong 600 triệu) vẫn phát sinh dù ngừng G2, vì máy đã mua.',
        'Phần chi phí G2 tránh được: nguyên vật liệu, nhân công trực tiếp và một phần điện, bảo trì (khoảng 180 triệu/quý).',
        'Đóng góp G2 hiện tại: (1.100.000 − 850.000) × 4.000 = 1 tỷ/quý; ngừng G2 thì lợi nhuận công ty giảm khoảng 820 triệu/quý (1 tỷ − 180 triệu).'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Giám đốc sản xuất', 'Không gửi rộng'],
      quotes: [
        { id: 'model', name: 'Bảng tính giá thành G1, G2 theo 2 cách phân bổ, kèm giả định', role: 'Tài liệu phân tích', text: 'Có công thức và giả định.', consent: true },
        { id: 'payroll', name: 'Bảng lương chi tiết từng công nhân xưởng', role: 'Dữ liệu cá nhân', text: 'Không cần cho quyết định.', consent: false }
      ],
      note: 'Lương từng người là dữ liệu cá nhân; phân tích giá thành chỉ cần tổng chi phí nhân công.'
    }
  ],
  pillars: [
    { id: 'error', label: 'Bảng trình Ban giám đốc cộng khấu hao máy CNC hai lần', meta: '600 triệu tính 2 lần; G2 thực tế lãi, không lỗ 50.000đ' },
    { id: 'driver', label: 'Chia chi phí máy theo giờ công làm sai giá thành từng dòng', meta: 'G2 dùng 80% giờ máy nhưng chia theo giờ công 50/50' },
    { id: 'abc', label: 'Tính theo giờ máy, G2 vẫn lãi nhưng ít hơn G1', meta: 'G1 +195.000đ, G2 +55.000đ/ghế' },
    { id: 'contribution', label: 'Ngừng G2 làm lợi nhuận công ty giảm', meta: 'Mất ~820 triệu/quý; khấu hao máy vẫn phát sinh' },
    { id: 'stopnow', label: 'G2 lỗ thì ngừng ngay', meta: 'Ý kiến Giám đốc sản xuất' },
    { id: 'halves', label: 'Chia đôi chi phí chung cho 2 dòng cho đơn giản', meta: 'Sửa nhanh' },
    { id: 'raiseprice', label: 'Tăng giá G2 thêm 20% để hết lỗ', meta: 'Bù lỗ' },
    { id: 'hide', label: 'Không nhắc lỗi trên bảng đã trình để tránh khó xử', meta: 'Giữ quan hệ' }
  ],
  postChannels: [
    ['bao', 'Anh Bảo · Giám đốc sản xuất, đồng gửi chị Thu'],
    ['board', 'Toàn Ban giám đốc, không qua chị Thu'],
    ['workers', 'Nhóm chat công nhân xưởng G2'],
    ['customers', 'Đại lý phân phối ghế G2']
  ],
  planChannels: [
    ['correct', 'Sửa bảng trình Ban giám đốc trước cuộc họp, ghi rõ lỗi cộng trùng khấu hao'],
    ['machinehours', 'Phân bổ chi phí máy theo giờ máy, chi phí còn lại theo giờ công, từ kỳ tháng tới'],
    ['review', 'Kế toán soát mọi bảng giá thành trước khi trình; xem cách tăng sản lượng G2 dùng máy đang dư'],
    ['stopg2', 'Ngừng sản xuất G2 từ tháng sau'],
    ['split50', 'Chia đôi chi phí chung cho 2 dòng']
  ],
  kpis: [
    ['margin', 'Lãi gộp từng dòng sản phẩm theo giá thành đã sửa'],
    ['machineutil', 'Tỷ lệ sử dụng máy CNC'],
    ['reviewed', 'Tỷ lệ báo cáo giá thành được kế toán soát trước khi trình'],
    ['sheets', 'Số bảng tính đã lập'],
    ['meetings', 'Số buổi họp về giá thành']
  ],
  event: {
    id: 'E50-bao-hoi',
    at: '15:20',
    from: 'Chị Thu',
    subject: 'Anh Bảo hỏi',
    body: [
      'Em ơi, anh Bảo nhắn: "Ngừng G2 thì đỡ cả tiền máy, sao lại mất lợi nhuận được?"',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Bảo thế nào?',
    hint: 'Gợi ý: khấu hao máy đã mua vẫn phát sinh dù ngừng, G2 đóng góp 1 tỷ/quý trên giá bán trừ chi phí trực tiếp, chi phí tránh được chỉ ~180 triệu, nên mất ~820 triệu/quý.',
    min: 60
  },
  handoff: {
    subject: 'Kiểm tra giá thành G2',
    question: 'G2 có thật sự lỗ không và mình nên đề xuất gì trước cuộc họp? Em trả lời thế nào với ý kiến ngừng ngay và chia đôi chi phí chung?',
    hint: 'Nêu lỗi trên bảng, cách phân bổ, giá thành sau khi sửa, tác động nếu ngừng, đề xuất, chỉ số.'
  },
  stages: [['research', 'Kiểm tra giá thành'], ['create', 'Nhận định & email'], ['handoff', 'Đề xuất & bàn giao']],
  assistant: {
    research: {
      title: 'Kiểm tra giá thành',
      guided: [
        'Đối chiếu bảng đã trình với số kế toán: có cộng trùng hay sót không?',
        'Xem chi phí chung đang chia theo gì, và sản phẩm nào thật sự dùng nguồn lực đó.',
        'Tính tác động nếu ngừng: chi phí nào mất đi, chi phí nào vẫn còn.'
      ],
      sample: 'Ghi chú mẫu — Cách hiện tại: G1 +150.000đ, G2 +100.000đ/ghế (chi phí chung 50/50 theo giờ công). Bảng trình ghi G2 −50.000đ vì cộng khấu hao CNC 600 triệu hai lần. Chi phí chung: máy 600 triệu, còn lại 600 triệu; G2 dùng 80% giờ máy. Theo giờ máy: G1 +195.000đ, G2 +55.000đ. Ngừng G2: mất đóng góp 1 tỷ/quý, tránh ~180 triệu, khấu hao 420 triệu vẫn còn → lợi nhuận giảm ~820 triệu/quý.',
      self: [
        'Con số "lỗ" đến từ đâu?',
        'Cách chia có phản ánh nguồn lực thật không?',
        'Ngừng thì chi phí nào thật sự mất đi?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "G2 dùng 80% giờ máy nhưng chia theo giờ công 50/50".',
        'Chia đôi không sửa được việc G2 dùng máy nhiều hơn.',
        'Tăng giá để "hết lỗ" dựa trên con số sai.'
      ],
      sample: 'Ví dụ cho nhận định "ngừng G2 làm giảm lợi nhuận" — Số liệu: G2 đóng góp (1.100.000 − 850.000) × 4.000 = 1 tỷ/quý; ngừng chỉ tránh được khoảng 180 triệu, khấu hao máy vẫn phát sinh; lợi nhuận công ty giảm khoảng 820 triệu/quý.',
      self: [
        'Nhận định có số không?',
        'Nó có sửa con số sai không?',
        'Nó có giúp Ban giám đốc quyết định không?'
      ]
    },
    post: {
      title: 'Viết email Giám đốc sản xuất',
      guided: [
        'Gửi anh Bảo, đồng gửi chị Thu. Câu đầu: kết luận chính về G2.',
        'Nêu lỗi trên bảng một cách trung lập, cách tính mới, số liệu, tác động nếu ngừng, đề xuất, giới hạn của số liệu.',
        'Chỉ đính kèm bảng tính giá thành. Không gửi bảng lương từng người.'
      ],
      sample: 'Tiêu đề: G2 vẫn có lãi khi tính lại giá thành, đề nghị chưa ngừng. Nội dung: Chào anh Bảo, em kiểm tra lại thì G2 không lỗ: bảng trình Ban giám đốc đã cộng khấu hao máy CNC 600 triệu hai lần. Tính lại, chia chi phí máy theo giờ máy (G2 dùng 80%) và phần còn lại theo giờ công, G2 lãi khoảng 55.000đ/ghế, G1 khoảng 195.000đ. Nếu ngừng G2, khấu hao máy vẫn còn, công ty mất khoảng 820 triệu lợi nhuận mỗi quý. Em đề nghị sửa bảng trước cuộc họp và cùng xem cách cải thiện lãi của G2. Số liệu dựa trên giờ máy quý trước do phòng Sản xuất cung cấp. Em gửi kèm bảng tính 2 cách phân bổ.',
      self: [
        'Anh Bảo đọc câu đầu có biết kết luận không?',
        'Email có nêu lỗi một cách trung lập không?',
        'Tệp đính kèm có dữ liệu lương cá nhân không?'
      ]
    },
    plan: {
      title: 'Đề xuất và chỉ số',
      guided: [
        'Đề xuất tốt sửa con số và cách tính: sửa bảng, phân bổ theo giờ máy, soát trước khi trình.',
        'Ngừng G2 dựa trên số sai; chia đôi không phản ánh nguồn lực.',
        'Chỉ số tốt đo chất lượng thông tin giá thành và kết quả: lãi từng dòng, sử dụng máy, tỷ lệ báo cáo được soát.'
      ],
      sample: 'Đề xuất: sửa bảng trước cuộc họp; phân bổ chi phí máy theo giờ máy từ kỳ tới; kế toán soát trước khi trình, xem cách dùng máy đang dư. Chỉ số: lãi gộp từng dòng theo giá thành đã sửa và tỷ lệ báo cáo được soát (100%).',
      self: [
        'Đề xuất có sửa nguyên nhân không?',
        'Có kịp trước cuộc họp không?',
        'Chỉ số có đo được giá thành đáng tin hơn không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Thu',
      guided: [
        'Trả lời thẳng: G2 có lỗ không, đề xuất gì.',
        'Trả lời ý kiến ngừng ngay và chia đôi bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'G2 không lỗ: bảng trình cộng trùng khấu hao CNC 600 triệu. Tính lại theo giờ máy (G2 dùng 80%), G2 lãi khoảng 55.000đ/ghế, G1 195.000đ. Ngừng G2 làm lợi nhuận giảm khoảng 820 triệu/quý vì khấu hao máy vẫn còn và chỉ tránh được khoảng 180 triệu chi phí. Chia đôi chi phí chung là đúng cách đang làm, vẫn không phản ánh việc G2 dùng máy nhiều. Em đề xuất sửa bảng trước cuộc họp, phân bổ theo giờ máy từ kỳ tới và kế toán soát trước khi trình. Em theo dõi lãi gộp từng dòng và tỷ lệ báo cáo được soát.',
      self: [
        'Bạn có nêu lỗi và số đã sửa không?',
        'Có tính tác động nếu ngừng không?',
        'Ban giám đốc có đủ thông tin để quyết định không?'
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
        'Nếu là Ban giám đốc, bạn có đổi quyết định sau khi đọc không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('stopnow')) notes.push('Con số lỗ đến từ việc cộng trùng khấu hao; ngừng G2 làm lợi nhuận giảm khoảng 820 triệu/quý.');
    if (has('halves')) notes.push('Chia đôi là cách đang làm; G2 dùng 80% giờ máy nên chi phí máy cần chia theo giờ máy.');
    if (has('raiseprice')) notes.push('Tăng giá dựa trên con số lỗ sai; cần sửa giá thành trước.');
    if (has('hide')) notes.push('Ban giám đốc sắp quyết định trên số sai; lỗi cần được nêu trung lập và sửa trước cuộc họp.');
    if (!has('error')) notes.push('Kiểm tra lại bảng đã trình: khấu hao máy CNC 600 triệu bị cộng hai lần.');
    if (p.post.channel === 'board') notes.push('Cần trao đổi với Giám đốc sản xuất và Kế toán trưởng trước khi gửi Ban giám đốc.');
    if (p.post.channel === 'workers') notes.push('Phân tích giá thành chưa phải quyết định; không gửi công nhân.');
    if (p.post.channel === 'customers') notes.push('Thông tin giá thành là nội bộ.');
    if (p.post.quote === 'payroll') notes.push('Lương từng người là dữ liệu cá nhân, không cần cho phân tích.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/hai lần|2 lần|trùng/.test(text)) notes.push('Email chưa nêu lỗi cộng trùng khấu hao.');
    if (!/giờ máy|820/.test(text)) notes.push('Email chưa nêu cách tính theo giờ máy hoặc tác động nếu ngừng.');
    if (p.plan.channels.includes('stopg2')) notes.push('Ngừng G2 làm lợi nhuận giảm khoảng 820 triệu/quý.');
    if (p.plan.channels.includes('split50')) notes.push('Chia đôi không phản ánh việc G2 dùng 80% giờ máy.');
    if (p.plan.kpis.every(k => ['sheets', 'meetings'].includes(k))) notes.push('Số bảng tính và số buổi họp không cho biết giá thành có đúng hơn.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Kiểm tra giá thành trước quyết định ngừng một dòng sản phẩm: phát hiện khấu hao bị cộng trùng, phân bổ lại chi phí máy theo giờ máy, cho thấy sản phẩm vẫn có lãi và ngừng sẽ làm giảm khoảng 820 triệu lợi nhuận mỗi quý (dự án mô phỏng VAOVIEC.).'
};
