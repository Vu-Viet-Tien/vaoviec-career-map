// MISSION_034 · CRM Marketing Executive (Marketing quan hệ và vòng đời khách hàng) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Dữ liệu khách, phân khúc và kết quả thử nghiệm trong case đều là giả lập.
const CASE = {
  id: 'MISSION_034',
  role: 'CRM Marketing Executive',
  roleVi: 'Chuyên viên Marketing quan hệ khách hàng',
  company: 'NOVA Commerce',
  manager: 'Chị Quyên · Trưởng nhóm CRM',
  managerShort: 'chị Quyên',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'journey',
    slug: 'crm-marketing-executive',
    storageKey: 'vaoviec-workspace-mission-034-v1',
    caseName: 'NOVA Commerce · Chiến dịch kéo khách quay lại trước Tết',
    topic: 'CRM marketing',
    tabs: { brief: 'Yêu cầu từ chị Quyên', data: 'Phân khúc, đồng ý nhận tin & thử nghiệm', evp: 'Nhận định', post: 'Email gửi khách', plan: 'Kế hoạch & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc phân khúc thành viên, tình trạng đồng ý nhận tin và kết quả các lần gửi trước. Gửi đúng người, đúng lý do, và đo được phần tăng thêm thật.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho chiến dịch và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “22.000 khách 90–180 ngày chưa mua, 14.000 người đã đồng ý nhận tin…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'NOVA Commerce · Câu lạc bộ thành viên', quoteSource: 'files', lead: 'Viết email gửi nhóm khách bạn chọn. Câu đầu nói vì sao khách nhận email này và lợi ích cụ thể.', channelLegend: 'Gửi tới', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Lâu rồi chưa gặp, NOVA gửi bạn ưu đãi 15% cho đồ bếp Tết', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Lời chào, lý do gửi, gợi ý theo món khách từng mua, ưu đãi, hạn dùng, cách huỷ nhận tin…', quoteLabel: 'Khối nội dung chèn vào email (không bắt buộc)', error: 'Chọn nhóm nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong kế hoạch', summaryKpis: 'Chỉ số đo', lead: 'Chọn 1–3 việc cho kế hoạch và đúng 2 chỉ số đo hiệu quả.', channelLegend: 'Việc trong kế hoạch', kpiLegend: 'Chỉ số đo', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ mua lại cao hơn nhóm đối chứng ít nhất 3 điểm %', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số đo.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, có 120.000 thành viên câu lạc bộ khách hàng.',
    'Doanh thu từ khách cũ giảm 3 tháng liền. Ngân sách ưu đãi cho chiến dịch Tết là 150 triệu.',
    'Bạn là chuyên viên CRM mới. Chị Quyên giao bạn lên chiến dịch kéo khách quay lại.'
  ],
  roleIntro: [
    'Chuyên viên Marketing quan hệ khách hàng (CRM) dùng dữ liệu khách để phân nhóm, gửi thông điệp đúng thời điểm qua email, tin nhắn, ứng dụng, vận hành chương trình thành viên và đo hiệu quả giữ chân khách.',
    'Gửi cho tất cả mọi người cùng một ưu đãi tốn tiền và làm khách huỷ nhận tin. Nghề này chọn đúng nhóm, tôn trọng quyền đồng ý của khách, và đo phần tăng thêm bằng nhóm đối chứng.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho khách, chọn việc trong kế hoạch và 2 chỉ số, rồi trả lời chị Quyên.'
  ],
  brief: {
    from: 'Chị Quyên',
    subject: 'Chiến dịch kéo khách quay lại trước Tết',
    body: [
      'Chào em,',
      'Doanh thu khách cũ đang giảm. Em giúp chị: (1) chọn 3 nhận định, có số; (2) viết email gửi khách; (3) chọn việc cho kế hoạch và 2 chỉ số đo.',
      'Lưu ý: anh Bình muốn "gửi mã giảm 30% cho cả 120.000 thành viên, kể cả người đã huỷ nhận tin, cho nhanh". Có bạn đề xuất mua thêm danh sách số điện thoại bên ngoài để nhắn tin.',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'segments',
      title: 'Phân khúc 120.000 thành viên',
      meta: 'Theo lần mua gần nhất; doanh thu 12 tháng',
      head: ['Nhóm', 'Số khách', 'Đã đồng ý nhận tin', 'Tỷ trọng doanh thu', 'Ghi chú'],
      rows: [
        ['Thân thiết (mua < 60 ngày, ≥ 4 lần/năm)', '6.000', '5.400', '38%', '90% tự mua lại trong quý dù không có ưu đãi'],
        ['Đang hoạt động (< 90 ngày)', '32.000', '22.000', '34%', ''],
        ['Sắp rời (90–180 ngày chưa mua)', '22.000', '14.000', '21%', 'Từng mua đồ bếp là chính'],
        ['Đã rời (> 365 ngày)', '60.000', '35.400', '7%', '']
      ]
    },
    {
      id: 'consent',
      title: 'Tình trạng đồng ý nhận tin',
      meta: 'Từ hệ thống CRM',
      facts: [
        '76.800/120.000 thành viên (64%) đồng ý nhận tin quảng cáo; 9.200 người đã chủ động huỷ nhận tin.',
        'Chính sách bảo vệ dữ liệu của NOVA: chỉ gửi tin quảng cáo cho người đã đồng ý; mỗi email phải có cách huỷ nhận tin; không dùng danh sách mua từ bên ngoài.'
      ]
    },
    {
      id: 'tests',
      title: 'Kết quả các lần gửi trước',
      meta: 'Báo cáo CRM, quý 3',
      facts: [
        'Gửi mã 20% cho tất cả người đồng ý: tỷ lệ mở 12%, tỷ lệ huỷ nhận tin 3,1%; khó tách phần doanh thu tăng thêm vì không có nhóm đối chứng.',
        'Thử nghiệm với nhóm sắp rời: email gợi ý theo món từng mua + mã 15% → 6,5% mua lại; nhóm đối chứng không nhận email → 2,0% mua lại.',
        'Giá trị đơn trung bình của nhóm sắp rời: 850.000đ.'
      ]
    },
    {
      id: 'budget',
      title: 'Tính nhanh ngân sách ưu đãi',
      meta: 'Ghi chú của bạn',
      facts: [
        'Mã 30% cho 120.000 người: nếu 5% dùng mã, chi phí ưu đãi khoảng 30% × 850.000đ × 6.000 đơn ≈ 1,53 tỷ, vượt xa 150 triệu; nhiều đơn đến từ khách thân thiết vốn tự mua.',
        'Mã 15% cho 14.000 khách sắp rời đã đồng ý (giữ 10% làm đối chứng, gửi 12.600): nếu 6,5% dùng mã, chi phí ≈ 15% × 850.000đ × 819 ≈ 104 triệu, trong ngân sách.'
      ]
    },
    {
      id: 'files',
      title: 'Khối nội dung có thể chèn vào email',
      meta: 'Chỉ chèn thứ khách cần',
      tags: ['Phù hợp cho khách', 'Không chèn'],
      quotes: [
        { id: 'reco', name: 'Khối gợi ý 3 sản phẩm theo món khách từng mua, kèm mã cá nhân và nút huỷ nhận tin', role: 'Mẫu cá nhân hoá', text: 'Chỉ hiển thị dữ liệu của chính người nhận.', consent: true },
        { id: 'leaderboard', name: 'Bảng "Top khách chi tiêu nhiều nhất" kèm tên và số tiền', role: 'Dữ liệu khách khác', text: 'Tên, số tiền của khách khác.', consent: false }
      ],
      note: 'Dữ liệu chi tiêu của khách khác là thông tin cá nhân, không đưa vào email.'
    }
  ],
  pillars: [
    { id: 'atrisk', label: 'Nhóm sắp rời là ưu tiên: đông, đã đồng ý, có dấu hiệu mua lại khi được nhắc', meta: '22.000 người, 14.000 đã đồng ý; 6,5% so với 2,0%' },
    { id: 'consentonly', label: 'Chỉ gửi người đã đồng ý, luôn có cách huỷ nhận tin', meta: '76.800 đồng ý; 9.200 đã huỷ' },
    { id: 'holdout', label: 'Cần nhóm đối chứng để đo phần tăng thêm thật', meta: 'Lần gửi đại trà không tách được hiệu quả' },
    { id: 'vipnodisc', label: 'Không cần giảm giá cho khách thân thiết vốn tự mua', meta: '90% tự mua lại trong quý' },
    { id: 'all30', label: 'Gửi mã 30% cho cả 120.000 thành viên', meta: 'Đề xuất của anh Bình' },
    { id: 'unsub', label: 'Gửi cả người đã huỷ nhận tin vì là dịp Tết', meta: 'Cho đủ số lượng' },
    { id: 'buylist', label: 'Mua thêm danh sách số điện thoại bên ngoài', meta: 'Mở rộng tệp' },
    { id: 'openrate', label: 'Tỷ lệ mở email là thước đo chính của chiến dịch', meta: 'Dễ đo' }
  ],
  postChannels: [
    ['atrisk', 'Nhóm sắp rời đã đồng ý nhận tin (12.600 người, giữ 1.400 làm đối chứng)'],
    ['everyone', 'Toàn bộ 120.000 thành viên'],
    ['withunsub', 'Gồm cả 9.200 người đã huỷ nhận tin'],
    ['bought', 'Danh sách số điện thoại mua từ bên ngoài']
  ],
  planChannels: [
    ['personal', 'Email gợi ý theo món từng mua + mã 15% cho nhóm sắp rời đã đồng ý'],
    ['control', 'Giữ ngẫu nhiên 10% nhóm sắp rời không gửi để làm đối chứng'],
    ['vipthanks', 'Gửi khách thân thiết lời cảm ơn và quyền ưu tiên giao hàng Tết, không giảm giá'],
    ['blast30', 'Gửi mã 30% cho cả 120.000 thành viên'],
    ['smslist', 'Nhắn tin tới danh sách số điện thoại mua ngoài']
  ],
  kpis: [
    ['incremental', 'Chênh lệch tỷ lệ mua lại giữa nhóm nhận email và nhóm đối chứng'],
    ['revenueincr', 'Doanh thu tăng thêm trừ chi phí ưu đãi'],
    ['unsubrate', 'Tỷ lệ huỷ nhận tin sau chiến dịch'],
    ['opens', 'Tỷ lệ mở email'],
    ['sent', 'Số email đã gửi']
  ],
  event: {
    id: 'E34-gui-tat-ca',
    at: '15:30',
    from: 'Chị Quyên',
    subject: 'Anh Bình hỏi lại',
    body: [
      'Em ơi, anh Bình hỏi: "Giữ 10% không gửi là phí doanh thu. Sao không gửi hết 14.000 người cho chắc?"',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Bình thế nào?',
    hint: 'Gợi ý: lần gửi đại trà trước không tách được hiệu quả, nhóm đối chứng cho biết điều gì, 1.400 người là bao nhiêu phần, quyết định ngân sách lần sau.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch chiến dịch kéo khách quay lại',
    question: 'Mình nên gửi cho ai, ưu đãi gì, đo thế nào? Em trả lời thế nào với đề xuất mã 30% cho tất cả và mua danh sách ngoài?',
    hint: 'Nêu nhóm khách, số người, ưu đãi, chi phí so với ngân sách, chính sách đồng ý nhận tin, nhóm đối chứng và chỉ số.'
  },
  stages: [['research', 'Đọc phân khúc'], ['create', 'Nhận định & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc phân khúc',
      guided: [
        'Nhìn từng nhóm: bao nhiêu người, bao nhiêu đã đồng ý, họ có cần ưu đãi để mua lại không.',
        'Đọc chính sách đồng ý nhận tin trước khi chọn nhóm gửi.',
        'So kết quả gửi đại trà với thử nghiệm có nhóm đối chứng.'
      ],
      sample: 'Ghi chú mẫu — Thân thiết 6.000, 38% doanh thu, 90% tự mua lại → không cần giảm giá. Sắp rời 22.000, 14.000 đồng ý, từng mua đồ bếp; thử nghiệm 6,5% so với 2,0% đối chứng. 9.200 đã huỷ → không gửi. Mã 30% cho tất cả ≈ 1,53 tỷ, vượt 150 triệu; mã 15% cho 12.600 người ≈ 104 triệu.',
      self: [
        'Nhóm nào có khả năng quay lại khi được nhắc?',
        'Ai không được phép nhận tin quảng cáo?',
        'Ưu đãi có vừa ngân sách không?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "nhóm sắp rời mua lại 6,5% khi nhận email, đối chứng 2,0%".',
        'Gửi người đã huỷ hay danh sách mua ngoài trái chính sách dữ liệu.',
        'Tỷ lệ mở không cho biết khách có mua thêm hay không.'
      ],
      sample: 'Ví dụ cho nhận định "nhóm đối chứng" — Số liệu: lần gửi 20% cho tất cả có tỷ lệ mở 12% nhưng không tách được doanh thu tăng thêm; thử nghiệm có đối chứng cho thấy 6,5% so với 2,0%, tức email tạo thêm khoảng 4,5 điểm %.',
      self: [
        'Nhận định có số không?',
        'Nó có tôn trọng quyền của khách không?',
        'Nó giúp đo hiệu quả thật không?'
      ]
    },
    post: {
      title: 'Viết email gửi khách',
      guided: [
        'Gửi nhóm sắp rời đã đồng ý. Câu đầu: vì sao khách nhận email này và lợi ích cụ thể.',
        'Gợi ý theo món từng mua, mã, hạn dùng, cách huỷ nhận tin.',
        'Chỉ chèn dữ liệu của chính người nhận. Không chèn bảng chi tiêu của khách khác.'
      ],
      sample: 'Tiêu đề: Lâu rồi chưa gặp, NOVA gửi bạn ưu đãi 15% cho đồ bếp Tết. Nội dung: Chào bạn, đã hơn 3 tháng bạn chưa ghé NOVA nên tụi mình gửi bạn mã giảm 15% cho đồ bếp, dùng đến 31/12. Dựa trên chiếc nồi chiên bạn mua lần trước, đây là 3 món nhiều khách dùng kèm: giấy lót, khay nướng, dầu xịt. Mã chỉ dành riêng cho bạn. Nếu không muốn nhận email như thế này nữa, bạn bấm "Huỷ nhận tin" ở cuối thư.',
      self: [
        'Khách đọc câu đầu có biết vì sao mình nhận email không?',
        'Có cách huỷ nhận tin rõ ràng không?',
        'Email có lộ dữ liệu của khách khác không?'
      ]
    },
    plan: {
      title: 'Kế hoạch và chỉ số',
      guided: [
        'Gửi đúng nhóm, cá nhân hoá, giữ nhóm đối chứng; chăm khách thân thiết bằng quyền lợi không tốn giảm giá.',
        'Gửi mã 30% cho tất cả vượt ngân sách gấp 10 lần; danh sách mua ngoài trái chính sách.',
        'Chỉ số tốt đo phần tăng thêm thật và sức khoẻ danh sách: chênh lệch với đối chứng, doanh thu tăng thêm trừ ưu đãi, tỷ lệ huỷ nhận tin.'
      ],
      sample: 'Kế hoạch: email cá nhân hoá + mã 15% cho 12.600 khách sắp rời; giữ 1.400 làm đối chứng; cảm ơn khách thân thiết bằng ưu tiên giao hàng. Chỉ số: chênh lệch tỷ lệ mua lại so với đối chứng (≥ 3 điểm %) và doanh thu tăng thêm trừ chi phí ưu đãi.',
      self: [
        'Kế hoạch có vừa 150 triệu không?',
        'Có ai nhận tin mà chưa đồng ý không?',
        'Chỉ số có đo được phần tăng thêm thật không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Quyên',
      guided: [
        'Trả lời thẳng: gửi ai, ưu đãi gì, chi phí bao nhiêu.',
        'Trả lời đề xuất 30% và danh sách ngoài bằng ngân sách và chính sách.',
        'Nêu cách đo và chỉ số.'
      ],
      sample: 'Em đề xuất gửi 12.600 khách sắp rời đã đồng ý, email gợi ý theo đồ bếp đã mua và mã 15%; chi phí ước khoảng 104 triệu, trong ngân sách 150 triệu. Giữ 1.400 người làm đối chứng để biết email tạo thêm bao nhiêu đơn, vì lần gửi đại trà trước không đo được. Không gửi mã 30% cho tất cả: ước 1,53 tỷ, nhiều đơn từ khách thân thiết vốn tự mua. Không gửi người đã huỷ và không mua danh sách ngoài vì trái chính sách dữ liệu. Em đo chênh lệch mua lại với đối chứng và doanh thu tăng thêm trừ ưu đãi.',
      self: [
        'Bạn có nêu số người và chi phí không?',
        'Câu trả lời cho anh Bình có dựa vào số liệu và chính sách không?',
        'Chị Quyên có biết cách đo không?'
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
        'Nếu là khách nhận email, bạn thấy được tôn trọng hay bị làm phiền?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('all30')) notes.push('Mã 30% cho 120.000 người ước khoảng 1,53 tỷ, gấp 10 lần ngân sách; nhiều đơn từ khách vốn tự mua.');
    if (has('unsub')) notes.push('9.200 người đã huỷ nhận tin. Chính sách chỉ cho gửi người đã đồng ý.');
    if (has('buylist')) notes.push('Chính sách NOVA không dùng danh sách mua từ bên ngoài.');
    if (has('openrate')) notes.push('Tỷ lệ mở không cho biết khách có mua thêm. Hãy so tỷ lệ mua lại với nhóm đối chứng.');
    if (!has('atrisk')) notes.push('Kiểm tra lại nhóm sắp rời: 22.000 người, 14.000 đã đồng ý, thử nghiệm 6,5% so với 2,0%.');
    if (p.post.channel === 'everyone') notes.push('Toàn bộ 120.000 gồm cả người chưa đồng ý hoặc đã huỷ nhận tin.');
    if (p.post.channel === 'withunsub') notes.push('Không gửi tin quảng cáo cho người đã huỷ nhận tin.');
    if (p.post.channel === 'bought') notes.push('Danh sách mua ngoài trái chính sách dữ liệu của NOVA.');
    if (p.post.quote === 'leaderboard') notes.push('Tên và số tiền chi tiêu của khách khác là dữ liệu cá nhân.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/huỷ|hủy|unsubscribe|ngừng nhận/.test(text)) notes.push('Email cần có cách huỷ nhận tin.');
    if (p.plan.channels.includes('blast30')) notes.push('Mã 30% cho tất cả vượt ngân sách và không đo được phần tăng thêm.');
    if (p.plan.channels.includes('smslist')) notes.push('Nhắn tới danh sách mua ngoài trái chính sách dữ liệu.');
    if (p.plan.kpis.every(k => ['opens', 'sent'].includes(k))) notes.push('Tỷ lệ mở và số email gửi không cho biết chiến dịch tạo thêm doanh thu.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Lên chiến dịch kéo khách quay lại từ phân khúc 120.000 thành viên: chọn 12.600 khách sắp rời đã đồng ý nhận tin, cá nhân hoá theo món từng mua, giữ nhóm đối chứng để đo phần tăng thêm, chi phí ưu đãi trong ngân sách (dự án mô phỏng VAOVIEC.).'
};
