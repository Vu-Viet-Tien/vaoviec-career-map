// MISSION_058 · Demand Planner tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Dự báo, khuyến mãi và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_058',
  role: 'Demand Planner',
  roleVi: 'Chuyên viên Dự báo nhu cầu',
  company: 'NOVA Commerce',
  manager: 'Anh Phong · Trưởng phòng Kế hoạch',
  managerShort: 'anh Phong',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'forecast',
    slug: 'demand-planner',
    storageKey: 'vaoviec-workspace-mission-058-v1',
    caseName: 'NOVA Commerce · Dự báo nhu cầu nồi chiên không dầu cho Tết',
    topic: 'dự báo nhu cầu',
    tabs: { brief: 'Yêu cầu từ anh Phong', data: 'Lịch sử bán, khuyến mãi & tồn kho', evp: 'Nhận định', post: 'Email họp S&OP', plan: 'Dự báo & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc lịch sử bán, ảnh hưởng của khuyến mãi, tình trạng hết hàng và kế hoạch của Marketing. Dự báo tốt tách nhu cầu nền khỏi khuyến mãi, sửa số bán bị thấp do hết hàng, và nói rõ khoảng sai số.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho dự báo Tết và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Tết năm ngoái bán 9.000 nhưng hết hàng 12 ngày, nhu cầu thật khoảng 12.000…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Kế hoạch, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi các thành viên họp S&OP (Kinh doanh, Marketing, Mua hàng, Tài chính). Câu đầu nêu con số dự báo đề xuất và khoảng sai số.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Dự báo nồi chiên Tết: 13.500 chiếc (khoảng 12.000–15.000), cần chốt đặt hàng trước 5/1', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Con số, cách tính, giả định, khoảng sai số, rủi ro, quyết định cần chốt…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong kế hoạch', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc và đúng 2 chỉ số theo dõi dự báo.', channelLegend: 'Việc trong kế hoạch', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: sai số dự báo dưới 15%, không hết hàng quá 2 ngày', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, bán nồi chiên không dầu mang thương hiệu NOVA, giá 1,8 triệu.',
    'Hàng nhập từ nhà máy cần đặt trước 6 tuần; lô đặt cho Tết phải chốt trước 5/1.',
    'Bạn là chuyên viên dự báo nhu cầu mới. Anh Phong giao bạn đề xuất con số cho cuộc họp S&OP.'
  ],
  roleIntro: [
    'Chuyên viên Dự báo nhu cầu dùng dữ liệu bán, mùa vụ, khuyến mãi và thông tin thị trường để dự báo bán hàng, đưa con số vào họp S&OP (kế hoạch bán hàng và vận hành) để Mua hàng, Sản xuất, Tài chính cùng chốt.',
    'Lấy số năm ngoái cộng thêm một tỷ lệ là cách nhanh nhưng dễ sai khi năm ngoái bị hết hàng hoặc có khuyến mãi khác. Nghề này làm sạch dữ liệu, tách từng yếu tố, và nói rõ độ chắc chắn.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email họp S&OP, chọn việc và 2 chỉ số, rồi trả lời anh Phong.'
  ],
  brief: {
    from: 'Anh Phong',
    subject: 'Dự báo nồi chiên Tết',
    body: [
      'Chào em,',
      'Em giúp anh: (1) chọn 3 nhận định, có số; (2) viết email gửi họp S&OP; (3) chọn việc và 2 chỉ số.',
      'Lưu ý: Kinh doanh nói "năm ngoái bán 9.000, năm nay cứ đặt 9.000 + 10%". Marketing muốn "đặt 20.000 cho chắc vì có chiến dịch lớn".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'history',
      title: 'Bán hàng 6 tuần trước Tết năm ngoái',
      meta: 'Kênh online và cửa hàng',
      head: ['Chỉ số', 'Giá trị'],
      rows: [
        ['Số bán', '9.000 chiếc'],
        ['Số ngày hết hàng', '12/42 ngày'],
        ['Bán trung bình mỗi ngày khi còn hàng', '300 chiếc'],
        ['Ước tính nhu cầu nếu không hết hàng', 'khoảng 12.000 chiếc']
      ]
    },
    {
      id: 'promo',
      title: 'Khuyến mãi',
      meta: 'So sánh 2 năm',
      facts: [
        'Năm ngoái giảm 20% trong 2 tuần; số bán trong 2 tuần đó tăng khoảng 1,8 lần so với nhu cầu nền.',
        'Năm nay Marketing dự kiến giảm 15% trong 1 tuần, kèm quảng cáo TV; theo các đợt giảm 15% trước, mức tăng khoảng 1,5 lần trong tuần đó.',
        'Nhu cầu nền cả năm (không tính Tết) tăng 8% so với năm ngoái.'
      ]
    },
    {
      id: 'estimate',
      title: 'Tính dự báo đề xuất',
      meta: 'Ghi chú của bạn',
      facts: [
        'Nhu cầu nền Tết năm ngoái sau khi bỏ hiệu ứng khuyến mãi khoảng 10.300; tăng 8% → khoảng 11.100.',
        'Thêm hiệu ứng tuần giảm 15% (khoảng 1,5 lần nền trong 1/6 thời gian) → khoảng 12.000–12.500; cộng quảng cáo TV theo các chiến dịch trước +5–10% → khoảng 13.000–13.700.',
        'Đề xuất điểm giữa 13.500, khoảng 12.000–15.000.'
      ]
    },
    {
      id: 'stock',
      title: 'Tồn kho và chi phí',
      meta: 'Kho và Tài chính',
      facts: [
        'Tồn hiện tại 1.500 chiếc. Sau Tết, bán trung bình 3.000 chiếc/tháng.',
        'Đặt 20.000: sau Tết còn khoảng 6.000 chiếc dư, tồn khoảng 2 tháng, chi phí vốn và kho khoảng 450 triệu.',
        'Mỗi chiếc hết hàng mất lãi gộp khoảng 420.000đ. Có thể đặt bổ sung bằng đường hàng không 1.500 chiếc, về trong 10 ngày, thêm 60.000đ/chiếc.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi họp S&OP', 'Không gửi'],
      quotes: [
        { id: 'model', name: 'Bảng dự báo: nhu cầu nền, hiệu ứng khuyến mãi, kịch bản thấp/giữa/cao', role: 'Tài liệu dự báo', text: 'Có giả định từng bước.', consent: true },
        { id: 'supplier', name: 'Hợp đồng giá mua với nhà máy và biên lợi nhuận', role: 'Tài liệu bảo mật', text: 'Chỉ Mua hàng và Tài chính.', consent: false }
      ],
      note: 'Giá mua và biên lợi nhuận chỉ chia sẻ trong nhóm được phép.'
    }
  ],
  pillars: [
    { id: 'stockout', label: 'Số bán năm ngoái thấp hơn nhu cầu thật vì hết hàng', meta: '9.000 bán, hết hàng 12/42 ngày; nhu cầu ~12.000' },
    { id: 'promosplit', label: 'Khuyến mãi năm nay khác năm ngoái, phải tách khỏi nhu cầu nền', meta: '20% × 2 tuần (×1,8) so với 15% × 1 tuần (×1,5)' },
    { id: 'range', label: 'Dự báo đề xuất có khoảng sai số', meta: '13.500 (12.000–15.000)' },
    { id: 'buffer', label: 'Có phương án bổ sung nhanh thay vì đặt dư lớn', meta: 'Hàng không 1.500 chiếc, 10 ngày, +60.000đ/chiếc' },
    { id: 'plus10', label: 'Đặt 9.000 + 10% như năm ngoái', meta: 'Ý kiến Kinh doanh' },
    { id: 'order20k', label: 'Đặt 20.000 cho chắc', meta: 'Ý kiến Marketing' },
    { id: 'single', label: 'Đưa một con số duy nhất, không nói sai số', meta: 'Cho dễ quyết' },
    { id: 'ignorepromo', label: 'Bỏ qua khuyến mãi vì khó tính', meta: 'Đơn giản' }
  ],
  postChannels: [
    ['sop', 'Thành viên họp S&OP (Kinh doanh, Marketing, Mua hàng, Tài chính), đồng gửi anh Phong'],
    ['factory', 'Nhà máy, đặt luôn 13.500'],
    ['stores', 'Toàn bộ cửa hàng'],
    ['marketingonly', 'Chỉ Marketing, phản đối con số 20.000']
  ],
  planChannels: [
    ['ordermid', 'Đặt 12.000 trước 5/1 (cộng tồn 1.500 là 13.500), giữ phương án hàng không 1.500 chiếc'],
    ['weekly', 'Theo dõi bán hằng ngày từ tuần 1; nếu vượt kịch bản giữa 10% thì kích hoạt đặt bổ sung'],
    ['promoalign', 'Thống nhất với Marketing lịch khuyến mãi và quảng cáo; ghi giả định vào biên bản S&OP'],
    ['order20000', 'Đặt 20.000 chiếc'],
    ['order9900', 'Đặt 9.900 chiếc như năm ngoái + 10%']
  ],
  kpis: [
    ['accuracy', 'Sai số dự báo so với bán thực tế'],
    ['oosdays', 'Số ngày hết hàng trong mùa Tết'],
    ['postinv', 'Tồn kho sau Tết (số tháng bán)'],
    ['forecasts', 'Số lần cập nhật file dự báo'],
    ['meetings', 'Số cuộc họp S&OP']
  ],
  event: {
    id: 'E58-marketing-tang',
    at: '15:20',
    from: 'Anh Phong',
    subject: 'Marketing báo thêm',
    body: [
      'Em ơi, Marketing vừa báo có thêm một người nổi tiếng giới thiệu sản phẩm tuần đầu tháng 1 và muốn em "nâng dự báo lên 18.000".',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời Marketing thế nào?',
    hint: 'Gợi ý: hỏi số liệu từ các lần hợp tác trước, đưa vào kịch bản cao thay vì con số chính, dùng phương án đặt bổ sung nếu bán vượt, ghi giả định vào S&OP.',
    min: 60
  },
  handoff: {
    subject: 'Dự báo nồi chiên Tết',
    question: 'Mình nên dự báo và đặt bao nhiêu, vì sao? Em trả lời thế nào với ý kiến "9.000 + 10%" và "đặt 20.000 cho chắc"?',
    hint: 'Nêu cách sửa số bán bị hết hàng, tách khuyến mãi, khoảng sai số, phương án bổ sung, chi phí đặt dư và hết hàng, chỉ số.'
  },
  stages: [['research', 'Làm sạch dữ liệu'], ['create', 'Nhận định & email'], ['handoff', 'Dự báo & bàn giao']],
  assistant: {
    research: {
      title: 'Làm sạch dữ liệu',
      guided: [
        'Sửa số bán bị thấp do hết hàng: nhu cầu thật là bao nhiêu?',
        'Tách hiệu ứng khuyến mãi năm ngoái và tính hiệu ứng năm nay.',
        'So chi phí hết hàng với chi phí tồn dư.'
      ],
      sample: 'Ghi chú mẫu — Năm ngoái bán 9.000, hết hàng 12/42 ngày, 300 chiếc/ngày khi có hàng → nhu cầu ~12.000. Bỏ khuyến mãi 20% × 2 tuần (×1,8) → nền ~10.300; +8% → ~11.100. Khuyến mãi 15% × 1 tuần (×1,5) + TV 5–10% → ~13.000–13.700. Đề xuất 13.500 (12.000–15.000). Tồn 1.500. Đặt 20.000 → dư ~6.000, ~450 triệu. Hết hàng mất 420.000đ/chiếc. Hàng không 1.500 chiếc, 10 ngày, +60.000đ.',
      self: [
        'Số năm ngoái có phản ánh nhu cầu thật không?',
        'Khuyến mãi năm nay khác thế nào?',
        'Thiếu hay dư thì tốn hơn?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "hết hàng 12/42 ngày, nhu cầu thật ~12.000".',
        '9.000 + 10% bỏ qua hết hàng nên thiếu; 20.000 dư ~6.000 chiếc, ~450 triệu.',
        'Một con số không có sai số làm các bên không chuẩn bị phương án.'
      ],
      sample: 'Ví dụ cho nhận định "hết hàng" — Số liệu: năm ngoái bán 9.000 nhưng hết hàng 12/42 ngày; khi có hàng bán trung bình 300 chiếc/ngày, nên nhu cầu thật khoảng 12.000.',
      self: [
        'Nhận định có số không?',
        'Nó sửa sai lệch nào trong dữ liệu?',
        'Nó có giúp chốt số đặt hàng không?'
      ]
    },
    post: {
      title: 'Viết email họp S&OP',
      guided: [
        'Gửi các thành viên S&OP, đồng gửi anh Phong. Câu đầu: con số, khoảng sai số, hạn chốt.',
        'Nêu cách tính từng bước, giả định, phương án bổ sung, quyết định cần chốt.',
        'Chỉ đính kèm bảng dự báo. Không gửi hợp đồng giá mua.'
      ],
      sample: 'Tiêu đề: Dự báo nồi chiên Tết: 13.500 chiếc (12.000–15.000), cần chốt đặt hàng trước 5/1. Nội dung: Chào các anh chị, em đề xuất dự báo 13.500 chiếc cho 6 tuần trước Tết, khoảng 12.000–15.000. Năm ngoái bán 9.000 nhưng hết hàng 12 ngày, nhu cầu thật khoảng 12.000. Sau khi bỏ hiệu ứng giảm 20% năm ngoái, tăng nền 8%, cộng tuần giảm 15% và quảng cáo TV năm nay, em ra khoảng 13.000–13.700. Đề xuất đặt 12.000 (cộng tồn 1.500), giữ phương án hàng không 1.500 chiếc về trong 10 ngày nếu bán vượt. Nhờ Marketing xác nhận lịch khuyến mãi trước họp thứ Năm. Em gửi kèm bảng dự báo 3 kịch bản.',
      self: [
        'Người đọc thấy ngay con số và hạn chốt không?',
        'Giả định có rõ không?',
        'Tệp đính kèm có tài liệu bảo mật không?'
      ]
    },
    plan: {
      title: 'Dự báo và chỉ số',
      guided: [
        'Việc tốt: đặt theo kịch bản giữa, có phương án bổ sung, theo dõi sát, thống nhất giả định.',
        'Đặt 20.000 dư lớn; đặt 9.900 thiếu.',
        'Chỉ số tốt đo chất lượng dự báo và kết quả: sai số, ngày hết hàng, tồn sau Tết.'
      ],
      sample: 'Việc: đặt 12.000 + tồn 1.500, giữ hàng không 1.500; theo dõi hằng ngày, vượt 10% thì đặt bổ sung; thống nhất giả định với Marketing. Chỉ số: sai số dự báo (< 15%) và số ngày hết hàng (≤ 2).',
      self: [
        'Kế hoạch có xử lý được cả thiếu và dư không?',
        'Có điểm kích hoạt rõ không?',
        'Chỉ số có đo được dự báo tốt hay không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Phong',
      guided: [
        'Trả lời thẳng: dự báo bao nhiêu, đặt bao nhiêu.',
        'Trả lời 9.000 + 10% và 20.000 bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Em đề xuất dự báo 13.500 chiếc (12.000–15.000) và đặt 12.000 trước 5/1, cộng tồn 1.500. Năm ngoái bán 9.000 vì hết hàng 12 ngày, nhu cầu thật khoảng 12.000; nên 9.000 + 10% sẽ lại thiếu, mỗi chiếc mất khoảng 420.000đ lãi gộp. Đặt 20.000 thì sau Tết dư khoảng 6.000 chiếc, 2 tháng bán, tốn khoảng 450 triệu. Nếu bán vượt, mình đặt bổ sung 1.500 chiếc bằng hàng không trong 10 ngày, thêm 60.000đ/chiếc. Em theo dõi sai số dự báo và số ngày hết hàng.',
      self: [
        'Bạn có nêu cách sửa số bán bị hết hàng không?',
        'Có so chi phí thiếu và dư không?',
        'Có phương án nếu dự báo sai không?'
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
        'Nếu là Tài chính, bạn có yên tâm với số đặt hàng này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('plus10')) notes.push('9.000 năm ngoái bị thấp do hết hàng 12 ngày; nhu cầu thật khoảng 12.000.');
    if (has('order20k')) notes.push('Đặt 20.000 dư khoảng 6.000 chiếc sau Tết, tốn khoảng 450 triệu.');
    if (has('single')) notes.push('Dự báo cần khoảng sai số để các bên chuẩn bị phương án.');
    if (has('ignorepromo')) notes.push('Khuyến mãi năm nay khác năm ngoái (15% × 1 tuần so với 20% × 2 tuần).');
    if (!has('stockout')) notes.push('Kiểm tra lại số năm ngoái: hết hàng 12/42 ngày làm số bán thấp hơn nhu cầu.');
    if (p.post.channel === 'factory') notes.push('Con số cần được chốt ở họp S&OP trước khi đặt nhà máy.');
    if (p.post.channel === 'stores') notes.push('Dự báo cần các bên S&OP chốt trước.');
    if (p.post.channel === 'marketingonly') notes.push('Dự báo cần gửi cả nhóm S&OP để cùng chốt.');
    if (p.post.quote === 'supplier') notes.push('Hợp đồng giá mua chỉ chia sẻ cho Mua hàng và Tài chính.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/khoảng|–|-|kịch bản/.test(text)) notes.push('Email chưa nêu khoảng sai số.');
    if (!/hết hàng/.test(text)) notes.push('Email chưa giải thích vì sao số năm ngoái thấp hơn nhu cầu.');
    if (p.plan.channels.includes('order20000')) notes.push('Đặt 20.000 tạo tồn dư lớn sau Tết.');
    if (p.plan.channels.includes('order9900')) notes.push('Đặt 9.900 lặp lại tình trạng hết hàng.');
    if (p.plan.kpis.every(k => ['forecasts', 'meetings'].includes(k))) notes.push('Số lần cập nhật file và số cuộc họp không đo được dự báo đúng hay sai.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Dự báo nhu cầu mùa Tết cho một sản phẩm gia dụng: sửa số bán bị thấp do hết hàng, tách hiệu ứng khuyến mãi, đưa dự báo có khoảng sai số vào họp S&OP và đề xuất đặt theo kịch bản giữa kèm phương án bổ sung (dự án mô phỏng VAOVIEC.).'
};
