// MISSION_055 · Employee Relations Specialist tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khiếu nại, nhân viên và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_055',
  role: 'Employee Relations Specialist',
  roleVi: 'Chuyên viên Quan hệ lao động',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'dialogue',
    slug: 'employee-relations-specialist',
    storageKey: 'vaoviec-workspace-mission-055-v1',
    caseName: 'NOVA Commerce · Kho Bình Dương: khiếu nại tăng ca và nguy cơ ngừng việc tập thể',
    topic: 'quan hệ lao động',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Khiếu nại, chấm công & quy định', evp: 'Nhận định', post: 'Email Ban giám đốc kho', plan: 'Hành động & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc khiếu nại, dữ liệu chấm công, quy định tăng ca và ý kiến của công đoàn. Quan hệ lao động tốt xác minh sự thật, xử lý đúng luật và nội quy, và đối thoại trước khi mâu thuẫn bùng lên.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất về tình hình ở kho và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “62 người tăng ca vượt 40 giờ/tháng trong 3 tháng, cao nhất 58 giờ…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Nhân sự, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi anh Sơn, Giám đốc kho Bình Dương. Câu đầu nêu việc cần làm ngay.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Cần dừng tăng ca vượt giới hạn từ tuần này và đối thoại với công đoàn thứ Năm', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, số liệu đã xác minh, rủi ro, đề xuất, lịch đối thoại…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Hành động', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 hành động và đúng 2 chỉ số theo dõi.', channelLegend: 'Hành động', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 người vượt giới hạn tăng ca từ tháng 1', error: 'Chọn ít nhất 1 hành động và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, có kho Bình Dương 240 công nhân.',
    'Mùa cao điểm cuối năm, đơn hàng tăng 60%; kho dùng tăng ca để kịp giao.',
    'Bạn là chuyên viên quan hệ lao động mới. Chị Hạnh giao bạn xử lý khiếu nại ở kho.'
  ],
  roleIntro: [
    'Chuyên viên Quan hệ lao động xử lý khiếu nại, kỷ luật, đối thoại với người lao động và công đoàn, bảo đảm công ty tuân thủ luật lao động và nội quy, và giảm nguy cơ tranh chấp.',
    'Khi có khiếu nại tập thể, phản xạ dễ là tìm "người cầm đầu". Nghề này xác minh sự thật bằng dữ liệu, sửa chỗ công ty làm sai, và mở kênh đối thoại.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho Giám đốc kho, chọn hành động và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Khiếu nại ở kho Bình Dương',
    body: [
      'Chào em,',
      'Công đoàn kho gửi kiến nghị có 95 chữ ký về tăng ca, và có tin một số người bàn chuyện nghỉ việc tập thể tuần sau. Em giúp chị: (1) chọn 3 nhận định, có số; (2) viết email cho anh Sơn; (3) chọn hành động và 2 chỉ số.',
      'Lưu ý: anh Sơn muốn "tìm ra ai cầm đầu để kỷ luật". Có bạn khác đề xuất "tăng lương 10% cho cả kho để dập luôn".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'petition',
      title: 'Kiến nghị của công đoàn kho',
      meta: '95 chữ ký',
      facts: [
        'Tăng ca liên tục, nhiều người làm hơn 50 giờ tăng ca mỗi tháng.',
        'Tiền tăng ca ngày nghỉ hằng tuần trả như ngày thường.',
        'Lịch tăng ca báo trong ngày, không hỏi ý kiến.'
      ]
    },
    {
      id: 'timesheet',
      title: 'Dữ liệu chấm công 3 tháng',
      meta: '240 công nhân',
      head: ['Phát hiện', 'Số người'],
      rows: [
        ['Tăng ca vượt 40 giờ/tháng (giới hạn trong nội quy giả lập)', '62 (cao nhất 58 giờ)'],
        ['Làm ngày nghỉ hằng tuần nhưng tính hệ số 150% thay vì 200%', '88 người, thiếu tổng khoảng 214 triệu'],
        ['Có văn bản đồng ý tăng ca', '0']
      ]
    },
    {
      id: 'rules',
      title: 'Quy định áp dụng',
      meta: 'Nội quy NOVA và thoả ước giả lập',
      facts: [
        'Tăng ca cần người lao động đồng ý; tối đa 40 giờ/tháng.',
        'Làm ngày nghỉ hằng tuần trả ít nhất 200% lương giờ.',
        'Người lao động có quyền kiến nghị qua công đoàn; công ty không được trù dập người tham gia kiến nghị.',
        'Khiếu nại tập thể phải được đối thoại trong 5 ngày làm việc.'
      ]
    },
    {
      id: 'capacity',
      title: 'Nhu cầu và nguồn lực',
      meta: 'Phòng Vận hành',
      facts: [
        'Còn 3 tuần cao điểm. Nếu giữ tăng ca ở mức 40 giờ, kho thiếu khoảng 1.900 giờ công/tuần.',
        'Lao động thời vụ qua công ty cung ứng: có 30 người trong 5 ngày, chi phí tương đương lương giờ + 15%.',
        'Tăng lương 10% cho cả kho: khoảng 520 triệu/năm, không giải quyết giờ làm và tiền tăng ca sai.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Giám đốc kho', 'Không gửi'],
      quotes: [
        { id: 'summary', name: 'Bảng tổng hợp giờ tăng ca và tiền tăng ca thiếu theo tổ, không ghi tên', role: 'Số liệu tổng hợp', text: 'Đủ để quyết định truy trả và giảm tăng ca.', consent: true },
        { id: 'signers', name: 'Danh sách 95 người ký kiến nghị kèm tổ và quản lý trực tiếp', role: 'Thông tin cá nhân', text: 'Không dùng để xác định hay xử lý người ký.', consent: false }
      ],
      note: 'Danh sách người ký kiến nghị không chia sẻ cho quản lý, để bảo vệ quyền kiến nghị.'
    }
  ],
  pillars: [
    { id: 'overtime', label: 'Tăng ca vượt giới hạn và không có sự đồng ý', meta: '62 người > 40 giờ/tháng, cao nhất 58; 0 văn bản đồng ý' },
    { id: 'underpaid', label: 'Tiền tăng ca ngày nghỉ trả thiếu', meta: '88 người, 150% thay vì 200%, thiếu ~214 triệu' },
    { id: 'dialogue', label: 'Phải đối thoại với công đoàn trong 5 ngày làm việc', meta: 'Kiến nghị 95 chữ ký' },
    { id: 'staffing', label: 'Có cách bù giờ công mà không vượt giới hạn tăng ca', meta: 'Thiếu ~1.900 giờ/tuần; 30 thời vụ trong 5 ngày' },
    { id: 'ringleader', label: 'Tìm người cầm đầu để kỷ luật', meta: 'Ý kiến Giám đốc kho' },
    { id: 'raise10', label: 'Tăng lương 10% cho cả kho để dập luôn', meta: '~520 triệu/năm' },
    { id: 'waitpeak', label: 'Chờ hết cao điểm rồi mới xử lý', meta: 'Tránh ảnh hưởng giao hàng' },
    { id: 'denial', label: 'Kiến nghị phóng đại, không cần xác minh', meta: 'Công nhân hay than' }
  ],
  postChannels: [
    ['son', 'Anh Sơn · Giám đốc kho Bình Dương, đồng gửi chị Hạnh'],
    ['allworkers', 'Nhóm Zalo toàn bộ công nhân kho'],
    ['press', 'Báo chí địa phương'],
    ['supervisors', 'Các tổ trưởng, kèm danh sách người ký']
  ],
  planChannels: [
    ['backpay', 'Truy trả 214 triệu tiền tăng ca ngày nghỉ cho 88 người trong kỳ lương tới, có giải thích'],
    ['cap', 'Giới hạn 40 giờ/tháng, đăng ký tăng ca tự nguyện, báo trước 24 giờ; bù bằng 30 lao động thời vụ'],
    ['meet', 'Đối thoại với công đoàn trong 5 ngày, có biên bản và lịch thực hiện'],
    ['discipline', 'Kỷ luật những người khởi xướng kiến nghị'],
    ['raiseall', 'Tăng lương 10% cho toàn kho']
  ],
  kpis: [
    ['otcap', 'Số người tăng ca vượt 40 giờ/tháng'],
    ['payerr', 'Số trường hợp trả tiền tăng ca sai'],
    ['resolved', 'Tỷ lệ kiến nghị được xử lý đúng hạn cam kết'],
    ['memos', 'Số thông báo đã dán ở kho'],
    ['meetings', 'Số cuộc họp với quản lý kho']
  ],
  event: {
    id: 'E55-son-xin-danh-sach',
    at: '15:20',
    from: 'Chị Hạnh',
    subject: 'Anh Sơn yêu cầu',
    body: [
      'Em ơi, anh Sơn nhắn: "Gửi anh danh sách 95 người ký, anh cần biết ai đang gây chuyện."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Sơn thế nào?',
    hint: 'Gợi ý: không chia sẻ danh sách, quyền kiến nghị được bảo vệ, kiến nghị có cơ sở theo dữ liệu chấm công, tập trung vào sửa tăng ca và truy trả, mời cùng đối thoại.',
    min: 60
  },
  handoff: {
    subject: 'Xử lý kiến nghị kho Bình Dương',
    question: 'Kiến nghị có cơ sở không và mình xử lý thế nào? Em trả lời thế nào với ý kiến tìm người cầm đầu và tăng lương 10% cho cả kho?',
    hint: 'Nêu sai phạm đã xác minh bằng số, việc sửa, đối thoại, cách bù giờ công, chỉ số.'
  },
  stages: [['research', 'Xác minh'], ['create', 'Nhận định & email'], ['handoff', 'Hành động & bàn giao']],
  assistant: {
    research: {
      title: 'Xác minh',
      guided: [
        'Đối chiếu từng ý trong kiến nghị với dữ liệu chấm công.',
        'So với nội quy và thoả ước: công ty có làm sai không?',
        'Tìm cách đáp ứng cao điểm mà không vượt giới hạn.'
      ],
      sample: 'Ghi chú mẫu — 62 người > 40 giờ/tháng (cao nhất 58); 0 văn bản đồng ý; 88 người làm ngày nghỉ tính 150% thay vì 200%, thiếu ~214 triệu. Đối thoại trong 5 ngày làm việc; không trù dập người kiến nghị. Thiếu ~1.900 giờ/tuần nếu giữ 40 giờ; 30 thời vụ trong 5 ngày, +15%. Tăng lương 10% ~520 triệu/năm.',
      self: [
        'Kiến nghị đúng đến đâu?',
        'Công ty sai ở điểm nào?',
        'Có cách kịp giao hàng mà không vi phạm không?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "88 người bị trả thiếu khoảng 214 triệu".',
        'Tìm người cầm đầu trái quy định và làm mâu thuẫn tăng.',
        'Tăng lương đều không sửa giờ làm và tiền tăng ca sai.'
      ],
      sample: 'Ví dụ cho nhận định "trả thiếu" — Số liệu: 88 người làm ngày nghỉ hằng tuần nhưng tính hệ số 150% thay vì tối thiểu 200%, tổng thiếu khoảng 214 triệu.',
      self: [
        'Nhận định có số không?',
        'Nó dựa trên dữ liệu đã xác minh không?',
        'Nó có giúp hạ nhiệt và sửa sai không?'
      ]
    },
    post: {
      title: 'Viết email Giám đốc kho',
      guided: [
        'Gửi anh Sơn, đồng gửi chị Hạnh. Câu đầu: việc cần làm ngay.',
        'Nêu sai phạm đã xác minh, truy trả, giới hạn tăng ca, cách bù giờ công, lịch đối thoại.',
        'Chỉ đính kèm bảng tổng hợp không tên. Không gửi danh sách người ký.'
      ],
      sample: 'Tiêu đề: Cần dừng tăng ca vượt 40 giờ từ tuần này và đối thoại với công đoàn thứ Năm. Nội dung: Chào anh Sơn, dữ liệu chấm công cho thấy kiến nghị có cơ sở: 62 người tăng ca quá 40 giờ/tháng, không có văn bản đồng ý, và 88 người làm ngày nghỉ được tính 150% thay vì 200%, thiếu khoảng 214 triệu. Em đề xuất từ tuần này tăng ca tự nguyện, báo trước 24 giờ, tối đa 40 giờ; bù phần thiếu bằng 30 lao động thời vụ có thể vào trong 5 ngày; truy trả trong kỳ lương tới. Mình đối thoại với công đoàn 9:00 thứ Năm. Em gửi kèm bảng tổng hợp theo tổ.',
      self: [
        'Anh Sơn đọc câu đầu có biết làm gì không?',
        'Có cách giữ giao hàng mùa cao điểm không?',
        'Tệp đính kèm có lộ người ký không?'
      ]
    },
    plan: {
      title: 'Hành động và chỉ số',
      guided: [
        'Hành động tốt sửa sai và mở đối thoại: truy trả, giới hạn tăng ca, đối thoại có biên bản.',
        'Kỷ luật người kiến nghị là trái quy định; tăng lương đều không sửa nguyên nhân.',
        'Chỉ số tốt đo việc tuân thủ và giải quyết: số người vượt giới hạn, trả sai, kiến nghị xử lý đúng hạn.'
      ],
      sample: 'Hành động: truy trả 214 triệu; giới hạn 40 giờ, tự nguyện, báo trước 24 giờ, thêm 30 thời vụ; đối thoại trong 5 ngày. Chỉ số: số người vượt 40 giờ (0) và số trường hợp trả sai (0).',
      self: [
        'Hành động có sửa đúng sai phạm không?',
        'Kho vẫn giao kịp không?',
        'Chỉ số có đo được tuân thủ không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: kiến nghị có cơ sở không, làm gì.',
        'Trả lời ý kiến tìm người cầm đầu và tăng lương bằng quy định và số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Kiến nghị có cơ sở: 62 người tăng ca quá 40 giờ/tháng không có đồng ý, 88 người bị trả thiếu khoảng 214 triệu tiền làm ngày nghỉ. Em đề xuất truy trả kỳ lương tới, giới hạn 40 giờ tự nguyện và bù bằng 30 thời vụ, đối thoại với công đoàn trong 5 ngày. Tìm người cầm đầu để kỷ luật là trù dập người kiến nghị, trái quy định và dễ dẫn tới ngừng việc. Tăng lương 10% tốn khoảng 520 triệu/năm mà không sửa giờ làm và tiền trả sai. Em theo dõi số người vượt 40 giờ và số trường hợp trả sai.',
      self: [
        'Bạn có nêu sai phạm bằng số không?',
        'Có bảo vệ quyền kiến nghị không?',
        'Kho có giao kịp mùa cao điểm không?'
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
        'Nếu là công nhân kho, bạn có thấy được lắng nghe không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('ringleader')) notes.push('Không được trù dập người tham gia kiến nghị; dữ liệu cho thấy kiến nghị có cơ sở.');
    if (has('raise10')) notes.push('Tăng lương 10% tốn ~520 triệu/năm mà không sửa giờ tăng ca và tiền trả thiếu.');
    if (has('waitpeak')) notes.push('Khiếu nại tập thể phải đối thoại trong 5 ngày làm việc; chờ dễ dẫn tới ngừng việc.');
    if (has('denial')) notes.push('Dữ liệu chấm công xác nhận 62 người vượt giới hạn và 88 người bị trả thiếu.');
    if (!has('underpaid') && !has('overtime')) notes.push('Kiểm tra lại dữ liệu: 62 người > 40 giờ/tháng, 88 người trả thiếu ~214 triệu.');
    if (p.post.channel === 'allworkers') notes.push('Phương án cần thống nhất với Giám đốc kho và công đoàn trước khi thông báo.');
    if (p.post.channel === 'press') notes.push('Việc nội bộ không gửi báo chí.');
    if (p.post.channel === 'supervisors') notes.push('Không gửi danh sách người ký cho tổ trưởng.');
    if (p.post.quote === 'signers') notes.push('Danh sách người ký kiến nghị phải được bảo vệ.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/truy trả|214|trả thiếu/.test(text)) notes.push('Email chưa nêu việc truy trả tiền tăng ca thiếu.');
    if (!/đối thoại|công đoàn/.test(text)) notes.push('Email chưa nêu lịch đối thoại với công đoàn.');
    if (p.plan.channels.includes('discipline')) notes.push('Kỷ luật người kiến nghị là trái quy định.');
    if (p.plan.channels.includes('raiseall')) notes.push('Tăng lương đều không sửa sai phạm về tăng ca.');
    if (p.plan.kpis.every(k => ['memos', 'meetings'].includes(k))) notes.push('Số thông báo và số cuộc họp không cho biết sai phạm đã được sửa.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Xử lý kiến nghị tập thể 95 chữ ký tại kho 240 công nhân: xác minh bằng chấm công (62 người vượt giới hạn tăng ca, 88 người trả thiếu ~214 triệu), đề xuất truy trả, giới hạn tăng ca kèm lao động thời vụ và đối thoại với công đoàn (dự án mô phỏng VAOVIEC.).'
};
