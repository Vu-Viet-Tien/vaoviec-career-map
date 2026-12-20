// MISSION_061 · HR Operations Specialist tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Nhân viên, bảng lương và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_061',
  role: 'HR Operations Specialist',
  roleVi: 'Chuyên viên Vận hành nhân sự',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'payrun',
    slug: 'hr-operations',
    storageKey: 'vaoviec-workspace-mission-061-v1',
    caseName: 'NOVA Commerce · Đối soát bảng lương tháng 12 trước ngày chi',
    topic: 'vận hành nhân sự',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Bảng lương, biến động & quy định', evp: 'Lỗi phát hiện', post: 'Email Kế toán trưởng', plan: 'Sửa lỗi & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc bảng lương nháp, danh sách biến động nhân sự trong tháng và quy định. Vận hành nhân sự tốt đối soát từng thay đổi trước khi chi, sửa lỗi tận gốc, và bảo vệ dữ liệu lương.',
    pick: { count: 3, summary: 'Lỗi phát hiện', lead: 'Chọn đúng 3 lỗi quan trọng nhất cần sửa trước ngày chi lương và ghi số liệu cho từng lỗi.', placeholder: 'Số liệu: ví dụ “4 người nghỉ việc từ 30/11 vẫn có lương tháng 12, tổng ~62 triệu…”', error: 'Chọn đúng 3 lỗi và ghi số liệu tối thiểu {min} ký tự cho mỗi lỗi.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Nhân sự, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi chị Thu, Kế toán trưởng, trước khi chị duyệt chi. Câu đầu nêu việc chị cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Bảng lương tháng 12 cần sửa 3 lỗi, bản đúng gửi trước 15:00 ngày 3/1', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, lỗi kèm số tiền, đã sửa gì, ảnh hưởng tới tổng chi, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc sửa', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc sửa lỗi tận gốc và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc sửa', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 lỗi bảng lương phát hiện sau ngày chi', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, 620 nhân viên, chi lương ngày 5 hằng tháng.',
    'Tháng 12 có nhiều biến động: tuyển mới, nghỉ việc, tăng lương cuối năm.',
    'Bạn là chuyên viên vận hành nhân sự mới. Chị Hạnh giao bạn đối soát bảng lương nháp trước khi gửi Kế toán.'
  ],
  roleIntro: [
    'Chuyên viên Vận hành nhân sự quản lý hồ sơ nhân viên, hợp đồng, chấm công, lương, bảo hiểm và các thủ tục vào làm, nghỉ việc.',
    'Khi hạn chi lương gần, phản xạ là "chi trước, sai thì truy thu sau". Nghề này đối soát từng thay đổi, vì đòi lại tiền đã chi rất khó và mất lòng tin của nhân viên.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 lỗi, viết email cho Kế toán trưởng, chọn việc sửa và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Đối soát lương tháng 12',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 lỗi, có số; (2) viết email cho chị Thu bên Kế toán; (3) chọn việc sửa và 2 chỉ số.',
      'Lưu ý: có bạn nói "sát ngày rồi, cứ chi theo bản nháp, sai tháng sau trừ". Có bạn muốn "gửi bảng lương cho trưởng các bộ phận tự kiểm".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'draft',
      title: 'Kết quả đối soát bảng lương nháp',
      meta: '620 nhân viên, tổng 9,86 tỷ',
      head: ['Phát hiện', 'Số người', 'Ảnh hưởng'],
      rows: [
        ['Đã nghỉ việc từ 30/11 nhưng vẫn có lương tháng 12', '4', '+62 triệu chi thừa'],
        ['Tăng lương từ 1/12 đã duyệt nhưng chưa nhập', '27', '−81 triệu chi thiếu'],
        ['Nhân viên mới vào 15/12 chưa có trong bảng lương', '6', '−48 triệu chi thiếu'],
        ['Phụ cấp ăn trưa tính 23 ngày thay vì 22 ngày công chuẩn', '620', '+19 triệu chi thừa']
      ]
    },
    {
      id: 'cause',
      title: 'Nguyên nhân',
      meta: 'Ghi chú của bạn',
      facts: [
        'Quyết định nghỉ việc và tăng lương được duyệt qua email, không nhập vào hệ thống nhân sự.',
        'Danh sách nhân viên mới chuyển cho bộ phận lương sau ngày chốt 20/12.',
        'Ngày công chuẩn tháng 12 nhập tay, không lấy từ lịch làm việc.'
      ]
    },
    {
      id: 'rules',
      title: 'Quy định',
      meta: 'Nội quy lương giả lập',
      facts: [
        'Lương trả đúng, đủ, đúng hạn ngày 5.',
        'Tiền chi thừa chỉ được trừ vào lương sau khi người lao động đồng ý; với người đã nghỉ việc, phải liên hệ đòi lại.',
        'Bảng lương chi tiết là thông tin mật, chỉ Nhân sự phụ trách lương và Kế toán được xem.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch chi lương',
      facts: [
        'Hôm nay 2/1. Kế toán cần bảng lương cuối cùng trước 15:00 ngày 3/1 để chuyển ngân hàng ngày 4/1.',
        'Sửa 4 lỗi mất khoảng 4 giờ làm việc.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Kế toán trưởng', 'Không gửi'],
      quotes: [
        { id: 'recon', name: 'Bảng đối soát: danh sách điều chỉnh theo mã nhân viên, số tiền, căn cứ', role: 'Tài liệu đối soát', text: 'Gửi qua thư mục bảo mật chung với Kế toán.', consent: true },
        { id: 'fullpay', name: 'Toàn bộ bảng lương 620 người gửi trưởng các bộ phận', role: 'Thông tin mật', text: 'Trưởng bộ phận không được xem lương của người khác.', consent: false }
      ],
      note: 'Bảng lương chi tiết chỉ chia sẻ cho Nhân sự phụ trách lương và Kế toán.'
    }
  ],
  pillars: [
    { id: 'leavers', label: 'Người đã nghỉ việc vẫn có lương', meta: '4 người, chi thừa ~62 triệu' },
    { id: 'raises', label: 'Tăng lương đã duyệt chưa được nhập', meta: '27 người, chi thiếu ~81 triệu' },
    { id: 'newhires', label: 'Nhân viên mới chưa có trong bảng lương', meta: '6 người, chi thiếu ~48 triệu' },
    { id: 'rootcause', label: 'Nguyên nhân là biến động không được nhập vào hệ thống', meta: 'Duyệt qua email, chuyển sau ngày chốt, ngày công nhập tay' },
    { id: 'paydraft', label: 'Chi theo bản nháp, sai tháng sau trừ', meta: 'Cho kịp' },
    { id: 'managerscheck', label: 'Gửi bảng lương cho trưởng bộ phận tự kiểm', meta: 'Chia việc' },
    { id: 'delay', label: 'Hoãn chi lương cả công ty để kiểm kỹ', meta: 'An toàn' },
    { id: 'ignoresmall', label: 'Bỏ qua lỗi phụ cấp vì số nhỏ', meta: '19 triệu' }
  ],
  postChannels: [
    ['thu', 'Chị Thu · Kế toán trưởng, đồng gửi chị Hạnh'],
    ['allstaff', 'Email toàn công ty'],
    ['managers', 'Trưởng các bộ phận, kèm bảng lương'],
    ['bank', 'Ngân hàng chi lương']
  ],
  planChannels: [
    ['fixnow', 'Sửa 4 lỗi trong bảng lương, gửi Kế toán trước 15:00 ngày 3/1, chi đúng ngày 5'],
    ['process', 'Mọi quyết định nghỉ việc, tăng lương, tuyển mới phải nhập hệ thống trước ngày chốt 20; lấy ngày công từ lịch'],
    ['newhirepay', 'Báo 6 nhân viên mới và 27 người tăng lương về số tiền tháng này'],
    ['deductlater', 'Chi theo bản nháp, trừ phần sai vào tháng sau'],
    ['sendall', 'Gửi bảng lương cho trưởng bộ phận tự kiểm']
  ],
  kpis: [
    ['errors', 'Số lỗi bảng lương phát hiện sau ngày chi'],
    ['ontime', 'Tỷ lệ biến động được nhập trước ngày chốt'],
    ['complaints', 'Số thắc mắc về lương của nhân viên'],
    ['emails', 'Số email gửi Kế toán'],
    ['hours', 'Số giờ làm bảng lương']
  ],
  event: {
    id: 'E61-truong-bo-phan',
    at: '15:20',
    from: 'Chị Hạnh',
    subject: 'Trưởng bộ phận nhắn',
    body: [
      'Em ơi, anh Toàn, trưởng bộ phận Kho, nhắn: "Gửi anh bảng lương cả kho để anh kiểm tra xem ai tăng ai chưa."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Toàn thế nào?',
    hint: 'Gợi ý: bảng lương chi tiết là thông tin mật; anh có thể xác nhận danh sách tăng lương đã duyệt (không có số tiền của người khác); Nhân sự đối soát và báo lại kết quả.',
    min: 60
  },
  handoff: {
    subject: 'Đối soát lương tháng 12',
    question: 'Bảng lương có lỗi gì và xử lý thế nào để chi đúng hạn? Em trả lời thế nào với ý kiến "chi theo bản nháp, sai trừ sau" và "gửi trưởng bộ phận tự kiểm"?',
    hint: 'Nêu lỗi bằng số, tổng ảnh hưởng, kịp hạn không, nguyên nhân gốc, quy định, chỉ số.'
  },
  stages: [['research', 'Đối soát'], ['create', 'Lỗi & email'], ['handoff', 'Sửa lỗi & bàn giao']],
  assistant: {
    research: {
      title: 'Đối soát',
      guided: [
        'So bảng lương với danh sách biến động: ai nghỉ, ai tăng, ai mới vào.',
        'Tính ảnh hưởng tiền của từng lỗi.',
        'Tìm nguyên nhân để lỗi không lặp lại.'
      ],
      sample: 'Ghi chú mẫu — 4 người nghỉ từ 30/11 vẫn có lương: +62 triệu. 27 người tăng lương từ 1/12 chưa nhập: −81 triệu. 6 người mới vào 15/12 chưa có: −48 triệu. Phụ cấp ăn 23 thay vì 22 ngày: +19 triệu. Nguyên nhân: duyệt qua email, chuyển sau ngày chốt 20/12, ngày công nhập tay. Hạn Kế toán 15:00 ngày 3/1; sửa mất ~4 giờ.',
      self: [
        'Có ai bị trả thiếu không?',
        'Có ai được trả mà không nên trả không?',
        'Vì sao lỗi xảy ra?'
      ]
    },
    evp: {
      title: 'Chọn 3 lỗi',
      guided: [
        'Lỗi tốt có số người và số tiền, ví dụ "27 người tăng lương chưa nhập, thiếu ~81 triệu".',
        'Chi theo bản nháp rồi trừ sau vi phạm quy định và khó đòi với người đã nghỉ.',
        'Sửa mất ~4 giờ, kịp hạn; không cần hoãn chi cả công ty.'
      ],
      sample: 'Ví dụ cho lỗi "người đã nghỉ" — Số liệu: 4 người nghỉ việc từ 30/11 vẫn có lương tháng 12, chi thừa khoảng 62 triệu; nếu chi rồi phải liên hệ từng người đòi lại.',
      self: [
        'Lỗi có số người, số tiền không?',
        'Có sửa kịp trước hạn không?',
        'Lỗi có lặp lại tháng sau không?'
      ]
    },
    post: {
      title: 'Viết email Kế toán trưởng',
      guided: [
        'Gửi chị Thu, đồng gửi chị Hạnh. Câu đầu: việc chị cần làm và hạn.',
        'Nêu lỗi kèm số tiền, đã sửa gì, tổng chi mới.',
        'Chỉ đính kèm bảng đối soát qua thư mục bảo mật. Không gửi bảng lương cho trưởng bộ phận.'
      ],
      sample: 'Tiêu đề: Bảng lương tháng 12 cần sửa 4 lỗi, bản đúng gửi trước 15:00 ngày 3/1. Nội dung: Chị Thu ơi, chị chưa duyệt bản nháp giúp em nhé; em sẽ gửi bản đúng trước 15:00 ngày 3/1, vẫn kịp chi ngày 5. Em tìm thấy 4 lỗi: 4 người đã nghỉ vẫn có lương (+62 triệu), 27 người tăng lương chưa nhập (−81 triệu), 6 người mới chưa có (−48 triệu), phụ cấp ăn tính 23 thay vì 22 ngày (+19 triệu). Tổng chi tăng khoảng 48 triệu so với bản nháp. Em gửi bảng đối soát theo mã nhân viên trong thư mục bảo mật chung.',
      self: [
        'Chị Thu đọc câu đầu có biết phải làm gì không?',
        'Tổng ảnh hưởng có rõ không?',
        'Dữ liệu lương có được bảo vệ không?'
      ]
    },
    plan: {
      title: 'Sửa lỗi và chỉ số',
      guided: [
        'Việc tốt: sửa ngay cho kịp hạn, sửa quy trình để không lặp lại, báo người bị ảnh hưởng.',
        'Trừ sau và gửi bảng lương cho trưởng bộ phận đều trái quy định.',
        'Chỉ số tốt đo lỗi và việc nhập đúng hạn.'
      ],
      sample: 'Việc: sửa 4 lỗi trước 15:00 ngày 3/1; nhập mọi biến động trước ngày chốt 20, ngày công lấy từ lịch; báo người mới và người tăng lương. Chỉ số: số lỗi phát hiện sau ngày chi (0) và tỷ lệ biến động nhập trước ngày chốt (100%).',
      self: [
        'Có kịp chi đúng hạn không?',
        'Tháng sau có lặp lại không?',
        'Chỉ số có đo được lỗi không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: lỗi gì, sửa thế nào, có kịp không.',
        'Trả lời 2 ý kiến bằng quy định và số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Bảng lương nháp có 4 lỗi: 4 người đã nghỉ vẫn có lương (+62 triệu), 27 người tăng lương chưa nhập (−81 triệu), 6 người mới chưa có (−48 triệu), phụ cấp ăn sai ngày công (+19 triệu). Sửa mất khoảng 4 giờ, em gửi Kế toán trước 15:00 ngày 3/1, vẫn chi đúng ngày 5. Chi theo bản nháp rồi trừ sau thì 33 người bị trả thiếu, muốn trừ phải được người lao động đồng ý, và người đã nghỉ rất khó đòi. Gửi bảng lương cho trưởng bộ phận là lộ thông tin mật. Gốc lỗi là biến động duyệt qua email không nhập hệ thống; em đề xuất nhập trước ngày chốt 20. Em theo dõi số lỗi sau ngày chi và tỷ lệ nhập đúng hạn.',
      self: [
        'Bạn có nêu lỗi bằng số không?',
        'Có kịp hạn không?',
        'Có sửa gốc lỗi không?'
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
        'Nếu là một trong 27 người được tăng lương, bạn có yên tâm không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('paydraft')) notes.push('Chi theo bản nháp làm 33 người bị trả thiếu; trừ sau cần đồng ý và khó đòi với người đã nghỉ.');
    if (has('managerscheck')) notes.push('Bảng lương chi tiết là thông tin mật.');
    if (has('delay')) notes.push('Sửa mất khoảng 4 giờ, kịp hạn 15:00 ngày 3/1; không cần hoãn chi.');
    if (has('ignoresmall')) notes.push('Lỗi phụ cấp ảnh hưởng cả 620 người và lặp lại hằng tháng nếu không sửa.');
    if (!has('raises') && !has('newhires')) notes.push('Kiểm tra lại người bị trả thiếu: 27 người tăng lương chưa nhập, 6 người mới chưa có.');
    if (p.post.channel === 'allstaff') notes.push('Thông tin lương không gửi toàn công ty.');
    if (p.post.channel === 'managers') notes.push('Không gửi bảng lương cho trưởng bộ phận.');
    if (p.post.channel === 'bank') notes.push('Kế toán duyệt trước khi gửi ngân hàng.');
    if (p.post.quote === 'fullpay') notes.push('Bảng lương toàn bộ chỉ Nhân sự phụ trách lương và Kế toán được xem.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/3\/1|15:00|hạn|ngày 5/.test(text)) notes.push('Email chưa nêu hạn gửi bản đúng.');
    if (!/thiếu|thừa|triệu/.test(text)) notes.push('Email chưa nêu ảnh hưởng tiền của các lỗi.');
    if (p.plan.channels.includes('deductlater')) notes.push('Trừ vào tháng sau cần đồng ý của người lao động.');
    if (p.plan.channels.includes('sendall')) notes.push('Gửi bảng lương cho trưởng bộ phận làm lộ thông tin mật.');
    if (p.plan.kpis.every(k => ['emails', 'hours'].includes(k))) notes.push('Số email và số giờ không đo được bảng lương có đúng không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đối soát bảng lương 620 nhân viên trước ngày chi: phát hiện 4 lỗi (người đã nghỉ vẫn có lương, 27 người tăng lương chưa nhập, 6 người mới thiếu, phụ cấp sai ngày công), sửa kịp hạn và đề xuất nhập biến động trước ngày chốt (dự án mô phỏng VAOVIEC.).'
};
