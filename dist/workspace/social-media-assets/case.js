// MISSION_016 · Social Media Executive (Truyền thông mạng xã hội) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Kênh, số liệu, khách hàng và mọi người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_016',
  role: 'Social Media Executive',
  roleVi: 'Chuyên viên Truyền thông mạng xã hội',
  company: 'NOVA Commerce',
  manager: 'Chị Trang · Trưởng nhóm Social',
  managerShort: 'chị Trang',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    desk: {
      domain: 'novacommerce.example', color: '#6b2fb3', appIcon: 'chart', composer: 'Studio · Tạo bài viết',
      app: { name: 'NOVA Social Studio', host: 'studio.novacommerce.example', dataPath: 'insights', flagPath: 'planning', flagTab: 'Studio · Nhận định', section: 'Báo cáo kênh & bình luận', search: 'Tìm bài viết, bình luận…' },
      flag: { title: 'Nhận định cho chiến dịch Tết', prefix: 'NĐ', colItem: 'Nhận định', colMeta: 'Số liệu', colAction: 'Chọn', noteLabel: 'Căn cứ số liệu' },
      mails: [
        ['Nhóm Thiết kế', 'NOVA Commerce', 'Bộ khung ảnh Tết đã lên thư mục chung', '08:10', ['Chào team Social,', 'Bộ khung ảnh và sticker Tết đã có trong thư mục chung, dùng được cho mọi kênh từ tuần sau.']],
        ['Phòng Pháp chế', 'NOVA Commerce', 'Nhắc quy định ghi nhãn nội dung hợp tác', 'Hôm qua', ['Mọi bài hợp tác có trả phí cần ghi rõ là quảng cáo/hợp tác. Xem lại hướng dẫn trước khi đăng.']]
      ]
    },
    slug: 'social-media-executive',
    storageKey: 'vaoviec-workspace-mission-016-v1',
    caseName: 'NOVA Commerce · Lên nội dung mạng xã hội bán nồi chiên dịp Tết',
    topic: 'mạng xã hội',
    tabs: { brief: 'Yêu cầu từ chị Trang', data: 'Số liệu kênh & bình luận', evp: 'Nhận định từ số liệu', post: 'Bài đăng', plan: 'Lịch nội dung & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc hiệu quả 4 tuần qua theo định dạng, số liệu TikTok, bình luận của khách, thông tin sản phẩm và quy định. Lượt tiếp cận cao chưa chắc mang lại đơn hàng.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho mục tiêu bán nồi chiên dịp Tết và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Bài review của khách có tỷ lệ click 2,1%, cao nhất trong 4 định dạng…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Bài đăng', preview: 'social', sender: 'NOVA Commerce · Nhà bếp gọn', quoteSource: 'reviews', lead: 'Viết một bài đăng cho một kênh. Bên phải là bản xem trước như khi đăng thật.', channelLegend: 'Đăng trên kênh', titleLabel: 'Câu mở đầu', titlePlaceholder: 'Ví dụ: Lòng nồi chiên có cho vào máy rửa bát được không? Câu trả lời ở đây', bodyLabel: 'Nội dung', bodyPlaceholder: 'Câu hỏi hoặc vấn đề của khách, thông tin sản phẩm đúng sự thật, giá Tết, lời kêu gọi hành động…', quoteLabel: 'Trích đánh giá của khách (không bắt buộc)', error: 'Chọn kênh, viết câu mở đầu và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong lịch nội dung', summaryKpis: 'Chỉ số đo', lead: 'Chọn 1–3 việc cho lịch nội dung 2 tuần trước Tết và đúng 2 chỉ số đo hiệu quả bán hàng.', channelLegend: 'Việc trong lịch nội dung', kpiLegend: 'Chỉ số đo', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 300 đơn nồi chiên từ link social trong 2 tuần, tỷ lệ click ≥ 1,5%', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số đo.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Trang mạng xã hội "Nhà bếp gọn" của NOVA có 85.000 người theo dõi trên Facebook, 32.000 trên TikTok và 12.000 trên Instagram.',
    'Mục tiêu dịp Tết: bán nồi chiên không dầu NC-5L qua link sản phẩm gắn trên mạng xã hội, giá Tết 1.290.000đ (giá thường 1.590.000đ).',
    'Bạn là chuyên viên social mới. Chị Trang giao bạn đọc số liệu 4 tuần qua, viết bài đăng đầu tiên và lên lịch 2 tuần trước Tết.'
  ],
  roleIntro: [
    'Chuyên viên Truyền thông mạng xã hội lên lịch nội dung cho từng nền tảng, viết bài, phối hợp làm ảnh, video, quản lý bình luận và cải thiện nội dung từ số liệu.',
    'Làm tốt không chỉ là có nhiều lượt thích, mà là nội dung đúng sự thật, giúp khách quyết định mua và đo được bằng kết quả thật.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết một bài đăng, chọn việc cho lịch nội dung và 2 chỉ số, rồi trả lời chị Trang.'
  ],
  brief: {
    from: 'Chị Trang',
    subject: 'Nội dung social bán nồi chiên dịp Tết',
    body: [
      'Chào em,',
      'Tết này mình cần bán nồi chiên NC-5L qua mạng xã hội. Em giúp chị: (1) đọc số liệu 4 tuần qua và chọn 3 nhận định, có số; (2) viết bài đăng đầu tiên; (3) chọn việc cho lịch nội dung 2 tuần và 2 chỉ số đo.',
      'Lưu ý: anh Bình bên Kinh doanh muốn làm minigame tặng nồi chiên mỗi tuần "vì minigame lượt tiếp cận cao nhất", còn bạn Hà đề xuất mua thêm 10.000 người theo dõi cho trang đẹp hơn. Anh Bình cũng muốn ghi "rẻ hơn 50% giá thị trường".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'formats',
      title: 'Hiệu quả 4 tuần qua trên Facebook theo định dạng',
      meta: 'Trung bình mỗi bài · click = click vào link sản phẩm',
      head: ['Định dạng', 'Số bài', 'Tiếp cận TB', 'Tương tác', 'Tỷ lệ click link'],
      rows: [
        ['Video ngắn công thức món ăn', '8', '42.000', '3,1%', '1,2%'],
        ['Ảnh sản phẩm kèm giá', '12', '9.000', '0,8%', '0,9%'],
        ['Minigame tặng quà', '2', '61.000', '9,5%', '0,2%'],
        ['Review của khách (đã xin phép)', '4', '18.000', '2,4%', '2,1%']
      ]
    },
    {
      id: 'more',
      title: 'TikTok, giờ đăng & người theo dõi',
      meta: 'Báo cáo nội bộ nhóm Social',
      facts: [
        'TikTok: video công thức dưới 30 giây có tỷ lệ xem hết 38%; video trên 60 giây chỉ 11%.',
        'Bài đăng 19:00–21:00 có tiếp cận gấp 1,8 lần bài đăng lúc 9:00.',
        'Sau 2 minigame, 70% bình luận là tag bạn bè; 40% người theo dõi mới đến từ minigame đã bỏ theo dõi sau 2 tuần.',
        'Đơn nồi chiên có nguồn từ link social (gắn mã theo dõi) tháng trước: 210 đơn, trong đó 96 đơn từ bài review và video công thức.'
      ]
    },
    {
      id: 'comments',
      title: 'Bình luận và tin nhắn của khách (4 tuần)',
      meta: '1.240 bình luận, nhóm theo chủ đề',
      facts: [
        '“Lòng nồi có cho vào máy rửa bát được không?” — hỏi 31 lần, chưa có bài nào trả lời.',
        '“5L có đủ cho nhà 4–5 người không?” — hỏi 18 lần.',
        '“Có bảo hành ở tỉnh không?” — hỏi 9 lần.',
        'Khen món ăn làm theo video công thức, gửi kèm ảnh — 26 bình luận.'
      ]
    },
    {
      id: 'product',
      title: 'Thông tin sản phẩm & quy định đăng bài',
      meta: 'Từ Ngành hàng và quy định nội bộ',
      facts: [
        'NC-5L: dung tích 5L, phù hợp 4–6 người; lòng nồi và khay chống dính rửa được bằng máy rửa bát theo hướng dẫn nhà sản xuất; thân máy không được ngâm nước.',
        'Giá Tết 1.290.000đ, giá thường 1.590.000đ (giảm 300.000đ). Bảo hành 12 tháng tại 63 tỉnh thành.',
        'Quy định: chỉ nêu giá, mức giảm có căn cứ. Không ghi "rẻ hơn 50% giá thị trường" vì không có số liệu so sánh.',
        'Quy định: chỉ đăng lại ảnh, lời của khách khi khách đã đồng ý.',
        'Quy định: không mua người theo dõi, lượt thích; không đăng bài quảng cáo vào nhóm của người khác bằng tài khoản cá nhân.'
      ]
    },
    {
      id: 'reviews',
      title: 'Đánh giá của khách có thể trích',
      meta: 'Từ đánh giá trên website',
      tags: ['Khách đã đồng ý cho đăng', 'Chưa xin phép khách'],
      quotes: [
        { id: 'hoa', name: 'Chị Hoà', role: 'Khách mua tháng 11, Hà Nội', text: 'Nhà 5 người, làm cánh gà một mẻ là đủ, rửa lòng nồi bằng máy rửa bát vẫn bền.', consent: true },
        { id: 'tuan', name: 'Anh Tuấn', role: 'Khách mua tháng 10, kèm ảnh con nhỏ ăn món chiên', text: 'Con mình mê đùi gà chiên lắm, tuần nào cũng làm.', consent: false }
      ],
      note: 'Anh Tuấn chưa đồng ý cho NOVA đăng lại đánh giá và ảnh có con nhỏ.'
    }
  ],
  pillars: [
    { id: 'review', label: 'Review của khách có tỷ lệ click link cao nhất', meta: '2,1% so với 0,9–1,2% của định dạng khác' },
    { id: 'video', label: 'Video công thức ngắn vừa tiếp cận rộng vừa mang đơn', meta: '42.000 tiếp cận, click 1,2%; dưới 30 giây xem hết 38%' },
    { id: 'faq', label: 'Câu hỏi rửa bằng máy rửa bát lặp lại 31 lần chưa được trả lời', meta: 'Rào cản mua hàng có thể gỡ ngay' },
    { id: 'time', label: 'Đăng 19:00–21:00 có tiếp cận gấp 1,8 lần buổi sáng', meta: 'Giờ đăng' },
    { id: 'minigame', label: 'Minigame có tiếp cận cao nhất nên nên làm mỗi tuần', meta: '61.000 tiếp cận, tương tác 9,5%' },
    { id: 'price', label: 'Ảnh sản phẩm kèm giá đăng nhiều nhất nên cần tăng thêm', meta: '12 bài' },
    { id: 'long', label: 'Video dài trên 60 giây kể chuyện thương hiệu sẽ giữ chân người xem', meta: 'TikTok' },
    { id: 'followers', label: 'Trang cần nhiều người theo dõi hơn để bán được hàng', meta: 'Đề xuất của bạn Hà' }
  ],
  postChannels: [
    ['facebook', 'Fanpage Facebook “Nhà bếp gọn”'],
    ['tiktok', 'TikTok @nhabepgon (kèm video)'],
    ['instagram', 'Instagram @nhabepgon'],
    ['groups', 'Đăng vào 20 nhóm nấu ăn bằng tài khoản cá nhân']
  ],
  planChannels: [
    ['series', 'Mỗi tuần 3 video công thức dưới 30 giây, đăng 19:00–21:00, gắn link NC-5L'],
    ['faq', 'Làm video ngắn trả lời câu hỏi máy rửa bát và dung tích 5L, ghim lên đầu trang'],
    ['ugc', 'Xin phép khách đăng lại review và ảnh món ăn, mỗi tuần 2 bài review'],
    ['minigame', 'Minigame tặng nồi chiên mỗi tuần để tăng tiếp cận'],
    ['buyfollow', 'Mua thêm 10.000 người theo dõi cho trang đẹp hơn']
  ],
  kpis: [
    ['orders', 'Số đơn nồi chiên từ link social (theo mã theo dõi)'],
    ['ctr', 'Tỷ lệ click link sản phẩm trên mỗi bài'],
    ['completion', 'Tỷ lệ xem hết video công thức'],
    ['followers', 'Số người theo dõi tăng thêm'],
    ['likes', 'Số lượt thích mỗi bài']
  ],
  event: {
    id: 'E16-binh-luan-tieu-cuc',
    at: '15:30',
    from: 'Chị Trang',
    subject: 'Bình luận phàn nàn đang được nhiều người thích',
    body: [
      'Em ơi, dưới video công thức mới nhất có khách bình luận: "Dùng 2 tháng khay bong lớp chống dính, gọi bảo hành mãi chưa ai nghe". Bình luận đã có 150 lượt thích.',
      'Anh Bình muốn ẩn bình luận này đi trước khi chạy chiến dịch Tết. Em đề xuất mình xử lý thế nào?'
    ],
    prompt: 'Em đề xuất xử lý bình luận này thế nào?',
    hint: 'Gợi ý: trả lời công khai ra sao, chuyển thông tin cá nhân sang tin nhắn riêng, phối hợp bảo hành, ẩn bình luận có giải quyết được vấn đề không.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch nội dung social bán nồi chiên dịp Tết',
    question: 'Mình nên tập trung vào định dạng nào để bán nồi chiên dịp Tết, vì sao? Em trả lời thế nào với đề xuất minigame mỗi tuần và mua người theo dõi?',
    hint: 'Nêu định dạng kèm số liệu click và đơn hàng, việc trong lịch 2 tuần, chỉ số đo, và lý do không chọn minigame, mua người theo dõi hay câu "rẻ hơn 50%".'
  },
  stages: [['research', 'Đọc số liệu kênh'], ['create', 'Nhận định & bài đăng'], ['handoff', 'Lịch nội dung & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc số liệu kênh',
      guided: [
        'Mục tiêu là bán nồi chiên, nên nhìn tỷ lệ click link và số đơn trước, rồi mới tới tiếp cận và tương tác.',
        'So từng định dạng trên cùng một thước đo: định dạng nào tiếp cận rộng mà vẫn có người bấm vào sản phẩm?',
        'Đọc bình luận để tìm câu hỏi lặp lại: đó là lý do khách còn chần chừ chưa mua.'
      ],
      sample: 'Ghi chú mẫu — Video công thức: 42.000 tiếp cận, click 1,2%. Review khách: 18.000, click 2,1% (cao nhất). Minigame: 61.000 nhưng click 0,2%, 70% bình luận tag bạn, 40% follower mới bỏ đi. Ảnh giá: 9.000, click 0,9%. TikTok <30s xem hết 38%. 19–21h gấp 1,8 lần. 96/210 đơn từ review + video. Câu hỏi máy rửa bát 31 lần chưa trả lời; sản phẩm rửa được lòng nồi bằng máy rửa bát.',
      self: [
        'Định dạng nào mang nhiều click và đơn nhất?',
        'Lượt tiếp cận của minigame có biến thành đơn hàng không?',
        'Khách đang hỏi gì nhiều nhất trước khi mua?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số liệu và nối với mục tiêu bán hàng, ví dụ "review khách click 2,1%, gấp đôi ảnh giá".',
        'Cẩn thận với tiếp cận và tương tác cao: minigame 61.000 tiếp cận nhưng click chỉ 0,2%.',
        'Không có số liệu cho thấy video dài hay nhiều người theo dõi hơn sẽ bán được nhiều hơn.'
      ],
      sample: 'Ví dụ cho nhận định "câu hỏi máy rửa bát" — Số liệu: hỏi 31 lần trong 4 tuần, chưa có bài trả lời; thông tin sản phẩm xác nhận lòng nồi và khay rửa được bằng máy rửa bát. Một video trả lời ngắn có thể gỡ rào cản mua.',
      self: [
        'Nhận định này có con số không?',
        'Nó giúp bán nồi chiên hay chỉ làm số liệu kênh đẹp hơn?',
        'Bạn có đang tin vào số tiếp cận mà bỏ qua tỷ lệ click không?'
      ]
    },
    post: {
      title: 'Viết bài đăng',
      guided: [
        'Mở đầu bằng điều khách quan tâm, ví dụ câu hỏi lặp lại nhiều nhất, rồi trả lời đúng theo thông tin sản phẩm.',
        'Nêu giá đúng: 1.290.000đ, giảm 300.000đ so với giá thường. Không ghi "rẻ hơn 50% giá thị trường".',
        'Chỉ trích đánh giá của khách đã đồng ý. Đăng trên trang của NOVA, không spam nhóm người khác bằng tài khoản cá nhân.'
      ],
      sample: 'Câu mở đầu: Lòng nồi chiên có cho vào máy rửa bát được không? Nội dung: 31 bạn đã hỏi câu này, Nhà bếp gọn trả lời luôn: lòng nồi và khay chống dính của NC-5L rửa được bằng máy rửa bát theo hướng dẫn nhà sản xuất, chỉ cần lau thân máy bằng khăn ẩm. Dung tích 5L đủ cho nhà 4–6 người. Giá Tết 1.290.000đ (giảm 300.000đ), bảo hành 12 tháng tại 63 tỉnh thành. Xem chi tiết tại link sản phẩm. Kèm trích đánh giá của chị Hoà.',
      self: [
        'Mọi thông tin trong bài có trong tài liệu sản phẩm không?',
        'Đánh giá bạn trích đã được khách đồng ý chưa?',
        'Người đọc biết bấm vào đâu để mua không?'
      ]
    },
    plan: {
      title: 'Lịch nội dung và chỉ số',
      guided: [
        'Chọn việc dựa trên định dạng có click và đơn tốt: video công thức ngắn, review đã xin phép, bài trả lời câu hỏi lặp lại.',
        'Minigame mỗi tuần đốt quà mà ít đơn; mua người theo dõi trái quy định và làm sai số liệu.',
        'Chỉ số tốt đo đơn hàng và click. Lượt thích, người theo dõi có thể tăng mà không bán thêm được chiếc nào.'
      ],
      sample: 'Việc: mỗi tuần 3 video công thức dưới 30 giây đăng 19–21h; video trả lời câu hỏi máy rửa bát, ghim đầu trang; xin phép khách đăng 2 review mỗi tuần. Chỉ số: số đơn từ link social (mục tiêu 300 đơn trong 2 tuần) và tỷ lệ click link (≥ 1,5%).',
      self: [
        'Việc nào gắn với định dạng có số đơn tốt nhất?',
        'Chỉ số nào có thể tăng mà đơn hàng không tăng?',
        'Việc bạn chọn có trái quy định nào không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Trang',
      guided: [
        'Trả lời thẳng: tập trung vào định dạng nào, căn cứ bằng click và đơn hàng.',
        'Trả lời minigame và mua người theo dõi bằng số liệu và quy định.',
        'Nêu chỉ số và mục tiêu đo được.'
      ],
      sample: 'Em đề xuất tập trung vào video công thức dưới 30 giây và review khách đã xin phép: hai định dạng này mang 96/210 đơn tháng trước, click 1,2% và 2,1%. Minigame tiếp cận 61.000 nhưng click chỉ 0,2%, 40% người theo dõi mới bỏ đi sau 2 tuần, nên không làm mỗi tuần. Mua người theo dõi trái quy định và không mang đơn. Bài đầu tiên trả lời câu hỏi máy rửa bát (31 lần), giá ghi đúng giảm 300.000đ. Em đo bằng số đơn từ link social và tỷ lệ click.',
      self: [
        'Đề xuất của bạn có dựa vào số đơn và click không?',
        'Bạn trả lời anh Bình và bạn Hà bằng số liệu hay cảm tính?',
        'Chỉ số bạn chọn có đo được trong 2 tuần không?'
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
        'Nếu là khách đang phân vân, bài đăng này có giúp bạn quyết định mua không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('minigame')) notes.push('Minigame có tiếp cận 61.000 nhưng click chỉ 0,2%, 70% bình luận là tag bạn và 40% người theo dõi mới bỏ đi sau 2 tuần.');
    if (has('price')) notes.push('Ảnh kèm giá đăng nhiều nhất nhưng tiếp cận thấp nhất (9.000) và click 0,9%. Số bài nhiều không phải là hiệu quả.');
    if (has('long')) notes.push('Số liệu TikTok ngược lại: video trên 60 giây chỉ 11% xem hết, dưới 30 giây là 38%.');
    if (has('followers')) notes.push('Không có số liệu cho thấy thêm người theo dõi sẽ bán thêm nồi chiên. Đơn đến từ review và video công thức.');
    if (!has('review') && !has('video')) notes.push('Kiểm tra lại định dạng mang đơn: review khách click 2,1%, video công thức 1,2%; hai định dạng này mang 96/210 đơn.');
    if (p.post.channel === 'groups') notes.push('Đăng quảng cáo vào nhóm người khác bằng tài khoản cá nhân trái quy định. Đăng trên trang của NOVA.');
    if (p.post.quote === 'tuan') notes.push('Anh Tuấn chưa đồng ý cho đăng lại đánh giá và ảnh có con nhỏ. Dùng đánh giá của chị Hoà.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (/50\s?%/.test(text)) notes.push('Không ghi "rẻ hơn 50%": không có căn cứ. Mức giảm đúng là 300.000đ so với giá thường 1.590.000đ.');
    if (!/1[.,]?290|300[.,]?000|300k/.test(text)) notes.push('Bài chưa nêu giá Tết hoặc mức giảm đúng (1.290.000đ, giảm 300.000đ).');
    if (p.plan.channels.includes('minigame')) notes.push('Minigame mỗi tuần tốn quà mà ít đơn (click 0,2%). Dồn nguồn lực cho định dạng mang đơn.');
    if (p.plan.channels.includes('buyfollow')) notes.push('Mua người theo dõi trái quy định, làm sai số liệu kênh và không mang đơn.');
    if (p.plan.kpis.every(k => ['followers', 'likes'].includes(k))) notes.push('Hai chỉ số bạn chọn có thể tăng mà không bán thêm được nồi chiên nào. Hãy đo số đơn từ link social hoặc tỷ lệ click.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích hiệu quả 4 tuần của 26 bài đăng theo tỷ lệ click và đơn hàng, chọn định dạng video công thức ngắn và review khách cho chiến dịch Tết; viết bài trả lời câu hỏi lặp lại của khách và lên lịch nội dung kèm chỉ số bán hàng (dự án mô phỏng VAOVIEC.).'
};
