// MISSION_049 · Freight Forwarding Customer Service tại NOVA Logistics.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Lô hàng, hãng tàu và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_049',
  role: 'Freight Forwarding Customer Service',
  roleVi: 'Chuyên viên Dịch vụ khách hàng giao nhận',
  company: 'NOVA Logistics',
  manager: 'Chị Hương · Trưởng nhóm Dịch vụ khách hàng',
  managerShort: 'chị Hương',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'tracking',
    slug: 'freight-forwarding-customer-service',
    storageKey: 'vaoviec-workspace-mission-049-v1',
    caseName: 'NOVA Logistics · Lô hàng xuất khẩu của khách bị rớt tàu sát ngày giao',
    topic: 'dịch vụ khách hàng giao nhận',
    tabs: { brief: 'Yêu cầu từ chị Hương', data: 'Lịch tàu, chứng từ & chi phí', evp: 'Nhận định', post: 'Email khách hàng', plan: 'Phương án & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc lịch tàu, trạng thái chứng từ, hợp đồng của khách và chi phí từng phương án. Dịch vụ giao nhận tốt báo khách sớm, nói thật nguyên nhân và đưa phương án có chi phí, thời gian rõ ràng.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất để xử lý lô hàng và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Tàu kế tiếp chạy 22/3, hàng tới cảng đích 18/4, trễ 6 ngày so với hạn giao 12/4…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Dịch vụ khách hàng, NOVA Logistics', quoteSource: 'files', lead: 'Viết email gửi chị Lan, phụ trách xuất khẩu của Công ty Gốm Bình An. Câu đầu nêu tình hình lô hàng và việc cần chị Lan quyết định.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Lô BA-0315 rớt tàu 15/3: 2 phương án, cần chị chọn trước 10:00 mai', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Tình hình, nguyên nhân, phương án kèm chi phí và ngày tới, đề xuất, việc cần khách làm, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc cần làm', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc để xử lý lô hàng và tránh lặp lại, và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc cần làm', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 100% chứng từ đủ trước hạn cắt máng 48 giờ', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Logistics là công ty giao nhận giả lập, đặt chỗ tàu, làm chứng từ và thủ tục hải quan cho hàng xuất khẩu.',
    'Công ty Gốm Bình An (giả lập) gửi 1 container gốm sang Rotterdam, người mua yêu cầu hàng tới cảng đích trước 12/4.',
    'Bạn là chuyên viên dịch vụ khách hàng mới. Chị Hương giao bạn xử lý lô hàng vừa rớt tàu.'
  ],
  roleIntro: [
    'Chuyên viên Dịch vụ khách hàng giao nhận theo dõi lô hàng từ đặt chỗ tới khi giao: liên hệ hãng tàu, kiểm tra chứng từ, báo khách tình trạng, xử lý sự cố và chi phí phát sinh.',
    'Khi có sự cố, giấu hoặc đổ lỗi chỉ làm mất khách. Nghề này báo sớm, nói đúng nguyên nhân và đưa khách phương án có số liệu để quyết định.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho khách, chọn việc và 2 chỉ số, rồi trả lời chị Hương.'
  ],
  brief: {
    from: 'Chị Hương',
    subject: 'Lô Bình An rớt tàu',
    body: [
      'Chào em,',
      'Lô BA-0315 của Bình An không lên được tàu 15/3. Em giúp chị: (1) chọn 3 nhận định, có số; (2) viết email cho chị Lan; (3) chọn việc cần làm và 2 chỉ số.',
      'Lưu ý: có bạn muốn "nói là do hãng tàu đổi lịch cho khách đỡ trách". Có bạn khác muốn "chuyển luôn sang máy bay cho kịp".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'timeline',
      title: 'Diễn biến lô BA-0315',
      meta: 'Hệ thống theo dõi lô hàng',
      facts: [
        'Hạn cắt máng chứng từ 13/3 17:00. Nhân viên NOVA nhập sai mã HS trên tờ khai, hải quan yêu cầu sửa lúc 13/3 15:30; sửa xong 14/3 10:00, quá hạn.',
        'Container đã hạ bãi đúng hạn; hãng tàu không đổi lịch.',
        'NOVA chưa báo khách; khách vẫn nghĩ hàng đi 15/3.'
      ]
    },
    {
      id: 'options',
      title: 'Các phương án',
      meta: 'Báo giá hôm nay',
      head: ['Phương án', 'Chạy', 'Tới Rotterdam', 'Chi phí thêm'],
      rows: [
        ['Tàu kế tiếp cùng hãng', '22/3', '18/4', 'Phí lưu bãi 7 ngày: 6 triệu'],
        ['Hãng khác, tàu nhanh hơn', '18/3', '11/4', 'Chênh cước + phí đổi: 28 triệu'],
        ['Hàng không (13 tấn gốm)', '17/3', '20/3', 'Khoảng 620 triệu']
      ]
    },
    {
      id: 'contract',
      title: 'Hợp đồng và điều khoản',
      meta: 'Từ khách và hợp đồng dịch vụ NOVA',
      facts: [
        'Hợp đồng của Bình An với người mua: trễ giao phạt 1% giá trị lô mỗi ngày; giá trị lô 900 triệu.',
        'Hợp đồng dịch vụ NOVA: lỗi chứng từ do NOVA thì NOVA chịu chi phí phát sinh trực tiếp.',
        'Lợi nhuận NOVA từ lô này khoảng 9 triệu.'
      ]
    },
    {
      id: 'history',
      title: 'Lỗi chứng từ 6 tháng',
      meta: 'Báo cáo nội bộ',
      facts: [
        '14 lô bị sửa tờ khai sát hạn, trong đó 3 lô rớt tàu.',
        '9/14 lỗi là mã HS hoặc trọng lượng; chứng từ thường hoàn thiện trong 6 giờ trước hạn cắt máng.',
        'Chưa có bước kiểm tra chéo trước khi nộp.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ khách cần',
      tags: ['Phù hợp gửi khách', 'Không gửi khách'],
      quotes: [
        { id: 'schedule', name: 'Lịch tàu và báo giá 2 phương án đường biển cho lô BA-0315', role: 'Thông tin cho khách quyết định', text: 'Ngày chạy, ngày tới, chi phí.', consent: true },
        { id: 'margin', name: 'Bảng giá mua cước của NOVA với các hãng tàu và lợi nhuận từng lô', role: 'Tài liệu nội bộ', text: 'Bí mật kinh doanh.', consent: false }
      ],
      note: 'Giá mua cước và lợi nhuận là bí mật kinh doanh của NOVA.'
    }
  ],
  pillars: [
    { id: 'cause', label: 'Nguyên nhân là lỗi chứng từ của NOVA, khách chưa được báo', meta: 'Nhập sai mã HS; sửa xong 14/3 10:00, quá hạn 13/3 17:00' },
    { id: 'late', label: 'Tàu kế tiếp làm hàng tới trễ hạn giao và khách bị phạt', meta: 'Tới 18/4, trễ 6 ngày; phạt 1%/ngày × 900 triệu = 54 triệu' },
    { id: 'faster', label: 'Tàu hãng khác 18/3 tới kịp hạn với chi phí hợp lý', meta: 'Tới 11/4; thêm 28 triệu, NOVA chịu' },
    { id: 'recurring', label: 'Lỗi chứng từ sát hạn đang lặp lại', meta: '14 lô sửa sát hạn, 3 lô rớt tàu trong 6 tháng' },
    { id: 'blameline', label: 'Nói với khách là do hãng tàu đổi lịch', meta: 'Cho khách đỡ trách' },
    { id: 'air', label: 'Chuyển sang máy bay cho kịp', meta: 'Tới 20/3' },
    { id: 'chargeclient', label: 'Tính phí phát sinh cho khách', meta: 'Bảo vệ lợi nhuận lô' },
    { id: 'waitinfo', label: 'Chờ có lịch tàu chắc chắn rồi mới báo khách', meta: 'Tránh báo nhiều lần' }
  ],
  postChannels: [
    ['lan', 'Chị Lan · Phụ trách xuất khẩu Gốm Bình An, đồng gửi chị Hương'],
    ['buyer', 'Người mua ở Rotterdam'],
    ['carrier', 'Hãng tàu'],
    ['allclients', 'Danh sách email tất cả khách hàng']
  ],
  planChannels: [
    ['rebook', 'Đặt chỗ tàu hãng khác 18/3 ngay khi khách đồng ý; NOVA chịu 28 triệu theo hợp đồng'],
    ['crosscheck', 'Kiểm tra chéo mã HS và trọng lượng; chứng từ hoàn thiện trước hạn cắt máng 48 giờ'],
    ['alert', 'Báo khách trong 2 giờ khi lô có rủi ro trễ, kèm phương án'],
    ['airfreight', 'Chuyển hàng không 620 triệu'],
    ['bill', 'Gửi khách hoá đơn phí lưu bãi và chênh cước']
  ],
  kpis: [
    ['ontime', 'Tỷ lệ lô tới cảng đích đúng hạn khách cần'],
    ['docerr', 'Số lô phải sửa chứng từ sát hạn'],
    ['notify', 'Thời gian từ khi phát hiện sự cố tới khi báo khách'],
    ['calls', 'Số cuộc gọi với hãng tàu'],
    ['emails', 'Số email gửi khách']
  ],
  event: {
    id: 'E49-lan-goi',
    at: '15:30',
    from: 'Chị Hương',
    subject: 'Chị Lan gọi',
    body: [
      'Em ơi, chị Lan gọi, rất bực: "Sao đến giờ tôi mới biết? Người mua đang hỏi. Tôi sẽ chuyển sang công ty giao nhận khác."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Lan thế nào?',
    hint: 'Gợi ý: xin lỗi và nhận lỗi báo chậm, nói rõ nguyên nhân, phương án tàu 18/3 tới 11/4 kịp hạn và NOVA chịu chi phí, việc NOVA sẽ làm để không lặp lại, hẹn cập nhật.',
    min: 60
  },
  handoff: {
    subject: 'Xử lý lô BA-0315',
    question: 'Mình nên xử lý lô này thế nào và báo khách ra sao? Em trả lời thế nào với ý kiến đổ cho hãng tàu và chuyển sang máy bay?',
    hint: 'Nêu nguyên nhân, so phương án bằng ngày và chi phí, ai chịu chi phí, việc tránh lặp lại, chỉ số.'
  },
  stages: [['research', 'Nắm tình hình'], ['create', 'Nhận định & email'], ['handoff', 'Phương án & bàn giao']],
  assistant: {
    research: {
      title: 'Nắm tình hình',
      guided: [
        'Xác định nguyên nhân thật: lỗi ở đâu, của ai.',
        'So phương án bằng ngày tới cảng đích với hạn giao và chi phí.',
        'Đọc hợp đồng: khách bị phạt bao nhiêu nếu trễ, ai chịu chi phí phát sinh.'
      ],
      sample: 'Ghi chú mẫu — Lỗi mã HS do NOVA; sửa xong 14/3 10:00, quá hạn 13/3 17:00; hãng tàu không đổi lịch; khách chưa biết. Tàu 22/3 tới 18/4 (trễ 6 ngày, phạt 54 triệu) + lưu bãi 6 triệu. Tàu hãng khác 18/3 tới 11/4 (kịp), thêm 28 triệu. Máy bay ~620 triệu. Hợp đồng: lỗi chứng từ NOVA chịu chi phí trực tiếp. 6 tháng: 14 lô sửa sát hạn, 3 rớt tàu.',
      self: [
        'Lỗi thuộc về ai?',
        'Phương án nào tới kịp 12/4?',
        'Ai trả chi phí phát sinh?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "tàu 18/3 tới 11/4, kịp hạn 12/4, thêm 28 triệu".',
        'Đổ cho hãng tàu là sai sự thật và khách có thể kiểm tra.',
        'Máy bay 620 triệu gấp gần 70 lần lợi nhuận lô và không cần khi có tàu kịp hạn.'
      ],
      sample: 'Ví dụ cho nhận định "tàu kế tiếp làm trễ" — Số liệu: tàu cùng hãng 22/3 tới Rotterdam 18/4, trễ 6 ngày so với hạn 12/4; khách bị phạt 1%/ngày trên lô 900 triệu, khoảng 54 triệu.',
      self: [
        'Nhận định có số không?',
        'Nó có giúp khách quyết định không?',
        'Bạn có nói đúng nguyên nhân không?'
      ]
    },
    post: {
      title: 'Viết email khách hàng',
      guided: [
        'Gửi chị Lan, đồng gửi chị Hương. Câu đầu: lô rớt tàu, phương án đề xuất, việc cần chị Lan quyết định và hạn.',
        'Nhận lỗi chứng từ của NOVA, nêu phương án kèm ngày tới và chi phí, NOVA chịu chi phí, việc tránh lặp lại.',
        'Chỉ đính kèm lịch tàu và báo giá. Không gửi giá mua cước của NOVA.'
      ],
      sample: 'Tiêu đề: Lô BA-0315 rớt tàu 15/3: đề xuất tàu 18/3, tới 11/4, cần chị xác nhận trước 10:00 mai. Nội dung: Chào chị Lan, em rất xin lỗi: lô BA-0315 không lên được tàu 15/3 do NOVA nhập sai mã HS, sửa xong sau hạn cắt máng; lẽ ra bên em phải báo chị ngay hôm qua. Em đề xuất chuyển sang tàu hãng khác chạy 18/3, tới Rotterdam 11/4, kịp hạn 12/4 của người mua; chi phí thêm 28 triệu NOVA chịu toàn bộ. Nếu chờ tàu cùng hãng 22/3 thì hàng tới 18/4, trễ 6 ngày. Chị xác nhận giúp em trước 10:00 mai để em giữ chỗ. Từ nay bên em kiểm tra chéo chứng từ và hoàn thiện trước hạn 48 giờ. Em gửi kèm lịch tàu và báo giá.',
      self: [
        'Chị Lan đọc câu đầu có biết phải quyết định gì, khi nào không?',
        'Email có nói thật nguyên nhân không?',
        'Tệp đính kèm có lộ giá mua cước không?'
      ]
    },
    plan: {
      title: 'Phương án và chỉ số',
      guided: [
        'Việc tốt xử lý lô này và ngăn lặp lại: đặt tàu kịp hạn, kiểm tra chéo chứng từ, báo khách sớm.',
        'Máy bay quá đắt; tính phí cho khách trái hợp đồng.',
        'Chỉ số tốt đo kết quả với khách: lô đúng hạn, lỗi chứng từ sát hạn, thời gian báo khách.'
      ],
      sample: 'Việc: đặt tàu 18/3 khi khách đồng ý, NOVA chịu 28 triệu; kiểm tra chéo, chứng từ xong trước 48 giờ; báo khách trong 2 giờ khi có rủi ro. Chỉ số: số lô sửa chứng từ sát hạn (14 → 0 trong 6 tháng) và thời gian báo khách (≤ 2 giờ).',
      self: [
        'Hàng có tới kịp hạn không?',
        'Có ngăn lỗi lặp lại không?',
        'Chỉ số có đo trải nghiệm của khách không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hương',
      guided: [
        'Trả lời thẳng: phương án nào, ai chịu chi phí, báo khách thế nào.',
        'Trả lời ý kiến đổ cho hãng tàu và máy bay bằng số liệu.',
        'Nêu việc tránh lặp lại và chỉ số.'
      ],
      sample: 'Em đề xuất chuyển lô sang tàu hãng khác 18/3, tới 11/4, kịp hạn 12/4; thêm 28 triệu NOVA chịu vì lỗi mã HS là của mình. Nếu chờ tàu 22/3 thì trễ 6 ngày, khách bị phạt khoảng 54 triệu. Không nói do hãng tàu vì hãng không đổi lịch, khách kiểm tra được và sẽ mất niềm tin. Máy bay khoảng 620 triệu là không cần khi đã có tàu kịp hạn. Em báo chị Lan ngay hôm nay. 6 tháng có 14 lô sửa chứng từ sát hạn, 3 lô rớt tàu, nên cần kiểm tra chéo và hoàn thiện trước 48 giờ. Em theo dõi số lô sửa sát hạn và thời gian báo khách.',
      self: [
        'Bạn có nói đúng nguyên nhân không?',
        'Phương án có kịp hạn và đúng hợp đồng không?',
        'Có việc ngăn lặp lại không?'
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
        'Nếu là chị Lan, bạn có tiếp tục dùng NOVA sau email này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('blameline')) notes.push('Hãng tàu không đổi lịch; lỗi là mã HS do NOVA nhập sai. Nói sai sự thật làm mất niềm tin.');
    if (has('air')) notes.push('Máy bay khoảng 620 triệu trong khi tàu 18/3 đã tới kịp hạn với 28 triệu.');
    if (has('chargeclient')) notes.push('Hợp đồng: lỗi chứng từ do NOVA thì NOVA chịu chi phí phát sinh.');
    if (has('waitinfo')) notes.push('Khách cần biết ngay để báo người mua; đã có đủ phương án để báo.');
    if (!has('cause')) notes.push('Kiểm tra lại nguyên nhân: nhập sai mã HS, sửa xong sau hạn cắt máng.');
    if (p.post.channel === 'buyer') notes.push('Khách của NOVA là Bình An; chị Lan quyết định và báo người mua.');
    if (p.post.channel === 'carrier') notes.push('Email cần gửi khách để quyết định phương án.');
    if (p.post.channel === 'allclients') notes.push('Thông tin lô hàng chỉ gửi đúng khách.');
    if (p.post.quote === 'margin') notes.push('Giá mua cước và lợi nhuận là bí mật kinh doanh.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (/hãng tàu đổi lịch|do hãng tàu/.test(text)) notes.push('Email đổ cho hãng tàu, trái với sự thật.');
    if (!/18\/3|11\/4/.test(text)) notes.push('Email chưa nêu phương án tàu 18/3 tới 11/4.');
    if (p.plan.channels.includes('airfreight')) notes.push('Hàng không 620 triệu không cần khi có tàu kịp hạn.');
    if (p.plan.channels.includes('bill')) notes.push('Tính phí cho khách trái hợp đồng khi lỗi do NOVA.');
    if (p.plan.kpis.every(k => ['calls', 'emails'].includes(k))) notes.push('Số cuộc gọi và số email không cho biết hàng có tới đúng hạn.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Xử lý lô hàng xuất khẩu rớt tàu do lỗi chứng từ: so phương án theo ngày tới cảng và chi phí, chọn tàu kịp hạn giao, báo khách minh bạch và đề xuất kiểm tra chéo chứng từ sau 14 lỗi sát hạn trong 6 tháng (dự án mô phỏng VAOVIEC.).'
};
