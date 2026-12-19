// MISSION_026 · PR Executive (Quan hệ công chúng) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Tờ báo, phóng viên, khách hàng và mọi số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_026',
  role: 'PR Executive',
  roleVi: 'Chuyên viên Quan hệ công chúng',
  company: 'NOVA Commerce',
  manager: 'Chị Hương · Trưởng phòng Truyền thông',
  managerShort: 'chị Hương',
  deadline: '12:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'warroom',
    slug: 'public-relations',
    storageKey: 'vaoviec-workspace-mission-026-v1',
    caseName: 'NOVA Commerce · Bài báo “nồi chiên NOVA bốc khói” lan trên mạng',
    topic: 'quan hệ công chúng',
    tabs: { brief: 'Yêu cầu từ chị Hương', data: 'Bài báo, mạng xã hội & dữ kiện', evp: 'Nhận định', post: 'Email gửi phóng viên', plan: 'Hành động & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc bài báo, số liệu thảo luận trên mạng, kết quả kiểm tra clip và phản ánh thật của khách. Phản hồi tốt vừa đính chính điều sai, vừa minh bạch điều đúng.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho phản hồi và ghi số liệu, bằng chứng cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Clip quay máy có nút xoay hai bên, NC-5L dùng màn cảm ứng…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Truyền thông, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi phóng viên đề nghị cập nhật bài. Câu đầu nêu điểm cần cập nhật và bằng chứng.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: NOVA đề nghị cập nhật bài ngày 13/12: máy trong clip không phải NC-5L', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Điểm sai và bằng chứng, thông tin NOVA đang xử lý, người liên hệ, sẵn sàng trả lời phỏng vấn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Hành động', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 hành động và đúng 2 chỉ số theo dõi hiệu quả xử lý.', channelLegend: 'Hành động', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: thảo luận tiêu cực dưới 20% trong 72 giờ', error: 'Chọn ít nhất 1 hành động và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, bán nồi chiên NC-5L mang thương hiệu NOVA.',
    'Sáng 13/12, báo điện tử Tin Nhanh (giả lập) đăng bài "Nồi chiên NOVA bốc khói giữa bếp, người dùng hoảng hốt", dùng một clip đang lan trên mạng.',
    'Bạn là chuyên viên PR mới. Chị Hương giao bạn xử lý trước 12:00.'
  ],
  roleIntro: [
    'Chuyên viên Quan hệ công chúng xây dựng quan hệ với báo chí, viết thông cáo, chuẩn bị người phát ngôn, theo dõi dư luận và xử lý khủng hoảng truyền thông.',
    'Trong khủng hoảng, nói nhanh mà sai còn tệ hơn nói chậm. Nghề này đòi hỏi kiểm chứng, trung thực và tôn trọng báo chí, kể cả khi bài viết bất lợi.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email gửi phóng viên, chọn hành động và 2 chỉ số, rồi trả lời chị Hương.'
  ],
  brief: {
    from: 'Chị Hương',
    subject: 'Xử lý bài báo về nồi chiên bốc khói',
    body: [
      'Chào em,',
      'Bài trên Tin Nhanh đang lan nhanh. Em giúp chị: (1) đọc dữ kiện và chọn 3 nhận định, có bằng chứng; (2) viết email gửi phóng viên; (3) chọn hành động và 2 chỉ số theo dõi.',
      'Lưu ý: anh Bình bên Kinh doanh muốn "phủ nhận hết, doạ kiện tờ báo cho họ gỡ bài". Có người còn đề nghị trả tiền để gỡ bài và xoá hết bình luận xấu trên fanpage.',
      'Chị cần trước 12:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'article',
      title: 'Bài báo Tin Nhanh (giả lập) ngày 13/12',
      meta: 'Phóng viên: chị Thảo · trích nội dung chính',
      facts: [
        'Tiêu đề: "Nồi chiên NOVA bốc khói giữa bếp, người dùng hoảng hốt".',
        'Bài dùng clip 40 giây từ một tài khoản TikTok, ghi "theo người đăng, đây là nồi chiên NOVA".',
        'Bài ghi phóng viên đã liên hệ NOVA nhưng "chưa nhận được phản hồi". Email của phóng viên gửi lúc 22:40 tối 12/12.'
      ]
    },
    {
      id: 'social',
      title: 'Thảo luận trên mạng 24 giờ qua',
      meta: 'Công cụ theo dõi mạng xã hội',
      head: ['Chỉ số', 'Giá trị'],
      rows: [
        ['Số đề cập tới NOVA', '3.200'],
        ['Tỷ lệ tiêu cực', '41%'],
        ['Lượt xem clip gốc', '1,2 triệu'],
        ['Câu hỏi phổ biến nhất', '"Máy mình mua tháng 9 có sao không?" (380 lần)']
      ]
    },
    {
      id: 'check',
      title: 'Kết quả kiểm tra clip của nhóm Kỹ thuật',
      meta: 'So sánh hình ảnh, 13/12',
      facts: [
        'Máy trong clip có 2 núm xoay ở mặt trước và tay cầm màu đỏ; NC-5L dùng màn cảm ứng, không có núm xoay, tay cầm màu đen.',
        'Kết luận: máy trong clip không phải NC-5L, cũng không phải mẫu nào NOVA đang bán.',
        'Người đăng clip chưa trả lời tin nhắn của NOVA.'
      ]
    },
    {
      id: 'real',
      title: 'Phản ánh thật của khách về NC-5L',
      meta: 'Từ CSKH và nhóm Chất lượng',
      facts: [
        'Có 14 phản ánh "dây nguồn ấm nóng" trên khoảng 3.000 máy NC-5L thuộc lô sản xuất tháng 9; chưa có trường hợp cháy, bốc khói.',
        'Nhóm Chất lượng đang kiểm tra, dự kiến có kết quả trong 5 ngày. NOVA có thể đổi dây nguồn hoặc kiểm tra miễn phí cho máy lô tháng 9.',
        'NC-5L có giấy chứng nhận hợp quy an toàn điện còn hiệu lực.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ phóng viên cần',
      tags: ['Được phép gửi báo chí', 'Không gửi'],
      quotes: [
        { id: 'evidence', name: 'Ảnh so sánh máy trong clip với NC-5L và giấy chứng nhận hợp quy', role: 'Bằng chứng công khai được', text: 'Ảnh chụp mặt trước, tay cầm và mã giấy chứng nhận.', consent: true },
        { id: 'complaints', name: 'Danh sách 14 khách phản ánh kèm tên, số điện thoại, địa chỉ', role: 'Dữ liệu cá nhân của khách', text: 'Nội dung từng phản ánh.', consent: false }
      ],
      note: 'Danh sách khách phản ánh có thông tin cá nhân. Không gửi báo chí hay ai không xử lý trực tiếp.'
    }
  ],
  pillars: [
    { id: 'notours', label: 'Máy trong clip không phải NC-5L, có bằng chứng hình ảnh', meta: 'Núm xoay, tay cầm đỏ so với màn cảm ứng, tay cầm đen' },
    { id: 'reallot', label: 'Có 14 phản ánh dây nguồn ấm ở lô tháng 9 cần nói minh bạch', meta: '14/3.000 máy, chưa có ca bốc khói, đang kiểm tra' },
    { id: 'question', label: 'Khách đang lo về máy mua tháng 9', meta: '380 câu hỏi, tiêu cực 41%' },
    { id: 'noreply', label: 'Phóng viên đã liên hệ nhưng NOVA chưa trả lời', meta: 'Email gửi 22:40 tối 12/12' },
    { id: 'denyall', label: 'NOVA không có lỗi nào nên phủ nhận toàn bộ', meta: 'Ý kiến anh Bình' },
    { id: 'sue', label: 'Doạ kiện tờ báo để họ gỡ bài', meta: 'Biện pháp mạnh' },
    { id: 'pay', label: 'Trả tiền để gỡ bài nhanh nhất', meta: 'Đề nghị' },
    { id: 'silence', label: 'Im lặng chờ dư luận tự lắng xuống', meta: 'Chờ đợi' }
  ],
  postChannels: [
    ['reporter', 'Chị Thảo · Phóng viên viết bài (kèm thư ký toà soạn theo quy trình của báo)'],
    ['editor', 'Tổng biên tập, kèm cảnh báo sẽ khởi kiện'],
    ['fanpage', 'Đăng lên fanpage NOVA bài chỉ trích tờ báo'],
    ['kol', 'Nhờ KOL đăng bài bênh NOVA']
  ],
  planChannels: [
    ['correct', 'Gửi phóng viên bằng chứng, đề nghị cập nhật bài và sẵn sàng trả lời phỏng vấn'],
    ['transparent', 'Thông báo minh bạch về lô tháng 9: đang kiểm tra, kiểm tra hoặc đổi dây nguồn miễn phí'],
    ['faq', 'Ghim bài hỏi đáp và đường dây hỗ trợ cho khách mua tháng 9'],
    ['paytakedown', 'Trả tiền để gỡ bài'],
    ['deletecomments', 'Xoá bình luận tiêu cực trên fanpage']
  ],
  kpis: [
    ['negative', 'Tỷ lệ thảo luận tiêu cực về NOVA'],
    ['coverage', 'Số bài báo cập nhật hoặc đưa thông tin đúng'],
    ['response', 'Thời gian phản hồi yêu cầu của báo chí'],
    ['likes', 'Số lượt thích fanpage'],
    ['releases', 'Số thông cáo đã phát hành']
  ],
  event: {
    id: 'E26-kol-chia-se',
    at: '11:15',
    from: 'Chị Hương',
    subject: 'KOL lớn vừa chia sẻ clip',
    body: [
      'Em ơi, một KOL có 2 triệu người theo dõi vừa chia sẻ clip và hỏi: "NOVA có dám trả lời không?". Lượt chia sẻ tăng rất nhanh.',
      'Em đề xuất mình trả lời công khai thế nào trong 1 giờ tới?'
    ],
    prompt: 'Em đề xuất trả lời công khai thế nào?',
    hint: 'Gợi ý: nói gì về clip (có bằng chứng), nói gì về lô tháng 9, khách cần làm gì, giọng điệu ra sao, có nên công kích KOL không.',
    min: 60
  },
  handoff: {
    subject: 'Đề xuất xử lý bài báo về nồi chiên',
    question: 'Mình xử lý bài báo này thế nào? Em trả lời thế nào với đề nghị phủ nhận hết, doạ kiện, trả tiền gỡ bài và xoá bình luận?',
    hint: 'Nêu bằng chứng clip, cách minh bạch lô tháng 9, hành động cho khách, lý do không doạ kiện hay trả tiền, chỉ số theo dõi.'
  },
  stages: [['research', 'Kiểm chứng dữ kiện'], ['create', 'Nhận định & email'], ['handoff', 'Hành động & bàn giao']],
  assistant: {
    research: {
      title: 'Kiểm chứng dữ kiện',
      guided: [
        'Tách điều sai và điều đúng: clip có phải máy NOVA không? Khách có phản ánh thật nào không?',
        'Tìm bằng chứng công khai được cho từng điểm.',
        'Xem khách đang lo điều gì nhất để trả lời đúng chỗ.'
      ],
      sample: 'Ghi chú mẫu — Clip: máy 2 núm xoay, tay cầm đỏ; NC-5L màn cảm ứng, tay cầm đen → không phải NC-5L. Thật: 14/3.000 máy lô tháng 9 dây nguồn ấm, chưa bốc khói, đang kiểm tra 5 ngày, có thể đổi dây miễn phí. Mạng: 3.200 đề cập, 41% tiêu cực, 380 câu hỏi về máy tháng 9. Phóng viên email 22:40 tối 12/12, NOVA chưa trả lời.',
      self: [
        'Điều gì trong bài là sai, có bằng chứng không?',
        'Điều gì là thật mà NOVA cần nói?',
        'Khách đang lo gì nhất?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có bằng chứng, ví dụ "clip có núm xoay, NC-5L dùng màn cảm ứng".',
        'Phủ nhận toàn bộ là sai vì có 14 phản ánh thật ở lô tháng 9.',
        'Doạ kiện, trả tiền gỡ bài, im lặng đều làm mất niềm tin.'
      ],
      sample: 'Ví dụ cho nhận định "lô tháng 9" — Số liệu: 14 phản ánh dây nguồn ấm trên khoảng 3.000 máy lô tháng 9, chưa có ca cháy, bốc khói; nhóm Chất lượng đang kiểm tra, kết quả trong 5 ngày; 380 khách hỏi về máy tháng 9.',
      self: [
        'Nhận định có bằng chứng không?',
        'Bạn có đang che giấu điều đúng không?',
        'Nhận định giúp khách yên tâm hay chỉ giúp NOVA đỡ mất mặt?'
      ]
    },
    post: {
      title: 'Viết email gửi phóng viên',
      guided: [
        'Gửi phóng viên viết bài. Câu đầu: điểm cần cập nhật và bằng chứng.',
        'Xin lỗi vì phản hồi chậm, minh bạch về lô tháng 9, nêu người liên hệ và sẵn sàng phỏng vấn. Không đe doạ.',
        'Chỉ đính kèm ảnh so sánh và giấy chứng nhận. Không gửi danh sách khách.'
      ],
      sample: 'Tiêu đề: NOVA đề nghị cập nhật bài ngày 13/12: máy trong clip không phải NC-5L. Nội dung: Chào chị Thảo, NOVA xin lỗi vì chưa phản hồi kịp email tối 12/12. Sau khi kiểm tra, máy trong clip có 2 núm xoay và tay cầm đỏ, trong khi NC-5L dùng màn cảm ứng, tay cầm đen; đây không phải mẫu NOVA đang bán (ảnh so sánh và giấy chứng nhận hợp quy đính kèm). Để minh bạch: NOVA đã nhận 14 phản ánh dây nguồn ấm ở lô tháng 9 (khoảng 3.000 máy), chưa có ca bốc khói, đang kiểm tra và sẽ kiểm tra hoặc đổi dây miễn phí. NOVA đề nghị báo cập nhật thông tin và sẵn sàng trả lời phỏng vấn. Người liên hệ: chị Hương.',
      self: [
        'Phóng viên đọc câu đầu có biết NOVA đề nghị gì không?',
        'Bạn có minh bạch điều đúng không?',
        'Email có giọng đe doạ không?'
      ]
    },
    plan: {
      title: 'Hành động và chỉ số',
      guided: [
        'Đính chính điều sai bằng bằng chứng, minh bạch điều đúng, giúp khách biết phải làm gì.',
        'Trả tiền gỡ bài và xoá bình luận là sai đạo đức nghề, dễ bị phát hiện và làm khủng hoảng tệ hơn.',
        'Chỉ số tốt đo dư luận và thông tin đúng: tỷ lệ tiêu cực, số bài đưa thông tin đúng, thời gian phản hồi. Lượt thích không phải thước đo.'
      ],
      sample: 'Hành động: gửi phóng viên bằng chứng, đề nghị cập nhật; thông báo minh bạch lô tháng 9; ghim hỏi đáp và đường dây hỗ trợ. Chỉ số: tỷ lệ thảo luận tiêu cực (dưới 20% trong 72 giờ) và số bài báo cập nhật thông tin đúng.',
      self: [
        'Hành động nào trả lời câu hỏi của 380 khách?',
        'Hành động nào có thể bị phát hiện và làm tệ hơn?',
        'Chỉ số có cho biết niềm tin đang hồi phục không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hương',
      guided: [
        'Trả lời thẳng: làm gì, theo thứ tự nào.',
        'Trả lời anh Bình bằng bằng chứng và rủi ro của việc phủ nhận hết, doạ kiện.',
        'Nêu chỉ số theo dõi.'
      ],
      sample: 'Em đề xuất: gửi chị Thảo bằng chứng máy trong clip không phải NC-5L và đề nghị cập nhật bài; đồng thời minh bạch 14 phản ánh dây nguồn ở lô tháng 9 (chưa có ca bốc khói), kiểm tra hoặc đổi dây miễn phí, ghim hỏi đáp cho 380 khách đang hỏi. Phủ nhận hết là sai vì có phản ánh thật; doạ kiện hay trả tiền gỡ bài sẽ biến chuyện clip thành chuyện NOVA che giấu. Em theo dõi tỷ lệ tiêu cực (đang 41%) và số bài báo cập nhật thông tin đúng.',
      self: [
        'Bạn có tách rõ điều sai và điều đúng không?',
        'Câu trả lời cho anh Bình có dựa vào bằng chứng không?',
        'Khách mua tháng 9 có biết phải làm gì không?'
      ]
    },
    feedback: {
      title: 'Đọc nhận xét và sửa bài',
      guided: [
        'Đọc từng tiêu chí chưa đạt và phần gợi ý. Sửa đúng chỗ được góp ý trước khi nộp lại.',
        'Mỗi lần nộp lại là một phiên bản mới, bạn có thể so sánh trong Hồ sơ trải nghiệm.'
      ],
      self: [
        'Tiêu chí nào chưa đạt và bằng chứng nào giúp bạn sửa?',
        'Nếu là phóng viên, bạn có sẵn lòng cập nhật bài sau email này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('denyall')) notes.push('Có 14 phản ánh thật ở lô tháng 9. Phủ nhận toàn bộ sẽ bị coi là che giấu khi thông tin lộ ra.');
    if (has('sue')) notes.push('Doạ kiện báo chí khi mình chưa phản hồi email của phóng viên làm khủng hoảng lan rộng hơn.');
    if (has('pay')) notes.push('Trả tiền gỡ bài trái đạo đức nghề và rất dễ bị phát hiện.');
    if (has('silence')) notes.push('41% thảo luận tiêu cực, 380 khách đang hỏi. Im lặng để người khác kể câu chuyện thay mình.');
    if (!has('notours')) notes.push('Kiểm tra lại bằng chứng chính: máy trong clip có núm xoay, tay cầm đỏ; NC-5L dùng màn cảm ứng, tay cầm đen.');
    if (p.post.channel === 'editor') notes.push('Gửi phóng viên viết bài theo quy trình, không kèm lời doạ kiện.');
    if (p.post.channel === 'fanpage') notes.push('Chỉ trích tờ báo trên fanpage làm căng thẳng thêm. Làm việc trực tiếp với phóng viên.');
    if (p.post.channel === 'kol') notes.push('Nhờ KOL bênh vực không thay được việc đính chính với tờ báo đã đăng bài.');
    if (p.post.quote === 'complaints') notes.push('Danh sách khách có thông tin cá nhân. Chỉ gửi ảnh so sánh và giấy chứng nhận.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (/kiện|khởi kiện|pháp lý|luật sư/.test(text)) notes.push('Bỏ lời doạ kiện khỏi email gửi phóng viên.');
    if (!/núm|tay cầm|không phải|so sánh/.test(text)) notes.push('Email chưa nêu bằng chứng máy trong clip không phải NC-5L.');
    if (!/tháng 9|14 phản ánh|dây nguồn/.test(text)) notes.push('Email chưa minh bạch về 14 phản ánh dây nguồn ở lô tháng 9.');
    if (p.plan.channels.includes('paytakedown')) notes.push('Trả tiền gỡ bài trái đạo đức nghề và có thể thành khủng hoảng mới.');
    if (p.plan.channels.includes('deletecomments')) notes.push('Xoá bình luận tiêu cực khiến khách thấy NOVA che giấu. Trả lời và hướng dẫn họ.');
    if (p.plan.kpis.every(k => ['likes', 'releases'].includes(k))) notes.push('Lượt thích và số thông cáo không cho biết dư luận đã hiểu đúng. Hãy đo tỷ lệ tiêu cực hoặc số bài đưa thông tin đúng.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Xử lý bài báo sai về sản phẩm dựa trên clip mạng xã hội: kiểm chứng bằng hình ảnh, gửi phóng viên bằng chứng đề nghị cập nhật, đồng thời minh bạch phản ánh thật của khách và đề xuất chỉ số theo dõi dư luận (dự án mô phỏng VAOVIEC.).'
};
