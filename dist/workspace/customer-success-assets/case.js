// MISSION_045 · Customer Success Executive tại NOVA Software.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khách hàng, dữ liệu sử dụng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_045',
  role: 'Customer Success Executive',
  roleVi: 'Chuyên viên Thành công khách hàng',
  company: 'NOVA Software',
  manager: 'Chị Uyên · Trưởng nhóm Customer Success',
  managerShort: 'chị Uyên',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'health',
    slug: 'customer-success-executive',
    storageKey: 'vaoviec-workspace-mission-045-v1',
    caseName: 'NOVA Software · Giữ chân khách hàng chuỗi nhà thuốc Minh Tâm sắp hết hợp đồng',
    topic: 'thành công khách hàng',
    tabs: { brief: 'Yêu cầu từ chị Uyên', data: 'Dữ liệu sử dụng & phản hồi', evp: 'Nhận định', post: 'Email khách hàng', plan: 'Kế hoạch & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc dữ liệu sử dụng phần mềm, yêu cầu hỗ trợ và phản hồi của Minh Tâm. Khách gia hạn khi họ thấy phần mềm giúp được công việc, không phải khi được giảm giá.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất về nguy cơ Minh Tâm không gia hạn và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Chỉ 9/25 nhà thuốc dùng hằng ngày; 16 nhà thuốc mở sau tháng 6 chưa được đào tạo…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Customer Success, NOVA Software', quoteSource: 'files', lead: 'Viết email gửi anh Khoa, Giám đốc vận hành Minh Tâm. Câu đầu nêu điều NOVA sẽ làm cho Minh Tâm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Kế hoạch 30 ngày giúp 25 nhà thuốc Minh Tâm dùng được cảnh báo tồn kho', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Điều NOVA sẽ làm, vấn đề đã hiểu, kết quả kỳ vọng, việc cần Minh Tâm hỗ trợ, lịch…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong kế hoạch', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc trong 60 ngày trước gia hạn và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc trong kế hoạch', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 20/25 nhà thuốc dùng hằng ngày sau 30 ngày', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Software là công ty phần mềm giả lập, bán phần mềm quản lý bán hàng và tồn kho cho chuỗi bán lẻ, thu phí theo năm.',
    'Chuỗi nhà thuốc Minh Tâm (giả lập) có 25 nhà thuốc, hợp đồng 360 triệu/năm, hết hạn sau 60 ngày.',
    'Bạn là chuyên viên Customer Success mới. Chị Uyên giao bạn lập kế hoạch giữ chân Minh Tâm.'
  ],
  roleIntro: [
    'Chuyên viên Thành công khách hàng (Customer Success) giúp khách doanh nghiệp triển khai và dùng phần mềm hiệu quả: theo dõi mức sử dụng, đào tạo, gỡ vướng, họp định kỳ và chuẩn bị gia hạn.',
    'Khi khách sắp rời đi, giảm giá là phản xạ dễ nhất. Nghề này tìm vì sao khách chưa thấy giá trị và sửa đúng chỗ đó.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho khách, chọn việc và 2 chỉ số, rồi trả lời chị Uyên.'
  ],
  brief: {
    from: 'Chị Uyên',
    subject: 'Minh Tâm sắp hết hợp đồng',
    body: [
      'Chào em,',
      'Anh Khoa bên Minh Tâm nói "đang cân nhắc chuyển sang phần mềm khác". Em giúp chị: (1) chọn 3 nhận định, có số; (2) viết email cho anh Khoa; (3) chọn việc trong 60 ngày và 2 chỉ số.',
      'Lưu ý: phòng Kinh doanh muốn "giảm 30% cho giữ khách". Có bạn muốn "tặng thêm 3 tính năng mới".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'usage',
      title: 'Dữ liệu sử dụng 90 ngày',
      meta: '25 nhà thuốc',
      head: ['Nhóm', 'Số nhà thuốc', 'Dùng hằng ngày', 'Dùng cảnh báo tồn kho'],
      rows: [
        ['Mở trước tháng 6, đã đào tạo', '9', '9', '8'],
        ['Mở sau tháng 6, chưa đào tạo', '16', '4', '1'],
        ['Tổng', '25', '13', '9']
      ]
    },
    {
      id: 'tickets',
      title: 'Yêu cầu hỗ trợ 90 ngày',
      meta: '74 yêu cầu',
      facts: [
        '46 yêu cầu (62%) là hỏi cách nhập phiếu nhận hàng và cách đặt ngưỡng tồn kho, đã có hướng dẫn.',
        'Thời gian phản hồi trung bình 2 ngày; cam kết hợp đồng là 1 ngày.',
        '1 lỗi đồng bộ dữ liệu ngày 12/10 làm 3 nhà thuốc mất số tồn kho nửa ngày.'
      ]
    },
    {
      id: 'feedback',
      title: 'Phản hồi từ cuộc gọi với anh Khoa',
      meta: 'Ghi chú tuần trước',
      facts: [
        '"Mục tiêu năm nay là giảm thuốc hết hạn và hết hàng. Phần mềm không giúp được vì nhân viên không dùng."',
        '"Giá không phải vấn đề chính, nhưng không thấy hiệu quả thì 360 triệu là đắt."',
        '9 nhà thuốc dùng cảnh báo tồn kho có tỷ lệ thuốc hết hạn 1,1% giá trị tồn; 16 nhà thuốc còn lại 3,4%.'
      ]
    },
    {
      id: 'options',
      title: 'Các phương án đang được đề xuất',
      meta: 'Ghi chú nội bộ',
      facts: [
        'Giảm 30%: mất 108 triệu/năm; không thay đổi cách nhân viên dùng phần mềm.',
        '3 tính năng mới: cần 4 tháng phát triển, sau ngày gia hạn.',
        'Đào tạo tại chỗ 16 nhà thuốc trong 3 tuần: 2 chuyên viên, chi phí khoảng 25 triệu.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ khách cần',
      tags: ['Phù hợp gửi Minh Tâm', 'Không gửi khách'],
      quotes: [
        { id: 'report', name: 'Báo cáo sử dụng theo nhà thuốc và so sánh tỷ lệ thuốc hết hạn', role: 'Dữ liệu của Minh Tâm', text: 'Giúp anh Khoa thấy chỗ cần cải thiện.', consent: true },
        { id: 'otherclient', name: 'Báo cáo kết quả của chuỗi nhà thuốc khác kèm tên và số liệu doanh thu', role: 'Dữ liệu của khách khác', text: 'Không được phép chia sẻ.', consent: false }
      ],
      note: 'Dữ liệu của khách hàng khác là bí mật; muốn chia sẻ ví dụ phải ẩn danh và được đồng ý.'
    }
  ],
  pillars: [
    { id: 'adoption', label: 'Phần lớn nhà thuốc chưa dùng phần mềm hằng ngày', meta: '13/25 dùng hằng ngày; 16 nhà thuốc mới chỉ 4' },
    { id: 'training', label: 'Nhà thuốc mở sau tháng 6 chưa được đào tạo', meta: '16 nhà thuốc; 62% yêu cầu hỗ trợ là hỏi cách dùng' },
    { id: 'value', label: 'Nơi dùng cảnh báo tồn kho có ít thuốc hết hạn hơn', meta: '1,1% so với 3,4%' },
    { id: 'sla', label: 'NOVA phản hồi chậm hơn cam kết và có sự cố đồng bộ', meta: '2 ngày so với 1 ngày; lỗi 12/10' },
    { id: 'discount', label: 'Giảm giá 30% để giữ khách', meta: 'Mất 108 triệu/năm' },
    { id: 'features', label: 'Hứa thêm 3 tính năng mới', meta: 'Cần 4 tháng, sau gia hạn' },
    { id: 'blameuser', label: 'Lỗi do nhân viên Minh Tâm lười dùng', meta: 'Không phải việc của NOVA' },
    { id: 'wait', label: 'Chờ gần ngày gia hạn rồi mới liên hệ', meta: 'Tránh làm phiền khách' }
  ],
  postChannels: [
    ['khoa', 'Anh Khoa · Giám đốc vận hành Minh Tâm, đồng gửi chị Uyên'],
    ['pharmacists', 'Gửi thẳng 25 dược sĩ trưởng nhà thuốc'],
    ['ceo', 'Chủ tịch chuỗi Minh Tâm, kèm báo giá giảm 30%'],
    ['competitor', 'Đăng nhóm Facebook ngành dược']
  ],
  planChannels: [
    ['onsite', 'Đào tạo tại chỗ 16 nhà thuốc mới trong 3 tuần, tập trung phiếu nhận hàng và cảnh báo tồn kho'],
    ['review', 'Họp với anh Khoa sau 30 ngày: báo cáo nhà thuốc dùng hằng ngày và tỷ lệ thuốc hết hạn'],
    ['support', 'Cam kết phản hồi trong 1 ngày, báo cáo nguyên nhân và cách khắc phục lỗi đồng bộ 12/10'],
    ['cut30', 'Gửi báo giá giảm 30%'],
    ['promise', 'Cam kết 3 tính năng mới trong hợp đồng gia hạn']
  ],
  kpis: [
    ['daily', 'Số nhà thuốc dùng phần mềm hằng ngày'],
    ['expiry', 'Tỷ lệ thuốc hết hạn trên giá trị tồn'],
    ['response', 'Thời gian phản hồi yêu cầu hỗ trợ'],
    ['emails', 'Số email đã gửi khách'],
    ['logins', 'Tổng số lượt đăng nhập']
  ],
  event: {
    id: 'E45-khoa-hoi-gia',
    at: '15:20',
    from: 'Chị Uyên',
    subject: 'Anh Khoa hỏi',
    body: [
      'Em ơi, anh Khoa nhắn: "Bên kia chào rẻ hơn 25%. NOVA có giảm không, trả lời luôn giúp anh."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Khoa thế nào?',
    hint: 'Gợi ý: ghi nhận, nhắc mục tiêu giảm thuốc hết hạn và số liệu 1,1% so với 3,4%, đề xuất kế hoạch 30 ngày trước khi bàn giá, hẹn lịch, không hứa giảm ngay.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch giữ chân Minh Tâm',
    question: 'Vì sao Minh Tâm muốn rời đi và mình nên làm gì trong 60 ngày? Em trả lời thế nào với đề xuất giảm 30% và tặng 3 tính năng?',
    hint: 'Nêu nguyên nhân bằng số, giá trị đã chứng minh, việc NOVA cần sửa, kế hoạch, chỉ số.'
  },
  stages: [['research', 'Hiểu khách hàng'], ['create', 'Nhận định & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Hiểu khách hàng',
      guided: [
        'Xem ai đang dùng, ai không dùng, và vì sao.',
        'So kết quả giữa nhóm dùng và không dùng: phần mềm có giúp mục tiêu của khách không?',
        'Kiểm tra cả phần lỗi của NOVA: phản hồi chậm, sự cố.'
      ],
      sample: 'Ghi chú mẫu — 25 nhà thuốc: 9 cũ đã đào tạo đều dùng hằng ngày; 16 mới chưa đào tạo chỉ 4 dùng. 46/74 yêu cầu hỗ trợ hỏi cách dùng. Phản hồi 2 ngày (cam kết 1). Lỗi đồng bộ 12/10. Thuốc hết hạn: 1,1% (dùng cảnh báo) so với 3,4%. Anh Khoa: mục tiêu giảm hết hạn/hết hàng, giá không phải vấn đề chính. Giảm 30% = 108 triệu; tính năng mới cần 4 tháng; đào tạo 16 nhà thuốc ~25 triệu.',
      self: [
        'Khách đã thấy giá trị ở đâu?',
        'Vì sao 16 nhà thuốc không dùng?',
        'NOVA có làm đúng cam kết chưa?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "1,1% thuốc hết hạn ở nơi dùng so với 3,4%".',
        'Anh Khoa nói giá không phải vấn đề chính; giảm giá không làm nhân viên dùng phần mềm.',
        'Đổ lỗi cho nhân viên khách bỏ qua việc 16 nhà thuốc chưa được đào tạo.'
      ],
      sample: 'Ví dụ cho nhận định "đào tạo" — Số liệu: 16 nhà thuốc mở sau tháng 6 chưa được đào tạo, chỉ 4 dùng hằng ngày; 46/74 yêu cầu hỗ trợ (62%) hỏi cách nhập phiếu và đặt ngưỡng tồn kho.',
      self: [
        'Nhận định có số không?',
        'Nó có nối với mục tiêu của anh Khoa không?',
        'NOVA có thể sửa được trong 60 ngày không?'
      ]
    },
    post: {
      title: 'Viết email khách hàng',
      guided: [
        'Gửi anh Khoa, đồng gửi chị Uyên. Câu đầu: điều NOVA sẽ làm.',
        'Nêu vấn đề đã hiểu, kết quả kỳ vọng gắn với mục tiêu của anh Khoa, việc cần Minh Tâm hỗ trợ, lịch; nhận phần chậm trễ của NOVA.',
        'Chỉ đính kèm báo cáo sử dụng của Minh Tâm. Không gửi dữ liệu khách khác.'
      ],
      sample: 'Tiêu đề: Kế hoạch 30 ngày giúp 25 nhà thuốc Minh Tâm dùng được cảnh báo tồn kho. Nội dung: Chào anh Khoa, trong 3 tuần tới NOVA sẽ cử 2 chuyên viên đào tạo tại chỗ 16 nhà thuốc mở sau tháng 6. 9 nhà thuốc đang dùng cảnh báo tồn kho có tỷ lệ thuốc hết hạn 1,1% giá trị tồn, so với 3,4% ở các nhà thuốc còn lại, đúng mục tiêu anh đặt ra năm nay. NOVA xin lỗi vì phản hồi hỗ trợ chậm hơn cam kết và sự cố đồng bộ 12/10; từ tuần này bên em phản hồi trong 1 ngày và gửi anh báo cáo nguyên nhân. Anh giúp em sắp lịch với các dược sĩ trưởng nhé. Mình họp lại sau 30 ngày để xem kết quả. Em gửi kèm báo cáo sử dụng theo nhà thuốc.',
      self: [
        'Anh Khoa đọc câu đầu có biết NOVA sẽ làm gì không?',
        'Email có nối với mục tiêu của anh Khoa không?',
        'Tệp đính kèm có dữ liệu khách khác không?'
      ]
    },
    plan: {
      title: 'Kế hoạch và chỉ số',
      guided: [
        'Việc tốt sửa nguyên nhân: đào tạo, chứng minh giá trị, làm đúng cam kết hỗ trợ.',
        'Giảm 30% hay hứa tính năng 4 tháng sau không làm nhân viên dùng phần mềm.',
        'Chỉ số tốt đo mức dùng và kết quả của khách: nhà thuốc dùng hằng ngày, tỷ lệ thuốc hết hạn, thời gian phản hồi.'
      ],
      sample: 'Việc: đào tạo tại chỗ 16 nhà thuốc trong 3 tuần; họp anh Khoa sau 30 ngày với số liệu; phản hồi trong 1 ngày và báo cáo lỗi 12/10. Chỉ số: số nhà thuốc dùng hằng ngày (13 → 20) và tỷ lệ thuốc hết hạn ở nhóm mới (3,4% → dưới 2%).',
      self: [
        'Việc có sửa đúng nguyên nhân không?',
        'Có kịp trước ngày gia hạn không?',
        'Chỉ số có đo kết quả khách quan tâm không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Uyên',
      guided: [
        'Trả lời thẳng: vì sao khách muốn rời đi, làm gì trong 60 ngày.',
        'Trả lời đề xuất giảm giá và tính năng bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Minh Tâm muốn rời đi vì chưa thấy hiệu quả: chỉ 13/25 nhà thuốc dùng hằng ngày, 16 nhà thuốc mới chưa được đào tạo; nơi có dùng cảnh báo tồn kho thì thuốc hết hạn chỉ 1,1% so với 3,4%. NOVA cũng phản hồi chậm (2 ngày so với cam kết 1) và có lỗi đồng bộ. Em đề xuất đào tạo tại chỗ 16 nhà thuốc trong 3 tuần (~25 triệu), sửa cam kết hỗ trợ và họp anh Khoa sau 30 ngày. Giảm 30% mất 108 triệu/năm mà không đổi cách dùng; anh Khoa nói giá không phải vấn đề chính. 3 tính năng cần 4 tháng, sau gia hạn. Em theo dõi số nhà thuốc dùng hằng ngày và tỷ lệ thuốc hết hạn.',
      self: [
        'Bạn có nêu nguyên nhân bằng số không?',
        'Bạn có nhận phần lỗi của NOVA không?',
        'Kế hoạch có kịp trước gia hạn không?'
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
        'Nếu là anh Khoa, bạn có muốn gia hạn sau kế hoạch này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('discount')) notes.push('Giảm 30% mất 108 triệu/năm và không làm nhân viên dùng phần mềm; anh Khoa nói giá không phải vấn đề chính.');
    if (has('features')) notes.push('3 tính năng mới cần 4 tháng, sau ngày gia hạn.');
    if (has('blameuser')) notes.push('16 nhà thuốc mới chưa được đào tạo; đó là việc NOVA cần làm.');
    if (has('wait')) notes.push('Chỉ còn 60 ngày; cần hành động ngay để khách kịp thấy kết quả.');
    if (!has('adoption') && !has('training')) notes.push('Kiểm tra lại mức sử dụng: chỉ 13/25 nhà thuốc dùng hằng ngày, 16 nhà thuốc mới chưa được đào tạo.');
    if (p.post.channel === 'pharmacists') notes.push('Kế hoạch cần thống nhất với anh Khoa trước khi liên hệ từng nhà thuốc.');
    if (p.post.channel === 'ceo') notes.push('Báo giá giảm 30% không giải quyết nguyên nhân; người làm việc với NOVA là anh Khoa.');
    if (p.post.channel === 'competitor') notes.push('Thông tin khách hàng không đăng công khai.');
    if (p.post.quote === 'otherclient') notes.push('Dữ liệu của khách khác là bí mật.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/đào tạo|hướng dẫn/.test(text)) notes.push('Email chưa nêu việc đào tạo các nhà thuốc chưa dùng.');
    if (/giảm\s?30|30\s?%/.test(text)) notes.push('Email nhắc giảm 30%, cách này không sửa được nguyên nhân.');
    if (p.plan.channels.includes('cut30')) notes.push('Giảm 30% mất 108 triệu/năm mà không thay đổi cách dùng.');
    if (p.plan.channels.includes('promise')) notes.push('Hứa tính năng 4 tháng sau tạo rủi ro trễ cam kết.');
    if (p.plan.kpis.every(k => ['emails', 'logins'].includes(k))) notes.push('Số email và tổng lượt đăng nhập không cho biết nhà thuốc có dùng để giảm thuốc hết hạn không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích dữ liệu sử dụng phần mềm của khách hàng 25 điểm bán sắp hết hợp đồng: tìm nguyên nhân (16 điểm chưa được đào tạo), chứng minh giá trị bằng tỷ lệ thuốc hết hạn 1,1% so với 3,4%, lập kế hoạch 60 ngày thay vì giảm giá 30% (dự án mô phỏng VAOVIEC.).'
};
