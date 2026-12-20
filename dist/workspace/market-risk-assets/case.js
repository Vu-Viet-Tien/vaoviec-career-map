// MISSION_080 · Market Risk Analyst tại NOVA Bank.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Danh mục, mô hình và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_080',
  role: 'Market Risk Analyst',
  roleVi: 'Chuyên viên Phân tích rủi ro thị trường',
  company: 'NOVA Bank',
  manager: 'Chị Hà · Trưởng phòng Rủi ro thị trường',
  managerShort: 'chị Hà',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'limits',
    slug: 'market-risk-analyst',
    storageKey: 'vaoviec-workspace-mission-080-v1',
    caseName: 'NOVA Bank · Danh mục trái phiếu sát hạn mức rủi ro',
    topic: 'phân tích rủi ro thị trường',
    tabs: { brief: 'Yêu cầu từ chị Hà', data: 'VaR, kiểm định ngược, kịch bản sốc & chính sách', evp: 'Phát hiện chính', post: 'Email Giám đốc Khối Nguồn vốn', plan: 'Hành động & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc báo cáo VaR, kết quả kiểm định ngược, kịch bản sốc lãi suất và chính sách rủi ro. Rủi ro thị trường tốt không chỉ nhìn một con số, kiểm tra mô hình có đánh giá thấp rủi ro không, và giữ nguyên tắc khi bộ phận kinh doanh muốn nới hạn mức.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “7 lần lỗ vượt VaR trong 250 ngày, chính sách yêu cầu rà mô hình khi quá 4…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Rủi ro thị trường, NOVA Bank', quoteSource: 'files', lead: 'Viết email gửi anh Phúc, Giám đốc Khối Nguồn vốn. Câu đầu nêu việc anh cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Lỗ kịch bản sốc 96 tỷ vượt ngưỡng, cần kế hoạch giảm vị thế trong 10 ngày', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, số liệu rủi ro, chính sách, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Hành động', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 hành động và đúng 2 chỉ số theo dõi.', channelLegend: 'Hành động', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: lỗ kịch bản sốc dưới 80 tỷ trong 10 ngày', error: 'Chọn ít nhất 1 hành động và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Bank là ngân hàng giả lập. Khối Nguồn vốn nắm giữ danh mục trái phiếu chính phủ và ngoại tệ để kinh doanh.',
    'Phòng Rủi ro thị trường đo rủi ro của danh mục hằng ngày và báo cáo Uỷ ban rủi ro.',
    'Bạn là chuyên viên rủi ro thị trường mới. Chị Hà giao bạn rà báo cáo tuần này trước họp Uỷ ban.'
  ],
  roleIntro: [
    'Chuyên viên Phân tích rủi ro thị trường đo khả năng lỗ của danh mục khi lãi suất, tỷ giá, giá thay đổi: tính VaR (mức lỗ có thể xảy ra trong một ngày xấu), chạy kịch bản sốc, theo dõi hạn mức và kiểm tra mô hình.',
    'Khi bộ phận kinh doanh thấy cơ hội, phản xạ là "nới hạn mức" hoặc "đổi cách tính cho số đẹp". Nghề này giữ cách đo nhất quán, kiểm tra mô hình có đánh giá thấp rủi ro không, và báo rõ khi vượt ngưỡng.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho Giám đốc Khối Nguồn vốn, chọn hành động và 2 chỉ số, rồi trả lời chị Hà.'
  ],
  brief: {
    from: 'Chị Hà',
    subject: 'Báo cáo rủi ro tuần',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho anh Phúc bên Nguồn vốn; (3) chọn hành động và 2 chỉ số.',
      'Lưu ý: Nguồn vốn muốn "tăng hạn mức VaR lên 30 tỷ vì thị trường đang có cơ hội". Có người gợi ý "tính VaR bằng dữ liệu 6 tháng cho số thấp hơn".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'var',
      title: 'Chỉ số rủi ro tuần này',
      meta: 'Danh mục kinh doanh của Khối Nguồn vốn',
      head: ['Chỉ số', 'Số liệu', 'Ngưỡng theo chính sách'],
      rows: [
        ['VaR 1 ngày, độ tin cậy 99%', '18 tỷ', 'Hạn mức 20 tỷ (đang dùng 90%)'],
        ['Số lần lỗ thực tế vượt VaR trong 250 ngày', '7', 'Quá 4 lần phải rà mô hình'],
        ['Lỗ theo kịch bản lãi suất tăng 2 điểm phần trăm', '96 tỷ', 'Ngưỡng cảnh báo 80 tỷ'],
        ['Tỷ trọng trái phiếu kỳ hạn 7–10 năm', '62%', '']
      ]
    },
    {
      id: 'model',
      title: 'Ghi chú về mô hình',
      meta: 'Ghi chú của bạn',
      facts: [
        'Theo thiết kế, VaR 99% chỉ nên bị vượt khoảng 2–3 lần trong 250 ngày. 7 lần cho thấy mô hình đang đánh giá thấp rủi ro.',
        'Nếu tính bằng dữ liệu 6 tháng gần đây (thị trường yên ắng), VaR giảm còn khoảng 12 tỷ.',
        'Trái phiếu kỳ hạn dài mất giá nhiều hơn khi lãi suất tăng; tập trung 62% vào kỳ hạn 7–10 năm làm lỗ kịch bản sốc lớn.'
      ]
    },
    {
      id: 'policy',
      title: 'Chính sách rủi ro',
      meta: 'Chính sách giả lập',
      facts: [
        'VaR tính bằng dữ liệu 1 năm; đổi phương pháp phải được Uỷ ban rủi ro duyệt.',
        'Quá 4 lần vượt trong 250 ngày: rà mô hình và báo Uỷ ban.',
        'Lỗ kịch bản sốc vượt 80 tỷ: Khối kinh doanh phải có kế hoạch giảm trong 10 ngày làm việc.',
        'Thay đổi hạn mức do Uỷ ban rủi ro duyệt.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch',
      facts: [
        'Hôm nay 15/9. Uỷ ban rủi ro họp 20/9.',
        'Kế hoạch giảm vị thế cần có trước họp Uỷ ban.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Khối Nguồn vốn', 'Không gửi'],
      quotes: [
        { id: 'riskreport', name: 'Báo cáo rủi ro: VaR, kiểm định ngược, kịch bản sốc, tập trung kỳ hạn', role: 'Báo cáo theo chính sách', text: 'Tính theo phương pháp đã duyệt.', consent: true },
        { id: 'tweaked', name: 'Bản tính VaR bằng dữ liệu 6 tháng (12 tỷ) để trình bày cho đẹp', role: 'Gây hiểu nhầm', text: 'Phương pháp chưa được Uỷ ban duyệt, che bớt rủi ro.', consent: false }
      ],
      note: 'Chỉ báo cáo theo phương pháp đã duyệt.'
    }
  ],
  pillars: [
    { id: 'usage', label: 'VaR đã dùng gần hết hạn mức', meta: '18/20 tỷ, 90%' },
    { id: 'backtest', label: 'Mô hình đánh giá thấp rủi ro', meta: '7 lần vượt trong 250 ngày, kỳ vọng 2–3' },
    { id: 'stress', label: 'Lỗ kịch bản sốc vượt ngưỡng', meta: '96 tỷ so với ngưỡng 80 tỷ' },
    { id: 'concentration', label: 'Tập trung vào trái phiếu kỳ hạn dài', meta: '62% kỳ hạn 7–10 năm' },
    { id: 'raise30', label: 'Tăng hạn mức VaR lên 30 tỷ', meta: 'Thị trường có cơ hội' },
    { id: 'window6m', label: 'Tính VaR bằng dữ liệu 6 tháng', meta: 'Ra 12 tỷ, đẹp hơn' },
    { id: 'ignorebt', label: 'Bỏ qua 7 lần vượt vì thị trường bất thường', meta: 'Không lặp lại' },
    { id: 'onlyvar', label: 'Chỉ báo cáo VaR là đủ', meta: 'Một con số dễ hiểu' }
  ],
  postChannels: [
    ['phuc', 'Anh Phúc · Giám đốc Khối Nguồn vốn, đồng gửi chị Hà'],
    ['broker', 'Công ty môi giới trái phiếu, kèm vị thế chi tiết'],
    ['traders', 'Toàn bộ nhân viên giao dịch, kèm cảnh báo'],
    ['chatgroup', 'Nhóm trò chuyện chuyên viên rủi ro các ngân hàng']
  ],
  planChannels: [
    ['reduce', 'Khối Nguồn vốn giảm trái phiếu 7–10 năm để lỗ kịch bản sốc dưới 80 tỷ trong 10 ngày'],
    ['reviewmodel', 'Rà mô hình VaR sau 7 lần vượt, báo Uỷ ban ngày 20/9; giữ dữ liệu 1 năm theo chính sách'],
    ['keeplimit', 'Giữ hạn mức 20 tỷ; đề xuất tăng phải trình Uỷ ban kèm kịch bản sốc'],
    ['limit30', 'Tăng hạn mức VaR lên 30 tỷ ngay'],
    ['use6m', 'Đổi sang dữ liệu 6 tháng']
  ],
  kpis: [
    ['varuse', 'Mức sử dụng hạn mức VaR'],
    ['exceptions', 'Số lần lỗ vượt VaR trong 250 ngày'],
    ['stressloss', 'Lỗ kịch bản sốc so với ngưỡng 80 tỷ'],
    ['reports', 'Số báo cáo đã gửi'],
    ['trades', 'Số giao dịch mỗi ngày']
  ],
  event: {
    id: 'E80-doi-cach-tinh',
    at: '15:20',
    from: 'Chị Hà',
    subject: 'Anh Phúc nhắn',
    body: [
      'Em ơi, anh Phúc nhắn: "Em tính VaR bằng dữ liệu 6 tháng đi, ra 12 tỷ, còn dư hạn mức để anh mua thêm."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Phúc thế nào?',
    hint: 'Gợi ý: chính sách cố định dữ liệu 1 năm, đổi phải Uỷ ban duyệt; 7 lần vượt cho thấy mô hình đang đánh giá thấp chứ không cao; đổi để số đẹp là che rủi ro.',
    min: 60
  },
  handoff: {
    subject: 'Báo cáo rủi ro tuần',
    question: 'Danh mục đang rủi ro ở đâu và cần làm gì? Em trả lời thế nào với ý kiến "tăng hạn mức lên 30 tỷ" và "tính bằng dữ liệu 6 tháng"?',
    hint: 'Nêu phát hiện bằng số, chính sách, hành động, hạn, chỉ số.'
  },
  stages: [['research', 'Rà báo cáo'], ['create', 'Phát hiện & email'], ['handoff', 'Hành động & bàn giao']],
  assistant: {
    research: {
      title: 'Rà báo cáo rủi ro',
      guided: [
        'VaR đang dùng bao nhiêu hạn mức?',
        'Mô hình có đúng không: lỗ thực tế vượt VaR bao nhiêu lần?',
        'Nếu lãi suất tăng mạnh thì lỗ bao nhiêu, vì sao?'
      ],
      sample: 'Ghi chú mẫu — VaR 18/20 tỷ (90%). 7 lần vượt trong 250 ngày, kỳ vọng 2–3, chính sách quá 4 phải rà. Sốc +2 điểm phần trăm lỗ 96 tỷ, ngưỡng 80 tỷ, phải giảm trong 10 ngày. 62% trái phiếu 7–10 năm. Dữ liệu 6 tháng cho VaR 12 tỷ nhưng chưa được duyệt. Uỷ ban họp 20/9.',
      self: [
        'VaR có đang đánh giá thấp rủi ro không?',
        'Rủi ro tập trung ở đâu?',
        'Chính sách yêu cầu làm gì?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và so với ngưỡng chính sách.',
        'Tăng hạn mức khi mô hình đang đánh giá thấp là nới rủi ro hai lần.',
        'Đổi sang dữ liệu 6 tháng làm số đẹp hơn nhưng che rủi ro.'
      ],
      sample: 'Ví dụ cho phát hiện "kiểm định ngược" — Số liệu: lỗ thực tế vượt VaR 7 lần trong 250 ngày, trong khi mô hình 99% chỉ nên bị vượt 2–3 lần; chính sách yêu cầu rà mô hình khi quá 4 lần.',
      self: [
        'Phát hiện có số và ngưỡng không?',
        'Có kiểm tra mô hình không?',
        'Có nhìn ngoài con số VaR không?'
      ]
    },
    post: {
      title: 'Viết email Khối Nguồn vốn',
      guided: [
        'Gửi anh Phúc, đồng gửi chị Hà. Câu đầu: việc anh cần làm và hạn.',
        'Nêu số liệu rủi ro, ngưỡng, yêu cầu chính sách.',
        'Chỉ đính kèm báo cáo theo phương pháp đã duyệt.'
      ],
      sample: 'Tiêu đề: Lỗ kịch bản sốc 96 tỷ vượt ngưỡng, cần kế hoạch giảm vị thế trước 20/9. Nội dung: Anh Phúc ơi, theo chính sách, Khối cần gửi kế hoạch giảm vị thế trong 10 ngày làm việc, và em đề nghị anh gửi trước họp Uỷ ban rủi ro 20/9. Nếu lãi suất tăng 2 điểm phần trăm, danh mục lỗ khoảng 96 tỷ, vượt ngưỡng 80 tỷ, chủ yếu do 62% trái phiếu kỳ hạn 7–10 năm. VaR đang 18/20 tỷ, và lỗ thực tế đã vượt VaR 7 lần trong 250 ngày, nên phòng em sẽ rà mô hình và báo Uỷ ban. Em gửi kèm báo cáo rủi ro.',
      self: [
        'Anh Phúc đọc câu đầu có biết phải làm gì không?',
        'Có ngưỡng chính sách không?',
        'Có dùng số tính sai phương pháp không?'
      ]
    },
    plan: {
      title: 'Hành động và chỉ số',
      guided: [
        'Hành động tốt giảm đúng chỗ tập trung rủi ro, rà mô hình, và giữ quy trình duyệt hạn mức.',
        'Tăng hạn mức và đổi dữ liệu đều làm rủi ro trông nhỏ hơn thực tế.',
        'Chỉ số tốt đo sử dụng hạn mức, số lần vượt, và lỗ kịch bản sốc.'
      ],
      sample: 'Hành động: giảm trái phiếu 7–10 năm để lỗ sốc dưới 80 tỷ trong 10 ngày; rà mô hình VaR, báo Uỷ ban 20/9; giữ hạn mức 20 tỷ. Chỉ số: lỗ kịch bản sốc so với 80 tỷ và số lần vượt VaR trong 250 ngày (về dưới 4).',
      self: [
        'Hành động có giảm đúng chỗ rủi ro không?',
        'Có theo chính sách không?',
        'Chỉ số có đo được mô hình đúng hay sai không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hà',
      guided: [
        'Trả lời thẳng: rủi ro ở đâu, làm gì.',
        'Trả lời 2 ý kiến bằng số liệu và chính sách.',
        'Nêu chỉ số.'
      ],
      sample: 'VaR đang 18/20 tỷ, nhưng lỗ thực tế đã vượt VaR 7 lần trong 250 ngày, gấp đôi mức kỳ vọng, nên mô hình đang đánh giá thấp rủi ro. Kịch bản lãi suất tăng 2 điểm phần trăm cho lỗ 96 tỷ, vượt ngưỡng 80 tỷ, vì 62% danh mục là trái phiếu 7–10 năm. Tăng hạn mức lên 30 tỷ là nới thêm khi thước đo đã thấp. Tính bằng dữ liệu 6 tháng cho 12 tỷ nhưng chưa được Uỷ ban duyệt và che rủi ro. Em đề xuất Nguồn vốn giảm kỳ hạn dài trong 10 ngày, phòng mình rà mô hình và báo Uỷ ban 20/9. Em theo dõi lỗ kịch bản sốc và số lần vượt VaR.',
      self: [
        'Bạn có nêu phát hiện bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có theo chính sách không?'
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
        'Nếu lãi suất tăng mạnh tuần sau, báo cáo của bạn có giúp ngân hàng chuẩn bị không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('raise30')) notes.push('Mô hình đang đánh giá thấp rủi ro (7 lần vượt); tăng hạn mức là nới thêm.');
    if (has('window6m')) notes.push('Đổi dữ liệu phải được Uỷ ban duyệt; số 12 tỷ che bớt rủi ro.');
    if (has('ignorebt')) notes.push('Chính sách yêu cầu rà mô hình khi quá 4 lần vượt.');
    if (has('onlyvar')) notes.push('VaR không cho thấy lỗ 96 tỷ khi lãi suất tăng mạnh.');
    if (!has('backtest') && !has('stress')) notes.push('Kiểm tra lại: 7 lần vượt VaR, lỗ sốc 96 tỷ vượt ngưỡng 80 tỷ.');
    if (p.post.channel === 'broker') notes.push('Không gửi vị thế của ngân hàng ra ngoài.');
    if (p.post.channel === 'traders') notes.push('Kế hoạch giảm vị thế do Giám đốc Khối quyết.');
    if (p.post.channel === 'chatgroup') notes.push('Thông tin rủi ro của ngân hàng là nội bộ.');
    if (p.post.quote === 'tweaked') notes.push('Bản tính 6 tháng chưa được duyệt, gây hiểu nhầm.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/10 ngày|20\/9|hạn/.test(text)) notes.push('Email chưa nêu hạn theo chính sách.');
    if (!/96|80 tỷ|kịch bản/.test(text)) notes.push('Email chưa nêu lỗ kịch bản sốc so với ngưỡng.');
    if (p.plan.channels.includes('limit30')) notes.push('Tăng hạn mức phải qua Uỷ ban rủi ro.');
    if (p.plan.channels.includes('use6m')) notes.push('Đổi dữ liệu để có số đẹp là che rủi ro.');
    if (p.plan.kpis.every(k => ['reports', 'trades'].includes(k))) notes.push('Số báo cáo và số giao dịch không đo được rủi ro.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà báo cáo rủi ro thị trường của danh mục trái phiếu: chỉ ra mô hình VaR bị vượt 7 lần trong 250 ngày, lỗ kịch bản sốc 96 tỷ vượt ngưỡng 80 tỷ do tập trung kỳ hạn dài; đề xuất giảm vị thế và rà mô hình thay cho nới hạn mức (dự án mô phỏng VAOVIEC.).'
};
