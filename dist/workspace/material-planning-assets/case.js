// MISSION_053 · Production Material Planner tại NOVA Home.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Vật tư, nhà cung cấp và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_053',
  role: 'Production Material Planner',
  roleVi: 'Chuyên viên Kế hoạch vật tư sản xuất',
  company: 'NOVA Home',
  manager: 'Anh Phong · Trưởng phòng Kế hoạch',
  managerShort: 'anh Phong',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'bom',
    slug: 'production-material-planning',
    storageKey: 'vaoviec-workspace-mission-053-v1',
    caseName: 'NOVA Home · Thiếu vật tư cho đơn hàng xuất khẩu 6.000 ghế',
    topic: 'kế hoạch vật tư',
    tabs: { brief: 'Yêu cầu từ anh Phong', data: 'Định mức, tồn kho & nhà cung cấp', evp: 'Nhận định', post: 'Email phòng Mua hàng', plan: 'Kế hoạch & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc định mức vật tư, tồn kho thật, đơn mua đang về và thời gian giao của nhà cung cấp. Kế hoạch vật tư tốt tìm đúng vật tư gây nghẽn và đặt hàng theo lịch sản xuất.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất về vật tư cho đơn 6.000 ghế và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Cần 24.000 bộ ốc vít, tồn dùng được 9.000, đơn đang về 6.000, thiếu 9.000…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Kế hoạch, NOVA Home', quoteSource: 'files', lead: 'Viết email gửi chị Ngân, Trưởng phòng Mua hàng. Câu đầu nêu vật tư cần đặt gấp, số lượng và ngày cần về.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Cần đặt 9.000 bộ ốc vít và 1.400 m² vải trước 20/1 cho đơn 6.000 ghế', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Vật tư, số lượng, ngày cần về, lý do, nhà cung cấp gợi ý, việc không cần đặt thêm…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong kế hoạch', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc trong kế hoạch', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 ngày dừng chuyền vì thiếu vật tư trong đơn này', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Home là nhà máy đồ gỗ nội thất giả lập. Khách Nhật đặt 6.000 ghế, sản xuất từ 1/2 đến 28/2, giao cảng 5/3.',
    'Mỗi ghế cần gỗ, vải bọc, mút, ốc vít và thùng carton.',
    'Bạn là chuyên viên kế hoạch vật tư mới. Anh Phong giao bạn kiểm tra vật tư cho đơn này.'
  ],
  roleIntro: [
    'Chuyên viên Kế hoạch vật tư sản xuất tính nhu cầu vật tư từ kế hoạch sản xuất và định mức, đối chiếu tồn kho và đơn mua đang về, đề xuất đặt hàng đúng lượng, đúng lúc, và theo dõi để chuyền không dừng.',
    'Khi sợ thiếu, phản xạ là đặt dư mọi thứ. Nghề này tìm đúng vật tư gây nghẽn và đặt theo thời gian giao của nhà cung cấp, không chôn tiền vào tồn kho.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho Mua hàng, chọn việc và 2 chỉ số, rồi trả lời anh Phong.'
  ],
  brief: {
    from: 'Anh Phong',
    subject: 'Vật tư đơn 6.000 ghế',
    body: [
      'Chào em,',
      'Em kiểm tra giúp anh vật tư cho đơn Nhật: (1) chọn 3 nhận định, có số; (2) viết email cho chị Ngân bên Mua hàng; (3) chọn việc và 2 chỉ số.',
      'Lưu ý: có bạn muốn "đặt dư 30% mọi vật tư cho chắc". Có bạn khác nói "hệ thống báo đủ thì cứ thế mà chạy".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'bom',
      title: 'Nhu cầu và tồn kho',
      meta: 'Định mức × 6.000 ghế, đã cộng hao hụt',
      head: ['Vật tư', 'Cần', 'Tồn trên hệ thống', 'Đơn đang về', 'Thời gian giao'],
      rows: [
        ['Gỗ sồi (m³)', '420', '300', '150 (về 15/1)', '6 tuần'],
        ['Vải bọc màu xám (m²)', '4.200', '2.800', '0', '3 tuần'],
        ['Mút (tấm)', '6.000', '7.500', '0', '1 tuần'],
        ['Bộ ốc vít', '24.000', '18.000', '6.000 (về 25/1)', '4 tuần'],
        ['Thùng carton', '6.000', '1.000', '0', '5 ngày']
      ]
    },
    {
      id: 'count',
      title: 'Kiểm kê thực tế tuần trước',
      meta: 'Kho vật tư',
      facts: [
        'Bộ ốc vít: thực tế chỉ 9.000 dùng được; 9.000 bộ là loại cũ sai kích thước vẫn ghi trên hệ thống.',
        'Vải xám: 2.800 m² trên hệ thống khớp thực tế.',
        'Gỗ sồi: khớp hệ thống.'
      ]
    },
    {
      id: 'suppliers',
      title: 'Nhà cung cấp',
      meta: 'Phòng Mua hàng',
      facts: [
        'Ốc vít: nhà cung cấp hiện tại đang quá tải, đặt hôm nay về khoảng 8/2 (sau ngày bắt đầu sản xuất); nhà cung cấp thứ hai giao 2 tuần (về khoảng 25/1), giá cao hơn 8%.',
        'Vải xám: chỉ 1 nhà cung cấp đạt màu khách duyệt; giao 3 tuần.',
        'Carton: giao 5 ngày, có thể đặt theo lô tuần.'
      ]
    },
    {
      id: 'cash',
      title: 'Ràng buộc kho và tiền',
      meta: 'Phòng Tài chính và Kho',
      facts: [
        'Đặt dư 30% mọi vật tư tốn thêm khoảng 1,6 tỷ, chủ yếu là gỗ và mút; kho vật tư chỉ còn 20% chỗ trống.',
        'Mút đang tồn 7.500 tấm, vượt nhu cầu 1.500 tấm.',
        'Chuyền dừng 1 ngày vì thiếu vật tư: mất khoảng 300 ghế sản lượng và trả lương công nhân không có việc.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Mua hàng', 'Không gửi'],
      quotes: [
        { id: 'mrp', name: 'Bảng nhu cầu vật tư đơn 6.000 ghế: cần, tồn thực tế, đang về, thiếu, ngày cần', role: 'Bảng kế hoạch', text: 'Đủ để Mua hàng đặt.', consent: true },
        { id: 'contract', name: 'Hợp đồng bán hàng với khách Nhật kèm giá bán và điều khoản phạt', role: 'Tài liệu bảo mật', text: 'Mua hàng không cần giá bán.', consent: false }
      ],
      note: 'Giá bán và điều khoản hợp đồng với khách chỉ chia sẻ cho người cần.'
    }
  ],
  pillars: [
    { id: 'screws', label: 'Ốc vít thiếu thật dù hệ thống báo gần đủ', meta: 'Cần 24.000; dùng được 9.000 + 6.000 về = 15.000; thiếu 9.000' },
    { id: 'fabric', label: 'Vải xám thiếu và chỉ có 1 nhà cung cấp, giao 3 tuần', meta: 'Cần 4.200, có 2.800, thiếu 1.400 m²' },
    { id: 'wood', label: 'Gỗ đủ nhờ đơn đang về 15/1', meta: '300 + 150 = 450 so với cần 420' },
    { id: 'foam', label: 'Mút đang dư, không cần đặt', meta: 'Tồn 7.500, cần 6.000' },
    { id: 'over30', label: 'Đặt dư 30% mọi vật tư cho chắc', meta: 'Thêm ~1,6 tỷ' },
    { id: 'trustsystem', label: 'Hệ thống báo đủ thì cứ chạy', meta: 'Tin dữ liệu hệ thống' },
    { id: 'cartonall', label: 'Đặt ngay 5.000 thùng carton một lần', meta: 'Cho xong việc' },
    { id: 'delay', label: 'Xin khách lùi ngày giao cho an toàn', meta: 'Tránh rủi ro' }
  ],
  postChannels: [
    ['ngan', 'Chị Ngân · Trưởng phòng Mua hàng, đồng gửi anh Phong'],
    ['suppliers', 'Gửi thẳng tất cả nhà cung cấp'],
    ['customer', 'Khách hàng Nhật'],
    ['line', 'Tổ trưởng chuyền sản xuất']
  ],
  planChannels: [
    ['orderscrew', 'Đặt 9.000 bộ ốc vít ở nhà cung cấp thứ hai (giao 2 tuần) để về trước 1/2'],
    ['orderfabric', 'Đặt 1.400 m² vải xám hôm nay; xin nhà cung cấp giao làm 2 đợt'],
    ['fixdata', 'Điều chỉnh tồn kho ốc vít trên hệ thống, kiểm kê vật tư chính trước mỗi đơn lớn; carton đặt theo lô tuần'],
    ['buy30', 'Đặt dư 30% mọi vật tư'],
    ['postpone', 'Xin khách lùi giao hàng 2 tuần']
  ],
  kpis: [
    ['stopdays', 'Số ngày dừng chuyền vì thiếu vật tư'],
    ['accuracy', 'Độ chính xác tồn kho giữa hệ thống và thực tế'],
    ['inventory', 'Giá trị tồn kho vật tư'],
    ['pos', 'Số đơn mua đã tạo'],
    ['emails', 'Số email gửi nhà cung cấp']
  ],
  event: {
    id: 'E53-vai-tre',
    at: '15:20',
    from: 'Anh Phong',
    subject: 'Tin từ nhà cung cấp vải',
    body: [
      'Em ơi, nhà cung cấp vải báo chỉ giao được 700 m² trước 1/2, 700 m² còn lại 15/2.',
      'Em đề xuất xử lý thế nào?'
    ],
    prompt: 'Em đề xuất xử lý thế nào?',
    hint: 'Gợi ý: 2.800 + 700 = 3.500 m², đủ khoảng 5.000 ghế; sắp xếp lịch chuyền may bọc sau, dùng phần vải đợt 2 cho 1.000 ghế cuối, xác nhận vẫn kịp 28/2, báo Sản xuất.',
    min: 60
  },
  handoff: {
    subject: 'Vật tư đơn 6.000 ghế',
    question: 'Vật tư nào có rủi ro và cần làm gì? Em trả lời thế nào với ý kiến đặt dư 30% và tin số hệ thống?',
    hint: 'Nêu vật tư thiếu bằng số, thời gian giao, vật tư không cần đặt, kế hoạch, chỉ số.'
  },
  stages: [['research', 'Tính nhu cầu'], ['create', 'Nhận định & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Tính nhu cầu',
      guided: [
        'Tính thiếu = cần − tồn dùng được − đang về, cho từng vật tư.',
        'Đối chiếu tồn hệ thống với kiểm kê thực tế.',
        'So thời gian giao với ngày bắt đầu sản xuất 1/2.'
      ],
      sample: 'Ghi chú mẫu — Gỗ: 300 + 150 (15/1) = 450 ≥ 420, đủ. Vải: 2.800, thiếu 1.400 m², 1 nhà cung cấp, giao 3 tuần. Mút: 7.500 ≥ 6.000, dư. Ốc vít: hệ thống 18.000 nhưng chỉ 9.000 dùng được; + 6.000 (25/1) = 15.000, thiếu 9.000; NCC hiện tại về ~8/2 (trễ), NCC 2 về ~25/1, +8%. Carton: thiếu 5.000, giao 5 ngày, đặt theo tuần. Dư 30%: +1,6 tỷ, kho còn 20% chỗ. Dừng chuyền 1 ngày mất ~300 ghế.',
      self: [
        'Vật tư nào thật sự thiếu?',
        'Số hệ thống có đúng không?',
        'Vật tư nào có thời gian giao dài nhất?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "ốc vít thiếu 9.000 bộ dù hệ thống báo 18.000".',
        'Đặt dư 30% tốn ~1,6 tỷ, chủ yếu vào gỗ và mút vốn đã đủ.',
        'Carton giao 5 ngày, không cần đặt hết một lần.'
      ],
      sample: 'Ví dụ cho nhận định "ốc vít" — Số liệu: cần 24.000 bộ; hệ thống ghi 18.000 nhưng kiểm kê chỉ 9.000 dùng được; cộng 6.000 về 25/1 là 15.000, thiếu 9.000 bộ.',
      self: [
        'Nhận định có số không?',
        'Bạn đã dùng tồn thực tế chưa?',
        'Nó có giúp quyết định đặt gì không?'
      ]
    },
    post: {
      title: 'Viết email phòng Mua hàng',
      guided: [
        'Gửi chị Ngân, đồng gửi anh Phong. Câu đầu: vật tư cần đặt gấp, số lượng, ngày cần về.',
        'Nêu lý do (kiểm kê, thời gian giao), nhà cung cấp gợi ý, và vật tư không cần đặt thêm.',
        'Chỉ đính kèm bảng nhu cầu vật tư. Không gửi hợp đồng có giá bán.'
      ],
      sample: 'Tiêu đề: Cần đặt 9.000 bộ ốc vít và 1.400 m² vải xám trước 1/2 cho đơn 6.000 ghế. Nội dung: Chào chị Ngân, nhờ chị đặt gấp 2 vật tư cho đơn Nhật (sản xuất từ 1/2): 9.000 bộ ốc vít, vì kiểm kê cho thấy 9.000 bộ trên hệ thống là loại cũ sai kích thước; em gợi ý nhà cung cấp thứ hai giao 2 tuần dù giá cao hơn 8%. Và 1.400 m² vải xám, đặt hôm nay vì chỉ 1 nhà cung cấp và giao 3 tuần. Gỗ đã đủ nhờ lô về 15/1, mút đang dư, không cần đặt thêm. Carton em sẽ gửi lịch đặt theo tuần. Em gửi kèm bảng nhu cầu vật tư.',
      self: [
        'Chị Ngân đọc câu đầu có biết đặt gì, bao nhiêu, khi nào không?',
        'Email có nói rõ vật tư không cần đặt không?',
        'Tệp đính kèm có giá bán không?'
      ]
    },
    plan: {
      title: 'Kế hoạch và chỉ số',
      guided: [
        'Việc tốt xử lý đúng vật tư thiếu và sửa dữ liệu tồn kho.',
        'Đặt dư 30% chôn 1,6 tỷ và không đủ chỗ kho; lùi giao hàng khi vẫn có cách kịp.',
        'Chỉ số tốt đo chuyền không dừng, tồn kho đúng và không dư.'
      ],
      sample: 'Việc: đặt 9.000 ốc vít ở NCC thứ hai; đặt 1.400 m² vải hôm nay; sửa tồn ốc vít, kiểm kê trước đơn lớn, carton đặt theo tuần. Chỉ số: số ngày dừng chuyền vì thiếu vật tư (0) và độ chính xác tồn kho (≥ 98%).',
      self: [
        'Việc có nhắm đúng vật tư thiếu không?',
        'Có tránh đặt dư không?',
        'Chỉ số có đo chuyền không dừng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Phong',
      guided: [
        'Trả lời thẳng: vật tư nào rủi ro, làm gì.',
        'Trả lời đặt dư 30% và tin số hệ thống bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Rủi ro là ốc vít và vải. Ốc vít thiếu 9.000 bộ vì 9.000 bộ trên hệ thống là loại cũ sai kích thước; em đề xuất đặt ở nhà cung cấp thứ hai giao 2 tuần (+8%) để về trước 1/2. Vải thiếu 1.400 m², chỉ 1 nhà cung cấp, giao 3 tuần, nên đặt hôm nay. Gỗ đủ nhờ lô 15/1, mút dư 1.500 tấm, carton đặt theo tuần. Đặt dư 30% tốn khoảng 1,6 tỷ, phần lớn vào gỗ và mút đã đủ, kho chỉ còn 20% chỗ. Tin số hệ thống thì sẽ thiếu ốc vít, mỗi ngày dừng chuyền mất khoảng 300 ghế. Em theo dõi số ngày dừng chuyền và độ chính xác tồn kho.',
      self: [
        'Bạn có nêu vật tư thiếu bằng số không?',
        'Có tính thời gian giao không?',
        'Có tránh đặt dư không?'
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
        'Nếu là chị Ngân, bạn có đủ thông tin để đặt hàng ngay không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('over30')) notes.push('Đặt dư 30% tốn khoảng 1,6 tỷ, phần lớn vào gỗ và mút đã đủ; kho chỉ còn 20% chỗ.');
    if (has('trustsystem')) notes.push('Kiểm kê cho thấy 9.000 bộ ốc vít trên hệ thống là loại cũ không dùng được.');
    if (has('cartonall')) notes.push('Carton giao 5 ngày; đặt theo lô tuần đỡ chiếm kho.');
    if (has('delay')) notes.push('Vẫn có cách đặt kịp; lùi giao hàng ảnh hưởng uy tín với khách.');
    if (!has('screws')) notes.push('Kiểm tra lại ốc vít: cần 24.000, dùng được 9.000 + 6.000 về, thiếu 9.000.');
    if (p.post.channel === 'suppliers') notes.push('Đặt hàng đi qua phòng Mua hàng.');
    if (p.post.channel === 'customer') notes.push('Email cần gửi Mua hàng để đặt vật tư.');
    if (p.post.channel === 'line') notes.push('Tổ trưởng chuyền không đặt được vật tư.');
    if (p.post.quote === 'contract') notes.push('Mua hàng không cần giá bán và điều khoản phạt của khách.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/9\.000|9000/.test(text)) notes.push('Email chưa nêu số ốc vít cần đặt.');
    if (!/vải/.test(text)) notes.push('Email chưa nêu vải xám.');
    if (p.plan.channels.includes('buy30')) notes.push('Đặt dư 30% chôn khoảng 1,6 tỷ vào tồn kho.');
    if (p.plan.channels.includes('postpone')) notes.push('Lùi giao hàng khi vẫn có cách kịp là không cần thiết.');
    if (p.plan.kpis.every(k => ['pos', 'emails'].includes(k))) notes.push('Số đơn mua và số email không cho biết chuyền có dừng không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Lập kế hoạch vật tư cho đơn xuất khẩu 6.000 ghế: đối chiếu tồn hệ thống với kiểm kê, phát hiện thiếu 9.000 bộ ốc vít và 1.400 m² vải, đề xuất đặt đúng vật tư theo thời gian giao thay vì đặt dư 30% (~1,6 tỷ) (dự án mô phỏng VAOVIEC.).'
};
