// MISSION_059 · Logistics Sales Executive tại NOVA Logistics.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khách hàng, báo giá và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_059',
  role: 'Logistics Sales Executive',
  roleVi: 'Chuyên viên Kinh doanh logistics',
  company: 'NOVA Logistics',
  manager: 'Anh Dũng · Trưởng phòng Kinh doanh',
  managerShort: 'anh Dũng',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'ratecard',
    slug: 'logistics-sales',
    storageKey: 'vaoviec-workspace-mission-059-v1',
    caseName: 'NOVA Logistics · Chào giá vận chuyển nội địa cho chuỗi mỹ phẩm Hoa Sen',
    topic: 'kinh doanh logistics',
    tabs: { brief: 'Yêu cầu từ anh Dũng', data: 'Nhu cầu khách, chi phí & đối thủ', evp: 'Nhận định', post: 'Email báo giá', plan: 'Đề xuất & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc yêu cầu của khách, cơ cấu chi phí và báo giá đối thủ. Kinh doanh logistics tốt chào giá dựa trên điều khách thật sự cần và chi phí thật, không chạy đua giá thấp nhất.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho báo giá và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Khách mất 4,2% đơn do hàng vỡ, mỗi tháng khoảng 95 triệu…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Kinh doanh, NOVA Logistics', quoteSource: 'files', lead: 'Viết email báo giá gửi chị Ngọc, Trưởng bộ phận Chuỗi cung ứng của Hoa Sen. Câu đầu nêu đề xuất và lợi ích chính.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: NOVA đề xuất giao 2 ngày, cam kết vỡ dưới 1%, chạy thử 1 tháng ở 20 cửa hàng', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Đề xuất, giá, cam kết dịch vụ, lợi ích cho khách bằng số, chạy thử, lịch…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Đề xuất', summaryKpis: 'Chỉ số cam kết', lead: 'Chọn 1–3 nội dung đề xuất và đúng 2 chỉ số cam kết với khách.', channelLegend: 'Đề xuất', kpiLegend: 'Chỉ số cam kết', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ vỡ dưới 1%, 95% đơn giao trong 2 ngày', error: 'Chọn ít nhất 1 nội dung và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Logistics là công ty vận chuyển giả lập, có kho và xe tải phục vụ doanh nghiệp bán lẻ.',
    'Chuỗi mỹ phẩm Hoa Sen (giả lập) có 85 cửa hàng, đang mời 3 công ty chào giá vận chuyển từ kho tới cửa hàng.',
    'Bạn là chuyên viên kinh doanh mới. Anh Dũng giao bạn chuẩn bị báo giá.'
  ],
  roleIntro: [
    'Chuyên viên Kinh doanh logistics tìm khách, hiểu nhu cầu vận chuyển và kho, phối hợp với Vận hành để tính chi phí, chào giá, đàm phán hợp đồng và chăm sóc khách sau khi ký.',
    'Khi khách so giá, phản xạ là giảm giá thấp hơn đối thủ. Nghề này tìm điều khách đang mất tiền nhất và chứng minh mình giải quyết được, với mức giá vẫn có lãi.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email báo giá, chọn nội dung đề xuất và 2 chỉ số, rồi trả lời anh Dũng.'
  ],
  brief: {
    from: 'Anh Dũng',
    subject: 'Báo giá Hoa Sen',
    body: [
      'Chào em,',
      'Em chuẩn bị giúp anh: (1) chọn 3 nhận định, có số; (2) viết email báo giá cho chị Ngọc; (3) chọn nội dung đề xuất và 2 chỉ số cam kết.',
      'Lưu ý: có bạn muốn "chào thấp hơn đối thủ 15% để chắc thắng". Có bạn khác muốn "cam kết giao trong 24 giờ cho mọi cửa hàng".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'needs',
      title: 'Yêu cầu và vấn đề hiện tại của Hoa Sen',
      meta: 'Từ cuộc gặp với chị Ngọc',
      facts: [
        '12.000 thùng/tháng tới 85 cửa hàng; hiện giao trung bình 3,5 ngày.',
        'Tỷ lệ hàng vỡ, móp 4,2%; Hoa Sen ước tính mất khoảng 95 triệu/tháng vì hàng hỏng và hết hàng trên kệ.',
        'Chị Ngọc: "Giá quan trọng, nhưng vỡ hàng và giao chậm mới là điều sếp tôi hỏi mỗi tuần."'
      ]
    },
    {
      id: 'cost',
      title: 'Chi phí của NOVA',
      meta: 'Từ phòng Vận hành',
      head: ['Hạng mục', 'Mỗi thùng'],
      rows: [
        ['Chi phí vận chuyển và kho', '21.000đ'],
        ['Đóng gói chống sốc (giảm vỡ xuống dưới 1% theo khách mỹ phẩm khác)', '+2.000đ'],
        ['Giao trong 24 giờ cho cửa hàng tỉnh xa (25/85 cửa hàng)', '+9.000đ'],
        ['Giá đề xuất có lãi (biên 15%)', '27.000đ (có chống sốc, giao 2 ngày)']
      ]
    },
    {
      id: 'rival',
      title: 'Thông tin đối thủ',
      meta: 'Thông tin thị trường',
      facts: [
        'Đối thủ A chào 24.000đ/thùng, giao 3 ngày, không cam kết tỷ lệ vỡ.',
        'Đối thủ B là đơn vị hiện tại của Hoa Sen: 23.000đ/thùng.'
      ]
    },
    {
      id: 'value',
      title: 'Tính lợi ích cho khách',
      meta: 'Ghi chú của bạn',
      facts: [
        'Chênh giá so với đối thủ A: 3.000đ × 12.000 = 36 triệu/tháng.',
        'Giảm vỡ từ 4,2% xuống dưới 1% và giao nhanh hơn: Hoa Sen giảm khoảng 70 triệu/tháng thiệt hại.',
        'Chào thấp hơn đối thủ 15% (~20.400đ) thấp hơn chi phí 21.000đ: lỗ trên mỗi thùng.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ khách cần',
      tags: ['Phù hợp gửi khách', 'Không gửi khách'],
      quotes: [
        { id: 'proposal', name: 'Đề xuất dịch vụ: quy trình đóng gói, thời gian giao, cam kết, kế hoạch chạy thử', role: 'Tài liệu chào hàng', text: 'Không có chi phí nội bộ.', consent: true },
        { id: 'costsheet', name: 'Bảng chi phí nội bộ và biên lợi nhuận của NOVA', role: 'Tài liệu nội bộ', text: 'Bí mật kinh doanh.', consent: false }
      ],
      note: 'Chi phí nội bộ và biên lợi nhuận là bí mật kinh doanh.'
    }
  ],
  pillars: [
    { id: 'damage', label: 'Vấn đề lớn nhất của khách là hàng vỡ và giao chậm', meta: 'Vỡ 4,2%, giao 3,5 ngày, mất ~95 triệu/tháng' },
    { id: 'valuecalc', label: 'Giải pháp giảm vỡ giúp khách tiết kiệm nhiều hơn phần chênh giá', meta: 'Tiết kiệm ~70 triệu so với chênh 36 triệu/tháng' },
    { id: 'priceok', label: 'Giá 27.000đ vẫn có lãi và có chống sốc, giao 2 ngày', meta: 'Chi phí 21.000 + 2.000; biên 15%' },
    { id: 'pilot', label: 'Chạy thử giúp khách kiểm chứng trước khi ký cả chuỗi', meta: '1 tháng, 20 cửa hàng' },
    { id: 'undercut', label: 'Chào thấp hơn đối thủ 15% để chắc thắng', meta: '~20.400đ/thùng' },
    { id: 'h24', label: 'Cam kết giao trong 24 giờ cho mọi cửa hàng', meta: 'Gây ấn tượng' },
    { id: 'pricefirst', label: 'Chỉ nói về giá vì khách đang so giá', meta: 'Đơn giản' },
    { id: 'badmouth', label: 'Nói xấu đơn vị hiện tại của khách', meta: 'Để nổi bật' }
  ],
  postChannels: [
    ['ngoc', 'Chị Ngọc · Trưởng bộ phận Chuỗi cung ứng Hoa Sen, đồng gửi anh Dũng'],
    ['ceo', 'Tổng giám đốc Hoa Sen, bỏ qua chị Ngọc'],
    ['stores', 'Quản lý 85 cửa hàng Hoa Sen'],
    ['rivals', 'Các công ty logistics khác']
  ],
  planChannels: [
    ['pkg', 'Giá 27.000đ/thùng gồm đóng gói chống sốc, giao trong 2 ngày'],
    ['trial', 'Chạy thử 1 tháng ở 20 cửa hàng, báo cáo tỷ lệ vỡ và thời gian giao hằng tuần'],
    ['penalty', 'Cam kết hoàn phí khi tỷ lệ vỡ vượt 1% trong tháng'],
    ['cheap', 'Giá 20.400đ/thùng'],
    ['h24all', 'Giao 24 giờ cho cả 85 cửa hàng không tính thêm phí']
  ],
  kpis: [
    ['breakage', 'Tỷ lệ hàng vỡ, móp'],
    ['ontime', 'Tỷ lệ đơn giao trong 2 ngày'],
    ['costpercase', 'Tổng chi phí mỗi thùng tính cả thiệt hại hàng hỏng'],
    ['trucks', 'Số xe tải sử dụng'],
    ['calls', 'Số cuộc gọi chăm sóc khách']
  ],
  event: {
    id: 'E59-ngoc-hoi-gia',
    at: '15:20',
    from: 'Anh Dũng',
    subject: 'Chị Ngọc nhắn',
    body: [
      'Em ơi, chị Ngọc nhắn: "Bên A chào 24.000. NOVA có xuống được bằng không? Sếp tôi chỉ nhìn bảng giá."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Ngọc thế nào?',
    hint: 'Gợi ý: so tổng chi phí gồm hàng vỡ (tiết kiệm ~70 triệu so với chênh 36 triệu), đề xuất chạy thử để sếp chị thấy số thật, cam kết hoàn phí nếu vỡ vượt 1%, không hạ giá dưới mức có lãi.',
    min: 60
  },
  handoff: {
    subject: 'Báo giá Hoa Sen',
    question: 'Mình nên chào gì và với giá nào? Em trả lời thế nào với ý kiến chào thấp hơn 15% và cam kết 24 giờ cho mọi cửa hàng?',
    hint: 'Nêu vấn đề của khách, lợi ích bằng số, giá và lãi, chạy thử, chỉ số cam kết.'
  },
  stages: [['research', 'Hiểu khách'], ['create', 'Nhận định & email'], ['handoff', 'Đề xuất & bàn giao']],
  assistant: {
    research: {
      title: 'Hiểu khách',
      guided: [
        'Tìm điều khách đang mất tiền nhất.',
        'Tính chi phí thật của NOVA cho từng mức dịch vụ.',
        'So lợi ích cho khách với chênh lệch giá.'
      ],
      sample: 'Ghi chú mẫu — 12.000 thùng/tháng, 85 cửa hàng, giao 3,5 ngày, vỡ 4,2%, mất ~95 triệu/tháng. Chi phí NOVA 21.000 + chống sốc 2.000; 24 giờ tỉnh xa +9.000 (25 cửa hàng). Giá 27.000đ (biên 15%), giao 2 ngày. Đối thủ A 24.000, B 23.000. Chênh A 36 triệu/tháng; giảm thiệt hại ~70 triệu. Thấp hơn 15% ~20.400 < chi phí.',
      self: [
        'Khách lo điều gì nhất?',
        'Mức giá nào vẫn có lãi?',
        'Khách được lợi bao nhiêu nếu chọn NOVA?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "giảm vỡ giúp khách tiết kiệm ~70 triệu so với chênh giá 36 triệu".',
        'Chào thấp hơn 15% là bán lỗ; 24 giờ cho mọi cửa hàng tốn thêm 9.000đ/thùng ở tỉnh xa.',
        'Nói xấu đối thủ làm mất uy tín của mình.'
      ],
      sample: 'Ví dụ cho nhận định "lợi ích hơn chênh giá" — Số liệu: NOVA cao hơn A 3.000đ/thùng, tức 36 triệu/tháng; nhưng giảm vỡ từ 4,2% xuống dưới 1% và giao nhanh hơn giúp Hoa Sen giảm khoảng 70 triệu thiệt hại mỗi tháng.',
      self: [
        'Nhận định có số không?',
        'Nó nói về điều khách quan tâm không?',
        'NOVA có làm được và có lãi không?'
      ]
    },
    post: {
      title: 'Viết email báo giá',
      guided: [
        'Gửi chị Ngọc, đồng gửi anh Dũng. Câu đầu: đề xuất và lợi ích chính.',
        'Nêu giá, cam kết, lợi ích bằng số, chạy thử, lịch.',
        'Chỉ đính kèm đề xuất dịch vụ. Không gửi bảng chi phí nội bộ.'
      ],
      sample: 'Tiêu đề: NOVA đề xuất giao 2 ngày, cam kết vỡ dưới 1%, chạy thử 1 tháng ở 20 cửa hàng. Nội dung: Chào chị Ngọc, NOVA đề xuất giá 27.000đ/thùng, gồm đóng gói chống sốc và giao trong 2 ngày tới cả 85 cửa hàng. Với khách mỹ phẩm khác, cách đóng gói này giữ tỷ lệ vỡ dưới 1%; nếu vượt 1% trong tháng, NOVA hoàn phí phần vượt. Với 12.000 thùng/tháng, phần chênh so với mức 24.000 là khoảng 36 triệu, trong khi thiệt hại vỡ và giao chậm hiện khoảng 95 triệu/tháng có thể giảm khoảng 70 triệu. Em đề xuất chạy thử 1 tháng ở 20 cửa hàng để chị và sếp chị thấy số thật. Em gửi kèm đề xuất dịch vụ.',
      self: [
        'Chị Ngọc đọc câu đầu có biết NOVA đề xuất gì không?',
        'Lợi ích có bằng số không?',
        'Tệp đính kèm có chi phí nội bộ không?'
      ]
    },
    plan: {
      title: 'Đề xuất và chỉ số',
      guided: [
        'Đề xuất tốt nhắm đúng vấn đề, có lãi, có cam kết và cách kiểm chứng.',
        'Giá 20.400 lỗ; 24 giờ miễn phí cho mọi cửa hàng làm mất lãi.',
        'Chỉ số cam kết nên đo điều khách quan tâm: tỷ lệ vỡ, giao đúng hạn, tổng chi phí.'
      ],
      sample: 'Đề xuất: 27.000đ gồm chống sốc, giao 2 ngày; chạy thử 1 tháng 20 cửa hàng; hoàn phí khi vỡ vượt 1%. Chỉ số: tỷ lệ vỡ (< 1%) và tỷ lệ giao trong 2 ngày (≥ 95%).',
      self: [
        'Đề xuất có giải quyết vấn đề của khách không?',
        'NOVA có lãi không?',
        'Chỉ số có đo được cam kết không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Dũng',
      guided: [
        'Trả lời thẳng: chào gì, giá nào.',
        'Trả lời ý kiến giảm 15% và 24 giờ bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Em đề xuất chào 27.000đ/thùng gồm chống sốc, giao 2 ngày, cam kết vỡ dưới 1% và chạy thử 1 tháng ở 20 cửa hàng. Vấn đề lớn nhất của Hoa Sen là vỡ 4,2% và giao 3,5 ngày, mất khoảng 95 triệu/tháng; mình giúp giảm khoảng 70 triệu, lớn hơn phần chênh 36 triệu so với đối thủ A. Chào thấp hơn 15% (~20.400đ) là dưới chi phí 21.000đ, lỗ mỗi thùng. Cam kết 24 giờ cho mọi cửa hàng tốn thêm 9.000đ/thùng ở 25 cửa hàng tỉnh xa mà khách không yêu cầu. Em theo dõi tỷ lệ vỡ và tỷ lệ giao trong 2 ngày.',
      self: [
        'Bạn có nêu lợi ích bằng số không?',
        'Giá có lãi không?',
        'Có cách để khách kiểm chứng không?'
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
        'Nếu là chị Ngọc, bạn có thuyết phục được sếp bằng email này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('undercut')) notes.push('Thấp hơn 15% (~20.400đ) là dưới chi phí 21.000đ, lỗ mỗi thùng.');
    if (has('h24')) notes.push('24 giờ cho 25 cửa hàng tỉnh xa tốn thêm 9.000đ/thùng, khách không yêu cầu.');
    if (has('pricefirst')) notes.push('Khách mất ~95 triệu/tháng vì vỡ và giao chậm; chỉ nói giá bỏ lỡ lợi thế.');
    if (has('badmouth')) notes.push('Nói xấu đối thủ làm giảm uy tín; dùng số liệu của khách thay thế.');
    if (!has('damage')) notes.push('Kiểm tra lại vấn đề của khách: vỡ 4,2%, giao 3,5 ngày, mất ~95 triệu/tháng.');
    if (p.post.channel === 'ceo') notes.push('Người phụ trách lựa chọn là chị Ngọc; bỏ qua chị làm mất quan hệ.');
    if (p.post.channel === 'stores') notes.push('Báo giá gửi người ra quyết định, không gửi cửa hàng.');
    if (p.post.channel === 'rivals') notes.push('Báo giá là thông tin của khách, không gửi đối thủ.');
    if (p.post.quote === 'costsheet') notes.push('Chi phí nội bộ và biên lợi nhuận là bí mật kinh doanh.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/vỡ/.test(text)) notes.push('Email chưa nói tới vấn đề hàng vỡ của khách.');
    if (!/chạy thử|thử/.test(text)) notes.push('Email chưa đề xuất chạy thử để khách kiểm chứng.');
    if (p.plan.channels.includes('cheap')) notes.push('Giá 20.400đ thấp hơn chi phí.');
    if (p.plan.channels.includes('h24all')) notes.push('24 giờ miễn phí cho mọi cửa hàng làm mất lãi.');
    if (p.plan.kpis.every(k => ['trucks', 'calls'].includes(k))) notes.push('Số xe và số cuộc gọi không đo được cam kết với khách.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Chuẩn bị báo giá vận chuyển cho chuỗi 85 cửa hàng: tính lợi ích cho khách (giảm ~70 triệu/tháng thiệt hại vỡ, lớn hơn chênh giá 36 triệu), giữ giá có lãi, đề xuất chạy thử và cam kết tỷ lệ vỡ thay vì giảm giá dưới chi phí (dự án mô phỏng VAOVIEC.).'
};
