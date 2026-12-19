// MISSION_067 · Junior Treasury Analyst tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Dòng tiền, hợp đồng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_067',
  role: 'Junior Treasury Analyst',
  roleVi: 'Chuyên viên Ngân quỹ',
  company: 'NOVA Commerce',
  manager: 'Chị Vân · Giám đốc Tài chính',
  managerShort: 'chị Vân',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'ladder',
    slug: 'junior-treasury-analyst',
    storageKey: 'vaoviec-workspace-mission-067-v1',
    caseName: 'NOVA Commerce · Dòng tiền thiếu hụt mùa Tết',
    topic: 'ngân quỹ doanh nghiệp',
    tabs: { brief: 'Yêu cầu từ chị Vân', data: 'Dự báo dòng tiền, phương án & chính sách', evp: 'Phát hiện chính', post: 'Email Tổng giám đốc', plan: 'Phương án & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc dự báo dòng tiền 13 tuần, các phương án bù thiếu hụt và chính sách ngân quỹ. Chuyên viên ngân quỹ tốt biết thiếu bao nhiêu, thiếu bao lâu, so chi phí từng phương án, và kiểm tra giả định nào có thể sai.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất về dòng tiền và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Tuần 5 số dư xuống −9,5 tỷ, cần 12,5 tỷ để giữ mức tối thiểu 3 tỷ…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Tài chính, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi anh Bảo, Tổng giám đốc, để anh ký đề nghị rút hạn mức vay. Câu đầu nêu việc anh cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Cần anh ký rút hạn mức tối đa 12,5 tỷ trước 15/1 cho 3 tuần Tết', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, thiếu bao nhiêu, bao lâu, so phương án, rủi ro, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Phương án', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc để bù thiếu hụt và đúng 2 chỉ số theo dõi.', channelLegend: 'Phương án', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: số dư không xuống dưới 3 tỷ tuần nào', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập. Mùa Tết phải trả tiền hàng và lương thưởng trước, tiền bán hàng về sau.',
    'Dự báo dòng tiền 13 tuần cho thấy số dư âm trong vài tuần.',
    'Bạn là chuyên viên ngân quỹ mới. Chị Vân giao bạn phân tích và đề xuất cách bù thiếu hụt.'
  ],
  roleIntro: [
    'Chuyên viên Ngân quỹ (Treasury) quản lý tiền của doanh nghiệp: dự báo dòng tiền, giữ đủ tiền để trả đúng hạn, vay và gửi tiền với chi phí hợp lý.',
    'Khi thấy thiếu tiền, phản xạ là "trả chậm ai đó" hoặc "vay cho thật nhiều". Nghề này đo đúng thiếu bao nhiêu, bao lâu, và chọn cách rẻ nhất mà không phá cam kết.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho Tổng giám đốc, chọn phương án và 2 chỉ số, rồi trả lời chị Vân.'
  ],
  brief: {
    from: 'Chị Vân',
    subject: 'Dòng tiền Tết',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho anh Bảo để ký rút vốn; (3) chọn phương án và 2 chỉ số.',
      'Lưu ý: có bạn nói "rút sổ tiết kiệm 10 tỷ cho khỏi vay". Có bạn muốn "bảo nhà cung cấp chờ thêm 3 tuần".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'forecast',
      title: 'Dự báo số dư tiền cuối tuần',
      meta: 'Chính sách: số dư tối thiểu 3 tỷ',
      head: ['Tuần', 'Sự kiện lớn', 'Số dư cuối tuần'],
      rows: [
        ['Tuần 3', '', '6,2 tỷ'],
        ['Tuần 4', 'Trả nhà cung cấp hàng Tết 14 tỷ', '−3,8 tỷ'],
        ['Tuần 5', 'Lương và thưởng Tết 11 tỷ', '−9,5 tỷ'],
        ['Tuần 6', 'Tiền bán hàng Tết về', '−2,1 tỷ'],
        ['Tuần 7', '', '4,6 tỷ']
      ]
    },
    {
      id: 'assumptions',
      title: 'Giả định trong dự báo',
      meta: 'Ghi chú của bạn',
      facts: [
        'Dự báo tính khoản thu 4 tỷ từ khách doanh nghiệp Minh Long vào tuần 4. Khoản này đã quá hạn 45 ngày.',
        'Nếu không thu được khoản này, số dư thấp nhất là −13,5 tỷ; cần 16,5 tỷ để giữ mức tối thiểu.'
      ]
    },
    {
      id: 'options',
      title: 'Các phương án',
      meta: 'Chi phí ước tính',
      facts: [
        'Hạn mức vay ngắn hạn đã ký với ngân hàng: 15 tỷ, lãi 9%/năm, rút và trả theo ngày. Vay trung bình ~9 tỷ trong 3 tuần tốn khoảng 47 triệu tiền lãi.',
        'Sổ tiết kiệm 10 tỷ, kỳ hạn 6 tháng, đáo hạn 28/2. Rút trước hạn mất khoảng 180 triệu tiền lãi.',
        'Trả chậm nhà cung cấp 3 tuần: phạt 0,05%/ngày theo hợp đồng, khoảng 147 triệu; nhà cung cấp có thể ngừng giao hàng Tết.',
        'Thưởng Tết đã công bố cho nhân viên, chi trong tuần 5.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Thủ tục ngân hàng',
      facts: [
        'Hôm nay 2/1, đang ở tuần 1.',
        'Ngân hàng cần đề nghị rút vốn có chữ ký Tổng giám đốc trước 3 ngày làm việc; anh Bảo cần ký trước 15/1.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Tổng giám đốc', 'Không gửi'],
      quotes: [
        { id: 'forecast13', name: 'Bảng dự báo dòng tiền 13 tuần kèm giả định', role: 'Tài liệu ngân quỹ', text: 'Số liệu tổng hợp theo tuần.', consent: true },
        { id: 'payroll', name: 'Bảng lương thưởng Tết chi tiết từng nhân viên', role: 'Thông tin mật', text: 'Người duyệt rút vốn không cần lương từng người.', consent: false }
      ],
      note: 'Chỉ gửi số liệu tổng hợp.'
    }
  ],
  pillars: [
    { id: 'gap', label: 'Thiếu hụt lớn nhất ở tuần 5', meta: '−9,5 tỷ, cần 12,5 tỷ để giữ mức 3 tỷ' },
    { id: 'duration', label: 'Thiếu hụt chỉ kéo dài 3 tuần', meta: 'Tuần 4–6, tuần 7 dương lại 4,6 tỷ' },
    { id: 'creditline', label: 'Hạn mức vay là phương án rẻ nhất', meta: '~47 triệu so với 147–180 triệu' },
    { id: 'overdue', label: 'Khoản thu 4 tỷ quá hạn có thể không về', meta: 'Nếu mất, cần 16,5 tỷ, vượt hạn mức 15 tỷ' },
    { id: 'breakdeposit', label: 'Rút sổ tiết kiệm 10 tỷ cho khỏi vay', meta: 'Không mất phí vay' },
    { id: 'paylate', label: 'Bảo nhà cung cấp chờ thêm 3 tuần', meta: 'Đỡ vay' },
    { id: 'delaybonus', label: 'Lùi thưởng Tết sang sau Tết', meta: 'Giảm chi tuần 5' },
    { id: 'bigloan', label: 'Vay 1 năm 15 tỷ cho chắc', meta: 'An toàn' }
  ],
  postChannels: [
    ['bao', 'Anh Bảo · Tổng giám đốc, đồng gửi chị Vân'],
    ['bank', 'Ngân hàng, kèm toàn bộ dự báo'],
    ['suppliers', 'Các nhà cung cấp hàng Tết'],
    ['allstaff', 'Email toàn công ty']
  ],
  planChannels: [
    ['drawline', 'Rút hạn mức theo tuần, tối đa 12,5 tỷ, trả ngay khi tiền Tết về tuần 6–7'],
    ['collect', 'Đốc thu khoản 4 tỷ của Minh Long; nếu chưa thu trước 20/1, xin ngân hàng tăng hạn mức tạm thời'],
    ['weekly', 'Cập nhật dự báo hằng tuần, so với thực tế'],
    ['breakdep', 'Rút sổ tiết kiệm 10 tỷ trước hạn'],
    ['latepay', 'Trả chậm nhà cung cấp 3 tuần']
  ],
  kpis: [
    ['minbal', 'Số dư thấp nhất so với mức tối thiểu 3 tỷ'],
    ['accuracy', 'Chênh lệch giữa dự báo và thực tế mỗi tuần'],
    ['interest', 'Chi phí lãi vay ngắn hạn'],
    ['reports', 'Số báo cáo đã gửi'],
    ['peak', 'Số dư cao nhất trong tháng']
  ],
  event: {
    id: 'E67-nha-cung-cap',
    at: '15:20',
    from: 'Chị Vân',
    subject: 'Anh Bảo hỏi',
    body: [
      'Em ơi, anh Bảo hỏi: "Sao không bảo nhà cung cấp chờ thêm 3 tuần cho đỡ phải vay?"',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Bảo thế nào?',
    hint: 'Gợi ý: so tiền phạt ~147 triệu với lãi vay ~47 triệu; rủi ro nhà cung cấp ngừng giao hàng Tết; uy tín thanh toán.',
    min: 60
  },
  handoff: {
    subject: 'Dòng tiền Tết',
    question: 'Thiếu bao nhiêu, bao lâu, và nên bù bằng cách nào? Em trả lời thế nào với ý kiến "rút sổ tiết kiệm" và "bảo nhà cung cấp chờ"?',
    hint: 'Nêu thiếu hụt bằng số, thời gian, so chi phí, giả định rủi ro, hạn ký, chỉ số.'
  },
  stages: [['research', 'Phân tích'], ['create', 'Phát hiện & email'], ['handoff', 'Phương án & bàn giao']],
  assistant: {
    research: {
      title: 'Phân tích dòng tiền',
      guided: [
        'Tuần nào thấp nhất, thấp bao nhiêu so với mức tối thiểu?',
        'Thiếu trong bao lâu?',
        'Giả định nào có thể sai, và nếu sai thì sao?'
      ],
      sample: 'Ghi chú mẫu — Thấp nhất tuần 5: −9,5 tỷ; giữ mức 3 tỷ cần 12,5 tỷ. Âm tuần 4–6, tuần 7 dương 4,6 tỷ. Khoản 4 tỷ Minh Long quá hạn 45 ngày; nếu không về cần 16,5 tỷ, vượt hạn mức 15 tỷ. Chi phí: hạn mức ~47 triệu, rút sổ ~180 triệu, trả chậm ~147 triệu. Anh Bảo ký trước 15/1.',
      self: [
        'Thiếu bao nhiêu và bao lâu?',
        'Phương án nào rẻ nhất?',
        'Giả định nào rủi ro nhất?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số tiền và thời gian, ví dụ "cần 12,5 tỷ trong 3 tuần".',
        'Rút sổ tiết kiệm tốn ~180 triệu, gần 4 lần lãi vay.',
        'Thiếu hụt ngắn hạn không cần khoản vay 1 năm.'
      ],
      sample: 'Ví dụ cho phát hiện "khoản thu quá hạn" — Số liệu: dự báo tính 4 tỷ từ Minh Long vào tuần 4 dù khoản này đã quá hạn 45 ngày; nếu không về, cần 16,5 tỷ, vượt hạn mức 15 tỷ.',
      self: [
        'Phát hiện có số tiền và thời gian không?',
        'Có so chi phí các phương án không?',
        'Có chỉ ra rủi ro trong giả định không?'
      ]
    },
    post: {
      title: 'Viết email Tổng giám đốc',
      guided: [
        'Gửi anh Bảo, đồng gửi chị Vân. Câu đầu: việc anh cần ký và hạn 15/1.',
        'Nêu thiếu hụt, thời gian, vì sao chọn hạn mức, rủi ro khoản 4 tỷ.',
        'Chỉ đính kèm bảng dự báo tổng hợp.'
      ],
      sample: 'Tiêu đề: Cần anh ký rút hạn mức tối đa 12,5 tỷ trước 15/1 cho 3 tuần Tết. Nội dung: Anh Bảo ơi, anh ký giúp em đề nghị rút hạn mức ngân hàng trước 15/1. Tuần 4–6 số dư âm, thấp nhất −9,5 tỷ ở tuần 5 vì trả hàng Tết 14 tỷ và lương thưởng 11 tỷ; cần tối đa 12,5 tỷ để giữ mức tối thiểu 3 tỷ; tuần 7 dương lại 4,6 tỷ. Vay theo ngày tốn khoảng 47 triệu, rẻ hơn rút sổ tiết kiệm (~180 triệu) hay trả chậm nhà cung cấp (~147 triệu phạt). Rủi ro: khoản 4 tỷ Minh Long đã quá hạn 45 ngày; nếu chưa thu trước 20/1 em sẽ xin ngân hàng tăng hạn mức tạm thời. Em gửi kèm bảng dự báo 13 tuần.',
      self: [
        'Anh Bảo đọc câu đầu có biết phải làm gì không?',
        'Có so sánh chi phí không?',
        'Rủi ro có được nêu không?'
      ]
    },
    plan: {
      title: 'Phương án và chỉ số',
      guided: [
        'Phương án tốt vay đúng số, đúng thời gian, và có dự phòng cho giả định rủi ro.',
        'Rút sổ và trả chậm đều đắt hơn và phá cam kết.',
        'Chỉ số tốt đo số dư so với mức tối thiểu và độ chính xác của dự báo.'
      ],
      sample: 'Phương án: rút hạn mức theo tuần tối đa 12,5 tỷ, trả khi tiền Tết về; đốc thu 4 tỷ, dự phòng tăng hạn mức tạm thời; cập nhật dự báo hằng tuần. Chỉ số: số dư thấp nhất (không dưới 3 tỷ) và chênh lệch dự báo với thực tế.',
      self: [
        'Có giữ được mức tối thiểu không?',
        'Có dự phòng nếu giả định sai không?',
        'Chỉ số có đo được rủi ro thiếu tiền không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Vân',
      guided: [
        'Trả lời thẳng: thiếu bao nhiêu, bao lâu, bù thế nào.',
        'Trả lời 2 ý kiến bằng chi phí và cam kết.',
        'Nêu chỉ số.'
      ],
      sample: 'Tuần 4–6 thiếu tiền, thấp nhất −9,5 tỷ ở tuần 5; cần tối đa 12,5 tỷ trong 3 tuần. Rút hạn mức theo ngày tốn khoảng 47 triệu. Rút sổ tiết kiệm mất ~180 triệu lãi, gần 4 lần. Bảo nhà cung cấp chờ thì phạt ~147 triệu và có thể bị ngừng giao hàng Tết. Rủi ro lớn nhất là khoản 4 tỷ Minh Long quá hạn 45 ngày; nếu mất, cần 16,5 tỷ, vượt hạn mức, nên em đốc thu và chuẩn bị xin tăng hạn mức tạm thời. Anh Bảo cần ký trước 15/1. Em theo dõi số dư thấp nhất và chênh lệch dự báo.',
      self: [
        'Bạn có nêu thiếu hụt bằng số không?',
        'Có so chi phí không?',
        'Có dự phòng rủi ro không?'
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
        'Nếu khoản 4 tỷ không về, kế hoạch của bạn còn đứng vững không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('breakdeposit')) notes.push('Rút sổ trước hạn mất ~180 triệu lãi, gần 4 lần chi phí vay ~47 triệu.');
    if (has('paylate')) notes.push('Trả chậm bị phạt ~147 triệu và có thể bị ngừng giao hàng Tết.');
    if (has('delaybonus')) notes.push('Thưởng Tết đã công bố; lùi lại làm mất lòng tin của nhân viên.');
    if (has('bigloan')) notes.push('Thiếu hụt chỉ 3 tuần; vay 1 năm trả lãi cả năm cho tiền không dùng.');
    if (!has('gap')) notes.push('Kiểm tra lại mức thiếu: −9,5 tỷ ở tuần 5, cần 12,5 tỷ để giữ mức tối thiểu.');
    if (p.post.channel === 'bank') notes.push('Anh Bảo cần ký trước khi gửi ngân hàng.');
    if (p.post.channel === 'suppliers') notes.push('Không báo nhà cung cấp về thiếu tiền khi đã có phương án vay.');
    if (p.post.channel === 'allstaff') notes.push('Thông tin dòng tiền không gửi toàn công ty.');
    if (p.post.quote === 'payroll') notes.push('Bảng lương từng người là thông tin mật.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/15\/1|ký|hạn/.test(text)) notes.push('Email chưa nêu việc cần ký và hạn.');
    if (!/tỷ/.test(text)) notes.push('Email chưa nêu số tiền thiếu.');
    if (p.plan.channels.includes('breakdep')) notes.push('Rút sổ trước hạn là phương án đắt nhất.');
    if (p.plan.channels.includes('latepay')) notes.push('Trả chậm vi phạm hợp đồng với nhà cung cấp.');
    if (p.plan.kpis.every(k => ['reports', 'peak'].includes(k))) notes.push('Số báo cáo và số dư cao nhất không đo được rủi ro thiếu tiền.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích dự báo dòng tiền 13 tuần mùa Tết: xác định thiếu hụt tối đa 12,5 tỷ trong 3 tuần, chọn hạn mức vay (~47 triệu lãi) thay cho rút tiết kiệm hay trả chậm nhà cung cấp, chỉ ra rủi ro khoản thu 4 tỷ quá hạn (dự án mô phỏng VAOVIEC.).'
};
