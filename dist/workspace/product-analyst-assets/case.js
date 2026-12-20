// MISSION_024 · Product Analyst (Phân tích sản phẩm) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Ứng dụng, thử nghiệm và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_024',
  role: 'Product Analyst',
  roleVi: 'Chuyên viên Phân tích sản phẩm',
  company: 'NOVA Commerce',
  manager: 'Chị Mai Anh · Trưởng nhóm Sản phẩm',
  managerShort: 'chị Mai Anh',
  deadline: '15:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'abtest',
    slug: 'product-analyst',
    storageKey: 'vaoviec-workspace-mission-024-v1',
    caseName: 'NOVA Commerce · Có nên mở tính năng “Mua lại nhanh” cho mọi người dùng?',
    topic: 'phân tích sản phẩm',
    tabs: { brief: 'Yêu cầu từ chị Mai Anh', data: 'Kết quả thử nghiệm A/B', evp: 'Nhận định', post: 'Email kết luận', plan: 'Bước tiếp & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả thử nghiệm A/B 4 tuần, xu hướng theo tuần, lỗi kỹ thuật và chất lượng đơn. Nhiều lượt bấm chưa chắc là tính năng tốt.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho quyết định và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Doanh thu mỗi người dùng nhóm thử +4%, khoảng tin cậy +1% đến +7%…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Sản phẩm, NOVA Commerce', quoteSource: 'files', lead: 'Viết email kết luận thử nghiệm. Câu đầu nêu khuyến nghị và lý do chính.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: “Mua lại nhanh”: tăng doanh thu +4% nhưng cần sửa lỗi Android trước khi mở rộng', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Kết quả chính có khoảng tin cậy, điều kiện, rủi ro, việc cần làm trước khi mở rộng…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Bước tiếp', summaryKpis: 'Chỉ số quyết định', lead: 'Chọn 1–3 bước tiếp theo và đúng 2 chỉ số dùng để quyết định mở rộng.', channelLegend: 'Bước tiếp', kpiLegend: 'Chỉ số quyết định', targetLabel: 'Ngưỡng quyết định (không bắt buộc)', targetPlaceholder: 'Ví dụ: doanh thu/người dùng ≥ +2%, tỷ lệ lỗi Android ≤ 0,5%', error: 'Chọn ít nhất 1 bước và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Ứng dụng NOVA có khoảng 80.000 người dùng hoạt động mỗi tuần.',
    'Nhóm Sản phẩm đã thử nghiệm A/B nút “Mua lại nhanh” trong 4 tuần: một nửa người dùng thấy nút (nhóm thử), một nửa không (nhóm đối chứng).',
    'Bạn là chuyên viên phân tích sản phẩm mới. Chị Mai Anh giao bạn đọc kết quả và đề xuất có nên mở cho mọi người dùng không.'
  ],
  roleIntro: [
    'Chuyên viên Phân tích sản phẩm theo dõi hành vi người dùng, thiết kế và đọc thử nghiệm A/B, đo hiệu quả tính năng và giúp nhóm Sản phẩm quyết định dựa trên dữ liệu.',
    'Một tính năng nhiều người bấm chưa chắc tạo ra giá trị. Nghề này cần chọn đúng chỉ số, hiểu độ chắc chắn của kết quả và nhìn cả tác động phụ.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email kết luận, chọn bước tiếp và 2 chỉ số, rồi trả lời chị Mai Anh.'
  ],
  brief: {
    from: 'Chị Mai Anh',
    subject: 'Kết luận thử nghiệm “Mua lại nhanh”',
    body: [
      'Chào em,',
      'Thử nghiệm “Mua lại nhanh” đã chạy đủ 4 tuần. Em giúp chị: (1) đọc kết quả và chọn 3 nhận định, có số; (2) viết email kết luận; (3) chọn bước tiếp và 2 chỉ số dùng để quyết định.',
      'Lưu ý: anh Tâm bên Kỹ thuật rất hào hứng vì "nút được bấm 96.000 lần, thời gian dùng app tăng 12%", muốn mở cho tất cả ngay thứ Hai.',
      'Chị cần trước 15:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'ab',
      title: 'Kết quả thử nghiệm A/B sau 4 tuần',
      meta: 'Mỗi nhóm khoảng 40.000 người dùng · khoảng tin cậy 95% của mức chênh',
      head: ['Chỉ số', 'Đối chứng', 'Thử', 'Chênh lệch (khoảng tin cậy 95%)'],
      rows: [
        ['Tỷ lệ chuyển đổi (người dùng có đơn)', '3,1%', '3,4%', '+0,3 điểm (+0,1 đến +0,5)'],
        ['Giá trị đơn trung bình', '412.000đ', '388.000đ', '−6% (−9% đến −3%)'],
        ['Doanh thu mỗi người dùng', '12.800đ', '13.300đ', '+4% (+1% đến +7%)'],
        ['Thời gian dùng app mỗi phiên', '4,2 phút', '4,7 phút', '+12%'],
        ['Số lần bấm nút “Mua lại nhanh”', '—', '96.000', '—']
      ]
    },
    {
      id: 'weekly',
      title: 'Chênh lệch tỷ lệ chuyển đổi theo tuần',
      meta: 'Nhóm thử so với đối chứng',
      facts: [
        'Tuần 1: +0,6 điểm. Tuần 2: +0,3. Tuần 3: +0,2. Tuần 4: +0,2.',
        'Mức tăng giảm dần sau tuần đầu rồi ổn định quanh +0,2 điểm: một phần mức tăng ban đầu có thể do người dùng tò mò với nút mới.'
      ]
    },
    {
      id: 'tech',
      title: 'Lỗi kỹ thuật & trải nghiệm',
      meta: 'Từ hệ thống theo dõi lỗi',
      facts: [
        'Ứng dụng Android nhóm thử: 2,1% phiên bị văng khi mở giỏ hàng từ nút “Mua lại nhanh”; nhóm đối chứng 0,4%.',
        'iOS: không có khác biệt về lỗi giữa hai nhóm.',
        'Android chiếm 58% người dùng ứng dụng.'
      ]
    },
    {
      id: 'orders',
      title: 'Chất lượng đơn & hành vi',
      meta: 'Phân tích thêm của nhóm Dữ liệu',
      facts: [
        '70% đơn qua nút là hàng tiêu dùng giá thấp (lõi lọc, giấy nến, khay), nên giá trị đơn trung bình giảm.',
        'Tỷ lệ đơn bị huỷ, hoàn: nhóm thử 3,0%, đối chứng 2,9%, không khác biệt.',
        'Thời gian dùng app tăng chủ yếu ở các phiên bị văng rồi mở lại trên Android.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi nội bộ', 'Không gửi'],
      quotes: [
        { id: 'summary', name: 'Báo cáo tóm tắt thử nghiệm: chỉ số, khoảng tin cậy, theo tuần, theo hệ điều hành', role: 'Số tổng hợp', text: 'Không có thông tin cá nhân người dùng.', consent: true },
        { id: 'userlog', name: 'Nhật ký hành vi từng người dùng kèm email, số điện thoại', role: 'Dữ liệu cá nhân', text: '80.000 người dùng, từng lượt bấm.', consent: false }
      ],
      note: 'Nhật ký từng người dùng có email, số điện thoại. Không gửi qua email; người cần dùng truy cập qua hệ thống có phân quyền.'
    }
  ],
  pillars: [
    { id: 'rpu', label: 'Doanh thu mỗi người dùng tăng có ý nghĩa thống kê', meta: '+4%, khoảng tin cậy +1% đến +7%' },
    { id: 'crash', label: 'Nút gây văng ứng dụng Android nhiều gấp 5 lần', meta: '2,1% so với 0,4% phiên, Android 58% người dùng' },
    { id: 'novelty', label: 'Mức tăng chuyển đổi giảm dần sau tuần đầu', meta: 'Tuần 1 +0,6, tuần 4 +0,2 điểm' },
    { id: 'aov', label: 'Giá trị đơn trung bình giảm vì đơn hàng tiêu dùng giá thấp', meta: '−6%, 70% đơn qua nút là hàng giá thấp' },
    { id: 'clicks', label: 'Nút được bấm 96.000 lần chứng tỏ tính năng thành công', meta: 'Số lần bấm' },
    { id: 'time', label: 'Thời gian dùng app tăng 12% là dấu hiệu người dùng thích', meta: 'Thời gian mỗi phiên' },
    { id: 'cancel', label: 'Đơn qua nút bị huỷ, hoàn nhiều hơn', meta: 'Huỷ, hoàn' },
    { id: 'ios', label: 'Kết quả chỉ đúng với iOS nên bỏ qua Android', meta: 'Hệ điều hành' }
  ],
  postChannels: [
    ['maianh', 'Chị Mai Anh · Trưởng nhóm Sản phẩm (người quyết định)'],
    ['all', 'Toàn công ty, thông báo tính năng thành công'],
    ['users', 'Gửi người dùng ứng dụng'],
    ['tam', 'Anh Tâm · Kỹ thuật, đề nghị mở cho tất cả thứ Hai']
  ],
  planChannels: [
    ['fixandroid', 'Sửa lỗi văng Android rồi mới mở rộng'],
    ['iosfirst', 'Mở cho người dùng iOS trước, Android sau khi sửa lỗi'],
    ['holdout', 'Giữ 10% người dùng không thấy nút trong 4 tuần để đo tác động lâu dài'],
    ['allnow', 'Mở cho tất cả người dùng ngay thứ Hai'],
    ['kill', 'Bỏ tính năng vì giá trị đơn trung bình giảm']
  ],
  kpis: [
    ['rpu', 'Doanh thu mỗi người dùng'],
    ['crashrate', 'Tỷ lệ phiên bị văng trên Android'],
    ['conv', 'Tỷ lệ chuyển đổi'],
    ['clicks', 'Số lần bấm nút'],
    ['time', 'Thời gian dùng app mỗi phiên']
  ],
  event: {
    id: 'E24-ky-thuat-gap',
    at: '14:10',
    from: 'Chị Mai Anh',
    subject: 'Kỹ thuật muốn chốt lịch mở rộng',
    body: [
      'Em ơi, anh Tâm báo bản sửa lỗi Android cần thêm 1 tuần, nhưng Marketing đã lên kế hoạch quảng bá nút “Mua lại nhanh” từ thứ Hai.',
      'Em đề xuất mình làm thế nào?'
    ],
    prompt: 'Em đề xuất xử lý lịch mở rộng thế nào?',
    hint: 'Gợi ý: mở cho nhóm nào trước, rủi ro gì nếu mở cho Android có lỗi, Marketing có thể điều chỉnh ra sao, đo gì trong tuần đó.',
    min: 60
  },
  handoff: {
    subject: 'Kết luận thử nghiệm “Mua lại nhanh”',
    question: 'Có nên mở “Mua lại nhanh” cho mọi người dùng không, khi nào và với điều kiện gì? Em trả lời thế nào với con số 96.000 lượt bấm và thời gian dùng app tăng 12%?',
    hint: 'Nêu chỉ số chính kèm khoảng tin cậy, rủi ro lỗi Android và giá trị đơn, điều kiện để mở rộng, chỉ số quyết định.'
  },
  stages: [['research', 'Đọc thử nghiệm'], ['create', 'Nhận định & email'], ['handoff', 'Bước tiếp & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc thử nghiệm',
      guided: [
        'Bắt đầu từ chỉ số gắn với mục tiêu kinh doanh, ví dụ doanh thu mỗi người dùng, và xem khoảng tin cậy.',
        'Xem xu hướng theo tuần: mức tăng có giữ được không?',
        'Tìm tác động phụ: lỗi kỹ thuật, giá trị đơn, huỷ hoàn.'
      ],
      sample: 'Ghi chú mẫu — Doanh thu/người dùng +4% (+1% đến +7%). Chuyển đổi +0,3 điểm (+0,1 đến +0,5) nhưng theo tuần +0,6 → +0,2. Giá trị đơn −6% (70% đơn qua nút là hàng giá thấp). Android văng 2,1% so với 0,4%, Android 58% người dùng. Thời gian app tăng chủ yếu do văng rồi mở lại. Huỷ hoàn không khác biệt.',
      self: [
        'Chỉ số nào gắn với doanh thu?',
        'Mức tăng có ổn định không?',
        'Tính năng có gây hại ở đâu không?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số và độ chắc chắn, ví dụ "doanh thu/người dùng +4%, khoảng tin cậy +1% đến +7%".',
        'Số lần bấm và thời gian dùng app không nói lên giá trị: thời gian tăng có thể do app bị văng.',
        'Kiểm tra lại trước khi kết luận: huỷ, hoàn không khác biệt giữa hai nhóm.'
      ],
      sample: 'Ví dụ cho nhận định "lỗi Android" — Số liệu: 2,1% phiên Android nhóm thử bị văng khi mở giỏ từ nút, so với 0,4% nhóm đối chứng; Android chiếm 58% người dùng nên mở cho tất cả sẽ ảnh hưởng hơn một nửa người dùng.',
      self: [
        'Nhận định có con số và khoảng tin cậy không?',
        'Nó giúp quyết định mở rộng hay không?',
        'Bạn có đang dùng chỉ số "đẹp" mà không gắn với giá trị không?'
      ]
    },
    post: {
      title: 'Viết email kết luận',
      guided: [
        'Gửi người quyết định. Câu đầu: khuyến nghị và lý do chính.',
        'Nêu kết quả chính kèm khoảng tin cậy, rủi ro và điều kiện để mở rộng.',
        'Chỉ đính kèm báo cáo tóm tắt. Không gửi nhật ký có thông tin cá nhân.'
      ],
      sample: 'Tiêu đề: “Mua lại nhanh”: nên mở rộng sau khi sửa lỗi Android, bắt đầu với iOS. Nội dung: Chào chị Mai Anh, thử nghiệm 4 tuần cho thấy doanh thu mỗi người dùng tăng 4% (khoảng tin cậy +1% đến +7%), dù giá trị đơn giảm 6% vì khách mua lại hàng giá thấp. Mức tăng chuyển đổi giảm từ +0,6 điểm tuần 1 xuống +0,2 điểm. Rủi ro chính: Android văng 2,1% phiên so với 0,4%, mà Android chiếm 58% người dùng. Em đề xuất mở cho iOS trước, Android sau khi sửa lỗi, giữ 10% đối chứng để đo lâu dài. Em gửi kèm báo cáo tóm tắt.',
      self: [
        'Chị Mai Anh đọc câu đầu có biết khuyến nghị không?',
        'Mỗi con số có độ chắc chắn không?',
        'Tệp đính kèm có dữ liệu cá nhân không?'
      ]
    },
    plan: {
      title: 'Bước tiếp và chỉ số',
      guided: [
        'Giữ được phần tốt (doanh thu tăng) và xử lý phần xấu (lỗi Android).',
        'Mở cho tất cả ngay sẽ đưa lỗi văng tới 58% người dùng; bỏ tính năng thì mất phần doanh thu tăng.',
        'Chỉ số quyết định gắn với giá trị và an toàn: doanh thu mỗi người dùng, tỷ lệ văng. Số lần bấm, thời gian dùng app không phải thước đo giá trị.'
      ],
      sample: 'Bước tiếp: sửa lỗi Android; mở cho iOS trước; giữ 10% đối chứng 4 tuần. Chỉ số: doanh thu mỗi người dùng (≥ +2%) và tỷ lệ phiên văng Android (≤ 0,5%).',
      self: [
        'Bước nào xử lý rủi ro lớn nhất?',
        'Bạn có đo được tác động lâu dài không?',
        'Chỉ số có thể tăng mà sản phẩm tệ đi không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Mai Anh',
      guided: [
        'Trả lời thẳng: mở hay không, khi nào, điều kiện gì.',
        'Trả lời anh Tâm bằng chỉ số gắn với giá trị.',
        'Nêu chỉ số và ngưỡng quyết định.'
      ],
      sample: 'Nên mở rộng, nhưng theo từng bước: iOS trước, Android sau khi sửa lỗi văng (2,1% so với 0,4%). Doanh thu mỗi người dùng tăng 4% (+1% đến +7%) dù giá trị đơn giảm 6%. 96.000 lượt bấm và thời gian app tăng 12% không phải căn cứ: thời gian tăng chủ yếu do app văng rồi mở lại. Mức tăng chuyển đổi đã giảm từ +0,6 xuống +0,2 điểm, nên em đề xuất giữ 10% đối chứng 4 tuần. Quyết định dựa trên doanh thu mỗi người dùng và tỷ lệ văng Android.',
      self: [
        'Bạn có nói rõ điều kiện mở rộng không?',
        'Câu trả lời cho anh Tâm có dựa vào số liệu không?',
        'Chỉ số quyết định có ngưỡng rõ không?'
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
        'Nếu là chị Mai Anh, bạn có đủ thông tin để quyết định không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('clicks')) notes.push('Số lần bấm không cho biết tính năng tạo thêm giá trị. Hãy nhìn doanh thu mỗi người dùng.');
    if (has('time')) notes.push('Thời gian dùng app tăng chủ yếu ở phiên bị văng rồi mở lại trên Android, không phải dấu hiệu người dùng thích.');
    if (has('cancel')) notes.push('Huỷ, hoàn nhóm thử 3,0%, đối chứng 2,9%: không khác biệt.');
    if (has('ios')) notes.push('Android chiếm 58% người dùng. Không thể bỏ qua; cần sửa lỗi văng.');
    if (!has('crash')) notes.push('Kiểm tra lại lỗi kỹ thuật: Android văng 2,1% phiên ở nhóm thử so với 0,4%.');
    if (p.post.channel === 'all') notes.push('Kết luận chưa được quyết định thì chưa thông báo toàn công ty. Gửi người quyết định.');
    if (p.post.channel === 'users') notes.push('Email kết luận thử nghiệm là tài liệu nội bộ, không gửi người dùng.');
    if (p.post.channel === 'tam') notes.push('Gửi người quyết định sản phẩm. Kỹ thuật nhận việc sửa lỗi sau khi có quyết định.');
    if (p.post.quote === 'userlog') notes.push('Nhật ký từng người dùng có email, số điện thoại. Chỉ gửi báo cáo tóm tắt.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/android|văng|crash|lỗi/.test(text)) notes.push('Email chưa nêu rủi ro lỗi văng trên Android.');
    if (p.plan.channels.includes('allnow')) notes.push('Mở cho tất cả ngay sẽ đưa lỗi văng tới 58% người dùng dùng Android.');
    if (p.plan.channels.includes('kill')) notes.push('Giá trị đơn giảm 6% nhưng doanh thu mỗi người dùng vẫn tăng 4%. Bỏ tính năng là mất phần tăng này.');
    if (p.plan.kpis.every(k => ['clicks', 'time'].includes(k))) notes.push('Số lần bấm và thời gian dùng app không đo giá trị. Hãy dùng doanh thu mỗi người dùng hoặc tỷ lệ văng.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đọc kết quả thử nghiệm A/B 4 tuần trên 80.000 người dùng: doanh thu mỗi người dùng +4% (khoảng tin cậy +1% đến +7%) nhưng có lỗi văng Android và hiệu ứng mới lạ; đề xuất mở rộng theo từng bước, giữ nhóm đối chứng và chỉ số quyết định (dự án mô phỏng VAOVIEC.).'
};
