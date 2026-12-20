// MISSION_029 · Product Marketing Executive (Marketing sản phẩm) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Sản phẩm, đối thủ, khảo sát và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_029',
  role: 'Product Marketing Executive',
  roleVi: 'Chuyên viên Marketing sản phẩm',
  company: 'NOVA Commerce',
  manager: 'Anh Minh · Trưởng nhóm Marketing sản phẩm',
  managerShort: 'anh Minh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'launch',
    slug: 'product-marketing-executive',
    storageKey: 'vaoviec-workspace-mission-029-v1',
    caseName: 'NOVA Commerce · Định vị máy hút bụi cầm tay V2 trước ngày ra mắt',
    topic: 'marketing sản phẩm',
    tabs: { brief: 'Yêu cầu từ anh Minh', data: 'Khảo sát, thông số & đối thủ', evp: 'Thông điệp', post: 'Brief cho agency', plan: 'Kế hoạch ra mắt & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc khảo sát khách hàng, thông số V2 so với V1 và đối thủ, quy định về tuyên bố quảng cáo. Thông điệp mạnh nhất là điều khách quan tâm và mình chứng minh được.',
    pick: { count: 3, summary: 'Thông điệp', lead: 'Chọn đúng 3 thông điệp hoặc nhận định chính cho định vị và ghi số liệu chứng minh cho từng thông điệp.', placeholder: 'Số liệu: ví dụ “46% khách than pin yếu; V2 chạy 45 phút so với 25 phút của V1…”', error: 'Chọn đúng 3 thông điệp và ghi số liệu tối thiểu {min} ký tự cho mỗi thông điệp.' },
    write: { min: 150, summary: 'Brief', preview: 'email', sender: 'Bạn · Marketing sản phẩm, NOVA Commerce', quoteSource: 'files', lead: 'Viết email brief sáng tạo gửi agency. Câu đầu nêu khách hàng mục tiêu và thông điệp chính.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Brief ra mắt V2: pin 45 phút, nhẹ 1,3 kg cho người ở căn hộ', bodyLabel: 'Nội dung brief', bodyPlaceholder: 'Khách hàng mục tiêu, vấn đề của họ, thông điệp chính và bằng chứng, điều không được nói, sản phẩm cần giao, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Hoạt động ra mắt', summaryKpis: 'Chỉ số đo', lead: 'Chọn 1–3 hoạt động ra mắt và đúng 2 chỉ số đo hiệu quả.', channelLegend: 'Hoạt động ra mắt', kpiLegend: 'Chỉ số đo', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 1.500 máy trong 30 ngày, chuyển đổi trang sản phẩm ≥ 2,5%', error: 'Chọn ít nhất 1 hoạt động và đúng 2 chỉ số đo.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. NOVA sắp ra mắt máy hút bụi cầm tay V2 ngày 6/1, giá 2.290.000đ.',
    'Bản V1 bán 2 năm, khách khen gọn nhưng hay phàn nàn về pin.',
    'Bạn là chuyên viên marketing sản phẩm mới. Anh Minh giao bạn chọn thông điệp và gửi brief cho agency sáng tạo.'
  ],
  roleIntro: [
    'Chuyên viên Marketing sản phẩm hiểu khách hàng và đối thủ, xác định định vị và thông điệp, chuẩn bị tài liệu cho bán hàng, phối hợp ra mắt và đo hiệu quả sản phẩm trên thị trường.',
    'Một thông điệp hay mà không chứng minh được có thể khiến khách thất vọng và vi phạm quy định quảng cáo. Nghề này nối điều khách cần với điều sản phẩm thật sự làm được.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 thông điệp, viết brief cho agency, chọn hoạt động ra mắt và 2 chỉ số, rồi trả lời anh Minh.'
  ],
  brief: {
    from: 'Anh Minh',
    subject: 'Định vị và brief ra mắt máy hút bụi V2',
    body: [
      'Chào em,',
      'V2 ra mắt ngày 6/1. Em giúp anh: (1) chọn 3 thông điệp chính, có số liệu chứng minh; (2) viết brief gửi agency; (3) chọn hoạt động ra mắt và 2 chỉ số đo.',
      'Lưu ý: Giám đốc muốn quảng cáo "pin lâu nhất thị trường, êm nhất phân khúc" cho mạnh. Có bạn đề xuất gửi máy mẫu và thông tin giá cho KOL ngay từ hôm nay để lên bài sớm.',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'survey',
      title: 'Khảo sát khách dùng máy hút bụi cầm tay',
      meta: '400 người trả lời, tháng 11',
      head: ['Điều khiến khách không hài lòng nhất', 'Tỷ lệ'],
      rows: [
        ['Pin yếu, hút chưa xong đã hết', '46%'],
        ['Nặng tay khi hút trần, gầm giường', '28%'],
        ['Ồn', '14%'],
        ['Giá', '12%']
      ]
    },
    {
      id: 'specs',
      title: 'Thông số V2 so với V1 và đối thủ (giả lập)',
      meta: 'Đo theo cùng điều kiện ở chế độ thường',
      head: ['Mẫu', 'Thời gian pin', 'Khối lượng', 'Độ ồn', 'Giá'],
      rows: [
        ['NOVA V2', '45 phút', '1,3 kg', '72 dB', '2.290.000đ'],
        ['NOVA V1', '25 phút', '1,6 kg', '74 dB', '1.890.000đ'],
        ['Đối thủ A', '40 phút', '1,4 kg', '70 dB', '2.490.000đ'],
        ['Đối thủ B', '50 phút', '1,8 kg', '75 dB', '3.200.000đ']
      ]
    },
    {
      id: 'buyers',
      title: 'Chân dung người mua V1',
      meta: 'Từ dữ liệu đơn hàng ẩn danh',
      facts: [
        '62% người mua sống ở căn hộ dưới 70 m², đi làm giờ hành chính.',
        'Đánh giá 5 sao của V1 hay nhắc "gọn, cất tủ dễ"; đánh giá 1–2 sao nhắc "pin yếu" nhiều nhất.'
      ]
    },
    {
      id: 'rules',
      title: 'Quy định về tuyên bố quảng cáo & bảo mật',
      meta: 'Quy định nội bộ giả lập của NOVA',
      facts: [
        'Tuyên bố so sánh kiểu "nhất", "lâu nhất", "êm nhất" chỉ được dùng khi có kết quả đo đối chứng với toàn bộ sản phẩm cùng loại trên thị trường; NOVA chưa có kết quả này.',
        'Có thể nói đúng số đo của V2 và so sánh với V1 của chính NOVA.',
        'Giá và ngày bán chưa công bố trước 6/1; chỉ chia sẻ với đối tác đã ký cam kết bảo mật. Agency sáng tạo đã ký; KOL chưa ký.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ agency cần',
      tags: ['Được phép gửi agency đã ký bảo mật', 'Không gửi'],
      quotes: [
        { id: 'research', name: 'Tóm tắt khảo sát 400 khách và thông số V2 so với V1', role: 'Dữ liệu tổng hợp', text: 'Không có thông tin cá nhân khách.', consent: true },
        { id: 'cost', name: 'Bảng giá vốn V2 và kế hoạch giảm giá 3 tháng đầu', role: 'Tài liệu nội bộ mật', text: 'Giá nhập, biên lợi nhuận, lịch khuyến mãi.', consent: false }
      ],
      note: 'Giá vốn và kế hoạch giảm giá là tài liệu nội bộ, không gửi đối tác.'
    }
  ],
  pillars: [
    { id: 'battery', label: 'Pin 45 phút giải đúng phàn nàn lớn nhất', meta: '46% khách than pin; V2 45 phút so với 25 phút của V1' },
    { id: 'light', label: 'Nhẹ 1,3 kg cho người hút trần, gầm giường', meta: '28% than nặng tay; nhẹ hơn V1 0,3 kg, nhẹ nhất trong 4 mẫu đo' },
    { id: 'target', label: 'Khách mục tiêu là người ở căn hộ nhỏ, đi làm giờ hành chính', meta: '62% người mua V1' },
    { id: 'value', label: 'Giá thấp hơn đối thủ A mà pin lâu hơn', meta: '2,29 triệu so với 2,49 triệu; 45 so với 40 phút' },
    { id: 'longest', label: 'V2 có pin lâu nhất thị trường', meta: 'Ý kiến Giám đốc' },
    { id: 'quietest', label: 'V2 êm nhất phân khúc', meta: 'Ý kiến Giám đốc' },
    { id: 'cheap', label: 'Thông điệp chính nên là giá rẻ', meta: 'Giá' },
    { id: 'everyone', label: 'Nhắm tới tất cả mọi người để bán được nhiều nhất', meta: 'Khách hàng mục tiêu' }
  ],
  postChannels: [
    ['agency', 'Agency sáng tạo (đã ký cam kết bảo mật)'],
    ['kol', 'Nhóm KOL công nghệ, chưa ký bảo mật'],
    ['fanpage', 'Đăng ngay lên fanpage NOVA'],
    ['dealers', 'Nhóm Zalo các đại lý']
  ],
  planChannels: [
    ['demo', 'Video thử thật: V2 hút xong căn hộ 60 m² trong một lần sạc, so với V1'],
    ['trial', 'Cho 50 khách V1 đổi lên V2 dùng thử, xin phép đăng đánh giá'],
    ['sales', 'Tài liệu cho tư vấn viên: 3 câu hỏi khách hay hỏi về pin, khối lượng, độ ồn'],
    ['superlative', 'Banner "pin lâu nhất thị trường, êm nhất phân khúc"'],
    ['leak', 'Gửi máy mẫu và giá cho KOL từ hôm nay']
  ],
  kpis: [
    ['conv', 'Tỷ lệ chuyển đổi trang sản phẩm V2'],
    ['sales30', 'Số máy bán trong 30 ngày đầu'],
    ['recall', 'Tỷ lệ đánh giá nhắc tới pin hoặc khối lượng'],
    ['views', 'Lượt xem video ra mắt'],
    ['posts', 'Số bài đăng về V2']
  ],
  event: {
    id: 'E29-banner-giam-doc',
    at: '15:30',
    from: 'Anh Minh',
    subject: 'Giám đốc muốn sửa banner',
    body: [
      'Em ơi, Giám đốc xem bản nháp, muốn thêm dòng "Êm nhất phân khúc" lên banner chính vì "đối thủ cũng nói vậy".',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời Giám đốc thế nào?',
    hint: 'Gợi ý: số đo độ ồn so với đối thủ A, quy định về tuyên bố "nhất", câu thay thế đúng sự thật mà vẫn hấp dẫn.',
    min: 60
  },
  handoff: {
    subject: 'Định vị và kế hoạch ra mắt máy hút bụi V2',
    question: 'Thông điệp chính của V2 là gì, vì sao? Em trả lời thế nào với đề xuất "pin lâu nhất, êm nhất" và gửi KOL từ hôm nay?',
    hint: 'Nêu khách hàng mục tiêu, thông điệp kèm số liệu, điều không được nói và lý do, hoạt động ra mắt, chỉ số đo.'
  },
  stages: [['research', 'Hiểu khách & sản phẩm'], ['create', 'Thông điệp & brief'], ['handoff', 'Ra mắt & bàn giao']],
  assistant: {
    research: {
      title: 'Hiểu khách và sản phẩm',
      guided: [
        'Bắt đầu từ điều khách không hài lòng nhất, rồi tìm thông số V2 giải quyết điều đó.',
        'So sánh công bằng: cùng điều kiện đo, với V1 và đối thủ.',
        'Đọc quy định để biết điều gì nói được, điều gì không.'
      ],
      sample: 'Ghi chú mẫu — Khảo sát: pin 46%, nặng 28%, ồn 14%, giá 12%. V2 45 phút (V1 25, A 40, B 50), 1,3 kg (nhẹ nhất trong 4 mẫu), 72 dB (A êm hơn 70 dB), 2,29 triệu (A 2,49). 62% người mua V1 ở căn hộ dưới 70 m². Không được nói "nhất" khi chưa đo toàn thị trường; B pin 50 phút, A êm hơn.',
      self: [
        'Khách khó chịu nhất điều gì?',
        'V2 giải quyết điều đó bằng con số nào?',
        'Tuyên bố nào bị số liệu bác bỏ?'
      ]
    },
    evp: {
      title: 'Chọn 3 thông điệp',
      guided: [
        'Thông điệp tốt nối nhu cầu khách với bằng chứng, ví dụ "46% than pin; V2 45 phút so với 25 phút".',
        '"Pin lâu nhất" sai vì đối thủ B 50 phút; "êm nhất" sai vì đối thủ A 70 dB.',
        'Giá chỉ là lo ngại của 12% khách; nhắm tất cả mọi người làm thông điệp mờ nhạt.'
      ],
      sample: 'Ví dụ cho thông điệp "nhẹ" — Số liệu: 28% khách than nặng tay khi hút trần, gầm giường; V2 nặng 1,3 kg, nhẹ hơn V1 0,3 kg và nhẹ nhất trong 4 mẫu được đo.',
      self: [
        'Thông điệp có số liệu chứng minh không?',
        'Nó có trả lời đúng điều khách lo không?',
        'Có đối thủ nào làm thông điệp này sai không?'
      ]
    },
    post: {
      title: 'Viết brief cho agency',
      guided: [
        'Gửi agency đã ký bảo mật. Câu đầu: khách hàng mục tiêu và thông điệp chính.',
        'Nêu bằng chứng, điều không được nói, sản phẩm cần giao và hạn.',
        'Chỉ đính kèm tóm tắt khảo sát và thông số. Không gửi giá vốn, kế hoạch giảm giá.'
      ],
      sample: 'Tiêu đề: Brief ra mắt V2: pin 45 phút, nhẹ 1,3 kg cho người ở căn hộ. Nội dung: Chào anh chị, khách mục tiêu là người đi làm ở căn hộ dưới 70 m² (62% người mua V1). Thông điệp chính: "Hút xong cả nhà trong một lần sạc": pin 45 phút, gần gấp đôi V1 (25 phút), trả lời 46% khách than pin yếu; phụ: nhẹ 1,3 kg cho hút trần, gầm giường. Không dùng "nhất", "lâu nhất", "êm nhất". Cần: video thử thật 30 giây, 3 banner, hạn 26/12. Giá và ngày bán bảo mật tới 6/1. Em gửi kèm tóm tắt khảo sát và thông số.',
      self: [
        'Agency đọc câu đầu có biết nói với ai, nói gì không?',
        'Có ghi rõ điều không được nói không?',
        'Tệp đính kèm có lộ giá vốn không?'
      ]
    },
    plan: {
      title: 'Hoạt động ra mắt và chỉ số',
      guided: [
        'Hoạt động tốt chứng minh thông điệp: thử thật, khách dùng thật, tư vấn viên trả lời đúng.',
        'Banner "nhất" trái quy định; gửi KOL chưa ký bảo mật làm lộ giá và ngày bán.',
        'Chỉ số tốt đo bán hàng và thông điệp có đến được khách: chuyển đổi, số máy bán, đánh giá nhắc tới pin.'
      ],
      sample: 'Hoạt động: video thử thật hút căn hộ 60 m² một lần sạc; 50 khách V1 dùng thử V2, xin phép đăng đánh giá; tài liệu cho tư vấn viên. Chỉ số: tỷ lệ chuyển đổi trang V2 (≥ 2,5%) và số máy bán 30 ngày đầu (1.500).',
      self: [
        'Hoạt động nào chứng minh pin 45 phút?',
        'Hoạt động nào có thể làm lộ thông tin chưa công bố?',
        'Chỉ số có đo được bán hàng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Minh',
      guided: [
        'Trả lời thẳng: khách mục tiêu, thông điệp chính và bằng chứng.',
        'Trả lời đề xuất "nhất" bằng số đo đối thủ và quy định; trả lời KOL bằng bảo mật.',
        'Nêu hoạt động và chỉ số.'
      ],
      sample: 'Thông điệp chính: pin 45 phút, hút xong cả nhà trong một lần sạc, vì 46% khách than pin yếu; phụ là nhẹ 1,3 kg. Khách mục tiêu là người đi làm ở căn hộ nhỏ (62% người mua V1). Không nên dùng "pin lâu nhất" (đối thủ B 50 phút) hay "êm nhất" (đối thủ A 70 dB, V2 72 dB), quy định cũng không cho phép khi chưa đo toàn thị trường; mình nói "pin gần gấp đôi V1" thì đúng và vẫn mạnh. Chưa gửi KOL vì họ chưa ký bảo mật, giá chưa công bố. Em đo chuyển đổi trang V2 và số máy bán 30 ngày.',
      self: [
        'Bạn có nêu bằng chứng cho thông điệp không?',
        'Câu trả lời cho Giám đốc có đưa phương án thay thế không?',
        'Chỉ số có mục tiêu rõ không?'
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
        'Nếu là agency, bạn có đủ thông tin để làm video và banner không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('longest')) notes.push('Đối thủ B chạy 50 phút, lâu hơn V2. "Pin lâu nhất thị trường" là sai và trái quy định.');
    if (has('quietest')) notes.push('Đối thủ A 70 dB, êm hơn V2 72 dB. Không thể nói "êm nhất".');
    if (has('cheap')) notes.push('Giá chỉ là lo ngại của 12% khách; pin (46%) và khối lượng (28%) quan trọng hơn.');
    if (has('everyone')) notes.push('62% người mua là người đi làm ở căn hộ nhỏ. Nhắm tất cả mọi người làm thông điệp mờ nhạt.');
    if (!has('battery')) notes.push('Kiểm tra lại phàn nàn lớn nhất: 46% khách than pin, V2 45 phút so với 25 phút của V1.');
    if (p.post.channel === 'kol') notes.push('KOL chưa ký cam kết bảo mật; giá và ngày bán chưa được công bố.');
    if (p.post.channel === 'fanpage') notes.push('Brief là tài liệu cho agency, không đăng công khai trước ngày ra mắt.');
    if (p.post.channel === 'dealers') notes.push('Brief sáng tạo gửi agency. Thông tin chưa công bố không gửi nhóm đại lý.');
    if (p.post.quote === 'cost') notes.push('Giá vốn và kế hoạch giảm giá là tài liệu mật, không gửi agency.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (/lâu nhất|êm nhất|tốt nhất|số 1/.test(text) && !/không (dùng|nói)/.test(text)) notes.push('Brief đang dùng tuyên bố "nhất" chưa chứng minh được.');
    if (!/45 phút|45 phut|pin/.test(text)) notes.push('Brief chưa nêu thông điệp pin 45 phút, điều 46% khách quan tâm.');
    if (p.plan.channels.includes('superlative')) notes.push('Banner "lâu nhất, êm nhất" bị số đo đối thủ bác bỏ và trái quy định.');
    if (p.plan.channels.includes('leak')) notes.push('Gửi giá cho KOL chưa ký bảo mật làm lộ thông tin trước 6/1.');
    if (p.plan.kpis.every(k => ['views', 'posts'].includes(k))) notes.push('Lượt xem và số bài đăng không cho biết có bán được máy. Hãy đo chuyển đổi hoặc số máy bán.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Xây dựng định vị cho sản phẩm mới từ khảo sát 400 khách và so sánh thông số với đối thủ; chọn thông điệp có bằng chứng (pin 45 phút, nhẹ 1,3 kg), loại bỏ tuyên bố "nhất" chưa chứng minh được, viết brief cho agency và chỉ số ra mắt (dự án mô phỏng VAOVIEC.).'
};
