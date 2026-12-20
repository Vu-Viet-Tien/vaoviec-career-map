// MISSION_030 · Category Executive (Quản lý ngành hàng) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Sản phẩm, nhà cung cấp, hợp đồng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_030',
  role: 'Category Executive',
  roleVi: 'Chuyên viên Quản lý ngành hàng',
  company: 'NOVA Commerce',
  manager: 'Chị Vân · Trưởng ngành hàng Gia dụng',
  managerShort: 'chị Vân',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'assort',
    slug: 'category-management',
    storageKey: 'vaoviec-workspace-mission-030-v1',
    caseName: 'NOVA Commerce · Sắp xếp ngành hàng gia dụng bếp trước Tết',
    topic: 'quản lý ngành hàng',
    tabs: { brief: 'Yêu cầu từ chị Vân', data: 'Doanh thu, tồn kho & hợp đồng', evp: 'Nhận định', post: 'Email nhà cung cấp', plan: 'Kế hoạch ngành hàng & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc doanh thu, biên lợi nhuận, số ngày tồn kho của 6 sản phẩm, hợp đồng với nhà cung cấp và dự báo Tết. Ưu đãi của nhà cung cấp cần được tính kỹ.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho kế hoạch ngành hàng và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “NC-5L chiếm 56% doanh thu ngành hàng, tồn 25 ngày, Tết dự báo +60%…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Ngành hàng Gia dụng, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi đầu mối của nhà cung cấp Kim Long. Câu đầu nêu đề nghị chính.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: NOVA đề nghị trả 30% hàng tồn BN-3, CC-26 theo hợp đồng và tăng đơn AT-17', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Đề nghị, căn cứ hợp đồng, số lượng, đơn mới tương ứng, phản hồi về ưu đãi 3.000 bộ, hạn trả lời…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong kế hoạch', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cho kế hoạch ngành hàng Tết và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc trong kế hoạch', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: số ngày tồn ngành hàng dưới 45, hết hàng NC-5L dưới 2%', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Ngành hàng gia dụng bếp có 6 sản phẩm chính, doanh thu khoảng 1,1 tỷ mỗi tháng.',
    'Kho chỉ còn khoảng 15% chỗ trống trước mùa Tết. Nhà cung cấp Kim Long cung cấp bộ nồi BN-3, chảo CC-26 và ấm AT-17.',
    'Bạn là chuyên viên ngành hàng mới. Chị Vân giao bạn sắp xếp lại ngành hàng và làm việc với Kim Long.'
  ],
  roleIntro: [
    'Chuyên viên Quản lý ngành hàng theo dõi doanh thu, biên lợi nhuận, tồn kho của từng sản phẩm, chọn danh mục hàng bán, làm việc với nhà cung cấp về giá, khuyến mãi, điều khoản và lên kế hoạch theo mùa.',
    'Một ưu đãi hấp dẫn từ nhà cung cấp có thể khiến kho đầy hàng bán chậm. Nghề này cân giữa doanh thu, lợi nhuận, tồn kho và chỗ chứa.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email nhà cung cấp, chọn việc trong kế hoạch và 2 chỉ số, rồi trả lời chị Vân.'
  ],
  brief: {
    from: 'Chị Vân',
    subject: 'Sắp xếp ngành hàng bếp trước Tết',
    body: [
      'Chào em,',
      'Tết sắp tới mà kho đang chật. Em giúp chị: (1) chọn 3 nhận định quan trọng nhất, có số; (2) viết email gửi anh Hùng bên Kim Long; (3) chọn việc cho kế hoạch ngành hàng Tết và 2 chỉ số.',
      'Lưu ý: Kim Long chào "hỗ trợ khuyến mãi 5% nếu NOVA nhận thêm 3.000 bộ nồi BN-3". Có bạn đề xuất giảm giá 30% toàn ngành hàng để đẩy tồn cho nhanh.',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'skus',
      title: 'Hiệu quả 6 sản phẩm tháng 11',
      meta: 'Doanh thu tháng, biên lợi nhuận gộp, số ngày tồn kho',
      head: ['Sản phẩm', 'Nhà cung cấp', 'Doanh thu tháng', 'Biên gộp', 'Số ngày tồn'],
      rows: [
        ['Nồi chiên NC-5L', 'Hưng Phát', '620 triệu', '22%', '25'],
        ['Máy xay MX-15', 'Hưng Phát', '180 triệu', '18%', '40'],
        ['Ấm siêu tốc AT-17', 'Kim Long', '150 triệu', '25%', '30'],
        ['Máy làm sữa hạt MS-1', 'An Khang', '90 triệu', '30%', '35'],
        ['Bộ nồi inox BN-3', 'Kim Long', '40 triệu', '12%', '160 (2.000 bộ)'],
        ['Chảo chống dính CC-26', 'Kim Long', '25 triệu', '10%', '140 (900 chiếc)']
      ]
    },
    {
      id: 'forecast',
      title: 'Dự báo Tết & xu hướng',
      meta: 'Từ nhóm Hoạch định nhu cầu',
      facts: [
        'NC-5L: nhu cầu Tết dự báo tăng 60% so với tháng thường; năm ngoái hết hàng 9 ngày trước Tết.',
        'MS-1: doanh thu tăng 40% so với cùng kỳ, biên cao nhất ngành hàng.',
        'BN-3, CC-26: doanh thu giảm 3 tháng liên tiếp; không có dấu hiệu tăng dịp Tết.',
        'Kho còn khoảng 15% chỗ trống; 2.000 bộ BN-3 đang chiếm khoảng 8% chỗ của ngành hàng.'
      ]
    },
    {
      id: 'contract',
      title: 'Hợp đồng với Kim Long (trích)',
      meta: 'Hợp đồng khung giả lập',
      facts: [
        'NOVA được trả lại tối đa 30% số lượng hàng tồn trên 120 ngày, với điều kiện đặt đơn mới có giá trị tương đương các sản phẩm khác của Kim Long.',
        'Hỗ trợ khuyến mãi 5% chỉ áp dụng cho lô 3.000 bộ BN-3 nhận thêm.',
        'Đầu mối thương mại của Kim Long: anh Hùng.'
      ]
    },
    {
      id: 'calc',
      title: 'Tính nhanh ưu đãi 3.000 bộ BN-3',
      meta: 'Ghi chú của bạn',
      facts: [
        'BN-3 bán khoảng 375 bộ mỗi tháng (40 triệu, giá bán ~107.000đ/bộ nhóm hàng tặng kèm). 2.000 bộ hiện có đủ bán hơn 5 tháng.',
        'Nhận thêm 3.000 bộ: tồn BN-3 lên khoảng 13 tháng bán, cần thêm khoảng 12% chỗ kho, vượt chỗ trống còn lại.',
        'Hỗ trợ 5% trên lô 3.000 bộ chỉ khoảng 16 triệu, trong khi chi phí lưu kho và vốn bị giữ lớn hơn.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ nhà cung cấp cần',
      tags: ['Được phép gửi Kim Long', 'Không gửi nhà cung cấp'],
      quotes: [
        { id: 'klreport', name: 'Báo cáo bán hàng và tồn kho các sản phẩm của Kim Long', role: 'Số liệu của chính sản phẩm Kim Long', text: 'BN-3, CC-26, AT-17: bán, tồn, số ngày tồn.', consent: true },
        { id: 'fullcat', name: 'Báo cáo toàn ngành hàng gồm biên lợi nhuận và giá nhập của các nhà cung cấp khác', role: 'Tài liệu nội bộ', text: 'Giá nhập, biên lợi nhuận Hưng Phát, An Khang.', consent: false }
      ],
      note: 'Giá nhập và biên lợi nhuận của nhà cung cấp khác là bí mật thương mại. Không gửi Kim Long.'
    }
  ],
  pillars: [
    { id: 'hero', label: 'NC-5L là sản phẩm chủ lực, cần đủ hàng cho Tết', meta: '620/1.105 triệu (~56%), tồn 25 ngày, Tết +60%, năm ngoái hết hàng 9 ngày' },
    { id: 'slow', label: 'BN-3 và CC-26 bán chậm, biên thấp, chiếm chỗ kho', meta: 'Tồn 160 và 140 ngày, biên 12% và 10%' },
    { id: 'return', label: 'Hợp đồng cho trả 30% hàng tồn trên 120 ngày', meta: 'Kèm đơn mới tương đương, ví dụ AT-17 bán tốt' },
    { id: 'growth', label: 'MS-1 tăng trưởng nhanh, biên cao nhất', meta: '+40% cùng kỳ, biên 30%' },
    { id: 'take3000', label: 'Nhận thêm 3.000 bộ BN-3 để lấy hỗ trợ 5%', meta: 'Ưu đãi của Kim Long' },
    { id: 'cutall', label: 'Giảm giá 30% toàn ngành hàng để đẩy tồn', meta: 'Đề xuất' },
    { id: 'dropnc', label: 'Giảm NC-5L vì biên thấp hơn MS-1', meta: '22% so với 30%' },
    { id: 'morenew', label: 'Thêm 10 sản phẩm mới cho phong phú dịp Tết', meta: 'Mở rộng danh mục' }
  ],
  postChannels: [
    ['hung', 'Anh Hùng · Đầu mối thương mại Kim Long'],
    ['suppliers', 'Nhóm chat chung các nhà cung cấp'],
    ['rival', 'Nhà cung cấp cạnh tranh của Kim Long, kèm báo giá Kim Long'],
    ['warehouse', 'Kho NOVA']
  ],
  planChannels: [
    ['returnslow', 'Trả 30% BN-3 và CC-26 theo hợp đồng, đổi sang đơn AT-17 giá trị tương đương'],
    ['stocknc', 'Tăng đặt NC-5L thêm 60% cho Tết, giao 2 đợt để vừa chỗ kho'],
    ['ms1space', 'Ưu tiên vị trí hiển thị trên web và chỗ kho cho MS-1'],
    ['accept3000', 'Nhận thêm 3.000 bộ BN-3 để lấy hỗ trợ 5%'],
    ['discount30', 'Giảm giá 30% toàn bộ 6 sản phẩm']
  ],
  kpis: [
    ['dio', 'Số ngày tồn kho của ngành hàng'],
    ['gp', 'Lợi nhuận gộp của ngành hàng'],
    ['oos', 'Tỷ lệ hết hàng của sản phẩm bán chạy'],
    ['skucount', 'Số sản phẩm trong danh mục'],
    ['promos', 'Số chương trình khuyến mãi chạy']
  ],
  event: {
    id: 'E30-kim-long-goi',
    at: '15:40',
    from: 'Chị Vân',
    subject: 'Kim Long phản hồi',
    body: [
      'Em ơi, anh Hùng gọi: Kim Long đồng ý nhận lại hàng tồn nhưng chỉ 20%, không phải 30%, và muốn NOVA nhận thêm ít nhất 1.000 bộ BN-3 "để giữ quan hệ".',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời Kim Long thế nào?',
    hint: 'Gợi ý: hợp đồng ghi gì, NOVA có thể nhượng điều gì mà không làm đầy kho, đề xuất thay thế (đơn AT-17), giữ quan hệ nhưng không nhận hàng bán chậm.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch ngành hàng bếp trước Tết',
    question: 'Mình sắp xếp ngành hàng thế nào cho Tết? Em trả lời thế nào với ưu đãi 3.000 bộ BN-3 và đề xuất giảm giá 30% toàn ngành hàng?',
    hint: 'Nêu sản phẩm cần ưu tiên và cần giảm, cách dùng điều khoản hợp đồng, tác động lên chỗ kho và lợi nhuận, chỉ số theo dõi.'
  },
  stages: [['research', 'Đọc ngành hàng'], ['create', 'Nhận định & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc ngành hàng',
      guided: [
        'Nhìn cùng lúc doanh thu, biên lợi nhuận và số ngày tồn: sản phẩm nào kéo doanh thu, sản phẩm nào giữ vốn và chỗ kho.',
        'Đọc hợp đồng: NOVA có quyền gì với hàng bán chậm?',
        'Tính ưu đãi trước khi nhận: lợi bao nhiêu, tốn bao nhiêu chỗ kho và vốn.'
      ],
      sample: 'Ghi chú mẫu — Tổng ~1.105 triệu. NC-5L 620 (56%), biên 22%, tồn 25 ngày, Tết +60%, năm ngoái hết hàng. MS-1 90, biên 30%, +40%. BN-3 40, biên 12%, tồn 160 ngày (2.000 bộ); CC-26 25, 10%, 140 ngày. Hợp đồng: trả 30% hàng tồn > 120 ngày kèm đơn mới tương đương. Ưu đãi 3.000 BN-3: hỗ trợ ~16 triệu nhưng tồn lên ~13 tháng, cần thêm 12% chỗ kho (chỉ còn 15%).',
      self: [
        'Sản phẩm nào không được thiếu hàng dịp Tết?',
        'Sản phẩm nào đang giữ vốn và chỗ kho?',
        'Ưu đãi 5% đổi lại bao nhiêu chỗ kho?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số và dẫn tới hành động, ví dụ "BN-3 tồn 160 ngày, hợp đồng cho trả 30%".',
        'Biên lợi nhuận cao hơn chưa đủ để giảm sản phẩm chủ lực: NC-5L mang 56% doanh thu.',
        'Ưu đãi 5% nghe hấp dẫn nhưng làm tồn BN-3 lên 13 tháng.'
      ],
      sample: 'Ví dụ cho nhận định "điều khoản trả hàng" — Số liệu: hợp đồng cho trả tối đa 30% hàng tồn trên 120 ngày; BN-3 (2.000 bộ, 160 ngày) và CC-26 (900 chiếc, 140 ngày) đều đủ điều kiện; đổi sang đơn AT-17 (biên 25%, tồn 30 ngày).',
      self: [
        'Nhận định có con số không?',
        'Nó dẫn tới việc cụ thể nào?',
        'Bạn có đang bị cuốn theo ưu đãi hay một chỉ số đơn lẻ không?'
      ]
    },
    post: {
      title: 'Viết email nhà cung cấp',
      guided: [
        'Gửi đầu mối thương mại. Câu đầu: đề nghị chính và căn cứ hợp đồng.',
        'Nêu số lượng trả, đơn mới tương đương, phản hồi lịch sự về ưu đãi 3.000 bộ, hạn trả lời.',
        'Chỉ đính kèm số liệu sản phẩm của Kim Long. Không gửi giá nhập nhà cung cấp khác.'
      ],
      sample: 'Tiêu đề: NOVA đề nghị trả 30% hàng tồn BN-3, CC-26 theo hợp đồng và tăng đơn AT-17. Nội dung: Chào anh Hùng, theo điều khoản trả hàng tồn trên 120 ngày, NOVA đề nghị trả 600 bộ BN-3 (tồn 160 ngày) và 270 chảo CC-26 (140 ngày), đồng thời đặt đơn ấm AT-17 giá trị tương đương vì sản phẩm này bán tốt. Về ưu đãi 5% cho 3.000 bộ BN-3, NOVA xin chưa nhận vì tồn hiện tại đủ bán hơn 5 tháng. Mong anh phản hồi trước 20/12 để kịp hàng Tết. Em gửi kèm báo cáo bán và tồn các sản phẩm Kim Long.',
      self: [
        'Anh Hùng đọc câu đầu có biết NOVA đề nghị gì không?',
        'Đề nghị có căn cứ hợp đồng không?',
        'Tệp đính kèm có lộ thông tin nhà cung cấp khác không?'
      ]
    },
    plan: {
      title: 'Kế hoạch và chỉ số',
      guided: [
        'Giải phóng chỗ kho từ hàng bán chậm, dồn cho hàng bán chạy và tăng trưởng.',
        'Nhận thêm hàng bán chậm hay giảm giá đại trà làm mất lợi nhuận mà không giải quyết đúng chỗ.',
        'Chỉ số tốt đo sức khoẻ ngành hàng: số ngày tồn, lợi nhuận gộp, hết hàng sản phẩm chủ lực.'
      ],
      sample: 'Kế hoạch: trả 30% BN-3, CC-26, đổi sang AT-17; tăng NC-5L 60%, giao 2 đợt; ưu tiên hiển thị MS-1. Chỉ số: số ngày tồn ngành hàng (dưới 45) và tỷ lệ hết hàng NC-5L (dưới 2%).',
      self: [
        'Kế hoạch có vừa chỗ kho không?',
        'Sản phẩm chủ lực có đủ hàng Tết không?',
        'Chỉ số có cho biết lợi nhuận và tồn kho không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Vân',
      guided: [
        'Trả lời thẳng: ưu tiên gì, giảm gì.',
        'Trả lời ưu đãi 3.000 bộ và giảm giá 30% bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Em đề xuất ưu tiên NC-5L (56% doanh thu, Tết +60%, năm ngoái hết hàng) và MS-1 (+40%, biên 30%); trả 30% BN-3, CC-26 theo hợp đồng và đổi sang AT-17 để giải phóng chỗ kho. Không nhận 3.000 bộ BN-3: hỗ trợ chỉ khoảng 16 triệu nhưng tồn lên 13 tháng và cần thêm 12% chỗ kho trong khi chỉ còn 15%. Giảm 30% toàn ngành hàng sẽ mất lợi nhuận cả ở NC-5L đang bán chạy. Em theo dõi số ngày tồn ngành hàng và tỷ lệ hết hàng NC-5L.',
      self: [
        'Bạn có nêu rõ ưu tiên và lý do không?',
        'Câu trả lời về ưu đãi có tính chỗ kho không?',
        'Chỉ số có mục tiêu không?'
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
        'Nếu là anh Hùng, bạn có thấy đề nghị của NOVA hợp lý không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('take3000')) notes.push('Hỗ trợ 5% chỉ khoảng 16 triệu nhưng tồn BN-3 lên khoảng 13 tháng bán và cần thêm 12% chỗ kho.');
    if (has('cutall')) notes.push('Giảm 30% toàn ngành hàng làm mất lợi nhuận cả ở NC-5L đang bán chạy và có thể hết hàng Tết.');
    if (has('dropnc')) notes.push('NC-5L mang khoảng 56% doanh thu và Tết dự báo +60%. Biên thấp hơn MS-1 không phải lý do để giảm.');
    if (has('morenew')) notes.push('Kho chỉ còn 15% chỗ trống. Thêm 10 sản phẩm mới làm vấn đề chỗ kho tệ hơn.');
    if (!has('slow') && !has('return')) notes.push('Kiểm tra lại hàng bán chậm: BN-3, CC-26 tồn 160, 140 ngày và hợp đồng cho trả 30%.');
    if (p.post.channel === 'suppliers') notes.push('Đề nghị với Kim Long là trao đổi thương mại riêng, không gửi nhóm chung.');
    if (p.post.channel === 'rival') notes.push('Gửi báo giá của Kim Long cho đối thủ của họ là lộ bí mật thương mại.');
    if (p.post.channel === 'warehouse') notes.push('Email cần gửi đầu mối Kim Long để thực hiện điều khoản trả hàng.');
    if (p.post.quote === 'fullcat') notes.push('Giá nhập, biên lợi nhuận của nhà cung cấp khác là bí mật thương mại.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/30\s?%|hợp đồng|điều khoản/.test(text)) notes.push('Email chưa nêu căn cứ hợp đồng (trả 30% hàng tồn trên 120 ngày).');
    if (p.plan.channels.includes('accept3000')) notes.push('Nhận 3.000 bộ BN-3 vượt chỗ kho còn lại và giữ vốn vào hàng bán chậm.');
    if (p.plan.channels.includes('discount30')) notes.push('Giảm 30% cả 6 sản phẩm mất lợi nhuận không cần thiết ở hàng bán chạy.');
    if (p.plan.kpis.every(k => ['skucount', 'promos'].includes(k))) notes.push('Số sản phẩm và số khuyến mãi không cho biết ngành hàng có lời, có đủ hàng không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích 6 sản phẩm theo doanh thu, biên lợi nhuận và số ngày tồn; đề xuất trả hàng bán chậm theo điều khoản hợp đồng, từ chối ưu đãi làm đầy kho và dồn chỗ cho sản phẩm chủ lực mùa Tết, kèm chỉ số tồn kho và hết hàng (dự án mô phỏng VAOVIEC.).'
};
