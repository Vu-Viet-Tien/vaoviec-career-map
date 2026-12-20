// MISSION_043 · Brand Executive (Marketing thương hiệu) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khảo sát thương hiệu, đối thủ và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_043',
  role: 'Brand Executive',
  roleVi: 'Chuyên viên Marketing thương hiệu',
  company: 'NOVA Commerce',
  manager: 'Chị Hằng · Trưởng nhóm Thương hiệu',
  managerShort: 'chị Hằng',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'brandbook',
    slug: 'brand-executive',
    storageKey: 'vaoviec-workspace-mission-043-v1',
    caseName: 'NOVA Commerce · Kế hoạch thương hiệu đồ gia dụng NOVA năm tới',
    topic: 'marketing thương hiệu',
    tabs: { brief: 'Yêu cầu từ chị Hằng', data: 'Khảo sát thương hiệu & điểm chạm', evp: 'Nhận định', post: 'Email triển khai', plan: 'Kế hoạch & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc khảo sát sức khoẻ thương hiệu, liên tưởng của khách, bằng chứng sản phẩm và kiểm tra điểm chạm tại cửa hàng. Thương hiệu mạnh lên khi điều khách nghĩ khớp với điều mình chứng minh được.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho kế hoạch thương hiệu và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “62% biết NOVA nhưng chỉ 18% cân nhắc mua; 41% sợ nhanh hỏng…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Thương hiệu, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi chị Lan, trưởng nhóm Trade Marketing, về việc thống nhất nhận diện tại cửa hàng. Câu đầu nêu việc cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Thay vật phẩm sai nhận diện tại 84 cửa hàng trước 15/1', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, vì sao, số cửa hàng, thông điệp thống nhất, tài liệu, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Hoạt động thương hiệu', summaryKpis: 'Chỉ số đo', lead: 'Chọn 1–3 hoạt động trong ngân sách 800 triệu và đúng 2 chỉ số đo sức khoẻ thương hiệu.', channelLegend: 'Hoạt động thương hiệu', kpiLegend: 'Chỉ số đo', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ cân nhắc mua từ 18% lên 25% sau 12 tháng', error: 'Chọn ít nhất 1 hoạt động và đúng 2 chỉ số đo.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, có thương hiệu đồ gia dụng NOVA bán online và tại 120 cửa hàng đối tác.',
    'Ngân sách thương hiệu năm tới là 800 triệu.',
    'Bạn là chuyên viên marketing thương hiệu mới. Chị Hằng giao bạn đề xuất kế hoạch năm tới.'
  ],
  roleIntro: [
    'Chuyên viên Marketing thương hiệu theo dõi sức khoẻ thương hiệu, giữ hình ảnh và thông điệp nhất quán ở mọi điểm chạm, triển khai chiến dịch dài hạn và phối hợp với các nhóm bán hàng, trade marketing, agency.',
    'Đổi logo hay mời người nổi tiếng nghe hấp dẫn nhưng tốn kém. Nghề này tìm điều đang cản khách chọn thương hiệu và sửa bằng bằng chứng, sự nhất quán.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email triển khai, chọn hoạt động và 2 chỉ số, rồi trả lời chị Hằng.'
  ],
  brief: {
    from: 'Chị Hằng',
    subject: 'Kế hoạch thương hiệu NOVA năm tới',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 nhận định từ khảo sát, có số; (2) viết email cho chị Lan về nhận diện tại cửa hàng; (3) chọn hoạt động trong 800 triệu và 2 chỉ số.',
      'Lưu ý: Giám đốc muốn mời ca sĩ nổi tiếng làm đại sứ, phí 2 tỷ. Có bạn đề xuất đổi logo mới cho "trẻ trung".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'tracking',
      title: 'Khảo sát sức khoẻ thương hiệu',
      meta: '600 người mua đồ gia dụng, tháng 11',
      head: ['Chỉ số', 'NOVA', 'Đối thủ A'],
      rows: [
        ['Biết thương hiệu (có gợi ý)', '62%', '70%'],
        ['Cân nhắc mua', '18%', '31%'],
        ['Liên tưởng "rẻ"', '48%', '20%'],
        ['Liên tưởng "bền"', '12%', '35%']
      ]
    },
    {
      id: 'barriers',
      title: 'Lý do chưa cân nhắc NOVA',
      meta: 'Người biết NOVA nhưng chưa cân nhắc',
      facts: [
        '41% "sợ nhanh hỏng", 22% "chưa thấy ai dùng", 15% "giá", 12% "không nhớ đặc điểm".',
        'Người đã mua NOVA chấm hài lòng 4,5/5; 63% sẵn sàng giới thiệu.'
      ]
    },
    {
      id: 'proof',
      title: 'Bằng chứng sản phẩm',
      meta: 'Từ nhóm Chất lượng',
      facts: [
        'NOVA bảo hành 3 năm; đối thủ A bảo hành 1 năm.',
        'Tỷ lệ đổi trả do lỗi của NOVA 1,2% trong 12 tháng.',
        'Logo hiện tại được 62% người nhận ra; đổi logo cần thay toàn bộ bao bì, ước tính 1,1 tỷ.'
      ]
    },
    {
      id: 'audit',
      title: 'Kiểm tra điểm chạm tại 120 cửa hàng',
      meta: 'Nhóm Trade Marketing, tháng 11',
      facts: [
        '84 cửa hàng (70%) dùng vật phẩm logo cũ hoặc sai màu; có 5 câu khẩu hiệu khác nhau đang lưu hành.',
        'Chỉ 20% vật phẩm nhắc tới bảo hành 3 năm; phần lớn ghi "giá sốc".'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Trade Marketing', 'Không gửi'],
      quotes: [
        { id: 'guideline', name: 'Bộ nhận diện chuẩn và mẫu vật phẩm mới nhấn bảo hành 3 năm', role: 'Tài liệu triển khai', text: 'Logo, màu, khẩu hiệu thống nhất.', consent: true },
        { id: 'raw', name: 'Dữ liệu thô khảo sát có số điện thoại 600 người trả lời', role: 'Dữ liệu cá nhân', text: 'Không cần để thay vật phẩm.', consent: false }
      ],
      note: 'Dữ liệu cá nhân người trả lời khảo sát chỉ dùng cho mục đích khảo sát đã thông báo.'
    }
  ],
  pillars: [
    { id: 'funnel', label: 'Khách biết NOVA nhưng ít cân nhắc mua', meta: 'Biết 62%, cân nhắc 18% (A: 31%)' },
    { id: 'durable', label: 'Rào cản lớn nhất là sợ nhanh hỏng, trong khi NOVA bảo hành 3 năm', meta: '41% sợ hỏng; liên tưởng "bền" 12%; đổi trả lỗi 1,2%' },
    { id: 'consistency', label: 'Nhận diện tại cửa hàng không nhất quán, nhấn giá thay vì độ bền', meta: '70% cửa hàng sai nhận diện; 5 khẩu hiệu; 20% vật phẩm nhắc bảo hành' },
    { id: 'advocacy', label: 'Người đã dùng hài lòng và sẵn sàng giới thiệu', meta: '4,5/5; 63%; 22% "chưa thấy ai dùng"' },
    { id: 'celebrity', label: 'Mời ca sĩ nổi tiếng làm đại sứ', meta: 'Phí 2 tỷ' },
    { id: 'newlogo', label: 'Đổi logo mới cho trẻ trung', meta: 'Thay bao bì ~1,1 tỷ' },
    { id: 'cheapest', label: 'Định vị NOVA là rẻ nhất', meta: 'Đang được liên tưởng "rẻ" 48%' },
    { id: 'reach', label: 'Tăng độ nhận biết là ưu tiên số 1', meta: 'Biết 62%' }
  ],
  postChannels: [
    ['lan', 'Chị Lan · Trưởng nhóm Trade Marketing, đồng gửi chị Hằng'],
    ['stores', 'Gửi thẳng 120 cửa hàng đối tác'],
    ['agencyall', 'Agency quảng cáo, kèm dữ liệu khảo sát'],
    ['press', 'Báo chí']
  ],
  planChannels: [
    ['proofcamp', 'Chiến dịch "bền 3 năm": video thử độ bền, câu chuyện khách đã dùng, nhấn bảo hành'],
    ['posm', 'Thống nhất nhận diện và thay vật phẩm tại 84 cửa hàng, một khẩu hiệu'],
    ['reviews', 'Mời khách đã mua đánh giá và giới thiệu, hiển thị đánh giá tại cửa hàng và trang sản phẩm'],
    ['star', 'Ký hợp đồng ca sĩ đại sứ 2 tỷ'],
    ['rebrand', 'Đổi logo và toàn bộ bao bì']
  ],
  kpis: [
    ['consider', 'Tỷ lệ cân nhắc mua NOVA'],
    ['assoc', 'Tỷ lệ liên tưởng NOVA với "bền"'],
    ['compliance', 'Tỷ lệ cửa hàng dùng đúng nhận diện'],
    ['impressions', 'Lượt hiển thị quảng cáo'],
    ['likes', 'Lượt thích trên fanpage']
  ],
  event: {
    id: 'E43-khau-hieu-re',
    at: '15:30',
    from: 'Chị Hằng',
    subject: 'Giám đốc muốn đổi khẩu hiệu',
    body: [
      'Em ơi, Giám đốc thấy đối thủ giảm giá mạnh, muốn đổi khẩu hiệu thành "NOVA, rẻ nhất thị trường" cho dễ bán dịp Tết.',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời Giám đốc thế nào?',
    hint: 'Gợi ý: liên tưởng "rẻ" đang 48% mà cân nhắc chỉ 18%, rào cản là sợ hỏng, tuyên bố "rẻ nhất" khó chứng minh, khuyến mãi Tết có thể làm riêng mà không đổi khẩu hiệu.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch thương hiệu NOVA năm tới',
    question: 'Thương hiệu NOVA cần tập trung vào điều gì năm tới? Em trả lời thế nào với đề xuất mời ca sĩ 2 tỷ và đổi logo?',
    hint: 'Nêu vấn đề từ khảo sát, bằng chứng, nhất quán điểm chạm, hoạt động trong 800 triệu, chỉ số sức khoẻ thương hiệu.'
  },
  stages: [['research', 'Đọc sức khoẻ thương hiệu'], ['create', 'Nhận định & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc sức khoẻ thương hiệu',
      guided: [
        'Xem phễu: biết, cân nhắc, liên tưởng. Chỗ nào rơi nhiều nhất?',
        'Tìm lý do khách chưa chọn và bằng chứng sản phẩm trả lời được lý do đó.',
        'Kiểm tra điểm chạm: khách đang nhìn thấy thông điệp gì?'
      ],
      sample: 'Ghi chú mẫu — Biết 62% (A 70%), cân nhắc 18% (A 31%): rơi ở bước cân nhắc. Liên tưởng "rẻ" 48%, "bền" 12%. Rào cản: sợ hỏng 41%, chưa thấy ai dùng 22%. Bằng chứng: bảo hành 3 năm (A 1 năm), đổi trả lỗi 1,2%, khách hài lòng 4,5/5, 63% giới thiệu. Cửa hàng: 70% sai nhận diện, 5 khẩu hiệu, 20% vật phẩm nhắc bảo hành. Ngân sách 800 triệu; ca sĩ 2 tỷ; đổi bao bì 1,1 tỷ.',
      self: [
        'Vấn đề là ít người biết hay ít người cân nhắc?',
        'Bằng chứng nào trả lời nỗi sợ của khách?',
        'Cửa hàng đang nói gì với khách?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "41% sợ nhanh hỏng, NOVA bảo hành 3 năm".',
        'Biết 62% đã khá; tăng nhận biết không giải quyết bước cân nhắc.',
        'Ca sĩ và logo mới vượt ngân sách, không trả lời nỗi sợ hỏng.'
      ],
      sample: 'Ví dụ cho nhận định "nhất quán" — Số liệu: 84/120 cửa hàng dùng vật phẩm logo cũ hoặc sai màu, có 5 khẩu hiệu; chỉ 20% vật phẩm nhắc bảo hành 3 năm, phần lớn ghi "giá sốc", củng cố liên tưởng "rẻ" (48%).',
      self: [
        'Nhận định có số không?',
        'Nó có giải thích vì sao khách chưa chọn NOVA không?',
        'Nó có nằm trong ngân sách không?'
      ]
    },
    post: {
      title: 'Viết email triển khai',
      guided: [
        'Gửi chị Lan, đồng gửi chị Hằng. Câu đầu: việc cần làm và hạn.',
        'Nêu số cửa hàng, vì sao, thông điệp thống nhất (bền, bảo hành 3 năm), tài liệu.',
        'Chỉ đính kèm bộ nhận diện chuẩn. Không gửi dữ liệu thô khảo sát.'
      ],
      sample: 'Tiêu đề: Thay vật phẩm sai nhận diện tại 84 cửa hàng trước 15/1. Nội dung: Chào chị Lan, nhờ chị cho thay vật phẩm tại 84 cửa hàng đang dùng logo cũ hoặc sai màu trước 15/1, và chỉ dùng một khẩu hiệu thống nhất. Khảo sát cho thấy 41% khách chưa cân nhắc NOVA vì sợ nhanh hỏng, trong khi chỉ 20% vật phẩm nhắc bảo hành 3 năm. Mẫu mới nhấn "Bền 3 năm, bảo hành 3 năm" thay cho "giá sốc". Em gửi kèm bộ nhận diện chuẩn và mẫu vật phẩm. Chị cần em hỗ trợ đặt in thì báo em nhé.',
      self: [
        'Chị Lan đọc câu đầu có biết làm gì, hạn khi nào không?',
        'Có lý do vì sao cần đổi không?',
        'Tệp đính kèm có dữ liệu cá nhân không?'
      ]
    },
    plan: {
      title: 'Kế hoạch và chỉ số',
      guided: [
        'Hoạt động tốt sửa rào cản: chứng minh độ bền, nhất quán điểm chạm, dùng tiếng nói khách đã mua.',
        'Ca sĩ 2 tỷ và đổi logo 1,1 tỷ đều vượt 800 triệu.',
        'Chỉ số tốt đo sức khoẻ thương hiệu: cân nhắc mua, liên tưởng "bền", tỷ lệ cửa hàng đúng nhận diện.'
      ],
      sample: 'Hoạt động: chiến dịch "bền 3 năm"; thay vật phẩm 84 cửa hàng; đánh giá của khách đã mua tại cửa hàng và trang sản phẩm. Chỉ số: tỷ lệ cân nhắc mua (18% → 25%) và liên tưởng "bền" (12% → 25%).',
      self: [
        'Hoạt động có trả lời nỗi sợ hỏng không?',
        'Có vượt ngân sách không?',
        'Chỉ số có đo được thay đổi trong đầu khách không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hằng',
      guided: [
        'Trả lời thẳng: tập trung vào đâu, vì sao.',
        'Trả lời đề xuất ca sĩ và đổi logo bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Năm tới em đề xuất tập trung tăng tỷ lệ cân nhắc (18%, A 31%) bằng cách chứng minh độ bền: 41% chưa chọn NOVA vì sợ hỏng, trong khi NOVA bảo hành 3 năm và đổi trả lỗi chỉ 1,2%. Thay vật phẩm sai nhận diện tại 84 cửa hàng và dùng đánh giá của khách đã mua (4,5/5). Ca sĩ 2 tỷ vượt ngân sách 800 triệu và chủ yếu tăng nhận biết, vốn đã 62%. Đổi logo tốn 1,1 tỷ và làm mất nhận diện 62% người đã biết. Em đo tỷ lệ cân nhắc và liên tưởng "bền".',
      self: [
        'Bạn có nêu vấn đề chính từ khảo sát không?',
        'Câu trả lời về ca sĩ và logo có số liệu không?',
        'Kế hoạch có trong ngân sách không?'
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
        'Nếu là khách đang sợ hàng nhanh hỏng, kế hoạch này có làm bạn đổi ý không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('celebrity')) notes.push('Phí ca sĩ 2 tỷ vượt ngân sách 800 triệu và chủ yếu tăng nhận biết, vốn đã 62%.');
    if (has('newlogo')) notes.push('Logo hiện được 62% nhận ra; đổi bao bì tốn khoảng 1,1 tỷ.');
    if (has('cheapest')) notes.push('Liên tưởng "rẻ" đã 48% mà cân nhắc chỉ 18%; khách lo về độ bền.');
    if (has('reach')) notes.push('Phễu rơi ở bước cân nhắc (62% → 18%), không phải nhận biết.');
    if (!has('durable')) notes.push('Kiểm tra lại rào cản: 41% sợ nhanh hỏng, NOVA bảo hành 3 năm.');
    if (p.post.channel === 'stores') notes.push('Việc thay vật phẩm cần Trade Marketing điều phối, không gửi thẳng 120 cửa hàng.');
    if (p.post.channel === 'agencyall') notes.push('Việc này là thống nhất nhận diện tại cửa hàng, cần chị Lan bên Trade Marketing.');
    if (p.post.channel === 'press') notes.push('Thông tin triển khai nội bộ không gửi báo chí.');
    if (p.post.quote === 'raw') notes.push('Dữ liệu thô khảo sát có số điện thoại là dữ liệu cá nhân.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/84|cửa hàng/.test(text)) notes.push('Email chưa nêu số cửa hàng cần thay vật phẩm.');
    if (!/bền|bảo hành/.test(text)) notes.push('Email chưa nêu thông điệp độ bền, bảo hành 3 năm.');
    if (p.plan.channels.includes('star')) notes.push('Ca sĩ 2 tỷ vượt ngân sách.');
    if (p.plan.channels.includes('rebrand')) notes.push('Đổi logo và bao bì tốn khoảng 1,1 tỷ, vượt ngân sách và mất nhận diện.');
    if (p.plan.kpis.every(k => ['impressions', 'likes'].includes(k))) notes.push('Lượt hiển thị và lượt thích không đo được khách có cân nhắc NOVA hơn không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích khảo sát sức khoẻ thương hiệu 600 người, xác định điểm rơi ở bước cân nhắc và rào cản "sợ nhanh hỏng"; đề xuất chiến dịch chứng minh độ bền, thống nhất nhận diện tại 84 cửa hàng trong ngân sách thay vì mời đại sứ 2 tỷ (dự án mô phỏng VAOVIEC.).'
};
