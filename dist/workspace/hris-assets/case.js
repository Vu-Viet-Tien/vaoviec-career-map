// MISSION_063 · HRIS Specialist tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Nhân viên, hệ thống và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_063',
  role: 'HRIS Specialist',
  roleVi: 'Chuyên viên Hệ thống thông tin nhân sự',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'hrcore',
    slug: 'hris-specialist',
    storageKey: 'vaoviec-workspace-mission-063-v1',
    caseName: 'NOVA Commerce · Kiểm tra dữ liệu trước khi chạy hệ thống nhân sự mới',
    topic: 'hệ thống thông tin nhân sự',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Kết quả chuyển dữ liệu, quyền & quy định', evp: 'Vấn đề phát hiện', post: 'Email Quản lý dự án', plan: 'Việc sửa & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả chuyển dữ liệu sang hệ thống mới, cấu hình phân quyền và quy định. Chuyên viên HRIS tốt đối chiếu dữ liệu với nguồn đúng, kiểm tra ai được xem gì, và không đánh đổi dữ liệu nhạy cảm lấy tốc độ.',
    pick: { count: 3, summary: 'Vấn đề phát hiện', lead: 'Chọn đúng 3 vấn đề quan trọng nhất phải xử lý trước ngày chạy chính thức và ghi số liệu cho từng vấn đề.', placeholder: 'Số liệu: ví dụ “38 người đã nghỉ việc vẫn ở trạng thái đang làm…”', error: 'Chọn đúng 3 vấn đề và ghi số liệu tối thiểu {min} ký tự cho mỗi vấn đề.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Nhân sự, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi anh Bình, Quản lý dự án HRIS bên IT. Câu đầu nêu việc anh cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Cần khoá quyền xem lương của vai trò Trưởng bộ phận trước 15/1', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, vấn đề kèm số liệu, kế hoạch sửa, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc sửa', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cần làm trước và sau ngày chạy chính thức, và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc sửa', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 100% hồ sơ khớp bảng lương trước 15/1', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, 620 nhân viên đang làm theo bảng lương tháng 12.',
    'Công ty chuyển hồ sơ nhân sự từ nhiều file Excel sang một hệ thống quản lý nhân sự (HRIS) mới, dự kiến chạy chính thức ngày 15/1.',
    'Bạn là chuyên viên HRIS mới. Chị Hạnh giao bạn kiểm tra dữ liệu và phân quyền sau lần chuyển thử.'
  ],
  roleIntro: [
    'Chuyên viên Hệ thống thông tin nhân sự (HRIS) quản lý phần mềm nhân sự: dữ liệu nhân viên, phân quyền, quy trình duyệt, báo cáo, và kết nối với lương, chấm công.',
    'Khi dự án sắp đến hạn, phản xạ là "chạy trước, sửa sau". Nghề này biết rằng dữ liệu sai và quyền sai sẽ lan sang lương, báo cáo và quyền riêng tư của người khác.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 vấn đề, viết email cho Quản lý dự án, chọn việc sửa và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Kiểm tra trước ngày chạy HRIS',
    body: [
      'Chào em,',
      'Lần chuyển thử xong rồi. Em giúp chị: (1) chọn 3 vấn đề, có số; (2) viết email cho anh Bình bên IT; (3) chọn việc sửa và 2 chỉ số.',
      'Lưu ý: có bạn nói "cứ chạy 15/1, lỗi sửa dần". Có bạn muốn "cấp quyền quản trị cho cả phòng Nhân sự cho nhanh".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'migration',
      title: 'Kết quả chuyển dữ liệu thử',
      meta: 'So với bảng lương tháng 12: 620 người đang làm',
      head: ['Phát hiện', 'Số hồ sơ', 'Ảnh hưởng'],
      rows: [
        ['Hồ sơ ở trạng thái "đang làm" trên hệ thống mới', '681', 'Nhiều hơn bảng lương 61 hồ sơ'],
        ['Người đã nghỉ việc vẫn ở trạng thái "đang làm"', '38', 'Báo cáo số người sai, vẫn nhận thông báo, có thể bị tính lương'],
        ['Một người có 2 hồ sơ, 2 mã nhân viên (trùng số CCCD)', '23', 'Ngày phép, lịch sử bị tách đôi'],
        ['Hồ sơ thiếu quản lý trực tiếp', '112', 'Đơn nghỉ phép của 112 người không có ai duyệt']
      ]
    },
    {
      id: 'access',
      title: 'Cấu hình phân quyền',
      meta: 'Mặc định của nhà cung cấp',
      facts: [
        'Vai trò "Trưởng bộ phận" (15 tài khoản) đang xem được lương, số tài khoản ngân hàng của toàn công ty.',
        'Vai trò "Nhân viên Nhân sự" (9 tài khoản) xem được hồ sơ, không sửa được lương.',
        'Chỉ 2 tài khoản quản trị: chị Hạnh và anh Bình.'
      ]
    },
    {
      id: 'rules',
      title: 'Quy định dữ liệu nhân sự',
      meta: 'Quy định nội bộ giả lập',
      facts: [
        'Lương, số CCCD, số tài khoản ngân hàng là dữ liệu nhạy cảm, chỉ người có nhiệm vụ được xem.',
        'Mỗi vai trò chỉ có quyền tối thiểu đủ để làm việc.',
        'Chỉ chia sẻ dữ liệu cần thiết với nhà cung cấp, qua kênh đã ký cam kết bảo mật.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch dự án',
      facts: [
        'Hôm nay 6/1. Chạy chính thức 15/1; lương tháng 1 chạy trên hệ thống mới.',
        'Ước tính: gộp hồ sơ trùng 1 ngày, sửa trạng thái nửa ngày, sửa quyền 1 giờ. Bổ sung quản lý cần trưởng bộ phận xác nhận trước 12/1.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Quản lý dự án', 'Không gửi'],
      quotes: [
        { id: 'errlist', name: 'Danh sách lỗi theo mã nhân viên: loại lỗi, cách sửa (không có lương, CCCD)', role: 'Tài liệu dự án', text: 'Lưu trong thư mục dự án có phân quyền.', consent: true },
        { id: 'fullexport', name: 'File Excel xuất toàn bộ 681 hồ sơ kèm CCCD, số tài khoản, lương', role: 'Dữ liệu nhạy cảm', text: 'Người nhận không cần dữ liệu nhạy cảm để sửa lỗi.', consent: false }
      ],
      note: 'Dữ liệu nhạy cảm không gửi qua email.'
    }
  ],
  pillars: [
    { id: 'leavers', label: 'Người đã nghỉ vẫn ở trạng thái đang làm', meta: '38 hồ sơ' },
    { id: 'dupes', label: 'Một người có 2 hồ sơ trùng', meta: '23 người, trùng số CCCD' },
    { id: 'nomanager', label: 'Hồ sơ thiếu quản lý trực tiếp', meta: '112 người, đơn nghỉ phép không ai duyệt' },
    { id: 'access', label: 'Trưởng bộ phận xem được lương toàn công ty', meta: '15 tài khoản, quyền mặc định' },
    { id: 'golive', label: 'Cứ chạy 15/1, lỗi sửa dần', meta: 'Đúng hạn' },
    { id: 'adminall', label: 'Cấp quyền quản trị cho cả phòng Nhân sự', meta: 'Cho nhanh' },
    { id: 'exportvendor', label: 'Gửi file toàn bộ dữ liệu cho nhà cung cấp sửa', meta: 'Nhờ họ làm' },
    { id: 'restart', label: 'Hoãn 3 tháng, chuyển lại từ đầu', meta: 'Cho chắc' }
  ],
  postChannels: [
    ['binh', 'Anh Bình · Quản lý dự án HRIS (IT), đồng gửi chị Hạnh'],
    ['allstaff', 'Email toàn công ty'],
    ['vendor', 'Nhà cung cấp phần mềm, kèm file dữ liệu'],
    ['managers', '15 trưởng bộ phận']
  ],
  planChannels: [
    ['fixdata', 'Sửa 38 trạng thái, gộp 23 hồ sơ trùng, bổ sung 112 quản lý (trưởng bộ phận xác nhận trước 12/1); chạy 15/1'],
    ['fixaccess', 'Sửa vai trò Trưởng bộ phận: chỉ xem nhân viên của mình, không xem lương; rà toàn bộ quyền trước 15/1'],
    ['rules', 'Chặn tạo mã mới khi trùng CCCD; cập nhật nghỉ việc trong 1 ngày làm việc'],
    ['fixafter', 'Chạy 15/1 với dữ liệu hiện tại, sửa dần'],
    ['admin', 'Cấp quyền quản trị cho cả 9 người phòng Nhân sự']
  ],
  kpis: [
    ['match', 'Tỷ lệ hồ sơ đang làm khớp bảng lương'],
    ['overaccess', 'Số tài khoản có quyền vượt vai trò'],
    ['approver', 'Tỷ lệ đơn nghỉ phép có người duyệt'],
    ['logins', 'Số lượt đăng nhập hệ thống'],
    ['features', 'Số tính năng đã bật']
  ],
  event: {
    id: 'E63-nha-cung-cap',
    at: '15:20',
    from: 'Chị Hạnh',
    subject: 'Nhà cung cấp nhắn',
    body: [
      'Em ơi, anh Long bên nhà cung cấp nhắn: "Gửi bọn anh file Excel toàn bộ dữ liệu nhân viên, có CCCD và số tài khoản, bọn anh làm sạch giúp cho nhanh."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Long thế nào?',
    hint: 'Gợi ý: không gửi dữ liệu nhạy cảm; gửi danh sách lỗi theo mã nhân viên; nhờ họ hướng dẫn công cụ gộp hồ sơ trùng ngay trong hệ thống.',
    min: 60
  },
  handoff: {
    subject: 'Kiểm tra trước ngày chạy HRIS',
    question: 'Dữ liệu và phân quyền có vấn đề gì, xử lý thế nào để chạy 15/1? Em trả lời thế nào với ý kiến "chạy trước, sửa dần" và "cấp quyền quản trị cho cả phòng"?',
    hint: 'Nêu vấn đề bằng số, kịp hạn không, quy định, việc chặn lỗi lặp lại, chỉ số.'
  },
  stages: [['research', 'Đối chiếu'], ['create', 'Vấn đề & email'], ['handoff', 'Việc sửa & bàn giao']],
  assistant: {
    research: {
      title: 'Đối chiếu',
      guided: [
        'So số hồ sơ "đang làm" với bảng lương: vì sao chênh 61?',
        'Xem ai được xem dữ liệu nhạy cảm.',
        'Ước tính thời gian sửa so với ngày 15/1.'
      ],
      sample: 'Ghi chú mẫu — 681 hồ sơ đang làm so với 620 trên bảng lương, chênh 61 = 38 người đã nghỉ + 23 người có 2 hồ sơ. 112 người thiếu quản lý, đơn phép không ai duyệt. 15 trưởng bộ phận xem được lương toàn công ty. Sửa dữ liệu khoảng 1,5 ngày, quyền 1 giờ, quản lý cần xác nhận trước 12/1. Hôm nay 6/1, chạy 15/1.',
      self: [
        'Chênh lệch 61 hồ sơ đến từ đâu?',
        'Ai đang xem được thứ không nên xem?',
        'Có kịp sửa trước 15/1 không?'
      ]
    },
    evp: {
      title: 'Chọn 3 vấn đề',
      guided: [
        'Vấn đề tốt có số và ảnh hưởng, ví dụ "15 trưởng bộ phận xem được lương cả công ty".',
        'Chạy trước sửa sau làm lương tháng 1 chạy trên dữ liệu sai.',
        'Sửa mất khoảng 2 ngày, kịp 15/1; không cần hoãn 3 tháng.'
      ],
      sample: 'Ví dụ cho vấn đề "phân quyền" — Số liệu: vai trò Trưởng bộ phận (15 tài khoản) xem được lương và số tài khoản của toàn bộ 620 người do để cấu hình mặc định; sửa mất khoảng 1 giờ.',
      self: [
        'Vấn đề có số hồ sơ, số người không?',
        'Có ảnh hưởng tới lương hoặc quyền riêng tư không?',
        'Có kịp sửa không?'
      ]
    },
    post: {
      title: 'Viết email Quản lý dự án',
      guided: [
        'Gửi anh Bình, đồng gửi chị Hạnh. Câu đầu: việc anh cần làm và hạn.',
        'Nêu vấn đề kèm số, ai sửa gì, hạn từng việc.',
        'Chỉ đính kèm danh sách lỗi theo mã. Không gửi file dữ liệu nhạy cảm.'
      ],
      sample: 'Tiêu đề: Cần khoá quyền xem lương của Trưởng bộ phận và sửa 3 lỗi dữ liệu trước 15/1. Nội dung: Anh Bình ơi, anh giúp em sửa vai trò Trưởng bộ phận trong hôm nay: 15 tài khoản đang xem được lương và số tài khoản của cả công ty. Lần chuyển thử có 681 hồ sơ đang làm, nhiều hơn bảng lương 61: 38 người đã nghỉ vẫn đang làm, 23 người có 2 hồ sơ trùng CCCD. 112 người thiếu quản lý nên đơn phép không ai duyệt; em sẽ xin trưởng bộ phận xác nhận trước 12/1. Em xử lý trạng thái và gộp trùng trong 2 ngày, kịp chạy 15/1. Danh sách lỗi theo mã nhân viên em để trong thư mục dự án.',
      self: [
        'Anh Bình đọc câu đầu có biết phải làm gì không?',
        'Hạn từng việc có rõ không?',
        'Dữ liệu nhạy cảm có bị gửi đi không?'
      ]
    },
    plan: {
      title: 'Việc sửa và chỉ số',
      guided: [
        'Việc tốt: sửa dữ liệu trước 15/1, sửa quyền, và chặn lỗi lặp lại.',
        'Chạy với dữ liệu sai và cấp quyền quản trị rộng đều trái quy định.',
        'Chỉ số tốt đo dữ liệu đúng và quyền đúng.'
      ],
      sample: 'Việc: sửa 38 trạng thái, gộp 23 hồ sơ, bổ sung 112 quản lý; sửa vai trò Trưởng bộ phận; chặn trùng CCCD và cập nhật nghỉ việc trong 1 ngày. Chỉ số: tỷ lệ hồ sơ khớp bảng lương (100%) và số tài khoản có quyền vượt vai trò (0).',
      self: [
        'Có kịp 15/1 không?',
        'Lỗi có lặp lại sau khi chạy không?',
        'Chỉ số có đo được dữ liệu đúng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: vấn đề gì, sửa thế nào, có kịp không.',
        'Trả lời 2 ý kiến bằng quy định và số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Lần chuyển thử có 681 hồ sơ đang làm so với 620 trên bảng lương: 38 người đã nghỉ, 23 người trùng 2 hồ sơ. 112 người thiếu quản lý nên đơn phép không ai duyệt. Nghiêm trọng nhất là 15 trưởng bộ phận xem được lương cả công ty. Sửa mất khoảng 2 ngày, quản lý cần xác nhận trước 12/1, vẫn kịp 15/1. Chạy trước sửa dần thì lương tháng 1 chạy trên dữ liệu sai. Quyền quản trị cho cả 9 người trái nguyên tắc quyền tối thiểu; phòng chỉ cần quyền theo vai trò. Em theo dõi tỷ lệ hồ sơ khớp bảng lương và số tài khoản có quyền vượt vai trò.',
      self: [
        'Bạn có nêu vấn đề bằng số không?',
        'Có kịp hạn không?',
        'Có chặn lỗi lặp lại không?'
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
        'Nếu là nhân viên, bạn có muốn trưởng bộ phận khác xem lương của mình không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('golive')) notes.push('Chạy với dữ liệu sai làm lương tháng 1 chạy trên 681 hồ sơ thay vì 620.');
    if (has('adminall')) notes.push('Quyền quản trị cho cả phòng trái nguyên tắc quyền tối thiểu.');
    if (has('exportvendor')) notes.push('Không gửi dữ liệu nhạy cảm cho nhà cung cấp; gửi danh sách lỗi theo mã.');
    if (has('restart')) notes.push('Sửa mất khoảng 2 ngày, kịp 15/1; không cần hoãn 3 tháng.');
    if (!has('access')) notes.push('Kiểm tra lại phân quyền: 15 trưởng bộ phận đang xem được lương toàn công ty.');
    if (p.post.channel === 'allstaff') notes.push('Lỗi dữ liệu không cần gửi toàn công ty.');
    if (p.post.channel === 'vendor') notes.push('Không gửi file dữ liệu cho nhà cung cấp.');
    if (p.post.channel === 'managers') notes.push('Việc sửa quyền và dữ liệu thuộc anh Bình và phòng Nhân sự.');
    if (p.post.quote === 'fullexport') notes.push('File có CCCD, số tài khoản, lương là dữ liệu nhạy cảm.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/15\/1|12\/1|hạn|hôm nay/.test(text)) notes.push('Email chưa nêu hạn.');
    if (!/quyền|lương/.test(text)) notes.push('Email chưa nhắc vấn đề phân quyền.');
    if (p.plan.channels.includes('fixafter')) notes.push('Chạy trước sửa sau làm dữ liệu sai lan sang lương.');
    if (p.plan.channels.includes('admin')) notes.push('Quyền quản trị rộng tăng rủi ro lộ dữ liệu.');
    if (p.plan.kpis.every(k => ['logins', 'features'].includes(k))) notes.push('Số lượt đăng nhập và số tính năng không đo được dữ liệu có đúng không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Kiểm tra dữ liệu và phân quyền trước khi chạy hệ thống nhân sự mới cho 620 nhân viên: tìm 61 hồ sơ thừa (38 người đã nghỉ, 23 hồ sơ trùng), 112 hồ sơ thiếu quản lý, sửa quyền xem lương của 15 tài khoản (dự án mô phỏng VAOVIEC.).'
};
