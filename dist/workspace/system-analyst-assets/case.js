// MISSION_060 · System Analyst tại NOVA Software.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Yêu cầu, hệ thống và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_060',
  role: 'System Analyst',
  roleVi: 'Chuyên viên Phân tích hệ thống',
  company: 'NOVA Software',
  manager: 'Chị Lan · Trưởng nhóm Phân tích',
  managerShort: 'chị Lan',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'spec',
    slug: 'system-analyst',
    storageKey: 'vaoviec-workspace-mission-060-v1',
    caseName: 'NOVA Software · Phân tích yêu cầu tính năng hoàn tiền tự động cho ứng dụng bán lẻ',
    topic: 'phân tích hệ thống',
    tabs: { brief: 'Yêu cầu từ chị Lan', data: 'Yêu cầu, quy trình hiện tại & hệ thống', evp: 'Phát hiện', post: 'Email chốt phạm vi', plan: 'Đặc tả & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc yêu cầu của khách hàng, quy trình hoàn tiền hiện tại và giới hạn của các hệ thống liên quan. Phân tích hệ thống tốt làm rõ yêu cầu mơ hồ, tìm chỗ các hệ thống không khớp nhau, và viết quy tắc kiểm thử được trước khi lập trình.',
    pick: { count: 3, summary: 'Phát hiện', lead: 'Chọn đúng 3 phát hiện quan trọng nhất trước khi giao cho đội lập trình và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “18% đơn thanh toán bằng ví, cổng ví chỉ hoàn trong 7 ngày…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Phân tích, NOVA Software', quoteSource: 'files', lead: 'Viết email gửi anh Quang, Trưởng bộ phận Chăm sóc khách hàng của khách hàng NOVA Retail, để chốt phạm vi. Câu đầu nêu điều cần anh Quang quyết định.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Cần anh chốt 3 quy tắc hoàn tiền trước thứ Sáu để bắt đầu lập trình', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Quyết định cần chốt, phát hiện kèm số, phương án đề xuất, ảnh hưởng tới tiến độ, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong đặc tả', summaryKpis: 'Chỉ số nghiệm thu', lead: 'Chọn 1–3 việc đưa vào đặc tả và đúng 2 chỉ số nghiệm thu.', channelLegend: 'Việc trong đặc tả', kpiLegend: 'Chỉ số nghiệm thu', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 lần hoàn tiền trùng trong kiểm thử', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Software là công ty phần mềm giả lập, đang làm ứng dụng bán lẻ cho khách hàng NOVA Retail.',
    'NOVA Retail muốn "hoàn tiền tự động trong 24 giờ khi khách trả hàng". Hiện nhân viên hoàn tiền thủ công, mất trung bình 6 ngày.',
    'Bạn là chuyên viên phân tích hệ thống mới. Chị Lan giao bạn phân tích yêu cầu trước khi đội lập trình bắt đầu sprint tới.'
  ],
  roleIntro: [
    'Chuyên viên Phân tích hệ thống làm cầu nối giữa người dùng nghiệp vụ và đội kỹ thuật: tìm hiểu quy trình, làm rõ yêu cầu, vẽ luồng dữ liệu, viết đặc tả và tiêu chí nghiệm thu.',
    'Yêu cầu một câu như "hoàn tiền tự động trong 24 giờ" thường che nhiều trường hợp khó. Nghề này hỏi đúng câu, tìm giới hạn hệ thống, và chốt bằng văn bản trước khi viết mã.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email chốt phạm vi, chọn việc đưa vào đặc tả và 2 chỉ số, rồi trả lời chị Lan.'
  ],
  brief: {
    from: 'Chị Lan',
    subject: 'Tính năng hoàn tiền tự động',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email chốt phạm vi với anh Quang bên NOVA Retail; (3) chọn việc đưa vào đặc tả và 2 chỉ số nghiệm thu.',
      'Lưu ý: đội lập trình muốn "cứ làm đúng câu yêu cầu, có gì sửa sau". Sales muốn "hứa luôn hoàn tiền tức thì cho mọi đơn để khách vui".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'orders',
      title: 'Đơn trả hàng 3 tháng',
      meta: '4.200 đơn trả',
      head: ['Phương thức thanh toán', 'Tỷ lệ', 'Giới hạn hoàn tiền'],
      rows: [
        ['Thẻ ngân hàng', '52%', 'Hoàn qua cổng thẻ, ngân hàng báo có 3–7 ngày làm việc'],
        ['Ví điện tử', '18%', 'Hoàn ngay, nhưng chỉ trong 7 ngày kể từ lúc thanh toán'],
        ['Thanh toán khi nhận hàng (COD)', '30%', 'Không có tài khoản để hoàn; cần khách cung cấp số tài khoản']
      ]
    },
    {
      id: 'process',
      title: 'Quy trình hiện tại',
      meta: 'Phỏng vấn nhân viên CSKH',
      facts: [
        'Hoàn tiền sau khi kho kiểm tra hàng trả về; kho kiểm trung bình 2 ngày.',
        '9% hàng trả bị từ chối hoàn (hư do khách, thiếu phụ kiện).',
        'Năm ngoái có 37 lần hoàn tiền trùng do nhân viên bấm 2 lần, tổng khoảng 41 triệu, phải đòi lại.'
      ]
    },
    {
      id: 'systems',
      title: 'Các hệ thống liên quan',
      meta: 'Từ đội kỹ thuật',
      facts: [
        'Hệ thống kho cập nhật trạng thái "đã kiểm" theo lô, 2 lần/ngày (12:00 và 18:00).',
        'Cổng thanh toán hỗ trợ khoá chống trùng (idempotency key) nếu hệ thống gửi kèm mã yêu cầu.',
        'Ứng dụng chưa có màn hình để khách COD nhập số tài khoản.'
      ]
    },
    {
      id: 'meaning',
      title: 'Ghi chú làm rõ "24 giờ"',
      meta: 'Câu hỏi bạn đã chuẩn bị',
      facts: [
        '24 giờ tính từ lúc nào: khách gửi hàng, kho nhận hàng hay kho kiểm xong?',
        '"Hoàn tiền" là lúc NOVA gửi lệnh hay lúc tiền về tài khoản khách? Với thẻ, tiền về sau 3–7 ngày, ngoài tầm kiểm soát.',
        'Với hàng bị từ chối (9%), ai quyết định và khách được báo thế nào?'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi khách hàng', 'Không gửi'],
      quotes: [
        { id: 'flow', name: 'Sơ đồ luồng hoàn tiền theo 3 phương thức thanh toán, kèm câu hỏi cần chốt', role: 'Tài liệu phân tích', text: 'Không có dữ liệu cá nhân.', consent: true },
        { id: 'rawrefunds', name: 'Danh sách 4.200 đơn trả kèm tên, số điện thoại, số thẻ rút gọn', role: 'Dữ liệu cá nhân', text: 'Chỉ dùng nội bộ để phân tích.', consent: false }
      ],
      note: 'Dữ liệu cá nhân của khách không gửi qua email.'
    }
  ],
  pillars: [
    { id: 'paymix', label: 'Mỗi phương thức thanh toán cần luồng hoàn tiền khác nhau', meta: 'Thẻ 52% (3–7 ngày), ví 18% (giới hạn 7 ngày), COD 30% (chưa có tài khoản)' },
    { id: 'define24', label: '"24 giờ" chưa được định nghĩa và phụ thuộc kho kiểm hàng theo lô', meta: 'Kho kiểm ~2 ngày, cập nhật 12:00 và 18:00' },
    { id: 'duplicate', label: 'Phải chống hoàn tiền trùng khi tự động hoá', meta: '37 lần trùng năm ngoái, ~41 triệu; cổng có khoá chống trùng' },
    { id: 'rejected', label: 'Cần quy tắc cho hàng trả bị từ chối', meta: '9% đơn trả bị từ chối' },
    { id: 'asis', label: 'Làm đúng một câu yêu cầu, sửa sau', meta: 'Ý kiến đội lập trình' },
    { id: 'instant', label: 'Hứa hoàn tiền tức thì cho mọi đơn', meta: 'Ý kiến Sales' },
    { id: 'skipcod', label: 'Bỏ qua đơn COD vì phức tạp, không cần báo khách hàng', meta: 'Cho nhanh' },
    { id: 'uifirst', label: 'Ưu tiên thiết kế giao diện đẹp trước', meta: 'Khách hàng thích' }
  ],
  postChannels: [
    ['quang', 'Anh Quang · Trưởng bộ phận CSKH, NOVA Retail, đồng gửi chị Lan'],
    ['devs', 'Đội lập trình, bắt đầu làm luôn'],
    ['endcustomers', 'Khách mua hàng của NOVA Retail'],
    ['sales', 'Chỉ đội Sales của NOVA Software']
  ],
  planChannels: [
    ['rules', 'Viết quy tắc theo từng phương thức thanh toán, định nghĩa 24 giờ tính từ lúc kho xác nhận kiểm xong'],
    ['idem', 'Bắt buộc gửi mã chống trùng mỗi lệnh hoàn; ghi nhật ký mọi lệnh'],
    ['cases', 'Viết tiêu chí nghiệm thu cho trường hợp ngoại lệ: hàng bị từ chối, ví quá 7 ngày, COD chưa có tài khoản'],
    ['codeasis', 'Lập trình theo câu yêu cầu gốc, không đặc tả thêm'],
    ['instantall', 'Cam kết tiền về tài khoản khách trong 24 giờ cho mọi đơn']
  ],
  kpis: [
    ['dup', 'Số lần hoàn tiền trùng trong kiểm thử và vận hành'],
    ['sla', 'Tỷ lệ đơn được gửi lệnh hoàn trong 24 giờ sau khi kho xác nhận'],
    ['pass', 'Tỷ lệ tiêu chí nghiệm thu đạt trong kiểm thử'],
    ['pages', 'Số trang tài liệu đặc tả'],
    ['meetings', 'Số buổi họp với khách hàng']
  ],
  event: {
    id: 'E60-sales-hua',
    at: '15:20',
    from: 'Chị Lan',
    subject: 'Sales nhắn',
    body: [
      'Em ơi, Sales nhắn: "Anh lỡ nói với NOVA Retail là tiền về tài khoản khách trong 24 giờ cho mọi đơn rồi. Em viết đặc tả theo vậy nhé."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời Sales thế nào?',
    hint: 'Gợi ý: với thẻ (52%), tiền về sau 3–7 ngày do ngân hàng, NOVA không cam kết được; đề xuất cam kết "gửi lệnh hoàn trong 24 giờ sau khi kho xác nhận"; cùng nói lại với khách hàng trước khi chốt.',
    min: 60
  },
  handoff: {
    subject: 'Phân tích tính năng hoàn tiền tự động',
    question: 'Yêu cầu cần làm rõ những gì trước khi lập trình? Em trả lời thế nào với ý kiến "cứ làm đúng câu yêu cầu" và "hứa hoàn tiền tức thì cho mọi đơn"?',
    hint: 'Nêu phát hiện bằng số, quyết định cần chốt, quy tắc chống trùng, tiêu chí nghiệm thu, chỉ số.'
  },
  stages: [['research', 'Làm rõ yêu cầu'], ['create', 'Phát hiện & email'], ['handoff', 'Đặc tả & bàn giao']],
  assistant: {
    research: {
      title: 'Làm rõ yêu cầu',
      guided: [
        'Chia đơn trả theo phương thức thanh toán; mỗi loại hoàn tiền thế nào?',
        'Xác định mốc bắt đầu tính 24 giờ và giới hạn của hệ thống kho.',
        'Tìm rủi ro khi tự động hoá: trùng lệnh, hàng bị từ chối.'
      ],
      sample: 'Ghi chú mẫu — 4.200 đơn trả/3 tháng: thẻ 52% (về sau 3–7 ngày), ví 18% (chỉ hoàn trong 7 ngày từ lúc trả tiền), COD 30% (chưa có màn hình nhập tài khoản). Kho kiểm ~2 ngày, cập nhật theo lô 12:00 và 18:00. 9% bị từ chối. 37 lần trùng năm ngoái, ~41 triệu; cổng có khoá chống trùng. "24 giờ" chưa rõ mốc.',
      self: [
        '"24 giờ" bắt đầu từ đâu và kết thúc ở đâu?',
        'Trường hợp nào hệ thống không làm được?',
        'Tự động hoá có thể gây lỗi gì?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số, ví dụ "COD 30% chưa có cách nhận số tài khoản".',
        'Làm theo câu yêu cầu gốc sẽ vỡ ở thẻ, ví quá hạn và COD.',
        'Hoàn tiền tức thì không làm được với thẻ.'
      ],
      sample: 'Ví dụ cho phát hiện "chống trùng" — Số liệu: năm ngoái có 37 lần hoàn trùng, khoảng 41 triệu; tự động hoá mà không gửi mã chống trùng thì lỗi mạng có thể gây hoàn trùng hàng loạt.',
      self: [
        'Phát hiện có số không?',
        'Nó có làm thay đổi thiết kế không?',
        'Ai cần quyết định về nó?'
      ]
    },
    post: {
      title: 'Viết email chốt phạm vi',
      guided: [
        'Gửi anh Quang, đồng gửi chị Lan. Câu đầu: điều cần anh quyết định và hạn.',
        'Nêu phát hiện kèm số, phương án đề xuất cho từng câu hỏi, ảnh hưởng tiến độ.',
        'Chỉ đính kèm sơ đồ luồng. Không gửi danh sách đơn có dữ liệu cá nhân.'
      ],
      sample: 'Tiêu đề: Cần anh chốt 3 quy tắc hoàn tiền trước thứ Sáu để bắt đầu lập trình. Nội dung: Chào anh Quang, để làm tính năng hoàn tiền tự động, em cần anh chốt 3 điểm. (1) 24 giờ tính từ lúc kho xác nhận kiểm xong, và là lúc NOVA gửi lệnh hoàn; với thẻ (52% đơn), tiền về sau 3–7 ngày do ngân hàng. (2) Ví quá 7 ngày từ lúc thanh toán (một phần trong 18% đơn ví) sẽ hoàn qua chuyển khoản. (3) Đơn COD (30%) cần thêm màn hình để khách nhập số tài khoản; nếu chưa làm kịp, giai đoạn 1 giữ hoàn thủ công cho COD. Hàng bị từ chối (9%) sẽ được báo khách kèm lý do. Em gửi kèm sơ đồ luồng.',
      self: [
        'Anh Quang đọc câu đầu có biết phải quyết gì không?',
        'Mỗi câu hỏi có phương án đề xuất không?',
        'Tệp đính kèm có dữ liệu cá nhân không?'
      ]
    },
    plan: {
      title: 'Đặc tả và chỉ số',
      guided: [
        'Đặc tả tốt có quy tắc rõ theo từng trường hợp, chống trùng, tiêu chí nghiệm thu cho ngoại lệ.',
        'Lập trình theo câu gốc hay cam kết tiền về trong 24 giờ sẽ gây lỗi và hứa điều không làm được.',
        'Chỉ số nghiệm thu đo hệ thống chạy đúng: hoàn trùng, đúng hạn, tiêu chí đạt.'
      ],
      sample: 'Đặc tả: quy tắc theo phương thức, 24 giờ tính từ lúc kho xác nhận; mã chống trùng và nhật ký; tiêu chí nghiệm thu cho hàng bị từ chối, ví quá hạn, COD. Chỉ số: số lần hoàn trùng (0) và tỷ lệ gửi lệnh trong 24 giờ sau khi kho xác nhận (≥ 98%).',
      self: [
        'Đội lập trình đọc có làm được mà không phải đoán không?',
        'Kiểm thử có biết thế nào là đạt không?',
        'Chỉ số có đo được hệ thống chạy đúng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Lan',
      guided: [
        'Trả lời thẳng: cần làm rõ gì, đề xuất gì.',
        'Trả lời 2 ý kiến bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Yêu cầu "hoàn tiền tự động trong 24 giờ" cần chốt 3 điểm trước khi lập trình: mốc tính 24 giờ (kho kiểm theo lô, ~2 ngày), cách hoàn cho từng phương thức (thẻ 52% về sau 3–7 ngày, ví 18% chỉ hoàn trong 7 ngày, COD 30% chưa có tài khoản), và quy tắc cho 9% hàng bị từ chối. Làm đúng câu gốc rồi sửa sau sẽ hỏng ngay ở COD và ví quá hạn, sửa sau tốn hơn nhiều. Hứa tiền về tức thì không làm được với thẻ. Em đưa mã chống trùng vào đặc tả vì năm ngoái hoàn trùng 37 lần, ~41 triệu. Em theo dõi số lần hoàn trùng và tỷ lệ gửi lệnh đúng 24 giờ.',
      self: [
        'Bạn có nêu điều cần chốt bằng số không?',
        'Có tránh hứa điều hệ thống không làm được không?',
        'Có tiêu chí nghiệm thu rõ không?'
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
        'Nếu là lập trình viên, bạn có làm được từ đặc tả này mà không phải hỏi lại không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('asis')) notes.push('Làm theo câu gốc sẽ hỏng ở COD (30%) và ví quá 7 ngày; sửa sau tốn hơn.');
    if (has('instant')) notes.push('Với thẻ (52%), tiền về sau 3–7 ngày do ngân hàng; không cam kết tức thì được.');
    if (has('skipcod')) notes.push('COD là 30% đơn trả; cần thống nhất với khách hàng, không bỏ qua âm thầm.');
    if (has('uifirst')) notes.push('Quy tắc nghiệp vụ cần chốt trước giao diện.');
    if (!has('paymix') && !has('define24')) notes.push('Kiểm tra lại: 3 phương thức thanh toán có luồng hoàn khác nhau, và mốc "24 giờ" chưa rõ.');
    if (p.post.channel === 'devs') notes.push('Phạm vi cần khách hàng chốt trước khi lập trình.');
    if (p.post.channel === 'endcustomers') notes.push('Quy tắc chưa chốt thì không thông báo cho khách mua hàng.');
    if (p.post.channel === 'sales') notes.push('Người cần quyết định phạm vi là anh Quang bên NOVA Retail.');
    if (p.post.quote === 'rawrefunds') notes.push('Danh sách đơn có dữ liệu cá nhân không gửi qua email.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/cod|thẻ|ví/.test(text)) notes.push('Email chưa nêu khác biệt giữa các phương thức thanh toán.');
    if (!/chốt|quyết|xác nhận/.test(text)) notes.push('Email chưa nói rõ điều cần anh Quang quyết định.');
    if (p.plan.channels.includes('codeasis')) notes.push('Lập trình không có đặc tả sẽ phải làm lại.');
    if (p.plan.channels.includes('instantall')) notes.push('Không cam kết được tiền về trong 24 giờ với thẻ.');
    if (p.plan.kpis.every(k => ['pages', 'meetings'].includes(k))) notes.push('Số trang tài liệu và số buổi họp không đo được hệ thống chạy đúng.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích yêu cầu hoàn tiền tự động trên 4.200 đơn trả: tách luồng theo 3 phương thức thanh toán, làm rõ mốc "24 giờ", đưa khoá chống hoàn trùng và tiêu chí nghiệm thu ngoại lệ vào đặc tả trước khi lập trình (dự án mô phỏng VAOVIEC.).'
};
