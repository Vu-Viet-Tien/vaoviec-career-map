// MISSION_012 · Junior IT Business Analyst tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Mọi số liệu và người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_012',
  role: 'Junior Business Analyst',
  roleVi: 'Chuyên viên Phân tích nghiệp vụ phần mềm',
  company: 'NOVA Commerce',
  manager: 'Chị Phương · Product Owner app NOVA',
  managerShort: 'chị Phương',
  deadline: 'buổi lập kế hoạch sprint 9:00 sáng mai',
  duration: '15–20 phút',
  ui: {
    skin: 'backlog',
    slug: 'junior-business-analyst',
    storageKey: 'vaoviec-workspace-mission-012-v1',
    caseName: 'NOVA Commerce · Yêu cầu cho tính năng đổi trả trên app',
    topic: 'phân tích nghiệp vụ',
    tabs: { brief: 'Yêu cầu từ chị Phương', data: 'Dữ liệu & phỏng vấn', evp: 'Yêu cầu cốt lõi', post: 'User story', plan: 'Phạm vi & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc số liệu chăm sóc khách hàng, quy trình hiện tại, ghi chép phỏng vấn, chính sách và giới hạn kỹ thuật. Tìm chỗ tắc thật sự trước khi nghĩ giải pháp.',
    pick: { count: 3, summary: 'Yêu cầu', lead: 'Chọn đúng 3 yêu cầu cốt lõi cho tính năng đổi trả và ghi căn cứ (số liệu, quy định hoặc lời người dùng) cho từng yêu cầu.', placeholder: 'Căn cứ: ví dụ “Bước chờ khách gửi ảnh qua Zalo mất 3,9 trên 6,5 ngày…”', error: 'Chọn đúng 3 yêu cầu và ghi căn cứ tối thiểu {min} ký tự cho mỗi yêu cầu.' },
    write: { min: 150, summary: 'User story', preview: 'email', sender: 'Bạn · Phân tích nghiệp vụ, NOVA Commerce', quoteSource: 'files', lead: 'Viết user story chính và tiêu chí nghiệm thu để đội phát triển hiểu cần làm gì và kiểm thử ra sao.', channelLegend: 'Gửi cho', titleLabel: 'Tên user story', titlePlaceholder: 'Ví dụ: Khách tạo yêu cầu đổi trả và gửi ảnh ngay trên app', bodyLabel: 'User story và tiêu chí nghiệm thu', bodyPlaceholder: 'Là [ai], tôi muốn [làm gì], để [đạt được gì]. Tiêu chí nghiệm thu: Cho trước… Khi… Thì…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tên và nội dung user story tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Phạm vi bản đầu', summaryKpis: 'Chỉ số thành công', lead: 'Chọn 1–3 hạng mục cho bản đầu tiên (2 sprint) và đúng 2 chỉ số để biết tính năng thành công.', channelLegend: 'Phạm vi bản đầu', kpiLegend: 'Chỉ số thành công', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: thời gian xử lý đổi trả từ 6,5 ngày xuống dưới 3 ngày sau 1 tháng', error: 'Chọn ít nhất 1 hạng mục và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập ở Hà Nội, bán đồ gia dụng nhỏ qua website, app và sàn thương mại điện tử.',
    'Hiện khách muốn đổi trả phải gọi hotline. Tổng đài quá tải, mỗi yêu cầu đổi trả mất trung bình 6,5 ngày mới xong.',
    'Đội app có 2 sprint (4 tuần) trước Tết. Bạn là Business Analyst mới, chị Phương cần yêu cầu cho tính năng "Đổi trả trên app" để mang vào buổi lập kế hoạch sáng mai.'
  ],
  roleIntro: [
    'Business Analyst (BA) phần mềm là cầu nối giữa người làm kinh doanh và đội kỹ thuật: hiểu vấn đề thật, rồi viết ra yêu cầu đủ rõ để đội phát triển xây và kiểm thử được.',
    'Công việc hằng ngày gồm phỏng vấn các bên liên quan, vẽ quy trình, viết user story và tiêu chí nghiệm thu, làm rõ giải pháp với thiết kế và lập trình, hỗ trợ kiểm thử.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn thông tin, chọn 3 yêu cầu cốt lõi, viết user story, chọn phạm vi bản đầu và 2 chỉ số, rồi trả lời chị Phương.'
  ],
  brief: {
    from: 'Chị Phương',
    subject: 'Yêu cầu cho tính năng đổi trả trên app',
    body: [
      'Chào em,',
      'Ban giám đốc muốn khách tự đổi trả trên app trước Tết để giảm tải tổng đài. Đội dev có 2 sprint.',
      'Em giúp chị: (1) chọn 3 yêu cầu cốt lõi, có căn cứ; (2) viết user story chính kèm tiêu chí nghiệm thu; (3) đề xuất phạm vi bản đầu tiên và 2 chỉ số đo thành công.',
      'Anh Đức bên Kinh doanh muốn "làm luôn chatbot AI tự duyệt mọi yêu cầu cho xịn". Có bạn còn đề xuất bỏ giới hạn 7 ngày cho khách vui. Em xem dữ liệu và chính sách rồi đề xuất giúp chị.',
      'Chị cần trước buổi lập kế hoạch sprint 9:00 sáng mai. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'cs',
      title: 'Lý do khách liên hệ tổng đài tháng 10',
      meta: 'Từ hệ thống chăm sóc khách hàng · 5.000 yêu cầu',
      head: ['Lý do', 'Số yêu cầu', 'Tỷ lệ', 'Ghi chú'],
      rows: [
        ['Đổi trả / hoàn tiền', '1.900', '38%', 'Hàng lỗi 45%, giao sai mẫu 25%, đổi ý 30%'],
        ['Hỏi tình trạng đơn', '1.600', '32%', 'Đã có màn theo dõi đơn trên app'],
        ['Đổi địa chỉ nhận hàng', '600', '12%', ''],
        ['Khác', '900', '18%', '']
      ]
    },
    {
      id: 'process',
      title: 'Quy trình đổi trả hiện tại',
      meta: 'Thời gian trung bình mỗi bước · đo trên 300 yêu cầu tháng 10',
      head: ['Bước', 'Ai làm', 'Thời gian trung bình'],
      rows: [
        ['Khách gọi hotline, chờ gặp tổng đài viên', 'Khách, CSKH', '0,5 ngày'],
        ['CSKH xin ảnh sản phẩm qua Zalo, chờ khách gửi', 'CSKH', '3,9 ngày'],
        ['CSKH tạo phiếu đổi trả thủ công', 'CSKH', '0,3 ngày'],
        ['Kho nhận hàng gửi về và duyệt', 'Kho', '1,2 ngày'],
        ['Kế toán hoàn tiền', 'Kế toán', '0,6 ngày'],
        ['Tổng', '', '6,5 ngày']
      ]
    },
    {
      id: 'interviews',
      title: 'Ghi chép phỏng vấn các bên',
      meta: 'Bạn phỏng vấn ngày hôm qua · ghi lại ý chính',
      facts: [
        'Chị Lan (CSKH): "Mất thời gian nhất là đợi khách gửi ảnh qua Zalo, rồi tải về dán vào hệ thống. Nhiều khách quên gửi, mình phải nhắc 2–3 lần."',
        'Anh Tài (Kho): "Hàng đổi ý gửi về đã bóc tem thì phải từ chối, khách lại gọi lên. Tháng 10 kho từ chối 18% hàng gửi về."',
        'Chị Mai (Kế toán): "Hoàn tiền phải về đúng phương thức thanh toán ban đầu, đây là quy định của cổng thanh toán. Đơn trả tiền mặt khi nhận hàng (COD) thì cần số tài khoản của khách."',
        'Anh Đức (Kinh doanh): "Làm chatbot AI tự duyệt hết cho nhanh, khỏi cần người."',
        'Khảo sát 120 khách từng đổi trả: 71% muốn "tự gửi yêu cầu và ảnh, không phải gọi", 64% muốn "biết yêu cầu đang ở bước nào".'
      ]
    },
    {
      id: 'policy',
      title: 'Chính sách & giới hạn kỹ thuật',
      meta: 'Chính sách đổi trả hiện hành và ghi chú của đội kỹ thuật',
      facts: [
        'Chính sách: đổi trả trong 7 ngày kể từ ngày giao thành công. Hàng đổi ý phải còn nguyên tem và hộp. Hàng lỗi hoặc giao sai thì NOVA chịu phí vận chuyển.',
        'Chính sách: hoàn tiền về phương thức thanh toán ban đầu trong 5 ngày làm việc kể từ khi kho duyệt.',
        'Kỹ thuật: hệ thống đơn hàng đã lưu ngày giao thành công của từng đơn. Đơn vị vận chuyển có sẵn API tạo yêu cầu lấy hàng tận nơi.',
        'Kỹ thuật: số tài khoản ngân hàng là dữ liệu nhạy cảm, phải mã hoá khi lưu và không được ghi vào nhật ký hệ thống.',
        'Kỹ thuật: đội app có 2 sprint (4 tuần). Chưa có hạ tầng hay dữ liệu huấn luyện cho chatbot AI.'
      ],
      not: ['Không có dữ liệu cho thấy khách muốn chatbot AI.', 'Không có dữ liệu cho thấy bỏ giới hạn 7 ngày giúp tăng doanh thu.']
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Quy định dữ liệu: không đưa thông tin khách hàng vào tài liệu yêu cầu',
      tags: ['Được phép gửi nội bộ', 'Chứa dữ liệu cá nhân'],
      quotes: [
        { id: 'flow', name: 'Sơ đồ quy trình hiện tại và đề xuất', role: 'Bản vẽ quy trình, không có thông tin khách', text: 'Quy trình đổi trả hiện tại 5 bước và quy trình đề xuất trên app.', consent: true },
        { id: 'calls', name: 'File ghi âm 50 cuộc gọi CSKH kèm số điện thoại khách', role: 'Xuất từ tổng đài để "đội dev nghe cho hiểu"', text: 'Ghi âm cuộc gọi đổi trả và số điện thoại người gọi.', consent: false }
      ],
      note: 'Ghi âm cuộc gọi và số điện thoại là dữ liệu cá nhân, chỉ nghe trong hệ thống tổng đài.'
    }
  ],
  pillars: [
    { id: 'upload', label: 'Khách tự tạo yêu cầu và gửi ảnh ngay trên app', meta: 'Bỏ bước chờ ảnh qua Zalo' },
    { id: 'eligibility', label: 'App tự kiểm tra điều kiện đổi trả trước khi khách gửi', meta: '7 ngày từ ngày giao, hàng đổi ý còn tem' },
    { id: 'refund', label: 'Hoàn tiền đúng phương thức ban đầu; đơn COD nhập số tài khoản được mã hoá', meta: 'Theo quy định cổng thanh toán' },
    { id: 'status', label: 'Khách xem được yêu cầu đang ở bước nào', meta: 'Theo khảo sát khách hàng' },
    { id: 'aichat', label: 'Chatbot AI tự duyệt mọi yêu cầu đổi trả', meta: 'Theo đề xuất Kinh doanh' },
    { id: 'wallet', label: 'Hoàn tất cả tiền vào ví NOVA cho đơn giản', meta: 'Đơn giản hoá hoàn tiền' },
    { id: 'nolimit', label: 'Bỏ giới hạn 7 ngày để khách hài lòng hơn', meta: 'Trải nghiệm khách hàng' },
    { id: 'redesign', label: 'Thiết kế lại toàn bộ giao diện app trước', meta: 'Làm mới thương hiệu' }
  ],
  postChannels: [
    ['phuong', 'Chị Phương · Product Owner app NOVA'],
    ['dev', 'Nhóm lập trình app (giao việc trực tiếp, bỏ qua Product Owner)'],
    ['vendor', 'Công ty làm chatbot anh Đức giới thiệu (bên ngoài)'],
    ['all', 'all@nova.example · Toàn công ty (250 người)']
  ],
  planChannels: [
    ['request', 'Tạo yêu cầu, gửi ảnh và kiểm tra điều kiện đổi trả trên app'],
    ['tracking', 'Màn hình theo dõi trạng thái yêu cầu đổi trả'],
    ['pickup', 'Tự tạo yêu cầu lấy hàng tận nơi qua API đơn vị vận chuyển'],
    ['ai', 'Chatbot AI tự duyệt yêu cầu'],
    ['redesign', 'Làm lại giao diện toàn bộ app']
  ],
  kpis: [
    ['time', 'Thời gian xử lý trung bình một yêu cầu đổi trả (hiện 6,5 ngày)'],
    ['calls', 'Số cuộc gọi tổng đài về đổi trả mỗi tháng (hiện 1.900)'],
    ['reject', 'Tỷ lệ hàng gửi về bị kho từ chối (hiện 18%)'],
    ['downloads', 'Lượt tải app'],
    ['screens', 'Số màn hình đã thiết kế']
  ],
  handoff: {
    subject: 'Đề xuất yêu cầu tính năng đổi trả trên app',
    question: 'Nếu 2 sprint chỉ đủ cho một phần, em giữ phần nào và cắt phần nào? Làm sao biết tính năng thành công?',
    hint: 'Nêu phần giữ và phần cắt, căn cứ bằng số liệu hoặc chính sách, và chỉ số đo thành công.'
  },
  stages: [['research', 'Tìm hiểu vấn đề'], ['create', 'Yêu cầu & user story'], ['handoff', 'Phạm vi & bàn giao']],
  assistant: {
    research: {
      title: 'Tìm hiểu vấn đề',
      guided: [
        'Xem quy trình hiện tại: bước nào chiếm nhiều thời gian nhất? Giải pháp tốt nhắm vào đúng chỗ tắc đó.',
        'Đọc phỏng vấn để tìm nhu cầu thật và các quy định không được vi phạm (7 ngày, còn tem, hoàn đúng phương thức).',
        'Giới hạn kỹ thuật quyết định cái gì làm được trong 2 sprint: dữ liệu ngày giao và API lấy hàng đã có sẵn.'
      ],
      sample: 'Ghi chú mẫu — Đổi trả là 38% cuộc gọi (1.900). 6,5 ngày thì 3,9 ngày là chờ ảnh qua Zalo. Kho từ chối 18% hàng đổi ý vì đã bóc tem. Hoàn tiền phải đúng phương thức ban đầu, COD cần số tài khoản (phải mã hoá). 71% khách muốn tự gửi yêu cầu, 64% muốn xem trạng thái. Chưa có hạ tầng cho chatbot AI.',
      self: [
        'Bước nào chiếm nhiều thời gian nhất?',
        'Quy định nào tính năng bắt buộc phải tuân theo?',
        'Cái gì đã có sẵn về kỹ thuật để làm nhanh?'
      ]
    },
    evp: {
      title: 'Chọn 3 yêu cầu cốt lõi',
      guided: [
        'Yêu cầu cốt lõi giải quyết chỗ tắc chính hoặc bắt buộc vì chính sách. Ghi căn cứ cụ thể cho từng yêu cầu.',
        'Ý tưởng "xịn" chưa chắc giải quyết vấn đề: chatbot AI không có dữ liệu, không có trong 2 sprint, và tự duyệt có thể vi phạm điều kiện đổi trả.',
        'Không được thiết kế trái chính sách hiện hành (hoàn vào ví, bỏ 7 ngày) mà chưa có quyết định của người có thẩm quyền.'
      ],
      sample: 'Ví dụ cho yêu cầu "Khách tự tạo yêu cầu và gửi ảnh trên app" — Căn cứ: trong 6,5 ngày xử lý, 3,9 ngày là chờ khách gửi ảnh qua Zalo; 71% khách được khảo sát muốn tự gửi yêu cầu và ảnh.',
      self: [
        'Yêu cầu này giải quyết bước nào trong quy trình?',
        'Có quy định hay số liệu nào làm căn cứ?',
        'Làm được trong 2 sprint không?'
      ]
    },
    post: {
      title: 'Viết user story',
      guided: [
        'Mẫu user story: Là [ai], tôi muốn [làm gì], để [đạt được gì].',
        'Tiêu chí nghiệm thu phải kiểm thử được, theo mẫu Cho trước / Khi / Thì, và có cả trường hợp bị từ chối (quá 7 ngày, chưa có ảnh).',
        'Gửi Product Owner để chị Phương ưu tiên. Không đính kèm ghi âm hay số điện thoại khách.'
      ],
      sample: 'Tên: Khách tạo yêu cầu đổi trả và gửi ảnh ngay trên app. Nội dung: Là khách đã nhận hàng, tôi muốn tạo yêu cầu đổi trả và gửi ảnh trên app, để không phải gọi tổng đài và chờ nhiều ngày. Tiêu chí nghiệm thu: (1) Cho trước đơn giao thành công trong 7 ngày, khi khách chọn "Đổi trả", thì app hiện lý do (lỗi, giao sai, đổi ý) và yêu cầu ít nhất 1 ảnh. (2) Khi đơn đã quá 7 ngày, thì nút đổi trả bị khoá và hiện chính sách. (3) Khi chọn "đổi ý", khách phải xác nhận hàng còn tem và hộp. (4) Đơn COD: khách nhập số tài khoản, hệ thống mã hoá và không ghi vào nhật ký. (5) Gửi xong, phiếu tự tạo trong hệ thống CSKH kèm ảnh.',
      self: [
        'User story có nói rõ ai, muốn gì, để làm gì không?',
        'Người kiểm thử có kiểm được từng tiêu chí không?',
        'Bạn có xử lý trường hợp quá 7 ngày và đơn COD không?'
      ]
    },
    plan: {
      title: 'Chọn phạm vi bản đầu',
      guided: [
        'Bản đầu tiên chỉ cần đủ để giải quyết chỗ tắc chính và đúng chính sách. Phần còn lại làm sau.',
        'Ưu tiên phần dùng được hạ tầng có sẵn (dữ liệu ngày giao, API lấy hàng).',
        'Chỉ số thành công đo vấn đề ban đầu: thời gian xử lý, số cuộc gọi, tỷ lệ bị từ chối. Lượt tải app hay số màn hình không cho biết vấn đề đã được giải quyết.'
      ],
      sample: 'Bản đầu: tạo yêu cầu + gửi ảnh + kiểm tra điều kiện; màn theo dõi trạng thái; tạo yêu cầu lấy hàng qua API (nếu kịp). Cắt: chatbot AI, làm lại giao diện. Chỉ số: thời gian xử lý trung bình (mục tiêu dưới 3 ngày) và số cuộc gọi về đổi trả mỗi tháng.',
      self: [
        'Phần nào giải quyết 3,9 ngày chờ ảnh?',
        'Phần nào có thể để bản sau mà không ảnh hưởng mục tiêu chính?',
        'Sau 1 tháng, con số nào cho bạn biết tính năng hiệu quả?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Phương',
      guided: [
        'Nêu rõ giữ gì, cắt gì, căn cứ bằng số liệu.',
        'Trả lời hai đề xuất trong brief (chatbot AI, bỏ 7 ngày) bằng dữ liệu và chính sách.',
        'Nêu chỉ số và mục tiêu đo thành công.'
      ],
      sample: 'Em giữ phần khách tự tạo yêu cầu, gửi ảnh và app tự kiểm tra điều kiện, vì 3,9 trên 6,5 ngày là chờ ảnh qua Zalo và 18% hàng bị kho từ chối do bóc tem. Cắt chatbot AI: chưa có dữ liệu, không kịp 2 sprint và không có khách nào yêu cầu. Giữ giới hạn 7 ngày vì là chính sách hiện hành. Thành công khi thời gian xử lý dưới 3 ngày và cuộc gọi về đổi trả giảm một nửa sau 1 tháng.',
      self: [
        'Phần bạn giữ có giải quyết đúng chỗ tắc chính không?',
        'Bạn trả lời đề xuất chatbot AI thế nào?',
        'Mục tiêu của bạn có đo được không?'
      ]
    },
    feedback: {
      title: 'Đọc nhận xét và sửa bài',
      guided: [
        'Đọc từng tiêu chí chưa đạt và phần gợi ý. Sửa đúng chỗ được góp ý trước khi nộp lại.',
        'Mỗi lần nộp lại là một phiên bản mới, bạn có thể so sánh trong Hồ sơ trải nghiệm.'
      ],
      self: [
        'Tiêu chí nào chưa đạt và căn cứ nào giúp bạn sửa?',
        'Nếu là lập trình viên, bạn có bắt tay làm được từ user story này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('aichat')) notes.push('Chatbot AI tự duyệt chưa có hạ tầng, dữ liệu hay nhu cầu từ khách, và không kịp trong 2 sprint. Tự duyệt còn có thể bỏ qua điều kiện 7 ngày và còn tem.');
    if (has('wallet')) notes.push('Hoàn tiền phải về phương thức thanh toán ban đầu theo quy định cổng thanh toán. Hoàn tất cả vào ví NOVA là trái quy định.');
    if (has('nolimit')) notes.push('Giới hạn 7 ngày là chính sách hiện hành. BA không tự bỏ chính sách; nếu muốn đổi cần đề xuất cho người có thẩm quyền, kèm dữ liệu.');
    if (has('redesign')) notes.push('Làm lại toàn bộ giao diện không giải quyết chỗ tắc chính (3,9 ngày chờ ảnh) và không kịp 2 sprint.');
    if (!has('upload')) notes.push('Kiểm tra lại chỗ tắc chính: 3,9 trên 6,5 ngày là chờ khách gửi ảnh qua Zalo.');
    if (['vendor', 'all', 'dev'].includes(p.post.channel)) notes.push('User story nên gửi chị Phương (Product Owner) để ưu tiên trong buổi lập kế hoạch, không giao thẳng cho dev hay gửi ra ngoài.');
    if (p.post.quote === 'calls') notes.push('Ghi âm cuộc gọi kèm số điện thoại khách là dữ liệu cá nhân, không đính kèm vào tài liệu yêu cầu.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/(là |tôi muốn|để )/.test(text)) notes.push('Nội dung chưa theo mẫu user story: Là [ai], tôi muốn [làm gì], để [đạt được gì].');
    if (!/(7 ngày|bảy ngày|tem|cho trước|khi .* thì)/.test(text)) notes.push('Tiêu chí nghiệm thu nên có cả trường hợp bị từ chối (quá 7 ngày, hàng đổi ý không còn tem) để kiểm thử được.');
    if (p.plan.channels.includes('ai') || p.plan.channels.includes('redesign')) notes.push('Phạm vi bản đầu có hạng mục lớn không giải quyết chỗ tắc chính. 2 sprint nên dành cho tạo yêu cầu, gửi ảnh và kiểm tra điều kiện.');
    if (p.plan.kpis.every(k => ['downloads', 'screens'].includes(k))) notes.push('Hai chỉ số bạn chọn không đo được vấn đề ban đầu. Hãy theo dõi thời gian xử lý hoặc số cuộc gọi về đổi trả.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích quy trình đổi trả (6,5 ngày, 38% cuộc gọi tổng đài) qua số liệu và phỏng vấn các bên; viết user story kèm tiêu chí nghiệm thu, đề xuất phạm vi bản đầu trong 2 sprint và chỉ số đo thành công (dự án mô phỏng VAOVIEC.).'
};
