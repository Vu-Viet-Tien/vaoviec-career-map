// MISSION_023 · Accounts Receivable Accountant (Kế toán phải thu) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khách hàng, hạn mức, công nợ và quy chế trong case đều là giả lập.
const CASE = {
  id: 'MISSION_023',
  role: 'AR Accountant',
  roleVi: 'Kế toán phải thu',
  company: 'NOVA Commerce',
  manager: 'Chị Thu · Kế toán trưởng',
  managerShort: 'chị Thu',
  deadline: '16:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'aging',
    slug: 'accounts-receivable-accountant',
    storageKey: 'vaoviec-workspace-mission-023-v1',
    caseName: 'NOVA Commerce · Rà công nợ đại lý trước mùa hàng Tết',
    topic: 'công nợ phải thu',
    tabs: { brief: 'Yêu cầu từ chị Thu', data: 'Tuổi nợ & hồ sơ khách', evp: 'Khoản cần xử lý', post: 'Email đối chiếu nợ', plan: 'Xử lý & theo dõi', handoff: 'Bàn giao' },
    dataLead: 'Đọc báo cáo tuổi nợ 5 đại lý, hồ sơ từng khách và quy chế bán chịu. Khách nợ nhiều nhất chưa chắc là khách cần xử lý trước.',
    pick: { count: 3, summary: 'Khoản cần xử lý', lead: 'Chọn đúng 3 khoản cần xử lý trước và ghi số liệu cho từng khoản.', placeholder: 'Số liệu: ví dụ “Gia Phúc dư nợ 240 triệu, vượt hạn mức 40 triệu, 140 triệu quá hạn trên 30 ngày…”', error: 'Chọn đúng 3 khoản và ghi số liệu tối thiểu {min} ký tự cho mỗi khoản.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Kế toán, NOVA Commerce', quoteSource: 'files', lead: 'Viết email đối chiếu và nhắc nợ gửi đại lý Gia Phúc. Câu đầu nêu số tiền quá hạn và đề nghị cụ thể.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: NOVA – Gia Phúc: đối chiếu công nợ 30/11 và đề nghị thanh toán 140 triệu quá hạn', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Số dư, khoản quá hạn theo hoá đơn, đề nghị thanh toán, hạn phản hồi, cách đối chiếu…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý và đúng 2 chỉ số theo dõi chất lượng công nợ.', channelLegend: 'Việc xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: nợ quá hạn dưới 20% tổng dư nợ trước 31/1', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, ngoài bán online còn bán sỉ đồ gia dụng cho 5 đại lý với hạn thanh toán 30 ngày.',
    'Tổng dư nợ phải thu của 5 đại lý ngày 30/11 là 820 triệu, trong đó 330 triệu đã quá hạn.',
    'Bạn là kế toán phải thu mới. Chị Thu giao bạn rà công nợ trước khi Kinh doanh chốt đơn Tết cho đại lý.'
  ],
  roleIntro: [
    'Kế toán phải thu theo dõi công nợ khách hàng, đối chiếu số dư, nhắc nợ, ghi nhận thu tiền, kiểm soát hạn mức và báo cáo nợ quá hạn, nợ khó đòi.',
    'Bán được hàng mà không thu được tiền thì doanh nghiệp vẫn thiếu tiền. Nghề này cần chính xác, giữ quan hệ tốt với khách và kiên định với quy chế.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 khoản cần xử lý, viết email đối chiếu nợ, chọn việc xử lý và 2 chỉ số, rồi trả lời chị Thu.'
  ],
  brief: {
    from: 'Chị Thu',
    subject: 'Rà công nợ đại lý trước khi chốt đơn Tết',
    body: [
      'Chào em,',
      'Nợ quá hạn của đại lý đang 330 triệu. Em giúp chị: (1) chọn 3 khoản cần xử lý trước, có số; (2) viết email đối chiếu và nhắc nợ cho Gia Phúc; (3) chọn việc xử lý và 2 chỉ số theo dõi.',
      'Lưu ý: anh Dũng bên Kinh doanh muốn giao ngay đơn Tết 120 triệu cho Gia Phúc "vì khách lâu năm, Tết mà không có hàng là mất khách". Có bạn đề xuất gửi thư đòi nợ dọa kiện cho tất cả đại lý cho nhanh.',
      'Chị cần trước 16:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'aging',
      title: 'Báo cáo tuổi nợ đại lý ngày 30/11',
      meta: 'Đơn vị: triệu đồng · hạn thanh toán 30 ngày',
      head: ['Đại lý', 'Hạn mức', 'Dư nợ', 'Trong hạn', 'Quá hạn 1–30 ngày', 'Quá hạn trên 30 ngày'],
      rows: [
        ['Bếp Việt', '300', '280', '280', '0', '0'],
        ['Gia Phúc', '200', '240', '60', '40', '140'],
        ['Minh An', '150', '90', '0', '90', '0'],
        ['Hồng Phát', '100', '60', '0', '0', '60 (trên 90 ngày)'],
        ['Tân Long', '200', '150', '150', '0', '0']
      ]
    },
    {
      id: 'profiles',
      title: 'Hồ sơ & ghi chú từng đại lý',
      meta: 'Từ phần mềm công nợ và Kinh doanh',
      facts: [
        'Gia Phúc: 3 tháng gần đây trả chậm trung bình 45 ngày; đầu mối thanh toán theo hợp đồng là chị Hằng, kế toán Gia Phúc.',
        'Minh An: 30 triệu trong 90 triệu quá hạn là lô ấm lỗi đã trả lại kho ngày 5/11, NOVA chưa xuất hoá đơn điều chỉnh giảm. Minh An đồng ý trả 60 triệu còn lại khi nhận hoá đơn điều chỉnh.',
        'Hồng Phát: không phản hồi email, điện thoại từ tháng 9; cửa hàng đã đóng cửa theo báo cáo của nhân viên kinh doanh.',
        'Bếp Việt và Tân Long: luôn trả đúng hạn, các khoản hiện tại đều trong hạn.'
      ]
    },
    {
      id: 'policy',
      title: 'Quy chế bán chịu (trích)',
      meta: 'Quy chế nội bộ giả lập của NOVA',
      facts: [
        'Không giao đơn chịu mới cho đại lý vượt hạn mức hoặc có nợ quá hạn trên 30 ngày, trừ khi Kế toán trưởng và Giám đốc duyệt bằng văn bản.',
        'Khoản quá hạn trên 90 ngày và khách mất liên lạc: báo Kế toán trưởng xem xét trích lập dự phòng và chuyển bộ phận pháp chế.',
        'Thư nhắc nợ gửi đúng đầu mối thanh toán theo hợp đồng, lịch sự, có số liệu theo từng hoá đơn; không dùng lời lẽ đe doạ.',
        'Thông tin công nợ của khách này không được gửi cho khách khác.'
      ]
    },
    {
      id: 'invoices',
      title: 'Chi tiết khoản quá hạn của Gia Phúc',
      meta: 'Theo hoá đơn',
      facts: [
        'HĐ 0388 ngày 25/9: 80 triệu, hạn 25/10, quá hạn 36 ngày.',
        'HĐ 0401 ngày 28/9: 60 triệu, hạn 28/10, quá hạn 33 ngày.',
        'HĐ 0433 ngày 20/10: 40 triệu, hạn 19/11, quá hạn 11 ngày.',
        'HĐ 0462 ngày 15/11: 60 triệu, hạn 15/12, còn trong hạn.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi khách', 'Không gửi khách'],
      quotes: [
        { id: 'recon', name: 'Biên bản đối chiếu công nợ Gia Phúc ngày 30/11', role: 'Chi tiết 4 hoá đơn, số dư 240 triệu', text: 'Để Gia Phúc ký xác nhận hoặc phản hồi chênh lệch.', consent: true },
        { id: 'allaging', name: 'Báo cáo tuổi nợ của cả 5 đại lý', role: 'Tài liệu nội bộ', text: 'Có dư nợ và tình trạng của các đại lý khác.', consent: false }
      ],
      note: 'Báo cáo tuổi nợ có thông tin của đại lý khác. Không gửi cho khách.'
    }
  ],
  pillars: [
    { id: 'giaphuc', label: 'Gia Phúc vượt hạn mức và có nợ quá hạn trên 30 ngày', meta: 'Dư nợ 240/200 triệu, 140 triệu quá hạn trên 30 ngày' },
    { id: 'minhan', label: '30 triệu quá hạn của Minh An là hàng lỗi chưa xuất hoá đơn điều chỉnh', meta: 'Lỗi phía NOVA, cản thu 60 triệu còn lại' },
    { id: 'hongphat', label: 'Hồng Phát quá hạn trên 90 ngày và mất liên lạc', meta: '60 triệu, cần xem xét dự phòng và pháp chế' },
    { id: 'neworder', label: 'Đơn Tết 120 triệu cho Gia Phúc vi phạm quy chế nếu giao ngay', meta: 'Cần duyệt bằng văn bản' },
    { id: 'bepviet', label: 'Bếp Việt nợ nhiều nhất nên cần đòi trước', meta: 'Dư nợ 280 triệu' },
    { id: 'tanlong', label: 'Tân Long dư nợ 150 triệu là rủi ro lớn', meta: 'Dư nợ' },
    { id: 'threat', label: 'Gửi thư dọa kiện cho mọi đại lý để thu nhanh', meta: 'Đề xuất' },
    { id: 'lockall', label: 'Khoá bán hàng cho tất cả đại lý đang có dư nợ', meta: 'Biện pháp chung' }
  ],
  postChannels: [
    ['hang', 'Chị Hằng · Kế toán Gia Phúc (đầu mối thanh toán theo hợp đồng)'],
    ['dealers', 'Nhóm Zalo chung của 5 đại lý'],
    ['owner', 'Chủ Gia Phúc qua Facebook cá nhân'],
    ['dung', 'Anh Dũng · Kinh doanh NOVA']
  ],
  planChannels: [
    ['hold', 'Chưa giao đơn Tết cho Gia Phúc tới khi trả 140 triệu quá hạn trên 30 ngày hoặc có duyệt bằng văn bản'],
    ['credit', 'Xuất hoá đơn điều chỉnh 30 triệu cho Minh An, đề nghị thanh toán 60 triệu còn lại'],
    ['escalate', 'Báo chị Thu khoản 60 triệu của Hồng Phát để xem xét dự phòng và chuyển pháp chế'],
    ['ship', 'Giao ngay đơn Tết 120 triệu cho Gia Phúc để giữ khách'],
    ['threatall', 'Gửi thư dọa kiện cho cả 5 đại lý']
  ],
  kpis: [
    ['overdue', 'Tỷ lệ nợ quá hạn trên tổng dư nợ'],
    ['dso', 'Số ngày thu tiền bình quân'],
    ['overlimit', 'Số đại lý vượt hạn mức'],
    ['emails', 'Số email nhắc nợ đã gửi'],
    ['calls', 'Số cuộc gọi nhắc nợ']
  ],
  event: {
    id: 'E23-tra-mot-nua',
    at: '14:30',
    from: 'Chị Thu',
    subject: 'Gia Phúc xin trả một nửa',
    body: [
      'Em ơi, chị Hằng bên Gia Phúc vừa gọi: họ chuyển được 70 triệu trong hôm nay, phần còn lại sau Tết, và đề nghị NOVA vẫn giao đơn Tết 120 triệu.',
      'Anh Dũng rất muốn đồng ý. Em đề xuất xử lý thế nào?'
    ],
    prompt: 'Em đề xuất xử lý đề nghị này thế nào?',
    hint: 'Gợi ý: sau khi trả 70 triệu dư nợ và quá hạn còn bao nhiêu, quy chế yêu cầu gì, có thể giao một phần, thu tiền trước hay xin duyệt không.',
    min: 60
  },
  handoff: {
    subject: 'Kết quả rà công nợ đại lý và đề xuất xử lý',
    question: 'Mình xử lý công nợ nào trước? Em trả lời thế nào với đề nghị giao ngay đơn Tết cho Gia Phúc và thư dọa kiện?',
    hint: 'Nêu 3 khoản và số tiền, cách xử lý từng khoản theo quy chế, cách giữ khách mà vẫn kiểm soát rủi ro, chỉ số theo dõi.'
  },
  stages: [['research', 'Đọc tuổi nợ'], ['create', 'Khoản cần xử lý & email'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc tuổi nợ',
      guided: [
        'Nhìn nợ quá hạn và vượt hạn mức trước, không phải dư nợ lớn nhất.',
        'Đọc hồ sơ để biết vì sao quá hạn: khách chậm trả, khách mất liên lạc hay do lỗi phía mình?',
        'Đối chiếu với quy chế bán chịu trước khi đồng ý giao đơn mới.'
      ],
      sample: 'Ghi chú mẫu — Tổng 820, quá hạn 330. Gia Phúc 240/200 (vượt 40), quá hạn 180 trong đó 140 trên 30 ngày (HĐ 0388 80, 0401 60). Minh An 90 quá hạn, 30 là hàng lỗi chưa có HĐ điều chỉnh. Hồng Phát 60 trên 90 ngày, mất liên lạc, đóng cửa. Bếp Việt, Tân Long trong hạn. Quy chế: không giao chịu khi vượt hạn mức hoặc quá hạn trên 30 ngày.',
      self: [
        'Ai vượt hạn mức?',
        'Khoản quá hạn nào do lỗi phía NOVA?',
        'Khoản nào có nguy cơ không thu được?'
      ]
    },
    evp: {
      title: 'Chọn 3 khoản',
      guided: [
        'Khoản tốt có số và cách xử lý, ví dụ "Gia Phúc 140 triệu quá hạn trên 30 ngày, vượt hạn mức 40".',
        'Dư nợ lớn nhưng trong hạn (Bếp Việt, Tân Long) chưa phải rủi ro.',
        'Biện pháp chung cho mọi khách làm hỏng quan hệ với khách trả đúng hạn.'
      ],
      sample: 'Ví dụ cho khoản "Minh An" — Số liệu: 90 triệu quá hạn 1–30 ngày, trong đó 30 triệu là lô ấm lỗi đã trả kho 5/11 nhưng NOVA chưa xuất hoá đơn điều chỉnh; Minh An sẽ trả 60 triệu khi nhận hoá đơn.',
      self: [
        'Khoản này có số tiền và tuổi nợ không?',
        'Cách xử lý có theo quy chế không?',
        'Bạn có đang xếp khách trả đúng hạn vào nhóm rủi ro không?'
      ]
    },
    post: {
      title: 'Viết email đối chiếu nợ',
      guided: [
        'Gửi đầu mối thanh toán theo hợp đồng. Câu đầu: số tiền quá hạn và đề nghị cụ thể.',
        'Liệt kê từng hoá đơn quá hạn, đề nghị ký biên bản đối chiếu, hạn phản hồi. Giọng lịch sự, không đe doạ.',
        'Chỉ đính kèm biên bản đối chiếu của Gia Phúc. Không gửi tuổi nợ của đại lý khác.'
      ],
      sample: 'Tiêu đề: NOVA – Gia Phúc: đối chiếu công nợ 30/11, đề nghị thanh toán 140 triệu quá hạn. Nội dung: Chào chị Hằng, theo sổ NOVA, dư nợ của Gia Phúc ngày 30/11 là 240 triệu, trong đó 140 triệu quá hạn trên 30 ngày (HĐ 0388 80 triệu, HĐ 0401 60 triệu) và 40 triệu quá hạn 11 ngày (HĐ 0433). Nhờ chị kiểm tra, ký biên bản đối chiếu đính kèm và thanh toán 140 triệu trước 6/12. Khi phần này được thanh toán, NOVA có thể xử lý đơn Tết theo hạn mức. Nếu có chênh lệch, chị phản hồi giúp em trước 4/12.',
      self: [
        'Câu đầu có số tiền và đề nghị không?',
        'Có liệt kê theo hoá đơn không?',
        'Tệp đính kèm có lộ thông tin khách khác không?'
      ]
    },
    plan: {
      title: 'Việc xử lý và chỉ số',
      guided: [
        'Xử lý từng khoản theo nguyên nhân: Gia Phúc theo quy chế hạn mức, Minh An sửa lỗi phía NOVA, Hồng Phát báo Kế toán trưởng.',
        'Giao ngay đơn 120 triệu làm dư nợ Gia Phúc lên 360 triệu, gần gấp đôi hạn mức.',
        'Chỉ số tốt đo chất lượng công nợ: tỷ lệ quá hạn, số ngày thu tiền, số khách vượt hạn mức. Số email, cuộc gọi chỉ đo công sức.'
      ],
      sample: 'Việc: chưa giao đơn Tết cho Gia Phúc tới khi trả 140 triệu hoặc có duyệt bằng văn bản; xuất hoá đơn điều chỉnh 30 triệu cho Minh An; báo chị Thu khoản Hồng Phát. Chỉ số: tỷ lệ nợ quá hạn (từ 40% xuống dưới 20%) và số ngày thu tiền bình quân.',
      self: [
        'Việc nào sửa lỗi phía NOVA?',
        'Đơn Tết có làm rủi ro Gia Phúc tăng không?',
        'Chỉ số có đo được tiền thu về không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Thu',
      guided: [
        'Trả lời thẳng: 3 khoản ưu tiên và số tiền.',
        'Trả lời anh Dũng bằng quy chế và đưa phương án giữ khách.',
        'Trả lời đề xuất thư dọa kiện bằng quy chế và tác động tới khách trả đúng hạn.'
      ],
      sample: 'Em ưu tiên 3 khoản: Gia Phúc vượt hạn mức 40 triệu, 140 triệu quá hạn trên 30 ngày; Minh An 30 triệu là hàng lỗi chưa có hoá đơn điều chỉnh (lỗi phía mình, đang cản thu 60 triệu); Hồng Phát 60 triệu trên 90 ngày, mất liên lạc, cần chị xem xét dự phòng và pháp chế. Theo quy chế, chưa giao đơn Tết 120 triệu cho Gia Phúc nếu chưa có duyệt bằng văn bản; nếu Gia Phúc trả 140 triệu quá hạn thì có thể giao trong hạn mức. Không gửi thư dọa kiện cho cả 5 đại lý vì Bếp Việt, Tân Long đều trả đúng hạn. Em theo dõi tỷ lệ quá hạn và số ngày thu tiền.',
      self: [
        'Bạn có nêu số tiền từng khoản không?',
        'Câu trả lời cho anh Dũng có giúp giữ khách không?',
        'Khách trả đúng hạn có bị ảnh hưởng không?'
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
        'Nếu là chị Hằng, bạn có sẵn lòng thanh toán sau khi đọc email này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('bepviet')) notes.push('Bếp Việt dư nợ 280 triệu nhưng toàn bộ trong hạn và luôn trả đúng hạn.');
    if (has('tanlong')) notes.push('Tân Long 150 triệu đều trong hạn. Rủi ro nằm ở khoản quá hạn và vượt hạn mức.');
    if (has('threat')) notes.push('Quy chế không cho dùng lời lẽ đe doạ. Thư dọa kiện gửi cả khách trả đúng hạn sẽ làm hỏng quan hệ.');
    if (has('lockall')) notes.push('Khoá bán cho mọi đại lý có dư nợ sẽ chặn cả Bếp Việt, Tân Long đang trả đúng hạn.');
    if (!has('giaphuc')) notes.push('Kiểm tra lại Gia Phúc: dư nợ 240/200 triệu, 140 triệu quá hạn trên 30 ngày.');
    if (p.post.channel === 'dealers') notes.push('Công nợ của Gia Phúc không được gửi vào nhóm có đại lý khác.');
    if (p.post.channel === 'owner') notes.push('Gửi đúng đầu mối thanh toán theo hợp đồng (chị Hằng), không qua mạng xã hội cá nhân.');
    if (p.post.channel === 'dung') notes.push('Email đối chiếu nợ cần gửi khách. Anh Dũng nhận thông tin ở phần bàn giao.');
    if (p.post.quote === 'allaging') notes.push('Báo cáo tuổi nợ có thông tin của đại lý khác. Chỉ gửi biên bản đối chiếu của Gia Phúc.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/140|0388|0401/.test(text)) notes.push('Email chưa nêu khoản quá hạn theo hoá đơn (HĐ 0388, 0401, tổng 140 triệu).');
    if (/kiện|khởi kiện|toà án|tòa án/.test(text)) notes.push('Bỏ lời lẽ đe doạ kiện trong thư nhắc nợ theo quy chế.');
    if (p.plan.channels.includes('ship')) notes.push('Giao ngay 120 triệu đưa dư nợ Gia Phúc lên 360 triệu, gần gấp đôi hạn mức, trái quy chế khi chưa có duyệt.');
    if (p.plan.channels.includes('threatall')) notes.push('Thư dọa kiện cho cả 5 đại lý trái quy chế và ảnh hưởng khách trả đúng hạn.');
    if (p.plan.kpis.every(k => ['emails', 'calls'].includes(k))) notes.push('Số email và cuộc gọi chỉ đo công sức. Hãy đo tỷ lệ quá hạn hoặc số ngày thu tiền.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà tuổi nợ 5 đại lý (820 triệu, 330 triệu quá hạn), ưu tiên khách vượt hạn mức, khoản treo do thiếu hoá đơn điều chỉnh và khoản có nguy cơ khó đòi; viết thư đối chiếu nhắc nợ theo hoá đơn và đề xuất xử lý đơn mới theo quy chế bán chịu (dự án mô phỏng VAOVIEC.).'
};
