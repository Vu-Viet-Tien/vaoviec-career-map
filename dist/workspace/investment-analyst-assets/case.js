// MISSION_081 · Investment Analyst tại NOVA Capital.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Quỹ, doanh nghiệp, giá cổ phiếu và số liệu trong case đều là giả lập, không phải khuyến nghị đầu tư.
const CASE = {
  id: 'MISSION_081',
  role: 'Investment Analyst',
  roleVi: 'Chuyên viên Phân tích đầu tư',
  company: 'NOVA Capital',
  manager: 'Anh Long · Trưởng phòng Phân tích',
  managerShort: 'anh Long',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'thesis',
    slug: 'investment-analyst',
    storageKey: 'vaoviec-workspace-mission-081-v1',
    caseName: 'NOVA Capital · Doanh nghiệp bán lẻ "tăng trưởng 30%" có đáng mua?',
    topic: 'phân tích đầu tư',
    tabs: { brief: 'Yêu cầu từ anh Long', data: 'Kết quả kinh doanh, định giá & quy định', evp: 'Phát hiện chính', post: 'Email Giám đốc Đầu tư', plan: 'Khuyến nghị & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả kinh doanh, dòng tiền, định giá và quy định của quỹ. Phân tích đầu tư tốt nhìn sau con số tăng trưởng, so lợi nhuận với dòng tiền, so giá với giá trị, và không dùng thông tin nội bộ chưa công bố.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất cho Uỷ ban đầu tư và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Doanh thu cửa hàng hiện hữu giảm 4%, tăng trưởng 30% đến từ 40 cửa hàng mới…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Phân tích, NOVA Capital', quoteSource: 'files', lead: 'Viết email gửi anh Sơn, Giám đốc Đầu tư, trước họp Uỷ ban đầu tư. Câu đầu nêu khuyến nghị và quyết định anh cần đưa ra.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Sao Mai: chưa mua ở 52.000đ, giá trị cơ sở khoảng 41.000đ', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Khuyến nghị, lý do bằng số, rủi ro, việc cần làm tiếp, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Khuyến nghị', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc trong khuyến nghị và đúng 2 chỉ số đánh giá chất lượng phân tích.', channelLegend: 'Khuyến nghị', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: sai lệch dự báo lợi nhuận dưới 10%', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Capital là quỹ đầu tư giả lập. Bán lẻ Sao Mai (doanh nghiệp giả lập) công bố doanh thu năm tăng 30%.',
    'Cổ phiếu Sao Mai đang ở 52.000đ. Có tin đồn sắp có nhà đầu tư chiến lược.',
    'Bạn là chuyên viên phân tích mới. Anh Long giao bạn đánh giá trước họp Uỷ ban đầu tư.'
  ],
  roleIntro: [
    'Chuyên viên Phân tích đầu tư đọc báo cáo tài chính, gặp doanh nghiệp, xây mô hình định giá, và viết khuyến nghị cho người ra quyết định đầu tư.',
    'Khi doanh nghiệp báo tăng trưởng cao và có tin đồn, phản xạ là "mua trước kẻo lỡ". Nghề này tìm nguồn của tăng trưởng, kiểm tra dòng tiền, so giá với giá trị, và tuân thủ quy định về thông tin nội bộ.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho Giám đốc Đầu tư, chọn khuyến nghị và 2 chỉ số, rồi trả lời anh Long. Đây là mô phỏng nghề, không phải khuyến nghị đầu tư.'
  ],
  brief: {
    from: 'Anh Long',
    subject: 'Đánh giá Sao Mai',
    body: [
      'Chào em,',
      'Em giúp anh: (1) chọn 3 phát hiện, có số; (2) viết email cho anh Sơn; (3) chọn khuyến nghị và 2 chỉ số.',
      'Lưu ý: có bạn muốn "mua ngay vì tin đồn nhà đầu tư chiến lược". Có bạn nói "tăng 30% là đủ đẹp rồi".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'results',
      title: 'Kết quả kinh doanh năm',
      meta: 'Báo cáo tài chính Sao Mai',
      head: ['Chỉ tiêu', 'Năm nay', 'Năm trước'],
      rows: [
        ['Doanh thu', '+30%', ''],
        ['Số cửa hàng', '160 (mở mới 40)', '120'],
        ['Doanh thu cửa hàng hiện hữu', '−4%', ''],
        ['Biên lợi nhuận gộp', '21%', '24%'],
        ['Lợi nhuận sau thuế', '85 tỷ', ''],
        ['Dòng tiền từ kinh doanh', '−120 tỷ', ''],
        ['Tồn kho', '+70%', '']
      ]
    },
    {
      id: 'valuation',
      title: 'Định giá',
      meta: 'Mô hình của bạn',
      facts: [
        'Giá thị trường 52.000đ, tương đương 22 lần lợi nhuận; trung bình ngành bán lẻ 15 lần.',
        'Giá trị kịch bản cơ sở khoảng 41.000đ; kịch bản tốt 55.000đ (nếu cửa hàng hiện hữu tăng lại 5%); kịch bản xấu 30.000đ.'
      ]
    },
    {
      id: 'rumor',
      title: 'Tin đồn và tin nhắn',
      meta: 'Ghi chú của bạn',
      facts: [
        'Tin đồn nhà đầu tư chiến lược xuất hiện trên một nhóm chat, công ty chưa công bố.',
        'Một đồng nghiệp nhận tin nhắn từ người quen làm ở Sao Mai: "tuần sau công bố nhà đầu tư chiến lược".'
      ]
    },
    {
      id: 'rules',
      title: 'Quy định và thời gian',
      meta: 'Quy định giả lập của quỹ',
      facts: [
        'Cấm giao dịch dựa trên thông tin nội bộ chưa công bố; nhận được phải báo bộ phận Tuân thủ.',
        'Khuyến nghị phải dựa trên phân tích có lưu hồ sơ.',
        'Nhận định nội bộ không chia sẻ ra ngoài.',
        'Hôm nay 20/10. Uỷ ban đầu tư họp 23/10.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Giám đốc Đầu tư', 'Không gửi'],
      quotes: [
        { id: 'model', name: 'Mô hình định giá và giả định 3 kịch bản', role: 'Hồ sơ phân tích', text: 'Dựa trên thông tin đã công bố.', consent: true },
        { id: 'tip', name: 'Ảnh chụp tin nhắn "thông tin nội bộ" từ người quen ở Sao Mai', role: 'Thông tin nội bộ chưa công bố', text: 'Không dùng; báo Tuân thủ.', consent: false }
      ],
      note: 'Không dùng thông tin nội bộ chưa công bố.'
    }
  ],
  pillars: [
    { id: 'sss', label: 'Tăng trưởng đến từ cửa hàng mới, cửa hàng cũ giảm', meta: '+40 cửa hàng; cửa hàng hiện hữu −4%' },
    { id: 'margin', label: 'Biên lợi nhuận gộp giảm', meta: '24% xuống 21%' },
    { id: 'cash', label: 'Lãi trên sổ nhưng dòng tiền âm', meta: 'Lợi nhuận 85 tỷ, dòng tiền −120 tỷ, tồn kho +70%' },
    { id: 'price', label: 'Giá đang cao hơn giá trị cơ sở', meta: '52.000đ so với ~41.000đ; 22 lần so với ngành 15' },
    { id: 'buyrumor', label: 'Mua ngay vì tin đồn nhà đầu tư chiến lược', meta: 'Kẻo lỡ' },
    { id: 'usetip', label: 'Dùng tin nhắn của người quen ở Sao Mai', meta: 'Thông tin sớm' },
    { id: 'headline', label: 'Tăng trưởng 30% là đủ đẹp', meta: 'Con số công ty công bố' },
    { id: 'copy', label: 'Chép khuyến nghị của công ty chứng khoán khác', meta: 'Nhanh' }
  ],
  postChannels: [
    ['son', 'Anh Sơn · Giám đốc Đầu tư, đồng gửi anh Long'],
    ['clients', 'Toàn bộ khách hàng của quỹ'],
    ['forum', 'Diễn đàn chứng khoán'],
    ['ir', 'Bộ phận quan hệ nhà đầu tư của Sao Mai, kèm nhận định nội bộ']
  ],
  planChannels: [
    ['notnow', 'Chưa mua ở 52.000đ; chỉ xem xét lại khi giá gần giá trị cơ sở hoặc cửa hàng hiện hữu tăng lại'],
    ['questions', 'Chuẩn bị câu hỏi cho buổi gặp công ty: cửa hàng hiện hữu, tồn kho, kế hoạch mở mới, dòng tiền'],
    ['compliance', 'Báo bộ phận Tuân thủ về tin nhắn nội bộ; không dùng trong phân tích'],
    ['buynow', 'Mua ngay trước khi có công bố'],
    ['usemsg', 'Dùng tin nhắn của người quen để quyết định']
  ],
  kpis: [
    ['forecast', 'Sai lệch giữa dự báo lợi nhuận và kết quả thực tế'],
    ['hitrate', 'Tỷ lệ khuyến nghị đúng hướng sau 12 tháng'],
    ['drawdown', 'Mức giảm lớn nhất của khoản đầu tư so với dự tính'],
    ['reports', 'Số báo cáo phát hành'],
    ['views', 'Lượt xem báo cáo']
  ],
  event: {
    id: 'E81-tin-noi-bo',
    at: '15:20',
    from: 'Anh Long',
    subject: 'Đồng nghiệp nhắn',
    body: [
      'Em ơi, một bạn trong phòng nhắn: "Người quen em ở Sao Mai nói tuần sau công bố nhà đầu tư chiến lược, mua trước đi."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời bạn ấy thế nào?',
    hint: 'Gợi ý: đây là thông tin nội bộ chưa công bố; không dùng để giao dịch hay phân tích; báo bộ phận Tuân thủ; khuyến nghị dựa trên phân tích đã lưu hồ sơ.',
    min: 60
  },
  handoff: {
    subject: 'Đánh giá Sao Mai',
    question: 'Sao Mai có đáng mua ở giá hiện tại không? Em trả lời thế nào với ý kiến "mua ngay theo tin đồn" và "tăng 30% là đủ đẹp"?',
    hint: 'Nêu phát hiện bằng số, định giá, rủi ro, quy định thông tin nội bộ, khuyến nghị, chỉ số.'
  },
  stages: [['research', 'Phân tích'], ['create', 'Phát hiện & email'], ['handoff', 'Khuyến nghị & bàn giao']],
  assistant: {
    research: {
      title: 'Phân tích doanh nghiệp',
      guided: [
        'Tăng trưởng 30% đến từ đâu?',
        'Lợi nhuận có đi kèm tiền mặt không?',
        'Giá hiện tại so với giá trị ước tính thế nào?'
      ],
      sample: 'Ghi chú mẫu — Doanh thu +30% nhờ mở 40 cửa hàng (120 lên 160); cửa hàng hiện hữu −4%. Biên gộp 24% xuống 21%. Lợi nhuận 85 tỷ nhưng dòng tiền kinh doanh −120 tỷ; tồn kho +70%. Giá 52.000đ, 22 lần lợi nhuận so với ngành 15; giá trị cơ sở ~41.000đ (tốt 55.000đ, xấu 30.000đ). Tin đồn chưa công bố; tin nhắn từ người trong công ty. Uỷ ban 23/10.',
      self: [
        'Nếu không mở thêm cửa hàng, doanh thu tăng hay giảm?',
        'Tiền mặt đi đâu?',
        'Thông tin nào được phép dùng?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và nhìn sau con số tiêu đề.',
        'Tăng 30% che việc cửa hàng hiện hữu giảm 4%.',
        'Tin nhắn từ người trong công ty là thông tin nội bộ; không được dùng.'
      ],
      sample: 'Ví dụ cho phát hiện "dòng tiền" — Số liệu: lợi nhuận sau thuế 85 tỷ nhưng dòng tiền từ kinh doanh âm 120 tỷ, chủ yếu do tồn kho tăng 70%.',
      self: [
        'Phát hiện có số không?',
        'Có nhìn sau con số công ty công bố không?',
        'Có dựa trên thông tin đã công bố không?'
      ]
    },
    post: {
      title: 'Viết email Giám đốc Đầu tư',
      guided: [
        'Gửi anh Sơn, đồng gửi anh Long. Câu đầu: khuyến nghị và quyết định anh cần đưa ra tại họp 23/10.',
        'Nêu nguồn tăng trưởng, biên, dòng tiền, định giá và các kịch bản.',
        'Chỉ đính kèm mô hình định giá. Không gửi tin nhắn nội bộ.'
      ],
      sample: 'Tiêu đề: Sao Mai: chưa mua ở 52.000đ, giá trị cơ sở khoảng 41.000đ. Nội dung: Anh Sơn ơi, em khuyến nghị Uỷ ban ngày 23/10 chưa mua Sao Mai ở giá hiện tại. Doanh thu tăng 30% nhờ mở 40 cửa hàng, còn cửa hàng hiện hữu giảm 4%; biên gộp giảm từ 24% xuống 21%. Lợi nhuận 85 tỷ nhưng dòng tiền kinh doanh âm 120 tỷ vì tồn kho tăng 70%. Giá 52.000đ tương đương 22 lần lợi nhuận, ngành 15 lần; giá trị cơ sở khoảng 41.000đ, kịch bản tốt 55.000đ nếu cửa hàng hiện hữu tăng lại. Em gửi kèm mô hình 3 kịch bản.',
      self: [
        'Anh Sơn đọc câu đầu có biết khuyến nghị là gì không?',
        'Có kịch bản và rủi ro không?',
        'Có dùng thông tin nội bộ không?'
      ]
    },
    plan: {
      title: 'Khuyến nghị và chỉ số',
      guided: [
        'Khuyến nghị tốt nói rõ khi nào thì xem xét lại, và tuân thủ quy định thông tin.',
        'Mua theo tin đồn hoặc tin nội bộ là sai quy định và không có cơ sở.',
        'Chỉ số tốt đo chất lượng phân tích, không phải số báo cáo.'
      ],
      sample: 'Khuyến nghị: chưa mua ở 52.000đ; chuẩn bị câu hỏi về cửa hàng hiện hữu, tồn kho; báo Tuân thủ về tin nhắn. Chỉ số: sai lệch dự báo lợi nhuận (dưới 10%) và tỷ lệ khuyến nghị đúng hướng sau 12 tháng.',
      self: [
        'Có điều kiện để xem xét lại không?',
        'Có tuân thủ quy định không?',
        'Chỉ số có đo chất lượng phân tích không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Long',
      guided: [
        'Trả lời thẳng: có nên mua không, vì sao.',
        'Trả lời 2 ý kiến bằng số liệu và quy định.',
        'Nêu chỉ số.'
      ],
      sample: 'Em khuyến nghị chưa mua ở 52.000đ. Tăng 30% là nhờ mở 40 cửa hàng, còn cửa hàng hiện hữu giảm 4% và biên gộp giảm từ 24% xuống 21%. Lợi nhuận 85 tỷ nhưng dòng tiền âm 120 tỷ vì tồn kho tăng 70%. Giá đang 22 lần lợi nhuận so với ngành 15, giá trị cơ sở khoảng 41.000đ. Mua theo tin đồn là đặt cược vào điều chưa công bố; còn tin nhắn từ người quen ở Sao Mai là thông tin nội bộ, em đề nghị báo Tuân thủ và không dùng. Em theo dõi sai lệch dự báo và tỷ lệ khuyến nghị đúng hướng.',
      self: [
        'Bạn có nêu phát hiện bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có tuân thủ quy định thông tin nội bộ không?'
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
        'Nếu tin đồn sai, khuyến nghị của bạn còn đứng vững không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('buyrumor')) notes.push('Tin đồn chưa công bố không phải cơ sở để mua; giá đã cao hơn giá trị cơ sở.');
    if (has('usetip')) notes.push('Tin nhắn từ người trong công ty là thông tin nội bộ chưa công bố; phải báo Tuân thủ.');
    if (has('headline')) notes.push('Tăng 30% nhờ mở cửa hàng mới; cửa hàng hiện hữu giảm 4%.');
    if (has('copy')) notes.push('Khuyến nghị phải dựa trên phân tích của chính quỹ có lưu hồ sơ.');
    if (!has('sss') && !has('cash')) notes.push('Kiểm tra lại: cửa hàng hiện hữu −4%, dòng tiền −120 tỷ.');
    if (p.post.channel === 'clients') notes.push('Nhận định nội bộ chưa qua Uỷ ban không gửi khách hàng.');
    if (p.post.channel === 'forum') notes.push('Không đăng nhận định nội bộ lên diễn đàn.');
    if (p.post.channel === 'ir') notes.push('Không gửi nhận định nội bộ cho doanh nghiệp.');
    if (p.post.quote === 'tip') notes.push('Không dùng và không chuyển tiếp thông tin nội bộ.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/23\/10|khuyến nghị|chưa mua/.test(text)) notes.push('Email chưa nêu rõ khuyến nghị.');
    if (!/dòng tiền|hiện hữu|41\.000|22 lần/.test(text)) notes.push('Email chưa nêu lý do bằng số.');
    if (p.plan.channels.includes('buynow')) notes.push('Mua trước khi có công bố, theo tin đồn, không có cơ sở phân tích.');
    if (p.plan.channels.includes('usemsg')) notes.push('Dùng thông tin nội bộ chưa công bố trái quy định.');
    if (p.plan.kpis.every(k => ['reports', 'views'].includes(k))) notes.push('Số báo cáo và lượt xem không đo được chất lượng phân tích.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích doanh nghiệp bán lẻ báo tăng trưởng 30%: chỉ ra cửa hàng hiện hữu giảm 4%, dòng tiền âm 120 tỷ dù lãi 85 tỷ, giá cao hơn giá trị cơ sở; khuyến nghị chưa mua và báo Tuân thủ về thông tin nội bộ (dự án mô phỏng VAOVIEC.).'
};
