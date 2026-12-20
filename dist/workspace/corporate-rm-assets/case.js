// MISSION_079 · Corporate Relationship Manager tại NOVA Bank.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Doanh nghiệp, hồ sơ tín dụng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_079',
  role: 'Corporate Relationship Manager',
  roleVi: 'Chuyên viên Quan hệ khách hàng doanh nghiệp',
  company: 'NOVA Bank',
  manager: 'Anh Thắng · Giám đốc Khối Khách hàng doanh nghiệp',
  managerShort: 'anh Thắng',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'facility',
    slug: 'corporate-relationship-manager',
    storageKey: 'vaoviec-workspace-mission-079-v1',
    caseName: 'NOVA Bank · Doanh nghiệp gỗ xin tăng hạn mức từ 20 lên 35 tỷ',
    topic: 'quan hệ khách hàng doanh nghiệp',
    tabs: { brief: 'Yêu cầu từ anh Thắng', data: 'Hồ sơ khách, tài sản đảm bảo & chính sách', evp: 'Phát hiện chính', post: 'Email khách hàng', plan: 'Cấu trúc đề xuất & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc hồ sơ tài chính, tài sản đảm bảo, đơn hàng mới và chính sách tín dụng. Quan hệ khách hàng doanh nghiệp tốt hiểu nhu cầu thật của khách, tìm cấu trúc vay phù hợp rủi ro, và không hứa điều chỉ Hội đồng tín dụng được quyết.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất về hồ sơ vay và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Tài sản đảm bảo 30 tỷ, cho vay tối đa 70% là 21 tỷ…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Khối Khách hàng doanh nghiệp, NOVA Bank', quoteSource: 'files', lead: 'Viết email gửi anh Quân, Giám đốc Tài chính Gỗ An Phát. Câu đầu nêu việc anh cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề xuất tài trợ theo đơn hàng có L/C, cần bổ sung hồ sơ trước 12/6', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, hướng đề xuất, hồ sơ cần bổ sung, hạn, quy trình…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Cấu trúc đề xuất', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc trong cấu trúc đề xuất và đúng 2 chỉ số theo dõi.', channelLegend: 'Cấu trúc đề xuất', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: quyết định trong 10 ngày từ khi đủ hồ sơ', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Bank là ngân hàng giả lập. Gỗ An Phát (doanh nghiệp giả lập) là khách hàng 8 năm, doanh thu 180 tỷ, đang vay vốn lưu động 20 tỷ.',
    'An Phát vừa nhận đơn xuất khẩu 60 tỷ và xin tăng hạn mức lên 35 tỷ để nhập gỗ trước 1/7.',
    'Bạn là chuyên viên quan hệ khách hàng doanh nghiệp mới. Anh Thắng giao bạn rà hồ sơ và đề xuất hướng xử lý.'
  ],
  roleIntro: [
    'Chuyên viên Quan hệ khách hàng doanh nghiệp (Corporate RM) chăm sóc doanh nghiệp vay vốn và dùng dịch vụ ngân hàng: hiểu hoạt động kinh doanh, đề xuất khoản vay, phối hợp thẩm định, bán thêm dịch vụ phù hợp.',
    'Khi khách lâu năm xin vay gấp, phản xạ là "duyệt nhanh cho giữ khách". Nghề này tìm cấu trúc vay khớp với dòng tiền thật của khách và giữ rủi ro trong chính sách.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho khách, chọn cấu trúc đề xuất và 2 chỉ số, rồi trả lời anh Thắng.'
  ],
  brief: {
    from: 'Anh Thắng',
    subject: 'An Phát xin tăng hạn mức',
    body: [
      'Chào em,',
      'Em giúp anh: (1) chọn 3 phát hiện, có số; (2) viết email cho anh Quân bên An Phát; (3) chọn cấu trúc đề xuất và 2 chỉ số.',
      'Lưu ý: có bạn nói "khách 8 năm rồi, đề xuất duyệt luôn 35 tỷ". Có bạn muốn "hứa với khách là chắc chắn được để giữ chân".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'financials',
      title: 'Tình hình tài chính An Phát',
      meta: 'Báo cáo năm gần nhất',
      head: ['Chỉ tiêu', 'Số liệu', 'Chính sách'],
      rows: [
        ['Doanh thu', '180 tỷ', ''],
        ['Nợ vay / vốn chủ sở hữu', '2,8 lần', 'Tối đa 3 lần'],
        ['Phải thu quá hạn trên 90 ngày', '28% tổng phải thu, một khách nợ 9 tỷ', ''],
        ['Tài sản đảm bảo (nhà xưởng)', 'Định giá 30 tỷ', 'Cho vay tối đa 70% = 21 tỷ']
      ]
    },
    {
      id: 'order',
      title: 'Đơn hàng mới',
      meta: 'Hồ sơ khách gửi',
      facts: [
        'Đơn xuất khẩu 60 tỷ, giao 3 lô trong 5 tháng.',
        'Nhà nhập khẩu thanh toán bằng thư tín dụng (L/C) do ngân hàng của họ phát hành.',
        'Khách chưa gửi bản L/C chính thức.'
      ]
    },
    {
      id: 'policy',
      title: 'Chính sách tín dụng',
      meta: 'Chính sách giả lập',
      facts: [
        'Hạn mức chung vượt 70% tài sản đảm bảo phải có thêm tài sản đảm bảo hoặc nguồn trả nợ riêng.',
        'Tài trợ theo đơn hàng có L/C: giải ngân theo từng lô, thu nợ trực tiếp từ tiền L/C; rủi ro thấp hơn hạn mức chung.',
        'Quyết định cấp tín dụng thuộc Hội đồng tín dụng; chuyên viên không được cam kết với khách.',
        'Thông tin xếp hạng tín dụng nội bộ không chia sẻ cho khách.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch',
      facts: [
        'Hôm nay 5/6. Khách cần vốn trước 1/7 để nhập gỗ.',
        'Nếu đủ hồ sơ trước 12/6, thẩm định và Hội đồng tín dụng kịp họp 24/6.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi khách hàng', 'Không gửi'],
      quotes: [
        { id: 'checklist', name: 'Danh sách hồ sơ cần bổ sung và hướng cấu trúc đề xuất', role: 'Tài liệu gửi khách', text: 'Không có ghi chú thẩm định nội bộ.', consent: true },
        { id: 'rating', name: 'Kết quả xếp hạng tín dụng nội bộ và ghi chú thẩm định', role: 'Tài liệu nội bộ', text: 'Không chia sẻ cho khách.', consent: false }
      ],
      note: 'Không chia sẻ tài liệu thẩm định nội bộ.'
    }
  ],
  pillars: [
    { id: 'collateral', label: 'Tài sản đảm bảo không đủ cho 35 tỷ hạn mức chung', meta: '30 tỷ × 70% = 21 tỷ' },
    { id: 'aging', label: 'Phải thu quá hạn cao', meta: '28% quá 90 ngày, một khách nợ 9 tỷ' },
    { id: 'leverage', label: 'Đòn bẩy sát trần', meta: 'Nợ/vốn 2,8 lần, trần 3' },
    { id: 'lc', label: 'Đơn hàng có L/C, có thể tài trợ theo lô', meta: '60 tỷ, 3 lô, thu nợ từ tiền L/C' },
    { id: 'approve35', label: 'Đề xuất duyệt luôn 35 tỷ', meta: 'Khách 8 năm' },
    { id: 'promise', label: 'Hứa với khách chắc chắn được duyệt', meta: 'Giữ chân khách' },
    { id: 'ignoreaging', label: 'Bỏ qua phải thu quá hạn', meta: 'Đơn hàng mới tốt' },
    { id: 'refuse', label: 'Từ chối vì vượt tài sản đảm bảo', meta: 'An toàn' }
  ],
  postChannels: [
    ['quan', 'Anh Quân · Giám đốc Tài chính Gỗ An Phát, đồng gửi anh Thắng'],
    ['buyer', 'Nhà nhập khẩu, hỏi về khả năng trả nợ của An Phát'],
    ['otherbank', 'Ngân hàng khác đang cho An Phát vay'],
    ['branch', 'Toàn chi nhánh']
  ],
  planChannels: [
    ['lcfinance', 'Đề xuất tài trợ theo đơn hàng có L/C: giải ngân theo lô, thu nợ từ tiền L/C; giữ hạn mức chung 20 tỷ'],
    ['docs', 'Xin bản L/C, kế hoạch thu khoản 9 tỷ quá hạn, báo cáo tài chính quý gần nhất trước 12/6'],
    ['fxservice', 'Giới thiệu tài khoản thu ngoại tệ và công cụ phòng ngừa tỷ giá cho đơn xuất khẩu'],
    ['full35', 'Đề xuất hạn mức chung 35 tỷ'],
    ['promiseok', 'Báo khách hồ sơ chắc chắn được duyệt']
  ],
  kpis: [
    ['npl', 'Tỷ lệ nợ quá hạn của danh mục khách hàng'],
    ['tat', 'Số ngày từ khi đủ hồ sơ tới quyết định'],
    ['fee', 'Doanh thu dịch vụ từ khách (thanh toán quốc tế, tỷ giá)'],
    ['visits', 'Số lần gặp khách'],
    ['limits', 'Tổng hạn mức đã cấp']
  ],
  event: {
    id: 'E79-doa-chuyen',
    at: '15:20',
    from: 'Anh Thắng',
    subject: 'Anh Quân gọi',
    body: [
      'Em ơi, anh Quân gọi: "Anh làm với ngân hàng 8 năm rồi, duyệt nhanh 35 tỷ đi, không thì anh qua ngân hàng khác."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Quân thế nào?',
    hint: 'Gợi ý: cảm ơn sự gắn bó; giải thích tài trợ theo L/C có thể nhanh hơn vì rủi ro thấp; nêu hồ sơ và hạn 12/6 để kịp Hội đồng 24/6; không hứa kết quả.',
    min: 60
  },
  handoff: {
    subject: 'An Phát xin tăng hạn mức',
    question: 'Nên đề xuất gì cho An Phát? Em trả lời thế nào với ý kiến "duyệt luôn 35 tỷ" và "hứa chắc chắn được"?',
    hint: 'Nêu phát hiện bằng số, chính sách, cấu trúc, hồ sơ, hạn, chỉ số.'
  },
  stages: [['research', 'Rà hồ sơ'], ['create', 'Phát hiện & email'], ['handoff', 'Cấu trúc & bàn giao']],
  assistant: {
    research: {
      title: 'Rà hồ sơ',
      guided: [
        'Tài sản đảm bảo cho vay tối đa được bao nhiêu?',
        'Có dấu hiệu nào về dòng tiền của khách cần hỏi thêm?',
        'Đơn hàng mới có nguồn trả nợ riêng không?'
      ],
      sample: 'Ghi chú mẫu — Doanh thu 180 tỷ; đang vay 20 tỷ, xin 35 tỷ. Tài sản 30 tỷ × 70% = 21 tỷ. Nợ/vốn 2,8 (trần 3). 28% phải thu quá 90 ngày, một khách 9 tỷ. Đơn 60 tỷ, 3 lô, L/C nhưng chưa có bản chính thức. Tài trợ theo L/C: giải ngân theo lô, thu từ L/C. Hồ sơ trước 12/6, Hội đồng 24/6, vốn trước 1/7.',
      self: [
        'Hạn mức chung 35 tỷ có trong chính sách không?',
        'Khoản 9 tỷ quá hạn nói gì về dòng tiền?',
        'Có cách nào đáp ứng nhu cầu mà rủi ro thấp hơn không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và so với chính sách.',
        'Duyệt luôn 35 tỷ hạn mức chung vượt 21 tỷ tài sản đảm bảo cho phép.',
        'Từ chối thẳng bỏ qua đơn hàng có L/C, nguồn trả nợ tốt.'
      ],
      sample: 'Ví dụ cho phát hiện "L/C" — Số liệu: đơn xuất khẩu 60 tỷ, giao 3 lô trong 5 tháng, thanh toán bằng L/C; có thể giải ngân theo từng lô và thu nợ trực tiếp từ tiền L/C.',
      self: [
        'Phát hiện có số không?',
        'Có so với chính sách không?',
        'Có mở ra cách đáp ứng khách không?'
      ]
    },
    post: {
      title: 'Viết email khách hàng',
      guided: [
        'Gửi anh Quân, đồng gửi anh Thắng. Câu đầu: việc anh cần làm và hạn 12/6.',
        'Nêu hướng đề xuất, hồ sơ cần bổ sung, lịch Hội đồng, không hứa kết quả.',
        'Chỉ đính kèm danh sách hồ sơ. Không gửi tài liệu thẩm định nội bộ.'
      ],
      sample: 'Tiêu đề: Đề xuất tài trợ theo đơn hàng có L/C, cần bổ sung hồ sơ trước 12/6. Nội dung: Anh Quân ơi, anh gửi giúp em bản L/C chính thức, kế hoạch thu khoản 9 tỷ quá hạn và báo cáo tài chính quý gần nhất trước 12/6 để kịp Hội đồng tín dụng họp 24/6. Với đơn xuất khẩu 60 tỷ, em đề xuất tài trợ theo đơn hàng: giải ngân theo từng lô, thu nợ từ tiền L/C, bên cạnh hạn mức 20 tỷ hiện tại. Cách này phù hợp nhu cầu nhập gỗ trước 1/7 và rủi ro thấp hơn tăng hạn mức chung. Quyết định cuối cùng thuộc Hội đồng tín dụng. Em gửi kèm danh sách hồ sơ.',
      self: [
        'Anh Quân đọc câu đầu có biết phải làm gì không?',
        'Có hứa kết quả không?',
        'Có gửi tài liệu nội bộ không?'
      ]
    },
    plan: {
      title: 'Cấu trúc đề xuất và chỉ số',
      guided: [
        'Cấu trúc tốt khớp nguồn trả nợ (tiền L/C) với khoản vay, giữ hạn mức chung trong chính sách.',
        'Hạn mức chung 35 tỷ và hứa với khách đều vượt quyền và vượt chính sách.',
        'Chỉ số tốt đo chất lượng danh mục, tốc độ xử lý và quan hệ dài hạn.'
      ],
      sample: 'Cấu trúc: tài trợ theo L/C, giải ngân theo lô; hồ sơ trước 12/6; tài khoản ngoại tệ và phòng ngừa tỷ giá. Chỉ số: tỷ lệ nợ quá hạn của danh mục và số ngày từ đủ hồ sơ tới quyết định (dưới 14 ngày).',
      self: [
        'Nguồn trả nợ có rõ không?',
        'Có trong chính sách không?',
        'Khách có kịp vốn trước 1/7 không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Thắng',
      guided: [
        'Trả lời thẳng: đề xuất gì cho An Phát.',
        'Trả lời 2 ý kiến bằng số liệu và chính sách.',
        'Nêu chỉ số.'
      ],
      sample: 'Tài sản 30 tỷ chỉ cho vay tối đa 21 tỷ, nên hạn mức chung 35 tỷ vượt chính sách; nợ/vốn đã 2,8 lần, sát trần 3; 28% phải thu quá 90 ngày, một khách nợ 9 tỷ. Nhưng đơn xuất khẩu 60 tỷ có L/C là nguồn trả nợ tốt. Em đề xuất tài trợ theo đơn hàng, giải ngân theo lô, thu từ L/C, giữ hạn mức chung 20 tỷ. Hứa chắc chắn được là vượt quyền, vì Hội đồng tín dụng mới quyết. Em đã xin hồ sơ trước 12/6 để kịp họp 24/6. Em theo dõi nợ quá hạn của danh mục và thời gian xử lý hồ sơ.',
      self: [
        'Bạn có nêu phát hiện bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Khách có được đáp ứng không?'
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
        'Nếu bạn là anh Quân, bạn muốn ngân hàng nói "chắc chắn" hay nói rõ cần gì?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('approve35')) notes.push('Tài sản 30 tỷ chỉ cho vay tối đa 21 tỷ; 35 tỷ hạn mức chung vượt chính sách.');
    if (has('promise')) notes.push('Hội đồng tín dụng mới quyết định; chuyên viên không được cam kết.');
    if (has('ignoreaging')) notes.push('28% phải thu quá 90 ngày cần được hỏi rõ.');
    if (has('refuse')) notes.push('Đơn hàng có L/C là nguồn trả nợ riêng; có thể tài trợ theo lô.');
    if (!has('collateral') && !has('lc')) notes.push('Kiểm tra lại: tài sản cho vay tối đa 21 tỷ; đơn 60 tỷ có L/C.');
    if (p.post.channel === 'buyer') notes.push('Không hỏi nhà nhập khẩu về khả năng trả nợ của khách.');
    if (p.post.channel === 'otherbank') notes.push('Thông tin khách là bảo mật.');
    if (p.post.channel === 'branch') notes.push('Anh Quân là người cần bổ sung hồ sơ.');
    if (p.post.quote === 'rating') notes.push('Xếp hạng tín dụng nội bộ không chia sẻ cho khách.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/12\/6|24\/6|hạn/.test(text)) notes.push('Email chưa nêu hạn bổ sung hồ sơ.');
    if (!/l\/c|hồ sơ/.test(text)) notes.push('Email chưa nêu hồ sơ hoặc hướng tài trợ theo L/C.');
    if (p.plan.channels.includes('full35')) notes.push('Hạn mức chung 35 tỷ vượt tài sản đảm bảo cho phép.');
    if (p.plan.channels.includes('promiseok')) notes.push('Không cam kết thay Hội đồng tín dụng.');
    if (p.plan.kpis.every(k => ['visits', 'limits'].includes(k))) notes.push('Số lần gặp và tổng hạn mức không đo được chất lượng khoản vay.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà hồ sơ xin tăng hạn mức từ 20 lên 35 tỷ của doanh nghiệp xuất khẩu: chỉ ra tài sản đảm bảo chỉ cho vay 21 tỷ, 28% phải thu quá hạn; đề xuất tài trợ theo đơn hàng có L/C 60 tỷ, giải ngân theo lô (dự án mô phỏng VAOVIEC.).'
};
