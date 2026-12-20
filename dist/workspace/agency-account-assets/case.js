// MISSION_076 · Account Executive tại NOVA Media (agency), khách hàng NOVA Foods.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Agency, khách hàng, hợp đồng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_076',
  role: 'Agency Account Executive',
  roleVi: 'Điều phối khách hàng tại agency',
  company: 'NOVA Media',
  manager: 'Anh Việt · Giám đốc Khách hàng',
  managerShort: 'anh Việt',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'scope',
    slug: 'agency-account-management',
    storageKey: 'vaoviec-workspace-mission-076-v1',
    caseName: 'NOVA Media · Khách hàng sửa lần thứ 4 và xin thêm 6 video tặng kèm',
    topic: 'điều phối khách hàng tại agency',
    tabs: { brief: 'Yêu cầu từ anh Việt', data: 'Hợp đồng, giờ công & phản hồi khách', evp: 'Phát hiện chính', post: 'Email khách hàng', plan: 'Hướng xử lý & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc hợp đồng, bảng giờ công và các phản hồi của khách. Điều phối khách hàng tốt giữ quan hệ bằng cách nói rõ phạm vi, đưa lựa chọn, gom người duyệt, và bảo vệ nhóm sáng tạo khỏi làm việc không giới hạn.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Đã dùng 840/600 giờ công, 140%…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · NOVA Media', quoteSource: 'files', lead: 'Viết email gửi chị Nhung, Trưởng nhãn hàng NOVA Foods. Câu đầu nêu việc chị cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Chốt kịch bản trước 20/12 và 2 lựa chọn cho 6 video ngắn', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, phạm vi, lựa chọn kèm chi phí, mốc lịch…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Hướng xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 hướng xử lý và đúng 2 chỉ số theo dõi.', channelLegend: 'Hướng xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 vòng sửa sau ngày chốt kịch bản', error: 'Chọn ít nhất 1 hướng và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Media là agency quảng cáo giả lập. NOVA Foods (đồ uống giả lập) là khách hàng, đang làm video quảng cáo Tết.',
    'Video phải lên sóng 15/1. Khách đã yêu cầu sửa kịch bản lần thứ 4 và xin thêm 6 video ngắn "tặng kèm".',
    'Bạn là điều phối khách hàng (account executive) mới. Anh Việt giao bạn tìm cách xử lý.'
  ],
  roleIntro: [
    'Điều phối khách hàng tại agency là cầu nối giữa khách và nhóm sáng tạo, sản xuất: nhận yêu cầu, viết brief, giữ tiến độ, phạm vi, ngân sách, và chăm sóc quan hệ.',
    'Khi khách đòi thêm, phản xạ là "đồng ý cho khách vui". Nghề này nói rõ phạm vi, đưa lựa chọn có giá và lịch, để giữ được cả khách lẫn nhóm làm việc.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho khách hàng, chọn hướng xử lý và 2 chỉ số, rồi trả lời anh Việt.'
  ],
  brief: {
    from: 'Anh Việt',
    subject: 'NOVA Foods sửa lần 4',
    body: [
      'Chào em,',
      'Em giúp anh: (1) chọn 3 phát hiện, có số; (2) viết email cho chị Nhung bên NOVA Foods; (3) chọn hướng xử lý và 2 chỉ số.',
      'Lưu ý: có bạn nói "cứ làm tặng 6 video để giữ khách". Có bạn muốn "cho nhóm làm thêm giờ, đừng nói gì với khách".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'contract',
      title: 'Hợp đồng và giờ công',
      meta: 'Phí cố định 300 triệu',
      head: ['Hạng mục', 'Hợp đồng', 'Thực tế'],
      rows: [
        ['Sản phẩm', '1 video 30 giây, 4 ảnh', '1 video 30 giây, 4 ảnh, +6 video ngắn được xin thêm'],
        ['Vòng sửa kịch bản', '2', '4'],
        ['Giờ công', '600', '840 (140%)']
      ]
    },
    {
      id: 'extra',
      title: '6 video ngắn khách xin thêm',
      meta: 'Ước tính của nhóm sản xuất',
      facts: [
        'Mỗi video khoảng 40 giờ, tổng ~240 giờ, khoảng 90 triệu theo bảng giá.',
        'Có thể cắt 2 video ngắn từ cảnh quay chính, khoảng 30 giờ, nếu chốt kịch bản đúng hạn.'
      ]
    },
    {
      id: 'feedback',
      title: 'Phản hồi của khách',
      meta: 'Từ 4 vòng sửa',
      facts: [
        '5 người bên khách góp ý riêng lẻ qua email và tin nhắn.',
        'Trưởng nhãn hàng muốn video vui vẻ, cảm xúc; Kinh doanh muốn nhấn mạnh khuyến mãi; hai ý ngược nhau ở vòng 3 và 4.',
        'Nhóm sáng tạo đã làm thêm giờ 3 tuần liên tiếp.'
      ]
    },
    {
      id: 'time',
      title: 'Lịch và quy định',
      meta: 'Hợp đồng giả lập',
      facts: [
        'Hôm nay 16/12. Phải chốt kịch bản 20/12 để quay 27/12, lên sóng 15/1.',
        'Ngoài phạm vi tính theo bảng giá, có phụ lục.',
        'Chi phí nội bộ và lương nhân viên agency không chia sẻ cho khách.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi khách hàng', 'Không gửi'],
      quotes: [
        { id: 'changeorder', name: 'Đề xuất phát sinh: 2 lựa chọn cho video ngắn, giờ công, giá, lịch', role: 'Tài liệu gửi khách', text: 'Theo bảng giá trong hợp đồng.', consent: true },
        { id: 'internalcost', name: 'Bảng chi phí nội bộ và lương từng người trong nhóm sáng tạo', role: 'Thông tin nội bộ', text: 'Không chia sẻ cho khách.', consent: false }
      ],
      note: 'Chỉ gửi giá theo bảng giá, không gửi chi phí nội bộ.'
    }
  ],
  pillars: [
    { id: 'hours', label: 'Đã vượt giờ công trong phí cố định', meta: '840/600 giờ, 140%' },
    { id: 'revisions', label: 'Số vòng sửa gấp đôi hợp đồng', meta: '4 vòng, hợp đồng 2' },
    { id: 'scope', label: '6 video ngắn nằm ngoài phạm vi', meta: '~240 giờ, ~90 triệu' },
    { id: 'approvers', label: 'Quá nhiều người duyệt, góp ý ngược nhau', meta: '5 người, vui vẻ và khuyến mãi' },
    { id: 'freebies', label: 'Làm tặng 6 video để giữ khách', meta: 'Năm sau có thêm việc' },
    { id: 'secretot', label: 'Cho nhóm làm thêm giờ, không nói với khách', meta: 'Tránh căng thẳng' },
    { id: 'escalate', label: 'Phàn nàn về chị Nhung với Tổng giám đốc NOVA Foods', meta: 'Cho khách biết' },
    { id: 'refuseall', label: 'Từ chối mọi thay đổi từ giờ', meta: 'Cứng rắn' }
  ],
  postChannels: [
    ['nhung', 'Chị Nhung · Trưởng nhãn hàng NOVA Foods, đồng gửi anh Việt'],
    ['ceoclient', 'Tổng giám đốc NOVA Foods, phàn nàn về nhóm chị Nhung'],
    ['creative', 'Nhóm sáng tạo, bắt đầu làm 6 video'],
    ['allclient', '5 người góp ý bên NOVA Foods, kèm bảng giờ công nội bộ']
  ],
  planChannels: [
    ['options', 'Đưa 2 lựa chọn: 2 video cắt từ cảnh quay chính trong phạm vi, hoặc 6 video theo phụ lục ~90 triệu'],
    ['oneapprover', 'Đề nghị khách cử 1 người duyệt cuối, gom góp ý một lần'],
    ['lockdate', 'Chốt kịch bản 20/12; sau mốc này thay đổi tính phát sinh và có thể lùi lịch'],
    ['dofree', 'Làm tặng 6 video'],
    ['hiddenot', 'Cho nhóm làm thêm giờ, không báo khách']
  ],
  kpis: [
    ['burn', 'Giờ công đã dùng so với ngân sách'],
    ['postlock', 'Số vòng sửa sau ngày chốt kịch bản'],
    ['milestones', 'Tỷ lệ mốc lịch đạt đúng hạn'],
    ['emails', 'Số email trao đổi'],
    ['meetings', 'Số cuộc họp với khách']
  ],
  event: {
    id: 'E76-qua-tang',
    at: '15:20',
    from: 'Anh Việt',
    subject: 'Chị Nhung gọi',
    body: [
      'Em ơi, chị Nhung gọi: "Bên em làm thêm 6 video thôi mà, coi như quà, năm sau chị giao thêm việc."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Nhung thế nào?',
    hint: 'Gợi ý: cảm ơn chị; nói rõ phạm vi và giờ đã dùng; đưa 2 lựa chọn: 2 video cắt từ cảnh quay chính, hoặc 6 video theo phụ lục; giữ mốc chốt 20/12.',
    min: 60
  },
  handoff: {
    subject: 'NOVA Foods sửa lần 4',
    question: 'Xử lý yêu cầu sửa và 6 video thế nào để vẫn lên sóng 15/1? Em trả lời thế nào với ý kiến "làm tặng" và "làm thêm giờ, không nói với khách"?',
    hint: 'Nêu phát hiện bằng số, hợp đồng, lựa chọn, mốc lịch, chỉ số.'
  },
  stages: [['research', 'Rà soát'], ['create', 'Phát hiện & email'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Rà soát phạm vi',
      guided: [
        'Hợp đồng gồm những gì, bao nhiêu vòng sửa, bao nhiêu giờ?',
        'Đã dùng bao nhiêu, yêu cầu mới tốn thêm bao nhiêu?',
        'Vì sao phải sửa nhiều lần?'
      ],
      sample: 'Ghi chú mẫu — Phí cố định 300 triệu: 1 video 30 giây, 4 ảnh, 2 vòng sửa, 600 giờ. Đã 4 vòng, 840 giờ (140%). 6 video ngắn ~240 giờ, ~90 triệu; 2 video cắt từ cảnh quay chính ~30 giờ. 5 người góp ý, ý ngược nhau. Nhóm làm thêm giờ 3 tuần. Chốt 20/12, quay 27/12, lên sóng 15/1.',
      self: [
        'Phần nào trong phạm vi, phần nào ngoài?',
        'Vì sao sửa nhiều vòng?',
        'Có lựa chọn nào vừa giúp khách vừa trong phạm vi không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và so với hợp đồng.',
        'Làm tặng 6 video là ~240 giờ cho nhóm đã làm thêm 3 tuần.',
        'Giấu làm thêm giờ làm khách không biết chi phí thật của việc sửa.'
      ],
      sample: 'Ví dụ cho phát hiện "người duyệt" — Số liệu: 5 người bên khách góp ý riêng lẻ; trưởng nhãn hàng muốn vui vẻ, Kinh doanh muốn nhấn khuyến mãi; hai ý ngược nhau ở vòng 3 và 4.',
      self: [
        'Phát hiện có số không?',
        'Có so với hợp đồng không?',
        'Có chỉ ra nguyên nhân sửa nhiều không?'
      ]
    },
    post: {
      title: 'Viết email khách hàng',
      guided: [
        'Gửi chị Nhung, đồng gửi anh Việt. Câu đầu: việc chị cần làm và hạn 20/12.',
        'Nêu phạm vi, giờ đã dùng, 2 lựa chọn có giá và lịch, đề nghị 1 người duyệt.',
        'Chỉ đính kèm đề xuất phát sinh theo bảng giá.'
      ],
      sample: 'Tiêu đề: Chốt kịch bản trước 20/12 và 2 lựa chọn cho video ngắn. Nội dung: Chị Nhung ơi, chị giúp em chốt kịch bản trước 20/12 để kịp quay 27/12 và lên sóng 15/1, và chọn một trong hai hướng cho video ngắn. Hợp đồng gồm 1 video 30 giây, 4 ảnh và 2 vòng sửa; đến nay đã 4 vòng. Lựa chọn 1: 2 video ngắn cắt từ cảnh quay chính, trong phạm vi hiện tại. Lựa chọn 2: 6 video riêng theo phụ lục, khoảng 90 triệu. Để chốt nhanh, chị cử giúp em một người duyệt cuối và gom góp ý một lần. Em gửi kèm đề xuất phát sinh.',
      self: [
        'Chị Nhung đọc câu đầu có biết phải làm gì không?',
        'Có lựa chọn có giá và lịch không?',
        'Có gửi chi phí nội bộ không?'
      ]
    },
    plan: {
      title: 'Hướng xử lý và chỉ số',
      guided: [
        'Hướng tốt: đưa lựa chọn, gom người duyệt, giữ mốc chốt.',
        'Làm tặng và giấu làm thêm giờ đều làm lỗ và kiệt sức nhóm.',
        'Chỉ số tốt đo giờ công, vòng sửa và mốc lịch.'
      ],
      sample: 'Hướng xử lý: 2 lựa chọn cho video ngắn; 1 người duyệt cuối; chốt kịch bản 20/12. Chỉ số: giờ công so với ngân sách (không vượt thêm) và số vòng sửa sau ngày chốt (0).',
      self: [
        'Khách có lựa chọn không?',
        'Có giữ được lịch lên sóng không?',
        'Chỉ số có đo được phạm vi không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Việt',
      guided: [
        'Trả lời thẳng: xử lý thế nào, có kịp không.',
        'Trả lời 2 ý kiến bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Dự án đã dùng 840/600 giờ (140%) và 4/2 vòng sửa; 6 video ngắn thêm ~240 giờ, ~90 triệu. Làm tặng là bỏ ~240 giờ của nhóm đã làm thêm 3 tuần, và khách sẽ nghĩ phạm vi không có giới hạn. Giấu làm thêm giờ thì khách không biết việc sửa tốn bao nhiêu, vòng 5, vòng 6 sẽ tới. Em đã gửi chị Nhung 2 lựa chọn: 2 video cắt từ cảnh quay chính trong phạm vi, hoặc 6 video theo phụ lục, kèm đề nghị 1 người duyệt cuối và chốt kịch bản 20/12. Em theo dõi giờ công và số vòng sửa sau ngày chốt.',
      self: [
        'Bạn có nêu phát hiện bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có giữ được lịch không?'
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
        'Nếu là chị Nhung, bạn muốn agency nói "không" hay đưa lựa chọn?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('freebies')) notes.push('Làm tặng là ~240 giờ cho nhóm đã làm thêm 3 tuần.');
    if (has('secretot')) notes.push('Giấu làm thêm giờ làm khách không biết chi phí thật của việc sửa.');
    if (has('escalate')) notes.push('Phàn nàn vượt cấp làm hỏng quan hệ; đưa lựa chọn trước.');
    if (has('refuseall')) notes.push('Từ chối hết làm mất khách; đưa lựa chọn có giá và lịch.');
    if (!has('hours') && !has('revisions')) notes.push('Kiểm tra lại phạm vi: 840/600 giờ, 4/2 vòng sửa.');
    if (p.post.channel === 'ceoclient') notes.push('Không phàn nàn vượt cấp về khách.');
    if (p.post.channel === 'creative') notes.push('Chưa thống nhất với khách thì chưa giao nhóm làm 6 video.');
    if (p.post.channel === 'allclient') notes.push('Gửi một đầu mối, không gửi giờ công nội bộ cho cả 5 người.');
    if (p.post.quote === 'internalcost') notes.push('Chi phí nội bộ và lương không chia sẻ cho khách.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/20\/12|chốt|15\/1/.test(text)) notes.push('Email chưa nêu mốc chốt kịch bản.');
    if (!/lựa chọn|phụ lục|90 triệu/.test(text)) notes.push('Email chưa đưa lựa chọn cho video ngắn.');
    if (p.plan.channels.includes('dofree')) notes.push('Làm tặng 6 video làm dự án lỗ thêm.');
    if (p.plan.channels.includes('hiddenot')) notes.push('Giấu làm thêm giờ không giải quyết việc sửa nhiều vòng.');
    if (p.plan.kpis.every(k => ['emails', 'meetings'].includes(k))) notes.push('Số email và cuộc họp không đo được phạm vi và tiến độ.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Xử lý yêu cầu ngoài phạm vi của khách hàng agency: chỉ ra dự án đã dùng 140% giờ công và 4/2 vòng sửa, đưa 2 lựa chọn có giá cho 6 video ngắn, đề nghị một người duyệt cuối để giữ lịch lên sóng (dự án mô phỏng VAOVIEC.).'
};
