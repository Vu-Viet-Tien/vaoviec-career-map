// MISSION_039 · HR Business Partner (Đối tác nhân sự) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Số liệu nhân sự, khảo sát và kế hoạch trong case đều là giả lập.
const CASE = {
  id: 'MISSION_039',
  role: 'HR Business Partner',
  roleVi: 'Chuyên viên Đối tác nhân sự',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'people',
    slug: 'hr-business-partner',
    storageKey: 'vaoviec-workspace-mission-039-v1',
    caseName: 'NOVA Commerce · Kế hoạch nhân sự cho đội Chăm sóc khách hàng năm tới',
    topic: 'đối tác nhân sự',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Mục tiêu, nhân sự & khảo sát', evp: 'Nhận định', post: 'Email trưởng bộ phận', plan: 'Kế hoạch & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc mục tiêu kinh doanh, năng suất, nghỉ việc và khảo sát của đội Chăm sóc khách hàng. Đối tác nhân sự biến mục tiêu kinh doanh thành kế hoạch về người, không chỉ đáp ứng yêu cầu tuyển thêm.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho kế hoạch nhân sự và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Nghỉ việc 42%/năm, mỗi người nghỉ tốn khoảng 2 tháng đào tạo…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Đối tác nhân sự, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi anh Tùng, trưởng bộ phận Chăm sóc khách hàng. Câu đầu nêu đề xuất chính.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề xuất kế hoạch người cho CSKH: tuyển 12 thay vì 30, giảm nghỉ việc', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Đề xuất, căn cứ số liệu, điều cần anh Tùng quyết, lịch làm việc tiếp…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong kế hoạch', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cho kế hoạch nhân sự và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc trong kế hoạch', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: nghỉ việc dưới 25%/năm, mỗi nhân viên xử lý 70 yêu cầu/ngày', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Đội Chăm sóc khách hàng (CSKH) có 60 người, xử lý tin nhắn, cuộc gọi và đổi trả.',
    'Năm tới NOVA đặt mục tiêu đơn hàng tăng 40%.',
    'Bạn là chuyên viên đối tác nhân sự mới, phụ trách khối CSKH. Chị Hạnh giao bạn chuẩn bị kế hoạch nhân sự cùng anh Tùng.'
  ],
  roleIntro: [
    'Chuyên viên Đối tác nhân sự (HRBP) làm việc với trưởng bộ phận để hiểu mục tiêu kinh doanh, phân tích số liệu về người, đề xuất kế hoạch tuyển dụng, giữ chân, đào tạo, cơ cấu và theo dõi kết quả.',
    'Trưởng bộ phận thường đến với một giải pháp có sẵn, ví dụ "tuyển thêm 30 người". Nghề này hỏi vấn đề thật là gì và đề xuất cách giải quyết có số liệu.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho trưởng bộ phận, chọn việc trong kế hoạch và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Kế hoạch nhân sự CSKH năm tới',
    body: [
      'Chào em,',
      'Anh Tùng đề nghị tuyển thêm 30 nhân viên CSKH vì đơn sẽ tăng 40%. Em giúp chị: (1) chọn 3 nhận định, có số; (2) viết email cho anh Tùng; (3) chọn việc cho kế hoạch và 2 chỉ số.',
      'Lưu ý: anh Tùng muốn "tuyển nhanh, không cần đào tạo, vào làm luôn". Có bạn đề xuất tăng lương đồng loạt 20% cho cả đội để giữ người.',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'workload',
      title: 'Khối lượng và năng suất',
      meta: 'Báo cáo CSKH 12 tháng',
      head: ['Chỉ số', 'Hiện tại', 'Ghi chú'],
      rows: [
        ['Yêu cầu mỗi ngày', '3.000', 'Năm tới dự kiến 4.200 (+40%)'],
        ['Yêu cầu mỗi nhân viên/ngày', '50', 'Người làm trên 6 tháng: 65; dưới 3 tháng: 30'],
        ['Yêu cầu hỏi "đơn của tôi đến đâu"', '45%', 'Có thể tự tra nếu có trang theo dõi đơn'],
        ['Thời gian đào tạo đến khi làm độc lập', '2 tháng', '']
      ]
    },
    {
      id: 'turnover',
      title: 'Nghỉ việc',
      meta: 'Dữ liệu nhân sự 12 tháng',
      facts: [
        'Tỷ lệ nghỉ việc đội CSKH 42%/năm (25 người nghỉ trên bình quân 60 người); khối văn phòng khác 15%.',
        '60% người nghỉ rời đi trong 6 tháng đầu.',
        'Phỏng vấn nghỉ việc: 48% nêu ca làm thay đổi sát ngày, 30% nêu không được đào tạo đủ trước khi nghe khách, 12% nêu lương.'
      ]
    },
    {
      id: 'project',
      title: 'Dự án liên quan',
      meta: 'Từ nhóm Sản phẩm',
      facts: [
        'Trang tự tra cứu đơn hàng sẽ ra mắt quý 2; nhóm Sản phẩm ước giảm 60% câu hỏi "đơn của tôi đến đâu".',
        'Ước tính nhanh của bạn: 4.200 yêu cầu × (1 − 45% × 60%) ≈ 3.070 yêu cầu/ngày sau quý 2.'
      ]
    },
    {
      id: 'calc',
      title: 'Tính nhanh nhu cầu người',
      meta: 'Ghi chú của bạn',
      facts: [
        'Nếu giữ năng suất 50: cần 4.200 ÷ 50 = 84 người (thêm 24) trước quý 2; sau quý 2 cần khoảng 3.070 ÷ 50 ≈ 62 người.',
        'Nếu giảm nghỉ việc để năng suất bình quân lên 60: sau quý 2 cần khoảng 3.070 ÷ 60 ≈ 52 người.',
        'Phương án: tuyển 12 người thời vụ 6 tháng cho cao điểm trước quý 2, cộng tuyển bù người nghỉ.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi anh Tùng', 'Không gửi'],
      quotes: [
        { id: 'summary', name: 'Tổng hợp số liệu khối lượng, năng suất và lý do nghỉ việc (không tên)', role: 'Số liệu tổng hợp', text: 'Theo nhóm, không định danh.', consent: true },
        { id: 'exitnotes', name: 'Biên bản phỏng vấn nghỉ việc từng người, có tên và nhận xét về quản lý', role: 'Thông tin cá nhân', text: 'Có tên người nghỉ và nhận xét về trưởng ca.', consent: false }
      ],
      note: 'Biên bản nghỉ việc có tên được giữ bảo mật để người nghỉ nói thật. Chỉ chia sẻ số liệu tổng hợp.'
    }
  ],
  pillars: [
    { id: 'turnover', label: 'Nghỉ việc 42%/năm là vấn đề gốc, không chỉ thiếu người', meta: '25 người nghỉ; 60% nghỉ trong 6 tháng đầu' },
    { id: 'productivity', label: 'Người mới làm được 30 yêu cầu/ngày, người trên 6 tháng làm 65', meta: 'Mỗi người nghỉ mất 2 tháng đào tạo' },
    { id: 'selfservice', label: 'Trang tự tra cứu đơn giảm nhu cầu người sau quý 2', meta: '45% câu hỏi về đơn, giảm 60% → còn khoảng 3.070 yêu cầu/ngày' },
    { id: 'shifts', label: 'Ca làm đổi sát ngày và thiếu đào tạo là lý do nghỉ chính', meta: '48% và 30%; lương chỉ 12%' },
    { id: 'hire30', label: 'Tuyển ngay 30 người cố định như đề nghị', meta: 'Đơn tăng 40%' },
    { id: 'notrain', label: 'Tuyển nhanh, không đào tạo, vào làm luôn', meta: 'Cho kịp' },
    { id: 'raise20', label: 'Tăng lương 20% cho cả đội để giữ người', meta: 'Đề xuất' },
    { id: 'linear', label: 'Đơn tăng 40% thì người cũng phải tăng 40%', meta: 'Tính theo tỷ lệ' }
  ],
  postChannels: [
    ['tung', 'Anh Tùng · Trưởng bộ phận CSKH, đồng gửi chị Hạnh'],
    ['allcs', 'Toàn bộ 60 nhân viên CSKH'],
    ['ceo', 'Gửi thẳng Tổng giám đốc'],
    ['recruiter', 'Nhóm tuyển dụng, yêu cầu đăng tin 30 vị trí']
  ],
  planChannels: [
    ['schedule', 'Chốt lịch ca trước 2 tuần, chỉ đổi khi người lao động đồng ý'],
    ['onboard', 'Đào tạo 2 tuần và kèm cặp 1 tháng trước khi nghe khách độc lập'],
    ['seasonal', 'Tuyển 12 người thời vụ 6 tháng cho giai đoạn trước khi có trang tự tra cứu'],
    ['bulk30', 'Đăng tuyển ngay 30 người cố định'],
    ['raiseall', 'Tăng lương 20% đồng loạt']
  ],
  kpis: [
    ['attrition', 'Tỷ lệ nghỉ việc trong 6 tháng đầu'],
    ['perhead', 'Số yêu cầu xử lý mỗi nhân viên mỗi ngày'],
    ['sla', 'Tỷ lệ yêu cầu được trả lời trong thời gian cam kết'],
    ['hires', 'Số người tuyển được'],
    ['posts', 'Số tin tuyển dụng đã đăng']
  ],
  event: {
    id: 'E39-tung-phan-doi',
    at: '15:30',
    from: 'Chị Hạnh',
    subject: 'Anh Tùng phản hồi',
    body: [
      'Em ơi, anh Tùng nói: "Chốt lịch trước 2 tuần là không thể, khách lúc nhiều lúc ít. Cứ tuyển đủ 30 cho chắc."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Tùng thế nào?',
    hint: 'Gợi ý: số liệu khối lượng theo giờ, dùng nhóm thời vụ hoặc ca dự phòng tự nguyện, chi phí người nghỉ, thử nghiệm trong 1 tháng.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch nhân sự CSKH năm tới',
    question: 'Đội CSKH cần thêm bao nhiêu người và làm gì ngoài tuyển dụng? Em trả lời thế nào với đề xuất tuyển 30 người không đào tạo và tăng lương 20%?',
    hint: 'Nêu số người cần theo từng giai đoạn, nguyên nhân nghỉ việc, đào tạo, lịch ca, trang tự tra cứu, chỉ số theo dõi.'
  },
  stages: [['research', 'Hiểu vấn đề'], ['create', 'Nhận định & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Hiểu vấn đề',
      guided: [
        'Bắt đầu từ mục tiêu kinh doanh, rồi tính nhu cầu người theo năng suất thật.',
        'Xem vì sao người nghỉ: nguyên nhân nào bộ phận tự sửa được.',
        'Tìm thay đổi sắp tới làm giảm nhu cầu người.'
      ],
      sample: 'Ghi chú mẫu — 3.000 → 4.200 yêu cầu/ngày. Năng suất bình quân 50 (mới 30, trên 6 tháng 65). Nghỉ việc 42% (khối khác 15%), 60% nghỉ trong 6 tháng đầu: ca đổi sát ngày 48%, thiếu đào tạo 30%, lương 12%. Trang tự tra cứu quý 2 giảm khoảng 27% yêu cầu → ~3.070/ngày. Cần ~84 người trước quý 2, ~52–62 sau quý 2.',
      self: [
        'Vấn đề là thiếu người hay mất người?',
        'Nguyên nhân nghỉ việc nào sửa được ngay?',
        'Nhu cầu người có giữ nguyên cả năm không?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "60% người nghỉ rời đi trong 6 tháng đầu".',
        'Đơn tăng 40% không có nghĩa người tăng 40%: năng suất và trang tự tra cứu thay đổi phép tính.',
        'Lương chỉ là lý do của 12% người nghỉ.'
      ],
      sample: 'Ví dụ cho nhận định "năng suất" — Số liệu: người dưới 3 tháng xử lý 30 yêu cầu/ngày, người trên 6 tháng 65; mỗi người nghỉ mất 2 tháng đào tạo người thay, nên giữ người làm tăng năng suất bình quân.',
      self: [
        'Nhận định có số không?',
        'Nó có giải thích nguyên nhân thay vì triệu chứng không?',
        'Nó dẫn tới việc cụ thể nào?'
      ]
    },
    post: {
      title: 'Viết email trưởng bộ phận',
      guided: [
        'Gửi anh Tùng, đồng gửi chị Hạnh. Câu đầu: đề xuất chính.',
        'Nêu số liệu, điều cần anh Tùng quyết, lịch trao đổi tiếp.',
        'Chỉ đính kèm số liệu tổng hợp. Không gửi biên bản nghỉ việc có tên.'
      ],
      sample: 'Tiêu đề: Đề xuất kế hoạch người cho CSKH: 12 thời vụ, giảm nghỉ việc. Nội dung: Chào anh Tùng, em đề xuất thay vì tuyển 30 người cố định, mình tuyển 12 người thời vụ 6 tháng cho giai đoạn trước khi có trang tự tra cứu đơn (quý 2, giảm khoảng 27% yêu cầu), đồng thời giảm nghỉ việc đang ở 42%. 60% người nghỉ rời đi trong 6 tháng đầu, chủ yếu vì ca đổi sát ngày (48%) và thiếu đào tạo (30%). Em đề xuất chốt lịch ca trước 2 tuần và đào tạo 2 tuần trước khi nghe khách. Mình trao đổi 30 phút thứ Năm này được không anh? Em gửi kèm số liệu tổng hợp.',
      self: [
        'Anh Tùng đọc câu đầu có biết đề xuất là gì không?',
        'Có điều gì cần anh Tùng quyết không?',
        'Tệp đính kèm có lộ danh tính người nghỉ không?'
      ]
    },
    plan: {
      title: 'Kế hoạch và chỉ số',
      guided: [
        'Kết hợp: sửa nguyên nhân nghỉ việc, đào tạo đủ, tuyển thời vụ theo giai đoạn.',
        'Tuyển 30 người cố định không đào tạo sẽ dư người sau quý 2 và tiếp tục nghỉ việc cao.',
        'Chỉ số tốt đo người ở lại và năng suất: nghỉ việc 6 tháng đầu, yêu cầu/người, tỷ lệ trả lời đúng hạn.'
      ],
      sample: 'Kế hoạch: chốt lịch ca trước 2 tuần; đào tạo 2 tuần và kèm cặp 1 tháng; tuyển 12 thời vụ 6 tháng. Chỉ số: nghỉ việc trong 6 tháng đầu (dưới 20%) và yêu cầu xử lý mỗi nhân viên mỗi ngày (60).',
      self: [
        'Kế hoạch có giải quyết lý do nghỉ chính không?',
        'Sau quý 2 có dư người không?',
        'Chỉ số có đo kết quả hay chỉ đo hoạt động tuyển?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: cần bao nhiêu người, theo giai đoạn nào.',
        'Trả lời đề xuất 30 người không đào tạo và tăng lương 20% bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Trước quý 2 cần khoảng 84 người (thêm 24) nếu giữ năng suất 50; sau quý 2, nhờ trang tự tra cứu, chỉ cần khoảng 52–62. Em đề xuất tuyển 12 thời vụ 6 tháng, tuyển bù người nghỉ, và giảm nghỉ việc 42% bằng chốt lịch ca trước 2 tuần, đào tạo 2 tuần. Tuyển 30 người cố định không đào tạo sẽ dư người sau quý 2 và người mới chỉ làm 30 yêu cầu/ngày. Tăng lương 20% cho cả đội tốn nhiều mà lương chỉ là lý do của 12% người nghỉ. Em theo dõi nghỉ việc 6 tháng đầu và năng suất mỗi người.',
      self: [
        'Bạn có nêu số người theo giai đoạn không?',
        'Câu trả lời về tăng lương có số liệu không?',
        'Chị Hạnh có biết cần anh Tùng đồng ý điều gì không?'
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
        'Nếu là anh Tùng, bạn có thấy đề xuất giúp bộ phận đạt mục tiêu không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('hire30')) notes.push('Sau quý 2 chỉ cần khoảng 52–62 người nhờ trang tự tra cứu; 30 người cố định sẽ dư.');
    if (has('notrain')) notes.push('30% người nghỉ nêu thiếu đào tạo; người mới chỉ xử lý 30 yêu cầu/ngày.');
    if (has('raise20')) notes.push('Lương chỉ là lý do của 12% người nghỉ; ca đổi sát ngày (48%) và đào tạo (30%) mới là chính.');
    if (has('linear')) notes.push('Nhu cầu người phụ thuộc năng suất và trang tự tra cứu, không tăng đúng 40%.');
    if (!has('turnover')) notes.push('Kiểm tra lại nghỉ việc: 42%/năm, 60% nghỉ trong 6 tháng đầu.');
    if (p.post.channel === 'allcs') notes.push('Đề xuất kế hoạch cần thống nhất với trưởng bộ phận trước khi thông báo cả đội.');
    if (p.post.channel === 'ceo') notes.push('HRBP làm việc với trưởng bộ phận trước; gửi thẳng Tổng giám đốc là vượt cấp.');
    if (p.post.channel === 'recruiter') notes.push('Đăng tuyển 30 vị trí trước khi thống nhất kế hoạch là làm theo giải pháp có sẵn.');
    if (p.post.quote === 'exitnotes') notes.push('Biên bản nghỉ việc có tên là thông tin bảo mật; chỉ chia sẻ số liệu tổng hợp.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/42|nghỉ việc/.test(text)) notes.push('Email chưa nêu vấn đề nghỉ việc.');
    if (p.plan.channels.includes('bulk30')) notes.push('Tuyển 30 người cố định sẽ dư người sau quý 2.');
    if (p.plan.channels.includes('raiseall')) notes.push('Tăng lương 20% đồng loạt không nhắm vào lý do nghỉ chính.');
    if (p.plan.kpis.every(k => ['hires', 'posts'].includes(k))) notes.push('Số người tuyển và số tin đăng không cho biết người có ở lại và làm hiệu quả không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích khối lượng, năng suất và nghỉ việc của đội 60 người để lập kế hoạch nhân sự theo mục tiêu tăng 40% đơn hàng; đề xuất tuyển thời vụ theo giai đoạn và giảm nghỉ việc bằng lịch ca, đào tạo thay vì tuyển 30 người cố định (dự án mô phỏng VAOVIEC.).'
};
