// MISSION_048 · Growth Marketing Executive tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Phễu, thử nghiệm và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_048',
  role: 'Growth Marketing Executive',
  roleVi: 'Chuyên viên Growth Marketing',
  company: 'NOVA Commerce',
  manager: 'Anh Minh · Trưởng nhóm Growth',
  managerShort: 'anh Minh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'funnel',
    slug: 'growth-marketing-executive',
    storageKey: 'vaoviec-workspace-mission-048-v1',
    caseName: 'NOVA Commerce · Tăng số người mua lần đầu trên ứng dụng NOVA',
    topic: 'growth marketing',
    tabs: { brief: 'Yêu cầu từ anh Minh', data: 'Phễu, thử nghiệm & chi phí', evp: 'Nhận định', post: 'Email đội Sản phẩm', plan: 'Thử nghiệm & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc phễu từ lúc tải ứng dụng tới lần mua đầu, kết quả thử nghiệm A/B và chi phí từng kênh. Growth tốt tìm điểm nghẽn lớn nhất trong phễu rồi thử nghiệm có kiểm soát.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất để tăng người mua lần đầu và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “68% người thêm giỏ bỏ ở bước bắt đăng ký tài khoản…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Growth, NOVA Commerce', quoteSource: 'files', lead: 'Viết email đề xuất thử nghiệm gửi chị Ngọc, Product Manager ứng dụng. Câu đầu nêu thử nghiệm cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề xuất A/B: cho mua không cần đăng ký trong 2 tuần', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Thử nghiệm, giả thuyết, số liệu, cách chia nhóm, chỉ số chính, thời gian, việc cần đội Sản phẩm…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Thử nghiệm ưu tiên', summaryKpis: 'Chỉ số đo', lead: 'Chọn 1–3 thử nghiệm ưu tiên cho quý tới và đúng 2 chỉ số đo.', channelLegend: 'Thử nghiệm ưu tiên', kpiLegend: 'Chỉ số đo', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ tải ứng dụng → mua lần đầu từ 6% lên 8%', error: 'Chọn ít nhất 1 thử nghiệm và đúng 2 chỉ số đo.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, có ứng dụng mua sắm với khoảng 50.000 lượt tải mỗi tháng.',
    'Mục tiêu quý tới: tăng số người mua lần đầu từ 3.000 lên 4.000 mỗi tháng.',
    'Bạn là chuyên viên Growth mới. Anh Minh giao bạn tìm cách đạt mục tiêu.'
  ],
  roleIntro: [
    'Chuyên viên Growth Marketing phân tích phễu người dùng, đặt giả thuyết, chạy thử nghiệm A/B trên sản phẩm và kênh, đo kết quả bằng nhóm đối chứng, rồi mở rộng cái hiệu quả.',
    'Phản xạ phổ biến là tăng ngân sách quảng cáo để có thêm lượt tải. Nghề này hỏi trước: người dùng đang rơi ở đâu, và sửa chỗ đó có rẻ hơn mua thêm người không.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho đội Sản phẩm, chọn thử nghiệm và 2 chỉ số, rồi trả lời anh Minh.'
  ],
  brief: {
    from: 'Anh Minh',
    subject: 'Tăng người mua lần đầu',
    body: [
      'Chào em,',
      'Mục tiêu là thêm 1.000 người mua lần đầu mỗi tháng. Em giúp anh: (1) chọn 3 nhận định, có số; (2) viết email đề xuất thử nghiệm cho chị Ngọc; (3) chọn thử nghiệm ưu tiên và 2 chỉ số.',
      'Lưu ý: có bạn muốn "tăng gấp đôi ngân sách quảng cáo cài app". Có bạn khác muốn "tặng mã giảm 100.000đ cho mọi người mới".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'funnel',
      title: 'Phễu người dùng mới',
      meta: '30 ngày, 50.000 lượt tải',
      head: ['Bước', 'Số người', 'Tỷ lệ qua bước'],
      rows: [
        ['Tải và mở ứng dụng', '50.000', '—'],
        ['Xem sản phẩm', '32.000', '64%'],
        ['Thêm vào giỏ', '12.500', '39%'],
        ['Qua bước bắt buộc đăng ký tài khoản', '4.000', '32%'],
        ['Mua lần đầu', '3.000', '75%']
      ]
    },
    {
      id: 'abtest',
      title: 'Thử nghiệm A/B trên web tháng trước',
      meta: 'Nhóm Web, 2 tuần, mỗi nhóm 20.000 người',
      facts: [
        'Cho mua không cần đăng ký (chỉ nhập số điện thoại): tỷ lệ giỏ → mua tăng từ 24% lên 33%.',
        'Tỷ lệ đơn bị huỷ không đổi; 41% người mua không đăng ký sau đó tạo tài khoản trong 30 ngày.'
      ]
    },
    {
      id: 'channels',
      title: 'Chi phí kênh',
      meta: 'Báo cáo quảng cáo',
      facts: [
        'Quảng cáo cài ứng dụng: 25.000đ/lượt tải; với tỷ lệ hiện tại 6% tải → mua, chi phí khoảng 417.000đ/người mua mới.',
        'Tăng gấp đôi ngân sách thì giá mỗi lượt tải dự kiến tăng lên khoảng 32.000đ vì phải mua nhóm khách kém phù hợp hơn.',
        'Chương trình giới thiệu bạn bè đang chạy: 1.100 người mua/tháng, chi phí 60.000đ/người.'
      ]
    },
    {
      id: 'coupon',
      title: 'Kết quả mã giảm giá năm trước',
      meta: 'Mã 100.000đ cho người mới',
      facts: [
        'Người mua lần đầu tăng 22% trong tháng chạy mã.',
        'Chỉ 9% người dùng mã mua lần hai trong 90 ngày, so với 28% ở người mua không dùng mã.',
        'Giá trị đơn trung bình của người mua lần đầu khoảng 280.000đ; lãi gộp khoảng 25%.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi đội Sản phẩm', 'Không gửi'],
      quotes: [
        { id: 'plan', name: 'Thiết kế thử nghiệm: giả thuyết, cách chia nhóm, cỡ mẫu, chỉ số chính và chỉ số phụ', role: 'Tài liệu thử nghiệm', text: 'Không chứa dữ liệu người dùng.', consent: true },
        { id: 'userlist', name: 'Danh sách 9.000 người bỏ giỏ kèm số điện thoại để gọi mời mua', role: 'Dữ liệu cá nhân', text: 'Người dùng chưa đồng ý nhận cuộc gọi tiếp thị.', consent: false }
      ],
      note: 'Liên hệ tiếp thị chỉ với người đã đồng ý; dữ liệu cá nhân không gửi qua email.'
    }
  ],
  pillars: [
    { id: 'signup', label: 'Điểm nghẽn lớn nhất là bước bắt buộc đăng ký', meta: 'Chỉ 32% người thêm giỏ qua được; mất 8.500 người/tháng' },
    { id: 'webtest', label: 'Thử nghiệm trên web cho thấy bỏ bắt buộc đăng ký có hiệu quả', meta: 'Giỏ → mua 24% → 33%; huỷ đơn không đổi' },
    { id: 'cac', label: 'Mua thêm lượt tải rất đắt và đắt dần', meta: '~417.000đ/người mua; giá tải 25.000 → ~32.000đ' },
    { id: 'referral', label: 'Giới thiệu bạn bè là kênh rẻ đang có kết quả', meta: '1.100 người/tháng, 60.000đ/người' },
    { id: 'doublead', label: 'Tăng gấp đôi ngân sách quảng cáo cài app', meta: 'Thêm lượt tải nhanh' },
    { id: 'coupon100', label: 'Tặng mã 100.000đ cho mọi người mới', meta: 'Năm ngoái tăng 22%' },
    { id: 'downloads', label: 'Mục tiêu chính là tăng lượt tải', meta: 'Nhiều tải thì nhiều mua' },
    { id: 'shiponly', label: 'Bỏ đăng ký cho toàn bộ người dùng ngay, không cần thử', meta: 'Web đã chứng minh' }
  ],
  postChannels: [
    ['ngoc', 'Chị Ngọc · Product Manager ứng dụng, đồng gửi anh Minh'],
    ['allusers', 'Gửi thông báo đẩy tới mọi người dùng'],
    ['agency', 'Agency quảng cáo'],
    ['devs', 'Nhắn thẳng lập trình viên để sửa luôn']
  ],
  planChannels: [
    ['guest', 'A/B trên ứng dụng: cho mua không cần đăng ký, chỉ nhập số điện thoại, 2 tuần, 50/50'],
    ['referralx', 'Mở rộng giới thiệu bạn bè: nút giới thiệu sau khi giao hàng thành công'],
    ['postsignup', 'Mời tạo tài khoản sau khi mua, kèm lợi ích theo dõi đơn'],
    ['ads2x', 'Tăng gấp đôi ngân sách quảng cáo cài app'],
    ['coupon', 'Mã giảm 100.000đ cho mọi người mới']
  ],
  kpis: [
    ['firstbuy', 'Số người mua lần đầu mỗi tháng'],
    ['cartconv', 'Tỷ lệ giỏ hàng → mua lần đầu'],
    ['repeat', 'Tỷ lệ mua lần hai trong 90 ngày'],
    ['installs', 'Số lượt tải ứng dụng'],
    ['impressions', 'Lượt hiển thị quảng cáo']
  ],
  event: {
    id: 'E48-ket-qua-som',
    at: '15:30',
    from: 'Anh Minh',
    subject: 'Kết quả sớm',
    body: [
      'Em ơi, giả sử thử nghiệm chạy được 2 ngày, nhóm mới đang hơn 15%. Giám đốc muốn "dừng thử nghiệm, áp dụng cho tất cả luôn".',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời Giám đốc thế nào?',
    hint: 'Gợi ý: 2 ngày chưa đủ mẫu và chưa qua chu kỳ tuần, kết quả sớm hay dao động, kiểm tra chỉ số phụ (huỷ đơn), chạy đủ 2 tuần như đã định.',
    min: 60
  },
  handoff: {
    subject: 'Kế hoạch tăng người mua lần đầu',
    question: 'Mình nên làm gì để có thêm 1.000 người mua lần đầu mỗi tháng? Em trả lời thế nào với đề xuất tăng gấp đôi quảng cáo và tặng mã 100.000đ?',
    hint: 'Nêu điểm nghẽn, bằng chứng thử nghiệm, chi phí so sánh, thử nghiệm ưu tiên, chỉ số.'
  },
  stages: [['research', 'Đọc phễu'], ['create', 'Nhận định & email'], ['handoff', 'Thử nghiệm & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc phễu',
      guided: [
        'Tìm bước có tỷ lệ rơi lớn nhất và số người mất ở đó.',
        'Tìm bằng chứng: đã có thử nghiệm nào tương tự chưa?',
        'So chi phí có thêm một người mua giữa các cách.'
      ],
      sample: 'Ghi chú mẫu — 50.000 tải → 32.000 xem → 12.500 thêm giỏ → 4.000 qua đăng ký (32%) → 3.000 mua. Web A/B bỏ bắt buộc đăng ký: giỏ → mua 24% → 33%, huỷ không đổi, 41% tạo tài khoản sau. Quảng cáo ~417.000đ/người mua, gấp đôi thì giá tải ~32.000đ. Giới thiệu: 1.100 người, 60.000đ/người. Mã 100.000đ: +22% nhưng mua lại 9% so với 28%; đơn 280.000đ, lãi gộp ~70.000đ.',
      self: [
        'Bước nào mất nhiều người nhất?',
        'Có bằng chứng gì cho cách sửa?',
        'Cách nào rẻ nhất cho mỗi người mua?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "68% người thêm giỏ bỏ ở bước đăng ký".',
        'Tăng lượt tải không sửa chỗ nghẽn; quảng cáo đắt dần khi tăng ngân sách.',
        'Mã 100.000đ lớn hơn lãi gộp đơn đầu (~70.000đ) và kéo người ít quay lại.'
      ],
      sample: 'Ví dụ cho nhận định "chi phí" — Số liệu: quảng cáo cài app tốn khoảng 417.000đ cho mỗi người mua mới; tăng gấp đôi ngân sách đẩy giá tải từ 25.000 lên khoảng 32.000đ. Giới thiệu bạn bè chỉ 60.000đ/người.',
      self: [
        'Nhận định có số không?',
        'Nó có chỉ ra chỗ sửa không?',
        'Nó có tính chi phí cho mỗi người mua không?'
      ]
    },
    post: {
      title: 'Viết email đội Sản phẩm',
      guided: [
        'Gửi chị Ngọc, đồng gửi anh Minh. Câu đầu: thử nghiệm cần làm.',
        'Nêu giả thuyết, số liệu phễu và kết quả web, cách chia nhóm, chỉ số chính và phụ, thời gian.',
        'Chỉ đính kèm thiết kế thử nghiệm. Không gửi danh sách số điện thoại người dùng.'
      ],
      sample: 'Tiêu đề: Đề xuất A/B: cho mua không cần đăng ký trên ứng dụng trong 2 tuần. Nội dung: Chào chị Ngọc, nhóm Growth đề xuất A/B trên ứng dụng: một nửa người dùng mới được mua chỉ với số điện thoại, đăng ký tài khoản sau khi mua. Hiện 68% người thêm giỏ (8.500 người/tháng) bỏ ở bước bắt buộc đăng ký. Trên web, cách này tăng tỷ lệ giỏ → mua từ 24% lên 33% mà huỷ đơn không đổi. Chỉ số chính: tỷ lệ giỏ → mua lần đầu; chỉ số phụ: huỷ đơn, tạo tài khoản sau 30 ngày. Chạy đủ 2 tuần, chia 50/50. Chị cho em biết đội có thể làm trong sprint nào nhé. Em gửi kèm thiết kế thử nghiệm.',
      self: [
        'Chị Ngọc đọc câu đầu có biết cần làm gì không?',
        'Có giả thuyết và cách đo rõ không?',
        'Tệp đính kèm có dữ liệu cá nhân không?'
      ]
    },
    plan: {
      title: 'Thử nghiệm và chỉ số',
      guided: [
        'Ưu tiên thử nghiệm ở điểm nghẽn lớn nhất và kênh rẻ đang hiệu quả.',
        'Quảng cáo gấp đôi và mã 100.000đ tốn kém, kéo người ít quay lại.',
        'Chỉ số tốt đo người mua thật và chất lượng: người mua lần đầu, tỷ lệ giỏ → mua, mua lần hai.'
      ],
      sample: 'Thử nghiệm: mua không cần đăng ký (A/B 2 tuần); nút giới thiệu sau giao hàng; mời tạo tài khoản sau mua. Chỉ số: số người mua lần đầu (3.000 → 4.000) và tỷ lệ mua lần hai trong 90 ngày (giữ ≥ 28%).',
      self: [
        'Thử nghiệm có nhắm đúng điểm nghẽn không?',
        'Có nhóm đối chứng không?',
        'Chỉ số có đo cả chất lượng người mua không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Minh',
      guided: [
        'Trả lời thẳng: làm gì, ước tính thêm bao nhiêu người mua.',
        'Trả lời đề xuất quảng cáo và mã giảm giá bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Điểm nghẽn là bước bắt buộc đăng ký: 8.500/12.500 người thêm giỏ bỏ ở đây. Nếu tỷ lệ cải thiện như trên web (24% → 33%), mỗi tháng có thể thêm khoảng 1.100 người mua, gần đủ mục tiêu; em đề xuất A/B 2 tuần trên ứng dụng để kiểm chứng, kèm mở rộng giới thiệu bạn bè (60.000đ/người). Tăng gấp đôi quảng cáo tốn khoảng 417.000đ trở lên cho mỗi người mua và đắt dần. Mã 100.000đ lớn hơn lãi gộp đơn đầu (~70.000đ) và chỉ 9% quay lại. Em đo số người mua lần đầu và tỷ lệ mua lần hai.',
      self: [
        'Bạn có ước tính tác động bằng số không?',
        'Có so chi phí giữa các cách không?',
        'Có cách kiểm chứng không?'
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
        'Nếu là người dùng mới, bước nào làm bạn bỏ giỏ hàng?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('doublead')) notes.push('Quảng cáo tốn khoảng 417.000đ/người mua và đắt dần khi tăng ngân sách.');
    if (has('coupon100')) notes.push('Mã 100.000đ lớn hơn lãi gộp đơn đầu (~70.000đ); chỉ 9% người dùng mã quay lại.');
    if (has('downloads')) notes.push('Mục tiêu là người mua; điểm nghẽn ở bước đăng ký, không phải lượt tải.');
    if (has('shiponly')) notes.push('Kết quả web cần kiểm chứng trên ứng dụng bằng A/B trước khi áp dụng toàn bộ.');
    if (!has('signup')) notes.push('Kiểm tra lại phễu: chỉ 32% người thêm giỏ qua được bước bắt buộc đăng ký.');
    if (p.post.channel === 'allusers') notes.push('Thử nghiệm cần đội Sản phẩm thiết kế, không gửi thông báo cho mọi người dùng.');
    if (p.post.channel === 'agency') notes.push('Thay đổi bước mua hàng là việc của đội Sản phẩm.');
    if (p.post.channel === 'devs') notes.push('Thay đổi sản phẩm cần Product Manager ưu tiên và lên kế hoạch.');
    if (p.post.quote === 'userlist') notes.push('Người dùng chưa đồng ý nhận cuộc gọi tiếp thị; không gửi số điện thoại qua email.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/a\/b|thử nghiệm|đối chứng/.test(text)) notes.push('Email chưa nêu thử nghiệm có nhóm đối chứng.');
    if (!/đăng ký/.test(text)) notes.push('Email chưa nêu điểm nghẽn ở bước đăng ký.');
    if (p.plan.channels.includes('ads2x')) notes.push('Gấp đôi quảng cáo đắt và không sửa điểm nghẽn.');
    if (p.plan.channels.includes('coupon')) notes.push('Mã 100.000đ cho mọi người mới lỗ trên đơn đầu và kéo người ít quay lại.');
    if (p.plan.kpis.every(k => ['installs', 'impressions'].includes(k))) notes.push('Lượt tải và lượt hiển thị không cho biết có thêm người mua.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích phễu 50.000 người dùng mới, xác định bước bắt buộc đăng ký làm mất 68% người thêm giỏ; đề xuất thử nghiệm A/B mua không cần đăng ký và mở rộng giới thiệu bạn bè thay vì tăng gấp đôi quảng cáo (dự án mô phỏng VAOVIEC.).'
};
