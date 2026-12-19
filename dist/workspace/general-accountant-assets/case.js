// MISSION_020 · General Accountant (Kế toán tổng hợp) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Số dư, chứng từ, khách hàng và nhà cung cấp trong case đều là giả lập để luyện nghề.
const CASE = {
  id: 'MISSION_020',
  role: 'General Accountant',
  roleVi: 'Kế toán tổng hợp',
  company: 'NOVA Commerce',
  manager: 'Chị Thu · Kế toán trưởng',
  managerShort: 'chị Thu',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'ledger',
    slug: 'general-accountant',
    storageKey: 'vaoviec-workspace-mission-020-v1',
    caseName: 'NOVA Commerce · Đối chiếu tiền gửi ngân hàng trước khi khoá sổ tháng 11',
    topic: 'khoá sổ kế toán',
    tabs: { brief: 'Yêu cầu từ chị Thu', data: 'Sổ, sao kê & chứng từ', evp: 'Khoản chênh lệch', post: 'Email trình duyệt', plan: 'Điều chỉnh & theo dõi', handoff: 'Bàn giao' },
    dataLead: 'Đọc số dư trên sổ, sao kê ngân hàng, các khoản chưa khớp và chứng từ. Mỗi khoản chênh cần biết là do sổ chưa ghi, ghi sai hay chỉ lệch thời điểm.',
    pick: { count: 3, summary: 'Khoản chênh', lead: 'Chọn đúng 3 khoản chênh quan trọng nhất và ghi số tiền, cách xử lý cho từng khoản.', placeholder: 'Số liệu: ví dụ “Bếp Việt chuyển 48 triệu ngày 30/11 trả HĐ 0457, sổ chưa ghi…”', error: 'Chọn đúng 3 khoản chênh và ghi số liệu tối thiểu {min} ký tự cho mỗi khoản.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Kế toán, NOVA Commerce', quoteSource: 'files', lead: 'Viết email trình chị Thu bảng đối chiếu và các bút toán điều chỉnh. Câu đầu nêu số dư sau điều chỉnh đã khớp chưa.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đối chiếu TGNH tháng 11 — đã giải thích đủ 85 triệu chênh, cần duyệt 4 bút toán', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Số dư sổ và sao kê, từng khoản chênh, bút toán đề xuất kèm chứng từ, khoản đang chuyển…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý và đúng 2 chỉ số theo dõi chất lượng khoá sổ.', channelLegend: 'Việc xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 khoản chênh chưa giải thích khi khoá sổ', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Phòng Kế toán khoá sổ tháng trong 2 ngày làm việc đầu tháng sau.',
    'Hôm nay là 2/12. Giám đốc tài chính muốn khoá sổ tháng 11 trước 17:00 để làm báo cáo cho ngân hàng cho vay.',
    'Bạn là kế toán tổng hợp mới. Chị Thu giao bạn đối chiếu tài khoản tiền gửi ngân hàng (TK 112) trước khi khoá sổ.'
  ],
  roleIntro: [
    'Kế toán tổng hợp kiểm tra, đối chiếu số liệu từ các phần hành, ghi bút toán điều chỉnh, khoá sổ và lập báo cáo tài chính.',
    'Mỗi bút toán phải có chứng từ. Một khoản "cho khớp" không có căn cứ có thể che giấu sai sót hoặc gian lận, và kiểm toán sẽ hỏi.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 khoản chênh, viết email trình duyệt, chọn việc xử lý và 2 chỉ số, rồi trả lời chị Thu.'
  ],
  brief: {
    from: 'Chị Thu',
    subject: 'Đối chiếu TGNH tháng 11 trước khi khoá sổ',
    body: [
      'Chào em,',
      'Số dư TK 112 trên sổ đang lệch với sao kê ngân hàng 85 triệu. Em giúp chị: (1) tìm và chọn 3 khoản chênh quan trọng nhất, có số và cách xử lý; (2) viết email trình chị bảng đối chiếu; (3) chọn việc xử lý và 2 chỉ số theo dõi.',
      'Lưu ý: anh Tùng bên Tài chính gợi ý "ghi 85 triệu vào thu nhập khác cho khớp rồi khoá sổ, tháng sau tính". Chị không đồng ý cách đó nhưng cần khoá kịp hôm nay.',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'balances',
      title: 'Số dư TK 112 · Ngân hàng An Phát (giả lập) · 30/11',
      meta: 'Đơn vị: triệu đồng',
      head: ['Nguồn', 'Số dư 30/11', 'Ghi chú'],
      rows: [
        ['Sổ kế toán TK 112', '1.248,0', 'Theo phần mềm kế toán'],
        ['Sao kê ngân hàng', '1.333,0', 'Bản sao kê có xác nhận'],
        ['Chênh lệch (sao kê − sổ)', '85,0', 'Cần giải thích']
      ]
    },
    {
      id: 'unmatched',
      title: 'Các dòng chưa khớp giữa sổ và sao kê',
      meta: 'Từ đối chiếu tự động, 5 dòng',
      head: ['Ngày', 'Nội dung', 'Trên sao kê', 'Trên sổ'],
      rows: [
        ['30/11', 'BEP VIET TT HD 0457', '+48,0', 'Chưa ghi'],
        ['30/11', 'UNC trả NCC Kim Long', 'Chưa trừ', '−36,0'],
        ['30/11', 'Phí dịch vụ ngân hàng tháng 11', '−2,2', 'Chưa ghi'],
        ['30/11', 'Lãi tiền gửi không kỳ hạn', '+0,5', 'Chưa ghi'],
        ['22/11', 'Thu tiền khách Gia Phúc', '+18,5', '+15,8']
      ]
    },
    {
      id: 'docs',
      title: 'Chứng từ liên quan',
      meta: 'Từ hồ sơ phòng Kế toán',
      facts: [
        'Hoá đơn HĐ 0457 của khách Bếp Việt: 48.000.000đ, hạn thanh toán 30/11, công nợ còn mở trên sổ.',
        'Uỷ nhiệm chi 36.000.000đ trả NCC Kim Long lập ngày 30/11 sau giờ giao dịch; ngân hàng xử lý ngày làm việc kế tiếp.',
        'Phiếu thu 22/11 của khách Gia Phúc: số tiền trên giấy báo có 18.500.000đ, kế toán nhập nhầm thành 15.800.000đ.',
        'Thông báo phí dịch vụ 2.200.000đ và giấy báo lãi 500.000đ của ngân hàng tháng 11.'
      ]
    },
    {
      id: 'rules',
      title: 'Nguyên tắc đối chiếu & khoá sổ',
      meta: 'Quy trình nội bộ giả lập của NOVA',
      facts: [
        'Khoản sổ chưa ghi hoặc ghi sai: ghi bút toán điều chỉnh trên sổ, có chứng từ.',
        'Khoản lệch thời điểm (sổ đã ghi, ngân hàng chưa xử lý): không điều chỉnh sổ, ghi vào bảng đối chiếu và theo dõi tới khi ngân hàng xử lý.',
        'Không ghi bút toán "cho khớp" không có chứng từ. Mọi bút toán điều chỉnh do Kế toán trưởng duyệt.',
        'Bảng đối chiếu ngân hàng được lưu cùng hồ sơ khoá sổ để kiểm toán xem.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi người duyệt', 'Không gửi rộng'],
      quotes: [
        { id: 'recon', name: 'Bảng đối chiếu TGNH 30/11 kèm 4 bút toán đề xuất và chứng từ', role: 'Số dư, từng khoản chênh, căn cứ', text: 'Đủ để duyệt và lưu hồ sơ khoá sổ.', consent: true },
        { id: 'fullstmt', name: 'Sao kê ngân hàng tháng 11 đầy đủ', role: 'Có chi lương từng nhân viên và số tài khoản đối tác', text: '1.420 dòng giao dịch.', consent: false }
      ],
      note: 'Sao kê đầy đủ có chi lương từng người và số tài khoản đối tác. Không gửi vào nhóm chat hay cho bộ phận khác.'
    }
  ],
  pillars: [
    { id: 'receipt', label: 'Bếp Việt chuyển 48 triệu trả HĐ 0457, sổ chưa ghi', meta: 'Ghi tăng tiền, giảm công nợ phải thu' },
    { id: 'timing', label: 'UNC 36 triệu trả Kim Long là lệch thời điểm, không sửa sổ', meta: 'Theo dõi trên bảng đối chiếu' },
    { id: 'typo', label: 'Phiếu thu Gia Phúc nhập 15,8 thay vì 18,5 triệu', meta: 'Sổ thấp hơn 2,7 triệu' },
    { id: 'fees', label: 'Phí ngân hàng 2,2 triệu và lãi 0,5 triệu chưa ghi sổ', meta: 'Có thông báo của ngân hàng' },
    { id: 'plug', label: 'Ghi 85 triệu vào thu nhập khác để khoá sổ đúng hạn', meta: 'Gợi ý của anh Tùng' },
    { id: 'fixunc', label: 'Xoá bút toán UNC 36 triệu vì ngân hàng chưa trừ', meta: 'Sửa sổ theo sao kê' },
    { id: 'bankerr', label: 'Sao kê ngân hàng sai nên chờ ngân hàng sửa', meta: 'Chưa có căn cứ' },
    { id: 'small', label: 'Khoản dưới 5 triệu không cần xử lý', meta: 'Bỏ qua khoản nhỏ' }
  ],
  postChannels: [
    ['thu', 'Chị Thu · Kế toán trưởng (người duyệt bút toán)'],
    ['group', 'Nhóm chat Kế toán + Kinh doanh, kèm sao kê'],
    ['bank', 'Ngân hàng An Phát, đề nghị sửa sao kê'],
    ['tung', 'Anh Tùng · Tài chính, xác nhận đã ghi thu nhập khác']
  ],
  planChannels: [
    ['adjust', 'Trình duyệt 4 bút toán có chứng từ: thu Bếp Việt 48, sửa phiếu thu 2,7, lãi 0,5, phí 2,2'],
    ['follow', 'Ghi UNC 36 triệu là khoản đang chuyển, kiểm tra ngân hàng trừ vào ngày làm việc kế tiếp'],
    ['weekly', 'Đối chiếu ngân hàng hằng tuần thay vì dồn cuối tháng'],
    ['plugit', 'Ghi 85 triệu vào thu nhập khác cho khớp rồi khoá sổ'],
    ['delete', 'Xoá phiếu thu Gia Phúc nhập sai và bút toán UNC']
  ],
  kpis: [
    ['unexplained', 'Số khoản chênh chưa giải thích khi khoá sổ'],
    ['postclose', 'Số bút toán phải điều chỉnh sau khi đã khoá sổ'],
    ['days', 'Số ngày làm việc để khoá sổ tháng'],
    ['entries', 'Số bút toán nhập mỗi ngày'],
    ['pages', 'Số trang báo cáo khoá sổ']
  ],
  event: {
    id: 'E20-unc-bi-tra',
    at: '15:10',
    from: 'Chị Thu',
    subject: 'UNC 36 triệu bị ngân hàng trả lại',
    body: [
      'Em ơi, ngân hàng vừa báo UNC 36 triệu trả NCC Kim Long bị từ chối vì sai số tài khoản người nhận. Tiền không rời tài khoản của mình.',
      'Kim Long thì đang hỏi sao chưa nhận được tiền. Em đề xuất xử lý thế nào?'
    ],
    prompt: 'Em đề xuất xử lý khoản UNC bị trả lại thế nào?',
    hint: 'Gợi ý: sổ cần ghi gì khi khoản chi không thành công, công nợ Kim Long ra sao, xác minh số tài khoản thế nào trước khi chi lại, báo Kim Long gì.',
    min: 60
  },
  handoff: {
    subject: 'Đối chiếu TGNH tháng 11 và đề xuất khoá sổ',
    question: 'Mình khoá sổ hôm nay được chưa? 85 triệu chênh gồm những gì, và em trả lời thế nào với gợi ý ghi vào thu nhập khác?',
    hint: 'Nêu từng khoản chênh và cách xử lý, số dư sau điều chỉnh, khoản đang theo dõi, lý do không ghi "cho khớp".'
  },
  stages: [['research', 'Đối chiếu số dư'], ['create', 'Khoản chênh & email'], ['handoff', 'Điều chỉnh & bàn giao']],
  assistant: {
    research: {
      title: 'Đối chiếu số dư',
      guided: [
        'Với mỗi dòng chưa khớp, hỏi: sổ chưa ghi, sổ ghi sai, hay chỉ lệch thời điểm?',
        'Tìm chứng từ cho từng dòng. Có chứng từ thì mới ghi bút toán.',
        'Cộng lại xem đã giải thích đủ 85 triệu chưa.'
      ],
      sample: 'Ghi chú mẫu — Sổ 1.248,0; sao kê 1.333,0; chênh 85,0. Sổ chưa ghi: Bếp Việt +48,0; lãi +0,5; phí −2,2. Sổ ghi sai: Gia Phúc 18,5 nhập 15,8 → +2,7. Lệch thời điểm: UNC Kim Long −36,0 (sổ đã ghi, NH chưa trừ). Sổ sau điều chỉnh: 1.248 + 48 + 2,7 + 0,5 − 2,2 = 1.297,0. Sao kê − UNC đang chuyển: 1.333 − 36 = 1.297,0. Khớp.',
      self: [
        'Khoản nào cần sửa sổ, khoản nào chỉ cần theo dõi?',
        'Mỗi khoản có chứng từ nào?',
        'Sau điều chỉnh hai bên có bằng nhau không?'
      ]
    },
    evp: {
      title: 'Chọn 3 khoản chênh',
      guided: [
        'Khoản chênh tốt có số tiền, chứng từ và cách xử lý, ví dụ "Bếp Việt 48 triệu, ghi tăng tiền, giảm phải thu HĐ 0457".',
        'Lệch thời điểm không phải lỗi của sổ: không xoá bút toán UNC.',
        'Khoản nhỏ vẫn phải ghi: phí và lãi có thông báo của ngân hàng.'
      ],
      sample: 'Ví dụ cho khoản "phiếu thu Gia Phúc" — Số liệu: giấy báo có 18.500.000đ, sổ nhập 15.800.000đ, thiếu 2.700.000đ. Xử lý: bút toán điều chỉnh tăng tiền và giảm phải thu Gia Phúc 2,7 triệu, kèm giấy báo có.',
      self: [
        'Khoản này có chứng từ không?',
        'Cách xử lý là sửa sổ hay theo dõi?',
        'Bạn có đang đề xuất một bút toán không có căn cứ không?'
      ]
    },
    post: {
      title: 'Viết email trình duyệt',
      guided: [
        'Gửi Kế toán trưởng, người duyệt bút toán. Câu đầu: đã giải thích đủ 85 triệu chưa, số dư sau điều chỉnh.',
        'Liệt kê bút toán đề xuất kèm chứng từ và khoản đang chuyển cần theo dõi.',
        'Chỉ đính kèm bảng đối chiếu. Không gửi sao kê đầy đủ có lương từng người.'
      ],
      sample: 'Tiêu đề: Đối chiếu TGNH 30/11 — đã giải thích đủ 85 triệu, cần chị duyệt 4 bút toán. Nội dung: Chào chị Thu, sổ 1.248,0 triệu, sao kê 1.333,0 triệu. Sau 4 bút toán có chứng từ, sổ còn 1.297,0 triệu, khớp sao kê trừ UNC đang chuyển 36 triệu. Bút toán: thu Bếp Việt HĐ 0457 48,0; sửa phiếu thu Gia Phúc +2,7 (nhập 15,8 thay vì 18,5); lãi tiền gửi 0,5; phí ngân hàng 2,2. UNC Kim Long 36 triệu là lệch thời điểm, em theo dõi trên bảng đối chiếu. Em gửi kèm bảng đối chiếu và chứng từ.',
      self: [
        'Chị Thu đọc câu đầu có biết đã khớp chưa không?',
        'Mỗi bút toán có chứng từ không?',
        'Tệp đính kèm có lộ lương của nhân viên không?'
      ]
    },
    plan: {
      title: 'Việc xử lý và chỉ số',
      guided: [
        'Ghi bút toán có chứng từ, theo dõi khoản lệch thời điểm, và đổi quy trình để không dồn việc cuối tháng.',
        'Ghi "cho khớp" hay xoá bút toán đúng làm sai sổ và mất dấu vết kiểm toán.',
        'Chỉ số tốt đo chất lượng khoá sổ: khoản chênh chưa giải thích, bút toán điều chỉnh sau khoá sổ, thời gian khoá sổ.'
      ],
      sample: 'Việc: trình duyệt 4 bút toán có chứng từ; theo dõi UNC 36 triệu là khoản đang chuyển; đối chiếu ngân hàng hằng tuần. Chỉ số: số khoản chênh chưa giải thích khi khoá sổ (mục tiêu 0) và số bút toán điều chỉnh sau khoá sổ.',
      self: [
        'Mỗi việc có căn cứ chứng từ không?',
        'Việc nào giúp tháng sau đối chiếu nhanh hơn?',
        'Chỉ số có đo được sổ đúng hay không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Thu',
      guided: [
        'Trả lời thẳng: khoá sổ được sau khi chị duyệt 4 bút toán.',
        'Giải thích 85 triệu bằng từng khoản.',
        'Trả lời gợi ý ghi thu nhập khác bằng nguyên tắc chứng từ.'
      ],
      sample: 'Mình khoá sổ hôm nay được sau khi chị duyệt 4 bút toán. 85 triệu chênh gồm: Bếp Việt chuyển 48 triệu sổ chưa ghi, phiếu thu Gia Phúc nhập thiếu 2,7 triệu, lãi 0,5 và phí 2,2 triệu chưa ghi, và UNC Kim Long 36 triệu ngân hàng chưa trừ (lệch thời điểm). Sau điều chỉnh sổ là 1.297,0 triệu, khớp sao kê trừ khoản đang chuyển. Ghi 85 triệu vào thu nhập khác là không có chứng từ, làm sai lợi nhuận và công nợ, kiểm toán sẽ phát hiện. Em đề xuất đối chiếu hằng tuần.',
      self: [
        'Bạn có giải thích đủ 85 triệu không?',
        'Câu trả lời cho anh Tùng có dựa vào nguyên tắc không?',
        'Khoản nào vẫn cần theo dõi sau khi khoá sổ?'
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
        'Nếu là kiểm toán viên, bạn có chấp nhận bảng đối chiếu này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('plug')) notes.push('Ghi 85 triệu vào thu nhập khác là bút toán không có chứng từ, làm sai lợi nhuận và che các khoản thật cần ghi.');
    if (has('fixunc')) notes.push('UNC 36 triệu là lệch thời điểm: sổ ghi đúng, ngân hàng xử lý ngày kế tiếp. Không xoá bút toán, chỉ theo dõi.');
    if (has('bankerr')) notes.push('Không có căn cứ sao kê sai. Cả 5 dòng chưa khớp đều có chứng từ giải thích.');
    if (has('small')) notes.push('Phí 2,2 triệu và lãi 0,5 triệu có thông báo của ngân hàng, vẫn phải ghi sổ.');
    if (!has('receipt')) notes.push('Khoản lớn nhất là Bếp Việt chuyển 48 triệu trả HĐ 0457, sổ chưa ghi.');
    if (p.post.channel === 'group') notes.push('Sao kê có lương và số tài khoản đối tác. Gửi Kế toán trưởng duyệt, không gửi nhóm chat.');
    if (p.post.channel === 'bank') notes.push('Sao kê không sai, nên không cần đề nghị ngân hàng sửa. Trình Kế toán trưởng duyệt bút toán.');
    if (p.post.channel === 'tung') notes.push('Không ghi thu nhập khác cho khớp. Gửi Kế toán trưởng bảng đối chiếu.');
    if (p.post.quote === 'fullstmt') notes.push('Chỉ đính kèm bảng đối chiếu, không gửi sao kê đầy đủ có lương từng người.');
    const text = `${p.post.title}\n${p.post.body}`;
    if (!/\d/.test(text)) notes.push('Email chưa có số liệu. Hãy nêu số dư và từng khoản chênh.');
    if (p.plan.channels.includes('plugit')) notes.push('Ghi "cho khớp" không có chứng từ trái nguyên tắc khoá sổ.');
    if (p.plan.channels.includes('delete')) notes.push('Không xoá chứng từ đã ghi. Sửa phiếu thu bằng bút toán điều chỉnh có giấy báo có; UNC chỉ cần theo dõi.');
    if (p.plan.kpis.every(k => ['entries', 'pages'].includes(k))) notes.push('Số bút toán mỗi ngày và số trang báo cáo không cho biết sổ có đúng không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đối chiếu tiền gửi ngân hàng cuối tháng, giải thích đủ khoản chênh 85 triệu (khoản thu chưa ghi, nhập sai, phí, lãi và khoản đang chuyển); đề xuất bút toán điều chỉnh có chứng từ và quy trình đối chiếu hằng tuần (dự án mô phỏng VAOVIEC.).'
};
