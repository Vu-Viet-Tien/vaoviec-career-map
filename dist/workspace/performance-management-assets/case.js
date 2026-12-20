// MISSION_047 · Talent & Performance Management Specialist tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Kết quả đánh giá, nhân viên và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_047',
  role: 'Talent & Performance Management Specialist',
  roleVi: 'Chuyên viên Quản lý hiệu suất và nhân tài',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'calibrate',
    slug: 'talent-performance-management-specialist',
    storageKey: 'vaoviec-workspace-mission-047-v1',
    caseName: 'NOVA Commerce · Rà soát kết quả đánh giá hiệu suất cuối năm trước khi chốt thưởng',
    topic: 'quản lý hiệu suất',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Kết quả đánh giá & khảo sát', evp: 'Nhận định', post: 'Email trưởng bộ phận', plan: 'Cải tiến & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc phân bố điểm đánh giá theo bộ phận, mức độ có mục tiêu rõ ràng và khảo sát nhân viên. Đánh giá hiệu suất công bằng khi điểm phản ánh kết quả thật và cách chấm giống nhau giữa các bộ phận.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất trước khi chốt thưởng và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Kho chấm 71% Xuất sắc trong khi trung bình công ty 22%…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Nhân sự, NOVA Commerce', quoteSource: 'files', lead: 'Viết email mời các trưởng bộ phận họp hiệu chỉnh điểm trước khi chốt thưởng. Câu đầu nêu việc cần làm và hạn.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Họp hiệu chỉnh điểm đánh giá thứ Năm trước khi chốt thưởng 20/1', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, lý do bằng số, cách hiệu chỉnh, việc cần chuẩn bị, lịch…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Cải tiến', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 cải tiến cho kỳ đánh giá và đúng 2 chỉ số theo dõi.', channelLegend: 'Cải tiến', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 90% nhân viên có mục tiêu đo được trước 31/1', error: 'Chọn ít nhất 1 cải tiến và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập với 420 nhân viên ở 6 bộ phận.',
    'Thưởng cuối năm chia theo điểm đánh giá: Xuất sắc 2 tháng lương, Tốt 1 tháng, Đạt 0,5 tháng.',
    'Bạn là chuyên viên quản lý hiệu suất mới. Chị Hạnh giao bạn rà kết quả trước khi chốt thưởng.'
  ],
  roleIntro: [
    'Chuyên viên Quản lý hiệu suất và nhân tài thiết kế quy trình đặt mục tiêu, đánh giá, hiệu chỉnh điểm, phản hồi và phát triển nhân viên; xác định nhân viên tiềm năng và kế hoạch kế nhiệm.',
    'Điểm cao đồng loạt khiến người làm tốt thật không được ghi nhận. Nghề này giúp các quản lý chấm theo cùng một chuẩn, dựa trên kết quả và bằng chứng.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho các trưởng bộ phận, chọn cải tiến và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Kết quả đánh giá cuối năm',
    body: [
      'Chào em,',
      'Em rà giúp chị: (1) chọn 3 nhận định, có số; (2) viết email mời các trưởng bộ phận họp hiệu chỉnh; (3) chọn cải tiến cho năm sau và 2 chỉ số.',
      'Lưu ý: anh Phong bên Kho nói "đội tôi ai cũng giỏi, giữ nguyên điểm". Có bạn đề xuất "áp tỷ lệ cứng 10% Xuất sắc, 10% Kém cho mọi bộ phận".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'ratings',
      title: 'Phân bố điểm theo bộ phận',
      meta: 'Tỷ lệ nhân viên Xuất sắc',
      head: ['Bộ phận', 'Số người', 'Xuất sắc', 'Đạt mục tiêu kinh doanh của bộ phận'],
      rows: [
        ['Kho vận', '120', '71%', '82%'],
        ['Chăm sóc khách hàng', '90', '9%', '104%'],
        ['Kinh doanh', '80', '20%', '97%'],
        ['Các bộ phận còn lại', '130', '15%', '95–101%'],
        ['Toàn công ty', '420', '31%', '—']
      ]
    },
    {
      id: 'goals',
      title: 'Mục tiêu cá nhân',
      meta: 'Kiểm tra trên hệ thống',
      facts: [
        'Chỉ 46% nhân viên có mục tiêu đo được (có con số hoặc mốc thời gian).',
        'Kho vận: 12% có mục tiêu đo được; CSKH: 88%.',
        '58% phiếu đánh giá không có nhận xét bằng ví dụ cụ thể.'
      ]
    },
    {
      id: 'survey',
      title: 'Khảo sát nhân viên về đánh giá',
      meta: '310 người trả lời',
      facts: [
        '39% thấy đánh giá công bằng; CSKH chỉ 21%.',
        'Ý kiến thường gặp ở CSKH: "đội mình vượt chỉ tiêu nhưng điểm thấp hơn bộ phận khác không đạt".',
        'Nghỉ việc tự nguyện 6 tháng qua ở nhóm điểm Xuất sắc của CSKH: 4/8 người.'
      ]
    },
    {
      id: 'budget',
      title: 'Ngân sách thưởng',
      meta: 'Phòng Tài chính',
      facts: [
        'Ngân sách thưởng đã duyệt tương ứng khoảng 25% nhân viên Xuất sắc.',
        'Với phân bố hiện tại (31%), quỹ thưởng vượt khoảng 1,1 tỷ.',
        'Quy chế (giả lập): mỗi bộ phận được tham khảo tỷ lệ Xuất sắc 15–25%, có thể vượt nếu bộ phận vượt mục tiêu và có bằng chứng.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi trưởng bộ phận', 'Không gửi rộng'],
      quotes: [
        { id: 'summary', name: 'Bảng phân bố điểm theo bộ phận và hướng dẫn hiệu chỉnh', role: 'Tổng hợp theo bộ phận', text: 'Không có tên, không có lương.', consent: true },
        { id: 'salary', name: 'Danh sách 420 nhân viên kèm điểm, lương và mức thưởng dự kiến', role: 'Dữ liệu cá nhân', text: 'Mỗi trưởng bộ phận chỉ xem người của mình.', consent: false }
      ],
      note: 'Điểm và lương cá nhân chỉ chia sẻ cho quản lý trực tiếp qua hệ thống nhân sự.'
    }
  ],
  pillars: [
    { id: 'inflation', label: 'Điểm Xuất sắc ở Kho vận cao bất thường so với kết quả bộ phận', meta: '71% Xuất sắc nhưng chỉ đạt 82% mục tiêu' },
    { id: 'unfair', label: 'Bộ phận vượt mục tiêu bị chấm chặt, nhân viên giỏi đang rời đi', meta: 'CSKH 104% mục tiêu, 9% Xuất sắc; 4/8 người Xuất sắc nghỉ' },
    { id: 'goals', label: 'Thiếu mục tiêu đo được và bằng chứng khi chấm', meta: '46% có mục tiêu đo được; Kho 12%; 58% phiếu không có ví dụ' },
    { id: 'budget', label: 'Phân bố hiện tại vượt ngân sách thưởng', meta: '31% so với ~25%; vượt ~1,1 tỷ' },
    { id: 'keep', label: 'Giữ nguyên điểm vì quản lý hiểu đội mình nhất', meta: 'Ý kiến trưởng Kho vận' },
    { id: 'forced', label: 'Áp tỷ lệ cứng 10% Xuất sắc, 10% Kém cho mọi bộ phận', meta: 'Đơn giản, công bằng như nhau' },
    { id: 'cutall', label: 'Giảm đều thưởng mọi người để vừa ngân sách', meta: 'Không ai thiệt hơn ai' },
    { id: 'hrdecide', label: 'Nhân sự tự sửa điểm từng người cho đúng tỷ lệ', meta: 'Nhanh, không cần họp' }
  ],
  postChannels: [
    ['heads', '6 trưởng bộ phận, đồng gửi chị Hạnh'],
    ['allstaff', 'Toàn bộ 420 nhân viên'],
    ['warehouse', 'Nhân viên Kho vận'],
    ['ceo', 'Chỉ Tổng giám đốc']
  ],
  planChannels: [
    ['calibration', 'Họp hiệu chỉnh điểm giữa các trưởng bộ phận, dựa trên kết quả bộ phận và bằng chứng'],
    ['smartgoals', 'Bắt buộc mục tiêu đo được đầu năm, quản lý duyệt trước 31/1; đánh giá kèm ví dụ'],
    ['checkin', 'Trao đổi hiệu suất hằng quý giữa quản lý và nhân viên, đào tạo quản lý cách chấm'],
    ['forcedcurve', 'Áp tỷ lệ cứng 10/80/10 cho mọi bộ phận'],
    ['hrrewrite', 'Nhân sự tự điều chỉnh điểm không cần quản lý']
  ],
  kpis: [
    ['measurable', 'Tỷ lệ nhân viên có mục tiêu đo được'],
    ['fairness', 'Tỷ lệ nhân viên thấy đánh giá công bằng'],
    ['regrettable', 'Tỷ lệ nghỉ việc ở nhóm điểm cao'],
    ['forms', 'Số phiếu đánh giá đã nộp'],
    ['trainings', 'Số buổi họp đã tổ chức']
  ],
  event: {
    id: 'E47-phong-phan-doi',
    at: '15:20',
    from: 'Chị Hạnh',
    subject: 'Anh Phong phản đối',
    body: [
      'Em ơi, anh Phong nhắn: "Nếu hạ điểm đội tôi thì anh em nghỉ hết, mùa Tết ai làm? Tôi không đi họp hiệu chỉnh."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Phong thế nào?',
    hint: 'Gợi ý: ghi nhận áp lực mùa Tết, họp hiệu chỉnh là để anh trình bày bằng chứng, chuẩn chung cho mọi bộ phận, người xuất sắc thật vẫn được ghi nhận, đề nghị chuẩn bị ví dụ.',
    min: 60
  },
  handoff: {
    subject: 'Rà soát đánh giá cuối năm',
    question: 'Kết quả đánh giá có vấn đề gì và mình xử lý thế nào trước khi chốt thưởng? Em trả lời thế nào với ý kiến giữ nguyên điểm và áp tỷ lệ cứng?',
    hint: 'Nêu chênh lệch giữa bộ phận bằng số, rủi ro mất người giỏi, ngân sách, cách hiệu chỉnh, cải tiến năm sau, chỉ số.'
  },
  stages: [['research', 'Đọc kết quả'], ['create', 'Nhận định & email'], ['handoff', 'Cải tiến & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc kết quả',
      guided: [
        'So tỷ lệ Xuất sắc với kết quả thật của từng bộ phận.',
        'Kiểm tra cơ sở chấm: mục tiêu đo được, ví dụ cụ thể.',
        'Xem tác động: nhân viên thấy công bằng không, ai đang rời đi, ngân sách có đủ không.'
      ],
      sample: 'Ghi chú mẫu — Kho 71% Xuất sắc, đạt 82% mục tiêu; CSKH 9% Xuất sắc, đạt 104%. Toàn công ty 31% Xuất sắc, ngân sách ~25%, vượt ~1,1 tỷ. Mục tiêu đo được 46% (Kho 12%, CSKH 88%); 58% phiếu không có ví dụ. Công bằng 39% (CSKH 21%); 4/8 người Xuất sắc của CSKH nghỉ. Quy chế: 15–25%, vượt được nếu có bằng chứng.',
      self: [
        'Bộ phận nào chấm lệch so với kết quả?',
        'Điểm dựa trên bằng chứng gì?',
        'Ai đang chịu thiệt?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "Kho 71% Xuất sắc nhưng đạt 82% mục tiêu".',
        'Giữ nguyên làm thiệt bộ phận chấm chặt; tỷ lệ cứng phạt cả bộ phận vượt mục tiêu.',
        'Nhân sự tự sửa điểm bỏ qua người hiểu công việc là quản lý.'
      ],
      sample: 'Ví dụ cho nhận định "bộ phận vượt mục tiêu bị chấm chặt" — Số liệu: CSKH đạt 104% mục tiêu nhưng chỉ 9% Xuất sắc; chỉ 21% nhân viên CSKH thấy công bằng; 4/8 người Xuất sắc của CSKH đã nghỉ trong 6 tháng.',
      self: [
        'Nhận định có số không?',
        'Nó có cho thấy ai bị đối xử không công bằng không?',
        'Nó có giúp quyết định trước khi chốt thưởng không?'
      ]
    },
    post: {
      title: 'Viết email trưởng bộ phận',
      guided: [
        'Gửi 6 trưởng bộ phận, đồng gửi chị Hạnh. Câu đầu: họp hiệu chỉnh, thời gian, hạn chốt thưởng.',
        'Nêu lý do bằng số theo bộ phận (không nêu tên cá nhân), cách hiệu chỉnh dựa trên kết quả và bằng chứng, việc cần chuẩn bị.',
        'Chỉ đính kèm bảng tổng hợp theo bộ phận. Không gửi danh sách điểm và lương 420 người.'
      ],
      sample: 'Tiêu đề: Họp hiệu chỉnh điểm đánh giá thứ Năm trước khi chốt thưởng 20/1. Nội dung: Chào các anh chị, mời các anh chị họp hiệu chỉnh điểm 9:00 thứ Năm. Tỷ lệ Xuất sắc đang lệch nhiều giữa các bộ phận (từ 9% đến 71%) và không khớp với kết quả bộ phận: có bộ phận vượt mục tiêu nhưng tỷ lệ Xuất sắc thấp nhất. Toàn công ty đang ở 31%, ngân sách tương ứng khoảng 25%. Mình sẽ dùng chuẩn chung: tỷ lệ tham khảo 15–25%, được vượt khi bộ phận vượt mục tiêu và có ví dụ cụ thể. Nhờ các anh chị chuẩn bị 2–3 ví dụ kết quả cho mỗi người đề xuất Xuất sắc. Em gửi kèm bảng tổng hợp theo bộ phận và hướng dẫn hiệu chỉnh.',
      self: [
        'Trưởng bộ phận đọc câu đầu có biết làm gì, khi nào không?',
        'Email có nêu chuẩn chung, không nhắm vào một người không?',
        'Tệp đính kèm có lộ điểm và lương cá nhân không?'
      ]
    },
    plan: {
      title: 'Cải tiến và chỉ số',
      guided: [
        'Cải tiến tốt sửa nguyên nhân: hiệu chỉnh chung, mục tiêu đo được, trao đổi thường xuyên.',
        'Tỷ lệ cứng phạt bộ phận làm tốt; Nhân sự tự sửa điểm làm mất vai trò quản lý.',
        'Chỉ số tốt đo chất lượng đánh giá: mục tiêu đo được, cảm nhận công bằng, nghỉ việc nhóm giỏi.'
      ],
      sample: 'Cải tiến: họp hiệu chỉnh trước khi chốt thưởng; mục tiêu đo được duyệt trước 31/1; trao đổi hằng quý và đào tạo quản lý. Chỉ số: tỷ lệ có mục tiêu đo được (46% → 90%) và tỷ lệ thấy công bằng (39% → 60%).',
      self: [
        'Cải tiến có sửa nguyên nhân không?',
        'Bộ phận làm tốt có bị phạt không?',
        'Chỉ số có đo chất lượng đánh giá không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: vấn đề gì, xử lý thế nào trước khi chốt thưởng.',
        'Trả lời ý kiến giữ nguyên và tỷ lệ cứng bằng số liệu.',
        'Nêu cải tiến và chỉ số.'
      ],
      sample: 'Điểm đang lệch giữa các bộ phận: Kho 71% Xuất sắc khi chỉ đạt 82% mục tiêu, CSKH vượt 104% nhưng chỉ 9% Xuất sắc và đã mất 4/8 người giỏi. Toàn công ty 31%, vượt ngân sách khoảng 1,1 tỷ. Em đề xuất họp hiệu chỉnh trước 20/1 với chuẩn chung 15–25%, được vượt khi bộ phận vượt mục tiêu và có ví dụ. Giữ nguyên thì người làm tốt ở CSKH tiếp tục thiệt; tỷ lệ cứng 10% Kém lại phạt cả bộ phận vượt mục tiêu. Năm sau cần mục tiêu đo được (đang 46%). Em theo dõi tỷ lệ mục tiêu đo được và tỷ lệ thấy công bằng.',
      self: [
        'Bạn có nêu chênh lệch bằng số không?',
        'Cách xử lý có công bằng cho cả hai bộ phận không?',
        'Có kịp trước ngày chốt thưởng không?'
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
        'Nếu là nhân viên CSKH, bạn có thấy cách làm mới công bằng hơn không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('keep')) notes.push('Giữ nguyên thì CSKH vượt 104% mục tiêu vẫn chỉ 9% Xuất sắc, trong khi Kho 71%.');
    if (has('forced')) notes.push('Tỷ lệ cứng 10% Kém phạt cả bộ phận vượt mục tiêu; quy chế cho phép vượt khi có bằng chứng.');
    if (has('cutall')) notes.push('Giảm đều làm người xuất sắc thật thiệt thêm; cần hiệu chỉnh điểm trước.');
    if (has('hrdecide')) notes.push('Hiệu chỉnh cần quản lý trình bày bằng chứng; Nhân sự điều phối, không tự sửa điểm.');
    if (!has('inflation') && !has('unfair')) notes.push('Kiểm tra lại chênh lệch: Kho 71% Xuất sắc (82% mục tiêu) so với CSKH 9% (104%).');
    if (p.post.channel === 'allstaff') notes.push('Họp hiệu chỉnh là việc của các trưởng bộ phận, chưa công bố cho toàn công ty.');
    if (p.post.channel === 'warehouse') notes.push('Email nhắm một bộ phận dễ gây phản ứng; cần chuẩn chung cho cả 6 trưởng bộ phận.');
    if (p.post.channel === 'ceo') notes.push('Người cần họp hiệu chỉnh là các trưởng bộ phận.');
    if (p.post.quote === 'salary') notes.push('Điểm và lương cá nhân chỉ chia sẻ cho quản lý trực tiếp qua hệ thống.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/hiệu chỉnh|họp/.test(text)) notes.push('Email chưa nêu rõ cuộc họp hiệu chỉnh.');
    if (!/bằng chứng|ví dụ|mục tiêu/.test(text)) notes.push('Email chưa nêu chuẩn hiệu chỉnh dựa trên kết quả và bằng chứng.');
    if (p.plan.channels.includes('forcedcurve')) notes.push('Tỷ lệ cứng phạt bộ phận làm tốt.');
    if (p.plan.channels.includes('hrrewrite')) notes.push('Nhân sự tự sửa điểm làm mất vai trò và trách nhiệm của quản lý.');
    if (p.plan.kpis.every(k => ['forms', 'trainings'].includes(k))) notes.push('Số phiếu và số buổi họp không cho biết đánh giá có công bằng hơn.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà soát kết quả đánh giá hiệu suất 420 nhân viên: phát hiện chênh lệch tỷ lệ Xuất sắc giữa bộ phận (9%–71%) không khớp kết quả, tổ chức hiệu chỉnh theo bằng chứng trong ngân sách thưởng và đề xuất mục tiêu đo được cho năm sau (dự án mô phỏng VAOVIEC.).'
};
