// MISSION_040 · Internal Control Specialist (Kiểm soát nội bộ) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Quy trình, phiếu hoàn tiền và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_040',
  role: 'Internal Control Specialist',
  roleVi: 'Chuyên viên Kiểm soát nội bộ',
  company: 'NOVA Commerce',
  manager: 'Anh Khải · Trưởng bộ phận Kiểm soát nội bộ',
  managerShort: 'anh Khải',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'control',
    slug: 'internal-control',
    storageKey: 'vaoviec-workspace-mission-040-v1',
    caseName: 'NOVA Commerce · Rà soát kiểm soát trong quy trình hoàn tiền cho khách',
    topic: 'kiểm soát nội bộ',
    tabs: { brief: 'Yêu cầu từ anh Khải', data: 'Quy trình, phiếu hoàn & phân quyền', evp: 'Điểm yếu kiểm soát', post: 'Email chủ quy trình', plan: 'Kiểm soát & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc quy trình hoàn tiền, dữ liệu phiếu hoàn 3 tháng và bảng phân quyền hệ thống. Kiểm soát tốt chặn rủi ro đúng chỗ mà không làm khách chờ lâu.',
    pick: { count: 3, summary: 'Điểm yếu', lead: 'Chọn đúng 3 điểm yếu kiểm soát quan trọng nhất và ghi số liệu cho từng điểm.', placeholder: 'Số liệu: ví dụ “4 nhân viên CSKH vừa tạo vừa duyệt phiếu hoàn, 37 phiếu tự duyệt…”', error: 'Chọn đúng 3 điểm yếu và ghi số liệu tối thiểu {min} ký tự cho mỗi điểm.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Kiểm soát nội bộ, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi chủ quy trình hoàn tiền. Câu đầu nêu điểm yếu nghiêm trọng nhất và việc cần làm ngay.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Cần tách quyền tạo và duyệt phiếu hoàn trước 31/12', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Điểm yếu, số liệu, rủi ro, kiểm soát đề xuất, người chịu trách nhiệm, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Kiểm soát đề xuất', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 kiểm soát đề xuất và đúng 2 chỉ số theo dõi.', channelLegend: 'Kiểm soát đề xuất', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 phiếu tự duyệt, 95% phiếu hoàn trong 2 ngày', error: 'Chọn ít nhất 1 kiểm soát và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Mỗi tháng NOVA hoàn tiền khoảng 1.800 phiếu, tổng khoảng 1,2 tỷ đồng.',
    'Kiểm toán nội bộ năm ngoái đã lưu ý quy trình hoàn tiền nhưng chưa khắc phục.',
    'Bạn là chuyên viên kiểm soát nội bộ mới. Anh Khải giao bạn rà soát và đề xuất kiểm soát.'
  ],
  roleIntro: [
    'Chuyên viên Kiểm soát nội bộ vẽ lại quy trình, xác định rủi ro, kiểm tra kiểm soát có hoạt động không, đề xuất kiểm soát mới cùng chủ quy trình và theo dõi việc khắc phục.',
    'Kiểm soát quá ít thì mất tiền, kiểm soát quá nhiều thì công việc chậm. Nghề này đặt kiểm soát đúng chỗ rủi ro cao, có người chịu trách nhiệm và đo được.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 điểm yếu, viết email cho chủ quy trình, chọn kiểm soát và 2 chỉ số, rồi trả lời anh Khải.'
  ],
  brief: {
    from: 'Anh Khải',
    subject: 'Rà soát quy trình hoàn tiền',
    body: [
      'Chào em,',
      'Em rà giúp anh quy trình hoàn tiền: (1) chọn 3 điểm yếu kiểm soát, có số; (2) viết email cho chị Ngân, chủ quy trình; (3) chọn kiểm soát đề xuất và 2 chỉ số.',
      'Lưu ý: có ý kiến "bắt Kế toán trưởng duyệt tất cả phiếu hoàn cho chắc". Chị Ngân thì muốn "giữ nguyên, khách đang khen hoàn nhanh".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'process',
      title: 'Quy trình hoàn tiền hiện tại',
      meta: 'Phỏng vấn chị Ngân, Trưởng nhóm CSKH',
      facts: [
        'Nhân viên CSKH tạo phiếu hoàn trên hệ thống; phiếu dưới 2 triệu được nhân viên CSKH duyệt, từ 2 triệu trưởng nhóm duyệt.',
        'Kế toán chuyển tiền theo phiếu đã duyệt, không đối chiếu phiếu với đơn hàng hay hàng trả về kho.',
        'Thời gian hoàn trung bình 1,5 ngày; khách đánh giá 4,6/5.'
      ]
    },
    {
      id: 'refunds',
      title: 'Phân tích phiếu hoàn 3 tháng',
      meta: '5.400 phiếu, 3,6 tỷ đồng',
      head: ['Phát hiện', 'Số phiếu', 'Giá trị'],
      rows: [
        ['Người tạo cũng là người duyệt', '37', '58 triệu'],
        ['Hoàn tiền nhưng kho chưa nhận hàng trả về sau 30 ngày', '210', '320 triệu'],
        ['Tài khoản nhận tiền khác tài khoản thanh toán của khách', '64', '91 triệu'],
        ['Phiếu 1,9–1,99 triệu (sát ngưỡng 2 triệu)', '410', 'Gấp 3 lần nhóm 1,7–1,8 triệu']
      ]
    },
    {
      id: 'access',
      title: 'Bảng phân quyền hệ thống',
      meta: 'Xuất từ hệ thống đơn hàng',
      facts: [
        '4 nhân viên CSKH có cả quyền tạo và duyệt phiếu hoàn.',
        '2 tài khoản của nhân viên đã nghỉ việc từ tháng 9 vẫn còn quyền duyệt.',
        '28 trong 37 phiếu tự duyệt thuộc cùng 1 nhân viên.'
      ]
    },
    {
      id: 'rules',
      title: 'Nguyên tắc kiểm soát của NOVA',
      meta: 'Quy chế kiểm soát nội bộ giả lập',
      facts: [
        'Tách nhiệm vụ: một người không vừa tạo vừa duyệt giao dịch chi tiền.',
        'Kiểm soát đặt theo rủi ro: giao dịch nhỏ có thể duyệt nhanh nếu có kiểm tra tự động; giao dịch rủi ro cao cần người duyệt độc lập.',
        'Nghi vấn gian lận của cá nhân chuyển bộ phận Kiểm soát nội bộ và Nhân sự xử lý theo quy trình, không công khai, không kết luận trước khi xác minh.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi chủ quy trình', 'Không gửi'],
      quotes: [
        { id: 'findings', name: 'Bảng tổng hợp phát hiện theo loại và danh sách tài khoản cần thu hồi quyền', role: 'Kết quả rà soát', text: 'Không nêu tên người nghi vấn.', consent: true },
        { id: 'suspect', name: 'Chi tiết 28 phiếu tự duyệt của một nhân viên kèm tên và lịch sử giao dịch', role: 'Hồ sơ nghi vấn đang xác minh', text: 'Có tên, chưa kết luận.', consent: false }
      ],
      note: 'Hồ sơ nghi vấn chỉ chia sẻ trong nhóm xác minh. Gửi rộng có thể ảnh hưởng người chưa bị kết luận và làm lộ việc xác minh.'
    }
  ],
  pillars: [
    { id: 'sod', label: 'Thiếu tách nhiệm vụ: người tạo cũng duyệt phiếu', meta: '4 người có cả 2 quyền; 37 phiếu, 58 triệu; 28 phiếu cùng 1 người' },
    { id: 'noreturn', label: 'Hoàn tiền không đối chiếu hàng trả về kho', meta: '210 phiếu, 320 triệu quá 30 ngày chưa nhận hàng' },
    { id: 'account', label: 'Tiền hoàn vào tài khoản khác tài khoản khách thanh toán', meta: '64 phiếu, 91 triệu' },
    { id: 'threshold', label: 'Phiếu dồn sát ngưỡng 2 triệu', meta: '410 phiếu 1,9–1,99 triệu, gấp 3 lần nhóm liền kề' },
    { id: 'ktt', label: 'Kế toán trưởng duyệt tất cả phiếu hoàn', meta: 'Cho chắc' },
    { id: 'keep', label: 'Giữ nguyên vì khách đang khen hoàn nhanh', meta: 'Ý kiến chủ quy trình' },
    { id: 'blame', label: 'Kết luận ngay nhân viên có 28 phiếu tự duyệt là gian lận', meta: 'Xử lý nhanh' },
    { id: 'stopall', label: 'Dừng toàn bộ hoàn tiền đến khi rà xong', meta: 'An toàn tuyệt đối' }
  ],
  postChannels: [
    ['ngan', 'Chị Ngân · Trưởng nhóm CSKH, chủ quy trình, đồng gửi anh Khải'],
    ['allcs', 'Nhóm chat toàn bộ CSKH'],
    ['suspectperson', 'Nhân viên có 28 phiếu tự duyệt'],
    ['customers', 'Khách hàng đã được hoàn tiền']
  ],
  planChannels: [
    ['split', 'Tách quyền tạo và duyệt; thu hồi ngay quyền của 2 tài khoản đã nghỉ việc'],
    ['autocheck', 'Kiểm tra tự động: tài khoản nhận phải là tài khoản thanh toán; hoàn khi kho xác nhận hàng về hoặc có ngoại lệ được duyệt'],
    ['review', 'Hằng tháng rà phiếu sát ngưỡng và phiếu ngoại lệ, chuyển nghi vấn cho nhóm xác minh'],
    ['kttall', 'Kế toán trưởng duyệt tất cả 1.800 phiếu mỗi tháng'],
    ['freeze', 'Dừng toàn bộ hoàn tiền cho khách']
  ],
  kpis: [
    ['exceptions', 'Số phiếu ngoại lệ (tự duyệt, sai tài khoản, chưa nhận hàng)'],
    ['tat', 'Tỷ lệ phiếu hoàn trong 2 ngày'],
    ['loss', 'Giá trị hoàn tiền không thu hồi được hàng'],
    ['meetings', 'Số buổi họp về kiểm soát'],
    ['policies', 'Số trang quy trình đã viết']
  ],
  event: {
    id: 'E40-de-nghi-xoa-log',
    at: '15:10',
    from: 'Anh Khải',
    subject: 'Đề nghị từ CSKH',
    body: [
      'Em ơi, một trưởng ca CSKH nhắn: "Bên em xoá bớt lịch sử phiếu cũ trên hệ thống cho gọn trước khi kiểm soát rà nhé?"',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời thế nào?',
    hint: 'Gợi ý: vì sao phải giữ nguyên dữ liệu khi đang rà soát, ai cần biết đề nghị này, việc cần làm với quyền chỉnh sửa dữ liệu.',
    min: 60
  },
  handoff: {
    subject: 'Kết quả rà soát quy trình hoàn tiền',
    question: 'Điểm yếu nào cần xử lý trước, kiểm soát gì? Em trả lời thế nào với đề xuất Kế toán trưởng duyệt tất cả và ý kiến giữ nguyên quy trình?',
    hint: 'Nêu điểm yếu kèm số tiền, kiểm soát theo rủi ro, ảnh hưởng tới tốc độ hoàn, cách xử lý nghi vấn, chỉ số.'
  },
  stages: [['research', 'Rà quy trình'], ['create', 'Điểm yếu & email'], ['handoff', 'Kiểm soát & bàn giao']],
  assistant: {
    research: {
      title: 'Rà quy trình',
      guided: [
        'Vẽ lại quy trình: ai tạo, ai duyệt, ai chi tiền, ai kiểm tra.',
        'Tìm chỗ thiếu kiểm soát rồi đối chiếu với dữ liệu phiếu thật.',
        'Đọc nguyên tắc: tách nhiệm vụ, kiểm soát theo rủi ro, cách xử lý nghi vấn.'
      ],
      sample: 'Ghi chú mẫu — 5.400 phiếu, 3,6 tỷ/3 tháng. Tự duyệt: 37 phiếu, 58 triệu; 4 người có cả 2 quyền; 28 phiếu cùng 1 người. Chưa nhận hàng sau 30 ngày: 210 phiếu, 320 triệu. Sai tài khoản: 64 phiếu, 91 triệu. Sát ngưỡng: 410 phiếu 1,9–1,99 triệu, gấp 3 lần nhóm liền kề. 2 tài khoản đã nghỉ còn quyền duyệt. Hoàn trung bình 1,5 ngày, khách 4,6/5.',
      self: [
        'Một người có thể tự tạo và tự duyệt chi tiền không?',
        'Tiền hoàn có được đối chiếu với hàng thật không?',
        'Dấu hiệu nào gợi ý né ngưỡng duyệt?'
      ]
    },
    evp: {
      title: 'Chọn 3 điểm yếu',
      guided: [
        'Điểm yếu tốt có số tiền và nguyên tắc bị vi phạm, ví dụ "37 phiếu tự duyệt, 58 triệu, vi phạm tách nhiệm vụ".',
        'Kế toán trưởng duyệt hết 1.800 phiếu/tháng làm chậm mà không đúng rủi ro.',
        'Kết luận gian lận trước khi xác minh là sai quy trình.'
      ],
      sample: 'Ví dụ cho điểm yếu "chưa nhận hàng" — Số liệu: 210 phiếu, 320 triệu đã hoàn tiền nhưng sau 30 ngày kho chưa nhận hàng trả về; Kế toán chuyển tiền theo phiếu, không đối chiếu đơn hay kho.',
      self: [
        'Điểm yếu có số tiền không?',
        'Nó vi phạm nguyên tắc nào?',
        'Bạn có đang kết luận về một người khi chưa xác minh không?'
      ]
    },
    post: {
      title: 'Viết email chủ quy trình',
      guided: [
        'Gửi chị Ngân, đồng gửi anh Khải. Câu đầu: điểm yếu nghiêm trọng nhất và việc cần làm ngay.',
        'Nêu số liệu, kiểm soát đề xuất, người chịu trách nhiệm, hạn; nói rõ kiểm soát không làm chậm phiếu nhỏ hợp lệ.',
        'Chỉ đính kèm tổng hợp phát hiện. Không gửi hồ sơ nghi vấn có tên.'
      ],
      sample: 'Tiêu đề: Cần tách quyền tạo và duyệt phiếu hoàn trước 31/12. Nội dung: Chào chị Ngân, rà 5.400 phiếu 3 tháng, em thấy 4 nhân viên đang có cả quyền tạo và duyệt, có 37 phiếu tự duyệt (58 triệu), và 2 tài khoản đã nghỉ việc vẫn còn quyền duyệt. Em đề xuất tách quyền và thu hồi 2 tài khoản này trước 31/12. Ngoài ra 210 phiếu (320 triệu) hoàn tiền khi kho chưa nhận hàng, 64 phiếu (91 triệu) hoàn vào tài khoản khác: em đề xuất hệ thống tự kiểm tra 2 điều này, phiếu hợp lệ vẫn hoàn trong ngày. Mình họp 30 phút thứ Hai để chốt người phụ trách nhé. Em gửi kèm bảng tổng hợp.',
      self: [
        'Chị Ngân đọc câu đầu có biết phải làm gì ngay không?',
        'Email có cho thấy khách vẫn được hoàn nhanh không?',
        'Tệp đính kèm có nêu tên người đang bị xác minh không?'
      ]
    },
    plan: {
      title: 'Kiểm soát và chỉ số',
      guided: [
        'Tách nhiệm vụ, kiểm tra tự động cho rủi ro lặp lại, rà định kỳ phiếu ngoại lệ.',
        'Kế toán trưởng duyệt tất cả hay dừng hoàn tiền làm khách chờ mà không nhắm đúng rủi ro.',
        'Chỉ số tốt đo cả rủi ro và trải nghiệm khách: số phiếu ngoại lệ, giá trị không thu hồi được hàng, tỷ lệ hoàn trong 2 ngày.'
      ],
      sample: 'Kiểm soát: tách quyền tạo/duyệt, thu hồi 2 tài khoản đã nghỉ; kiểm tra tự động tài khoản nhận và xác nhận hàng về; rà hằng tháng phiếu sát ngưỡng. Chỉ số: số phiếu ngoại lệ (0 phiếu tự duyệt) và tỷ lệ hoàn trong 2 ngày (≥ 95%).',
      self: [
        'Kiểm soát có đặt đúng chỗ rủi ro cao không?',
        'Khách hợp lệ có bị chậm không?',
        'Chỉ số có đo cả tiền và tốc độ không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Khải',
      guided: [
        'Trả lời thẳng: điểm yếu nào trước, kiểm soát gì.',
        'Trả lời 2 ý kiến bằng số liệu và nguyên tắc kiểm soát theo rủi ro.',
        'Nêu cách xử lý nghi vấn và chỉ số.'
      ],
      sample: 'Ưu tiên 1 là tách quyền tạo và duyệt (4 người có cả 2 quyền, 37 phiếu tự duyệt 58 triệu) và thu hồi 2 tài khoản đã nghỉ. Tiếp theo là kiểm tra tự động: chỉ hoàn vào tài khoản thanh toán (64 phiếu, 91 triệu sai) và khi kho xác nhận hàng về (210 phiếu, 320 triệu). Kế toán trưởng duyệt tất cả 1.800 phiếu/tháng sẽ làm chậm mà không đúng rủi ro; giữ nguyên thì tiếp tục mất tiền. Phiếu hợp lệ vẫn hoàn trong ngày nhờ kiểm tra tự động. 28 phiếu của một nhân viên em chuyển nhóm xác minh, chưa kết luận. Em theo dõi số phiếu ngoại lệ và tỷ lệ hoàn trong 2 ngày.',
      self: [
        'Bạn có nêu số tiền của từng điểm yếu không?',
        'Câu trả lời cho chị Ngân có giữ được tốc độ hoàn không?',
        'Nghi vấn có được xử lý đúng quy trình không?'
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
        'Nếu là chủ quy trình, bạn có đồng ý làm theo đề xuất không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('ktt')) notes.push('Kế toán trưởng duyệt 1.800 phiếu/tháng làm khách chờ lâu và không nhắm đúng rủi ro.');
    if (has('keep')) notes.push('Giữ nguyên thì tiếp tục mất tiền: 210 phiếu chưa nhận hàng (320 triệu), 64 phiếu sai tài khoản (91 triệu).');
    if (has('blame')) notes.push('Nghi vấn phải được xác minh theo quy trình trước khi kết luận.');
    if (has('stopall')) notes.push('Dừng toàn bộ hoàn tiền làm hại khách hợp lệ; kiểm soát cần đặt theo rủi ro.');
    if (!has('sod')) notes.push('Kiểm tra lại tách nhiệm vụ: 4 người vừa tạo vừa duyệt, 37 phiếu tự duyệt.');
    if (p.post.channel === 'allcs') notes.push('Kết quả rà soát gửi chủ quy trình trước, không gửi toàn nhóm khi còn nghi vấn đang xác minh.');
    if (p.post.channel === 'suspectperson') notes.push('Liên hệ người bị nghi vấn do nhóm xác minh làm theo quy trình.');
    if (p.post.channel === 'customers') notes.push('Email này cần gửi chủ quy trình để khắc phục kiểm soát.');
    if (p.post.quote === 'suspect') notes.push('Hồ sơ nghi vấn có tên chỉ chia sẻ trong nhóm xác minh.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/tách|tạo và duyệt|tự duyệt/.test(text)) notes.push('Email chưa nêu việc tách quyền tạo và duyệt.');
    if (p.plan.channels.includes('kttall')) notes.push('Duyệt tất cả bởi Kế toán trưởng làm chậm và không đúng rủi ro.');
    if (p.plan.channels.includes('freeze')) notes.push('Dừng toàn bộ hoàn tiền ảnh hưởng mọi khách hợp lệ.');
    if (p.plan.kpis.every(k => ['meetings', 'policies'].includes(k))) notes.push('Số buổi họp và số trang quy trình không cho biết rủi ro có giảm không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà soát quy trình hoàn tiền 5.400 phiếu/3 tháng: phát hiện thiếu tách nhiệm vụ, hoàn tiền khi chưa nhận hàng (320 triệu) và sai tài khoản nhận; đề xuất kiểm soát theo rủi ro, kiểm tra tự động, giữ tốc độ hoàn cho khách hợp lệ (dự án mô phỏng VAOVIEC.).'
};
