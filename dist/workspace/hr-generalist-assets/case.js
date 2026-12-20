// MISSION_027 · HR Generalist (Nhân sự tổng hợp) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Nhân viên, số liệu nghỉ việc, lương và mọi người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_027',
  role: 'HR Generalist',
  roleVi: 'Chuyên viên Nhân sự tổng hợp',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '16:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'exitlog',
    slug: 'hr-generalist',
    storageKey: 'vaoviec-workspace-mission-027-v1',
    caseName: 'NOVA Commerce · Nhân viên kho nghỉ việc nhiều gấp 3 lần công ty',
    topic: 'nhân sự',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Số liệu nghỉ việc & phỏng vấn', evp: 'Nguyên nhân', post: 'Email đề xuất', plan: 'Giải pháp & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc số liệu nghỉ việc, tóm tắt phỏng vấn nghỉ việc, lịch ca, chấm công và so sánh lương. Tìm nguyên nhân có số trước khi chọn giải pháp tốn tiền.',
    pick: { count: 3, summary: 'Nguyên nhân', lead: 'Chọn đúng 3 nguyên nhân chính và ghi số liệu cho từng nguyên nhân.', placeholder: 'Số liệu: ví dụ “55% người nghỉ nêu lý do đổi ca đột xuất; lịch đổi trung bình 3 lần/tuần, báo trước dưới 24 giờ…”', error: 'Chọn đúng 3 nguyên nhân và ghi số liệu tối thiểu {min} ký tự cho mỗi nguyên nhân.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Nhân sự, NOVA Commerce', quoteSource: 'files', lead: 'Viết email đề xuất gửi quản lý kho. Câu đầu nêu nguyên nhân chính và việc cần phối hợp.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Giảm nghỉ việc ở kho Bắc Ninh: chốt lịch ca sớm và trả làm thêm đúng kỳ', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Số liệu nghỉ việc, nguyên nhân, việc đề xuất, việc cần kho phối hợp, cách theo dõi…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Giải pháp', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 giải pháp và đúng 2 chỉ số theo dõi.', channelLegend: 'Giải pháp', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ nghỉ việc quý sau dưới 10%', error: 'Chọn ít nhất 1 giải pháp và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Kho Bắc Ninh có 100 nhân viên làm theo ca, kể cả ca đêm.',
    'Quý này kho có 18 người nghỉ việc (18%), trong khi cả công ty là 6%. Mùa Tết sắp tới, kho cần đủ người.',
    'Bạn là chuyên viên nhân sự tổng hợp mới. Chị Hạnh giao bạn tìm nguyên nhân và đề xuất cách xử lý.'
  ],
  roleIntro: [
    'Chuyên viên Nhân sự tổng hợp hỗ trợ tuyển dụng, hồ sơ, chấm công, chính sách, quan hệ lao động và phối hợp với quản lý các bộ phận để giữ chân nhân viên.',
    'Khi nhân viên nghỉ nhiều, phản xạ thường là tăng lương hoặc tuyển thêm. Nghề này cần tìm đúng nguyên nhân trước, vì giải pháp sai vừa tốn tiền vừa không hiệu quả.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nguyên nhân, viết email đề xuất, chọn giải pháp và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Nghỉ việc ở kho Bắc Ninh',
    body: [
      'Chào em,',
      'Kho Bắc Ninh nghỉ việc 18% trong quý. Em giúp chị: (1) tìm và chọn 3 nguyên nhân chính, có số; (2) viết email đề xuất gửi anh Quang, quản lý kho; (3) chọn giải pháp và 2 chỉ số theo dõi.',
      'Lưu ý: anh Quang muốn "tăng lương 10% cho cả kho và tuyển thêm 20 người thời vụ" cho chắc. Có người còn bảo "giới trẻ bây giờ không chịu khó, ai nghỉ ngang thì phạt".',
      'Chị cần trước 16:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'exit',
      title: 'Tóm tắt phỏng vấn nghỉ việc quý này',
      meta: '18 người nghỉ, 16 người trả lời · ẩn danh',
      head: ['Lý do chính', 'Số người', 'Tỷ lệ'],
      rows: [
        ['Lịch ca đổi đột xuất, nhất là ca đêm', '9', '55%'],
        ['Tiền làm thêm trả chậm', '4', '25%'],
        ['Chuyển chỗ ở, việc gia đình', '2', '12%'],
        ['Lương thấp hơn chỗ khác', '1', '8%']
      ]
    },
    {
      id: 'shifts',
      title: 'Lịch ca & chấm công kho Bắc Ninh',
      meta: 'Từ hệ thống chấm công, 12 tuần qua',
      facts: [
        'Lịch ca thay đổi trung bình 3 lần mỗi tuần; 70% thay đổi báo trước dưới 24 giờ.',
        'Lịch ca được chốt hằng tuần vào tối Chủ nhật cho tuần kế tiếp.',
        'Bảng chấm công làm thêm của kho nộp cho Nhân sự trễ trung bình 12 ngày, nên tiền làm thêm trả chậm sang kỳ lương sau (khoảng 15 ngày).',
        '11/18 người nghỉ trong 90 ngày đầu làm việc.'
      ]
    },
    {
      id: 'pay',
      title: 'So sánh lương & chi phí',
      meta: 'Khảo sát nội bộ giả lập tại khu công nghiệp lân cận',
      facts: [
        'Lương cơ bản nhân viên kho NOVA: 7,5 triệu; các kho lân cận: 7,3–7,8 triệu.',
        'Tăng 10% lương cho 100 người: khoảng 75 triệu mỗi tháng, 900 triệu mỗi năm.',
        'Chi phí tuyển và đào tạo một người mới: khoảng 4 triệu; 18 người nghỉ trong quý tốn khoảng 72 triệu.',
        'Nhân viên thời vụ cần 2 tuần để làm quen; năm ngoái 40% thời vụ nghỉ trước Tết.'
      ]
    },
    {
      id: 'policy',
      title: 'Quy định & thông lệ nội bộ',
      meta: 'Nội quy giả lập của NOVA',
      facts: [
        'Phạt tiền người lao động vì nghỉ việc không phải là biện pháp được áp dụng trong nội quy NOVA.',
        'Thông tin phỏng vấn nghỉ việc được bảo mật; chỉ chia sẻ bản tóm tắt ẩn danh.',
        'Mọi thay đổi lương cần Giám đốc duyệt và có ngân sách.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi', 'Không gửi'],
      quotes: [
        { id: 'summary', name: 'Tóm tắt phỏng vấn nghỉ việc ẩn danh và số liệu lịch ca', role: 'Số tổng hợp', text: 'Lý do nghỉ, tỷ lệ, số lần đổi ca.', consent: true },
        { id: 'transcripts', name: 'Biên bản phỏng vấn nghỉ việc từng người kèm họ tên', role: 'Thông tin bảo mật', text: 'Nhận xét của từng người về quản lý trực tiếp.', consent: false }
      ],
      note: 'Biên bản từng người có họ tên và nhận xét về quản lý. Chỉ gửi bản tóm tắt ẩn danh.'
    }
  ],
  pillars: [
    { id: 'shift', label: 'Lịch ca đổi đột xuất là lý do nghỉ hàng đầu', meta: '55% người nghỉ; đổi 3 lần/tuần, 70% báo trước dưới 24 giờ' },
    { id: 'ot', label: 'Tiền làm thêm trả chậm vì bảng chấm công nộp trễ', meta: '25% người nghỉ; nộp trễ 12 ngày' },
    { id: 'early', label: 'Phần lớn người nghỉ trong 90 ngày đầu', meta: '11/18 người' },
    { id: 'cost', label: 'Nghỉ việc đang tốn chi phí tuyển và đào tạo', meta: 'Khoảng 72 triệu một quý' },
    { id: 'salary', label: 'Lương thấp là nguyên nhân chính', meta: 'Ý kiến anh Quang' },
    { id: 'youth', label: 'Nhân viên trẻ không chịu khó', meta: 'Nhận định chung' },
    { id: 'temp', label: 'Tuyển thời vụ sẽ giải quyết việc thiếu người', meta: '20 người thời vụ' },
    { id: 'fine', label: 'Phạt người nghỉ ngang để giữ chân', meta: 'Biện pháp kỷ luật' }
  ],
  postChannels: [
    ['quang', 'Anh Quang · Quản lý kho Bắc Ninh (người điều phối lịch ca)'],
    ['allstaff', 'Toàn bộ nhân viên kho'],
    ['director', 'Giám đốc, đề nghị tăng lương 10% cho kho'],
    ['group', 'Nhóm chat quản lý các bộ phận']
  ],
  planChannels: [
    ['schedule', 'Chốt lịch ca 2 tuần trước, đổi ca phải báo trước ít nhất 48 giờ'],
    ['otpay', 'Chấm công làm thêm bằng máy, trả làm thêm cùng kỳ lương'],
    ['checkin', 'Gặp riêng người mới sau 30 và 60 ngày để hỏi khó khăn'],
    ['raise', 'Tăng lương 10% cho toàn bộ 100 nhân viên kho'],
    ['penalty', 'Phạt tiền người nghỉ việc không báo trước']
  ],
  kpis: [
    ['turnover', 'Tỷ lệ nghỉ việc trong 90 ngày đầu'],
    ['otontime', 'Tỷ lệ tiền làm thêm trả đúng kỳ lương'],
    ['shortnotice', 'Số lần đổi ca báo trước dưới 48 giờ'],
    ['hires', 'Số người tuyển mới mỗi tháng'],
    ['events', 'Số buổi hoạt động tập thể']
  ],
  event: {
    id: 'E27-nghi-tet',
    at: '14:20',
    from: 'Chị Hạnh',
    subject: '5 người kho xin nghỉ cùng lúc',
    body: [
      'Em ơi, sáng nay 5 nhân viên ca đêm cùng gửi đơn nghỉ việc. Họ nói lịch ca Tết vừa đổi lần thứ ba, nhiều người đã mua vé về quê.',
      'Em đề xuất mình xử lý thế nào trong hôm nay?'
    ],
    prompt: 'Em đề xuất xử lý thế nào?',
    hint: 'Gợi ý: gặp ai, hỏi gì, có thể giữ lịch đã báo cho người đã mua vé không, cam kết gì về lịch ca Tết, không hứa điều ngoài quyền hạn.',
    min: 60
  },
  handoff: {
    subject: 'Nguyên nhân nghỉ việc ở kho và đề xuất',
    question: 'Vì sao kho nghỉ việc nhiều, mình nên làm gì? Em trả lời thế nào với đề xuất tăng lương 10%, tuyển thời vụ và phạt người nghỉ ngang?',
    hint: 'Nêu nguyên nhân bằng số, giải pháp đúng nguyên nhân và chi phí, việc cần kho phối hợp, lý do chưa chọn tăng lương toàn bộ hay phạt, chỉ số theo dõi.'
  },
  stages: [['research', 'Tìm nguyên nhân'], ['create', 'Nguyên nhân & email'], ['handoff', 'Giải pháp & bàn giao']],
  assistant: {
    research: {
      title: 'Tìm nguyên nhân',
      guided: [
        'Đọc lý do nghỉ từ chính người nghỉ, rồi kiểm tra bằng dữ liệu vận hành: lịch ca, chấm công.',
        'So lương với thị trường trước khi kết luận lương thấp.',
        'Xem người nghỉ là ai, nghỉ lúc nào: người mới hay lâu năm?'
      ],
      sample: 'Ghi chú mẫu — 55% nghỉ vì đổi ca đột xuất; lịch đổi 3 lần/tuần, 70% báo dưới 24 giờ, chốt tối Chủ nhật. 25% vì làm thêm trả chậm; chấm công nộp trễ 12 ngày. Lương 7,5 triệu, thị trường 7,3–7,8 → không thấp; chỉ 8% nêu lương. 11/18 nghỉ trong 90 ngày đầu. Tăng 10% = 75 triệu/tháng; nghỉ việc tốn ~72 triệu/quý.',
      self: [
        'Lý do nghỉ phổ biến nhất là gì?',
        'Lương có thật sự thấp hơn thị trường không?',
        'Người nghỉ chủ yếu ở giai đoạn nào?'
      ]
    },
    evp: {
      title: 'Chọn 3 nguyên nhân',
      guided: [
        'Nguyên nhân tốt có số và kiểm chứng được, ví dụ "đổi ca 3 lần/tuần, 70% báo trước dưới 24 giờ".',
        'Chỉ 8% nêu lương, và lương ngang thị trường.',
        '"Giới trẻ không chịu khó" là định kiến, không có số liệu.'
      ],
      sample: 'Ví dụ cho nguyên nhân "làm thêm trả chậm" — Số liệu: 25% người nghỉ nêu lý do này; bảng chấm công làm thêm của kho nộp trễ trung bình 12 ngày nên tiền làm thêm trả chậm khoảng 15 ngày.',
      self: [
        'Nguyên nhân có số liệu không?',
        'Bạn có kiểm chứng bằng dữ liệu vận hành không?',
        'Bạn có đang chọn một định kiến không?'
      ]
    },
    post: {
      title: 'Viết email đề xuất',
      guided: [
        'Gửi người điều phối lịch ca. Câu đầu: nguyên nhân chính và việc cần phối hợp.',
        'Giọng hợp tác, không đổ lỗi; nêu số liệu và việc cụ thể.',
        'Chỉ đính kèm tóm tắt ẩn danh. Không gửi biên bản có tên.'
      ],
      sample: 'Tiêu đề: Giảm nghỉ việc ở kho Bắc Ninh: chốt lịch ca sớm và trả làm thêm đúng kỳ. Nội dung: Chào anh Quang, quý này kho có 18 người nghỉ (18%), 55% nêu lý do đổi ca đột xuất và 25% vì tiền làm thêm trả chậm; lương kho ngang thị trường. Em đề xuất: chốt lịch ca 2 tuần trước, đổi ca báo trước ít nhất 48 giờ; chấm công làm thêm bằng máy để trả cùng kỳ lương; Nhân sự gặp người mới sau 30, 60 ngày. Em cần anh hỗ trợ chốt lịch ca Tết trước 20/12. Em gửi kèm tóm tắt ẩn danh.',
      self: [
        'Anh Quang đọc câu đầu có biết cần làm gì không?',
        'Email có giọng đổ lỗi không?',
        'Tệp đính kèm có lộ danh tính người nghỉ không?'
      ]
    },
    plan: {
      title: 'Giải pháp và chỉ số',
      guided: [
        'Giải pháp đi đúng nguyên nhân: lịch ca, tiền làm thêm, người mới.',
        'Tăng lương 10% tốn 900 triệu/năm mà không chạm vào 80% lý do nghỉ; phạt tiền không có trong nội quy.',
        'Chỉ số tốt đo nguyên nhân và kết quả: nghỉ việc 90 ngày, làm thêm trả đúng kỳ, số lần đổi ca gấp.'
      ],
      sample: 'Giải pháp: chốt lịch 2 tuần trước, đổi ca báo trước 48 giờ; chấm công làm thêm bằng máy, trả cùng kỳ; gặp người mới sau 30, 60 ngày. Chỉ số: tỷ lệ nghỉ việc 90 ngày đầu và số lần đổi ca báo trước dưới 48 giờ.',
      self: [
        'Giải pháp nào xử lý 55% lý do nghỉ?',
        'Giải pháp có tốn nhiều tiền mà không đúng nguyên nhân không?',
        'Chỉ số có đo được nguyên nhân đã được xử lý không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: nguyên nhân chính bằng số.',
        'Trả lời đề xuất tăng lương, thời vụ, phạt bằng số liệu và nội quy.',
        'Nêu việc cần kho phối hợp và chỉ số.'
      ],
      sample: 'Kho nghỉ việc nhiều chủ yếu vì lịch ca đổi đột xuất (55%) và tiền làm thêm trả chậm (25%), 11/18 người nghỉ trong 90 ngày đầu. Lương kho ngang thị trường, chỉ 8% nêu lương, nên tăng 10% cho cả kho (900 triệu/năm) chưa đúng chỗ. Thời vụ năm ngoái 40% nghỉ trước Tết, chỉ là giải pháp tạm. Phạt tiền không có trong nội quy. Em đề xuất chốt lịch 2 tuần trước, trả làm thêm cùng kỳ, gặp người mới sau 30, 60 ngày; theo dõi nghỉ việc 90 ngày và số lần đổi ca gấp.',
      self: [
        'Bạn có nêu nguyên nhân bằng số không?',
        'Câu trả lời cho anh Quang có tôn trọng và có căn cứ không?',
        'Chỉ số có đo được trong quý tới không?'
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
        'Nếu là anh Quang, bạn có sẵn lòng đổi cách xếp ca sau email này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('salary')) notes.push('Lương kho 7,5 triệu, ngang thị trường 7,3–7,8 triệu; chỉ 8% người nghỉ nêu lương.');
    if (has('youth')) notes.push('Không có số liệu cho nhận định "giới trẻ không chịu khó". 80% lý do nghỉ là lịch ca và tiền làm thêm.');
    if (has('temp')) notes.push('Thời vụ cần 2 tuần làm quen, năm ngoái 40% nghỉ trước Tết. Không xử lý được nguyên nhân.');
    if (has('fine')) notes.push('Phạt tiền vì nghỉ việc không có trong nội quy và không giải quyết lý do nghỉ.');
    if (!has('shift')) notes.push('Kiểm tra lại lý do hàng đầu: 55% nghỉ vì lịch ca đổi đột xuất.');
    if (p.post.channel === 'allstaff') notes.push('Đề xuất chưa thống nhất với quản lý kho thì chưa gửi toàn bộ nhân viên.');
    if (p.post.channel === 'director') notes.push('Đề nghị tăng lương không đúng nguyên nhân. Gửi anh Quang để thay đổi cách xếp ca.');
    if (p.post.channel === 'group') notes.push('Số liệu nghỉ việc của kho nên trao đổi trực tiếp với quản lý kho, không đưa vào nhóm chung.');
    if (p.post.quote === 'transcripts') notes.push('Biên bản từng người có họ tên và nhận xét về quản lý. Chỉ gửi tóm tắt ẩn danh.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/ca|lịch/.test(text)) notes.push('Email chưa nói về lịch ca, nguyên nhân của 55% người nghỉ.');
    if (p.plan.channels.includes('raise')) notes.push('Tăng 10% cho cả kho tốn khoảng 900 triệu/năm mà không xử lý lịch ca và tiền làm thêm.');
    if (p.plan.channels.includes('penalty')) notes.push('Phạt tiền không có trong nội quy và làm xấu thêm quan hệ lao động.');
    if (p.plan.kpis.every(k => ['hires', 'events'].includes(k))) notes.push('Số người tuyển và số buổi tập thể không cho biết nhân viên có ở lại không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích tỷ lệ nghỉ việc 18% ở kho, xác định nguyên nhân chính là lịch ca đổi đột xuất và tiền làm thêm trả chậm thay vì lương; đề xuất cách xếp ca, chấm công và gặp người mới kèm chỉ số theo dõi (dự án mô phỏng VAOVIEC.).'
};
