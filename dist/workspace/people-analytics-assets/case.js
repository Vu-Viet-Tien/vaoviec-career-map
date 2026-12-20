// MISSION_064 · People Analytics Specialist tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Nhân viên, khảo sát và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_064',
  role: 'People Analytics Specialist',
  roleVi: 'Chuyên viên Phân tích dữ liệu nhân sự',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'cohort',
    slug: 'people-analytics',
    storageKey: 'vaoviec-workspace-mission-064-v1',
    caseName: 'NOVA Commerce · Vì sao nhân viên nghỉ việc nhiều?',
    topic: 'phân tích dữ liệu nhân sự',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Nghỉ việc, khảo sát & quy định', evp: 'Phát hiện chính', post: 'Email Giám đốc Vận hành', plan: 'Đề xuất & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc số liệu nghỉ việc theo bộ phận, khảo sát nghỉ việc và quy định dùng dữ liệu nhân sự. Phân tích nhân sự tốt chia nhỏ con số trung bình, tìm nguyên nhân, tính chi phí, và không dùng dữ liệu để đối xử bất công với từng người.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất cho cuộc họp ban giám đốc và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Kho nghỉ 86/240 người, 36%, gấp 3 lần cửa hàng…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Nhân sự, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi anh Tuấn, Giám đốc Vận hành, trước cuộc họp thứ Sáu. Câu đầu nêu kết luận và việc anh cần quyết.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Nghỉ việc tập trung ở kho, nguyên nhân chính là lịch ca', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Kết luận, số liệu, nguyên nhân, chi phí, đề xuất thử nghiệm…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Đề xuất', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 đề xuất và đúng 2 chỉ số theo dõi.', channelLegend: 'Đề xuất', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ nghỉ trong 90 ngày đầu ở kho giảm từ 71% xuống 50%', error: 'Chọn ít nhất 1 đề xuất và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, khoảng 620 nhân viên ở kho, cửa hàng và văn phòng.',
    'Năm qua 124 người nghỉ việc, tỷ lệ 20%. Ban giám đốc họp thứ Sáu để quyết định cách giữ người.',
    'Bạn là chuyên viên phân tích dữ liệu nhân sự mới. Chị Hạnh giao bạn tìm nguyên nhân và đề xuất.'
  ],
  roleIntro: [
    'Chuyên viên Phân tích dữ liệu nhân sự (People Analytics) dùng dữ liệu tuyển dụng, nghỉ việc, khảo sát, lương để giúp lãnh đạo ra quyết định về con người.',
    'Khi con số nghỉ việc tăng, phản xạ là "tăng lương cho tất cả". Nghề này chia nhỏ số liệu để tìm đúng nhóm, đúng nguyên nhân, và đo chi phí của từng lựa chọn.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho Giám đốc Vận hành, chọn đề xuất và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Phân tích nghỉ việc cho họp thứ Sáu',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho anh Tuấn bên Vận hành; (3) chọn đề xuất và 2 chỉ số.',
      'Lưu ý: có ý kiến "tăng lương 10% cả công ty là xong". Có bạn đề xuất "ưu tiên tuyển người chưa có con nhỏ vì nhóm đó nghỉ nhiều".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'turnover',
      title: 'Nghỉ việc 12 tháng theo bộ phận',
      meta: 'Tổng 124 người, 20%',
      head: ['Bộ phận', 'Số người bình quân', 'Nghỉ việc', 'Tỷ lệ'],
      rows: [
        ['Kho', '240', '86', '36%'],
        ['Cửa hàng', '260', '28', '11%'],
        ['Văn phòng', '120', '10', '8%'],
        ['Toàn công ty', '620', '124', '20%']
      ]
    },
    {
      id: 'exit',
      title: 'Phân tích sâu ở kho',
      meta: 'Hồ sơ nghỉ việc và khảo sát khi nghỉ',
      facts: [
        '61 trên 86 người nghỉ ở kho (71%) nghỉ trong 90 ngày đầu.',
        'Lý do chính khi nghỉ (72 người trả lời): lịch ca thay đổi sát ngày 58%, lương 19%, quãng đường 14%, khác 9%.',
        'Lương kho ngang mức trả của các kho lân cận theo khảo sát nội bộ.',
        'Kho đổi lịch ca dưới 3 ngày trước trung bình 9 lần mỗi tháng.'
      ]
    },
    {
      id: 'cost',
      title: 'Chi phí',
      meta: 'Ước tính của phòng Nhân sự',
      facts: [
        'Thay một nhân viên kho (tuyển, đào tạo, năng suất thấp tháng đầu) tốn khoảng 9 triệu. 86 người nghỉ ≈ 774 triệu một năm.',
        'Quỹ lương khoảng 9,86 tỷ mỗi tháng. Tăng 10% cả công ty ≈ 11,8 tỷ một năm.'
      ]
    },
    {
      id: 'rules',
      title: 'Quy định dùng dữ liệu nhân sự',
      meta: 'Quy định nội bộ giả lập',
      facts: [
        'Báo cáo phân tích chỉ trình bày theo nhóm từ 10 người trở lên.',
        'Điểm dự đoán nguy cơ nghỉ việc không dùng để ra quyết định về từng người.',
        'Không dùng tình trạng hôn nhân, con cái, giới tính để chọn người khi tuyển dụng.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Giám đốc Vận hành', 'Không gửi'],
      quotes: [
        { id: 'summary', name: 'Bảng tổng hợp nghỉ việc theo bộ phận và theo thời gian làm việc (không có tên)', role: 'Báo cáo theo nhóm', text: 'Số liệu theo nhóm từ 10 người trở lên.', consent: true },
        { id: 'risklist', name: 'Danh sách 40 nhân viên kho có điểm nguy cơ nghỉ cao, kèm tên', role: 'Dữ liệu cá nhân', text: 'Điểm dự đoán không dùng cho quyết định về từng người.', consent: false }
      ],
      note: 'Báo cáo cho lãnh đạo ở cấp nhóm, không nêu tên.'
    }
  ],
  pillars: [
    { id: 'warehouse', label: 'Nghỉ việc tập trung ở kho', meta: '86/240 = 36%, cửa hàng 11%, văn phòng 8%' },
    { id: 'early', label: 'Phần lớn nghỉ trong 90 ngày đầu', meta: '61/86 người ở kho, 71%' },
    { id: 'shifts', label: 'Lý do chính là lịch ca thay đổi sát ngày', meta: '58% so với lương 19%' },
    { id: 'cost', label: 'Chi phí nghỉ việc ở kho so với tăng lương cả công ty', meta: '~774 triệu so với ~11,8 tỷ một năm' },
    { id: 'raiseall', label: 'Tăng lương 10% cả công ty', meta: 'Giải pháp nhanh' },
    { id: 'average', label: 'Báo cáo tỷ lệ chung 20% là đủ', meta: 'Gọn' },
    { id: 'family', label: 'Ưu tiên tuyển người chưa có con nhỏ', meta: 'Nhóm này nghỉ nhiều' },
    { id: 'namelist', label: 'Gửi danh sách người có nguy cơ nghỉ cho tổ trưởng', meta: 'Giữ từng người' }
  ],
  postChannels: [
    ['tuan', 'Anh Tuấn · Giám đốc Vận hành, đồng gửi chị Hạnh'],
    ['allstaff', 'Email toàn công ty'],
    ['leads', 'Tổ trưởng kho, kèm danh sách nguy cơ nghỉ'],
    ['agency', 'Công ty tuyển dụng bên ngoài']
  ],
  planChannels: [
    ['pilot', 'Thử chốt lịch ca trước 2 tuần ở 1 kho trong 8 tuần, so với kho còn lại'],
    ['onboard', 'Kèm cặp 30 ngày đầu cho người mới ở kho'],
    ['exitall', 'Phỏng vấn nghỉ việc cho mọi người nghỉ, cập nhật số liệu hằng tháng'],
    ['raise10', 'Tăng lương 10% toàn công ty'],
    ['hirefilter', 'Ưu tiên tuyển người chưa có con nhỏ']
  ],
  kpis: [
    ['early90', 'Tỷ lệ nghỉ trong 90 ngày đầu ở kho'],
    ['whturn', 'Tỷ lệ nghỉ việc ở kho theo tháng'],
    ['lastminute', 'Số lần đổi lịch ca dưới 3 ngày trước'],
    ['dashboards', 'Số báo cáo đã làm'],
    ['surveys', 'Số khảo sát đã gửi']
  ],
  event: {
    id: 'E64-danh-sach',
    at: '15:20',
    from: 'Chị Hạnh',
    subject: 'Anh Tuấn nhắn',
    body: [
      'Em ơi, anh Tuấn nhắn: "Gửi anh danh sách tên những người có nguy cơ nghỉ, anh bảo tổ trưởng nói chuyện từng người."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Tuấn thế nào?',
    hint: 'Gợi ý: điểm dự đoán không dùng cho quyết định về từng người; làm cho cả nhóm (chốt lịch ca, kèm cặp người mới); tổ trưởng trò chuyện định kỳ với mọi người mới.',
    min: 60
  },
  handoff: {
    subject: 'Phân tích nghỉ việc',
    question: 'Nghỉ việc tập trung ở đâu, vì sao, và nên làm gì? Em trả lời thế nào với ý kiến "tăng lương 10% cả công ty" và "ưu tiên tuyển người chưa có con nhỏ"?',
    hint: 'Nêu phát hiện bằng số, nguyên nhân, chi phí, quy định, đề xuất thử nghiệm, chỉ số.'
  },
  stages: [['research', 'Phân tích'], ['create', 'Phát hiện & email'], ['handoff', 'Đề xuất & bàn giao']],
  assistant: {
    research: {
      title: 'Phân tích',
      guided: [
        'Chia tỷ lệ 20% theo bộ phận: nhóm nào kéo con số lên?',
        'Trong nhóm đó, người nghỉ vào lúc nào và vì sao?',
        'So chi phí của vấn đề với chi phí của giải pháp.'
      ],
      sample: 'Ghi chú mẫu — Kho 86/240 = 36%, cửa hàng 11%, văn phòng 8%. Ở kho, 61/86 (71%) nghỉ trong 90 ngày đầu. Lý do: lịch ca đổi sát ngày 58%, lương 19%; lương kho ngang thị trường; đổi ca dưới 3 ngày 9 lần/tháng. Thay 1 người ~9 triệu, 86 người ~774 triệu/năm; tăng 10% cả công ty ~11,8 tỷ/năm.',
      self: [
        'Con số trung bình có che giấu nhóm nào không?',
        'Nguyên nhân có phải là lương không?',
        'Giải pháp có đắt hơn vấn đề không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và so sánh, ví dụ "Kho 36%, gấp 3 lần cửa hàng".',
        'Tăng lương cả công ty tốn ~11,8 tỷ trong khi lương chỉ là lý do của 19% người nghỉ.',
        'Chọn người theo tình trạng con cái là phân biệt đối xử, trái quy định.'
      ],
      sample: 'Ví dụ cho phát hiện "lịch ca" — Số liệu: 58% người nghỉ ở kho nêu lý do lịch ca thay đổi sát ngày, chỉ 19% nêu lương; kho đổi lịch dưới 3 ngày trước trung bình 9 lần mỗi tháng.',
      self: [
        'Phát hiện có số và so sánh không?',
        'Có chỉ ra nguyên nhân không?',
        'Có tuân thủ quy định dùng dữ liệu không?'
      ]
    },
    post: {
      title: 'Viết email Giám đốc Vận hành',
      guided: [
        'Gửi anh Tuấn, đồng gửi chị Hạnh. Câu đầu: kết luận và quyết định anh cần đưa ra.',
        'Nêu số liệu, nguyên nhân, chi phí, đề xuất thử nghiệm.',
        'Chỉ đính kèm bảng tổng hợp không có tên.'
      ],
      sample: 'Tiêu đề: Nghỉ việc tập trung ở kho, nguyên nhân chính là lịch ca đổi sát ngày. Nội dung: Anh Tuấn ơi, em đề xuất anh duyệt thử chốt lịch ca trước 2 tuần ở 1 kho trong 8 tuần, quyết định tại họp thứ Sáu. Tỷ lệ nghỉ chung 20% nhưng kho 36% (86/240), cửa hàng 11%, văn phòng 8%. 71% người nghỉ ở kho nghỉ trong 90 ngày đầu; 58% nêu lịch ca đổi sát ngày, chỉ 19% nêu lương. Nghỉ việc ở kho tốn khoảng 774 triệu/năm, trong khi tăng lương 10% cả công ty tốn khoảng 11,8 tỷ. Em gửi kèm bảng tổng hợp theo nhóm.',
      self: [
        'Anh Tuấn đọc câu đầu có biết phải quyết gì không?',
        'Chi phí có so sánh không?',
        'Có lộ dữ liệu cá nhân không?'
      ]
    },
    plan: {
      title: 'Đề xuất và chỉ số',
      guided: [
        'Đề xuất tốt nhắm đúng nguyên nhân và đo được kết quả: thử ở 1 kho rồi so sánh.',
        'Tăng lương cả công ty và lọc ứng viên theo con cái đều không phù hợp.',
        'Chỉ số tốt đo nghỉ việc ở kho và nguyên nhân gốc.'
      ],
      sample: 'Đề xuất: thử chốt lịch ca trước 2 tuần ở 1 kho trong 8 tuần; kèm cặp 30 ngày đầu; phỏng vấn mọi người nghỉ. Chỉ số: tỷ lệ nghỉ trong 90 ngày đầu ở kho (71% xuống 50%) và số lần đổi ca dưới 3 ngày (9 xuống 2 mỗi tháng).',
      self: [
        'Đề xuất có nhắm đúng nguyên nhân không?',
        'Có so sánh được với nhóm không thử không?',
        'Chỉ số có đo kết quả không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: nghỉ ở đâu, vì sao, làm gì.',
        'Trả lời 2 ý kiến bằng số liệu và quy định.',
        'Nêu chỉ số.'
      ],
      sample: 'Tỷ lệ 20% chủ yếu do kho: 36% (86/240), gấp 3 lần cửa hàng. 71% người nghỉ ở kho nghỉ trong 90 ngày đầu, 58% vì lịch ca đổi sát ngày, chỉ 19% vì lương; lương kho ngang thị trường. Tăng 10% cả công ty tốn ~11,8 tỷ/năm, gấp khoảng 15 lần chi phí nghỉ việc ở kho (~774 triệu), và không chạm vào nguyên nhân chính. Lọc ứng viên theo con cái là phân biệt đối xử, trái quy định. Em đề xuất thử chốt lịch ca trước 2 tuần ở 1 kho trong 8 tuần, kèm cặp người mới. Em theo dõi tỷ lệ nghỉ 90 ngày đầu và số lần đổi ca sát ngày.',
      self: [
        'Bạn có nêu phát hiện bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Đề xuất có đo được không?'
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
        'Nếu là nhân viên kho mới, điều gì giữ bạn ở lại?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('raiseall')) notes.push('Tăng 10% cả công ty tốn ~11,8 tỷ/năm, trong khi lương là lý do của 19% người nghỉ ở kho.');
    if (has('average')) notes.push('Tỷ lệ chung 20% che mất kho 36%.');
    if (has('family')) notes.push('Không dùng tình trạng con cái để chọn người khi tuyển dụng.');
    if (has('namelist')) notes.push('Điểm dự đoán không dùng để ra quyết định về từng người.');
    if (!has('warehouse')) notes.push('Kiểm tra lại số liệu theo bộ phận: kho 36%, cửa hàng 11%, văn phòng 8%.');
    if (p.post.channel === 'allstaff') notes.push('Phân tích nghỉ việc không gửi toàn công ty.');
    if (p.post.channel === 'leads') notes.push('Không gửi danh sách nguy cơ nghỉ cho tổ trưởng.');
    if (p.post.channel === 'agency') notes.push('Công ty tuyển dụng không phải người ra quyết định.');
    if (p.post.quote === 'risklist') notes.push('Danh sách kèm tên trái quy định báo cáo theo nhóm.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/36%|kho/.test(text)) notes.push('Email chưa chỉ ra nhóm nghỉ việc nhiều nhất.');
    if (!/ca|lịch/.test(text)) notes.push('Email chưa nêu nguyên nhân chính.');
    if (p.plan.channels.includes('raise10')) notes.push('Tăng lương cả công ty đắt và không nhắm đúng nguyên nhân.');
    if (p.plan.channels.includes('hirefilter')) notes.push('Lọc ứng viên theo con cái là phân biệt đối xử.');
    if (p.plan.kpis.every(k => ['dashboards', 'surveys'].includes(k))) notes.push('Số báo cáo và số khảo sát không đo được nghỉ việc có giảm không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích 124 trường hợp nghỉ việc của 620 nhân viên: chỉ ra kho 36% (gấp 3 lần cửa hàng), 71% nghỉ trong 90 ngày đầu, nguyên nhân chính là lịch ca; đề xuất thử nghiệm thay cho tăng lương cả công ty ~11,8 tỷ (dự án mô phỏng VAOVIEC.).'
};
