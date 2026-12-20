// MISSION_071 · Data Governance Specialist tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Báo cáo, hệ thống và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_071',
  role: 'Data Governance Specialist',
  roleVi: 'Chuyên viên Quản trị dữ liệu',
  company: 'NOVA Commerce',
  manager: 'Chị Linh · Trưởng nhóm Dữ liệu',
  managerShort: 'chị Linh',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'glossary',
    slug: 'data-governance-specialist',
    storageKey: 'vaoviec-workspace-mission-071-v1',
    caseName: 'NOVA Commerce · Ba phòng, ba con số doanh thu',
    topic: 'quản trị dữ liệu',
    tabs: { brief: 'Yêu cầu từ chị Linh', data: 'Đối chiếu số liệu, chất lượng & quyền truy cập', evp: 'Phát hiện chính', post: 'Email chủ sở hữu số liệu', plan: 'Việc chuẩn hoá & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc bảng đối chiếu doanh thu của 3 phòng, kết quả kiểm tra chất lượng dữ liệu và danh sách quyền truy cập. Quản trị dữ liệu tốt tìm vì sao các con số khác nhau, giao mỗi chỉ số cho một người chịu trách nhiệm, và chỉ cấp quyền theo nhu cầu.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Tài chính 412 tỷ, Marketing 438 tỷ, Kinh doanh 455 tỷ vì 3 định nghĩa khác nhau…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Dữ liệu, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi chị Vân, Giám đốc Tài chính, đề nghị chị làm chủ sở hữu chỉ số doanh thu. Câu đầu nêu việc chị cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề nghị chị duyệt định nghĩa "doanh thu thuần" trước họp 15/1', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, vì sao 3 con số khác nhau, đề xuất, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc chuẩn hoá', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc chuẩn hoá và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc chuẩn hoá', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 100% báo cáo lãnh đạo dùng doanh thu thuần', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập. Mỗi phòng tự làm báo cáo từ cùng một kho dữ liệu.',
    'Trong họp quý trước, ba phòng đưa ra ba con số doanh thu năm khác nhau. Ban giám đốc yêu cầu "một con số" cho họp ngày 15/1.',
    'Bạn là chuyên viên quản trị dữ liệu mới. Chị Linh giao bạn tìm nguyên nhân và đề xuất cách chuẩn hoá.'
  ],
  roleIntro: [
    'Chuyên viên Quản trị dữ liệu (Data Governance) xây quy tắc chung cho dữ liệu: định nghĩa chỉ số, người chịu trách nhiệm, chất lượng dữ liệu, và ai được xem gì.',
    'Khi các con số mâu thuẫn, phản xạ là "chọn một số rồi bỏ số kia" hoặc "mua công cụ". Nghề này tìm vì sao khác nhau, thống nhất định nghĩa với người chịu trách nhiệm, rồi mới tới công cụ.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho chủ sở hữu số liệu, chọn việc chuẩn hoá và 2 chỉ số, rồi trả lời chị Linh.'
  ],
  brief: {
    from: 'Chị Linh',
    subject: 'Một con số doanh thu',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho chị Vân bên Tài chính; (3) chọn việc chuẩn hoá và 2 chỉ số.',
      'Lưu ý: Kinh doanh muốn "dùng số lớn nhất cho đẹp". Có người muốn "mua phần mềm quản trị dữ liệu 2 tỷ là xong".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'revenue',
      title: 'Doanh thu năm theo từng phòng',
      meta: 'Cùng kho dữ liệu, cùng năm',
      head: ['Phòng', 'Con số', 'Cách tính'],
      rows: [
        ['Tài chính', '412 tỷ', 'Đơn đã giao, trừ hàng trả lại, không gồm VAT'],
        ['Marketing', '438 tỷ', 'Đơn đã giao, chưa trừ hàng trả lại, không gồm VAT'],
        ['Kinh doanh', '455 tỷ', 'Mọi đơn đặt, gồm đơn bị huỷ và VAT']
      ]
    },
    {
      id: 'reconcile',
      title: 'Đối chiếu chênh lệch',
      meta: 'Kết quả của bạn',
      facts: [
        'Từ 412 lên 438 tỷ: 26 tỷ hàng trả lại.',
        'Từ 438 lên 455 tỷ: 17 tỷ gồm đơn bị huỷ và VAT.',
        'Chưa có từ điển dữ liệu; không chỉ số nào có người chịu trách nhiệm.'
      ]
    },
    {
      id: 'quality',
      title: 'Chất lượng và quyền truy cập',
      meta: 'Kiểm tra bảng khách hàng',
      facts: [
        '18% bản ghi khách hàng bị trùng; 3 phòng đều có quyền sửa trực tiếp bảng gốc.',
        '41 người có quyền xuất toàn bộ dữ liệu khách hàng (số điện thoại, địa chỉ); theo công việc chỉ 9 người cần.',
        'Quy định nội bộ giả lập: dữ liệu khách hàng là dữ liệu cá nhân, chỉ cấp quyền theo nhu cầu công việc; mỗi chỉ số phải có một chủ sở hữu.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch họp',
      facts: [
        'Hôm nay 8/1. Họp ban giám đốc 15/1.',
        'Chị Vân cần duyệt định nghĩa trước 13/1 để nhóm Dữ liệu cập nhật báo cáo.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi chủ sở hữu số liệu', 'Không gửi'],
      quotes: [
        { id: 'glossary', name: 'Bản nháp từ điển dữ liệu: 3 định nghĩa doanh thu và bảng đối chiếu', role: 'Tài liệu quản trị dữ liệu', text: 'Số liệu tổng hợp, không có dữ liệu cá nhân.', consent: true },
        { id: 'custexport', name: 'File xuất toàn bộ khách hàng kèm số điện thoại, địa chỉ để minh hoạ bản ghi trùng', role: 'Dữ liệu cá nhân', text: 'Người nhận không cần dữ liệu cá nhân để duyệt định nghĩa.', consent: false }
      ],
      note: 'Không gửi dữ liệu cá nhân để minh hoạ.'
    }
  ],
  pillars: [
    { id: 'definitions', label: 'Ba con số do ba định nghĩa khác nhau', meta: '412, 438, 455 tỷ' },
    { id: 'bridge', label: 'Chênh lệch giải thích được hết', meta: '26 tỷ hàng trả, 17 tỷ đơn huỷ và VAT' },
    { id: 'dupes', label: 'Bản ghi khách hàng trùng', meta: '18%, 3 phòng cùng sửa bảng gốc' },
    { id: 'access', label: 'Quá nhiều người xuất được dữ liệu khách hàng', meta: '41 người, chỉ 9 cần' },
    { id: 'biggest', label: 'Dùng số lớn nhất 455 tỷ cho đẹp', meta: 'Kinh doanh đề xuất' },
    { id: 'eachown', label: 'Để mỗi phòng giữ con số riêng', meta: 'Tránh tranh cãi' },
    { id: 'buytool', label: 'Mua phần mềm quản trị dữ liệu 2 tỷ trước', meta: 'Giải quyết bằng công cụ' },
    { id: 'lockall', label: 'Khoá toàn bộ dữ liệu, chỉ nhóm Dữ liệu được xem', meta: 'An toàn tuyệt đối' }
  ],
  postChannels: [
    ['van', 'Chị Vân · Giám đốc Tài chính, đồng gửi chị Linh'],
    ['allstaff', 'Email toàn công ty'],
    ['vendor', 'Nhà cung cấp phần mềm quản trị dữ liệu'],
    ['board', 'Ban giám đốc, kèm con số 455 tỷ']
  ],
  planChannels: [
    ['onedef', 'Từ điển dữ liệu: "doanh thu thuần" do Tài chính sở hữu dùng cho báo cáo lãnh đạo; 2 con số kia đổi tên rõ'],
    ['dedupe', 'Gộp bản ghi khách trùng; chỉ hệ thống bán hàng được ghi vào bảng gốc'],
    ['revoke', 'Thu hồi quyền xuất toàn bộ của 32 người không cần; rà quyền mỗi quý'],
    ['usebiggest', 'Dùng 455 tỷ cho báo cáo lãnh đạo'],
    ['tooltfirst', 'Mua phần mềm 2 tỷ trước khi thống nhất định nghĩa']
  ],
  kpis: [
    ['onenumber', 'Tỷ lệ báo cáo lãnh đạo dùng đúng định nghĩa chuẩn'],
    ['duprate', 'Tỷ lệ bản ghi khách hàng trùng'],
    ['excess', 'Số người có quyền vượt nhu cầu công việc'],
    ['tables', 'Số bảng dữ liệu'],
    ['dashboards', 'Số dashboard']
  ],
  event: {
    id: 'E71-so-cua-toi',
    at: '15:20',
    from: 'Chị Linh',
    subject: 'Trưởng phòng Kinh doanh nhắn',
    body: [
      'Em ơi, anh Trưởng phòng Kinh doanh nhắn: "Số 455 tỷ của Kinh doanh mới đúng, cứ dùng số của anh."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh ấy thế nào?',
    hint: 'Gợi ý: không phải số đúng hay sai mà là 3 định nghĩa; báo cáo lãnh đạo dùng doanh thu thuần; con số của Kinh doanh vẫn hữu ích nếu đổi tên rõ, ví dụ "giá trị đặt hàng".',
    min: 60
  },
  handoff: {
    subject: 'Một con số doanh thu',
    question: 'Vì sao 3 con số khác nhau và chuẩn hoá thế nào? Em trả lời thế nào với ý kiến "dùng số lớn nhất" và "mua phần mềm 2 tỷ"?',
    hint: 'Nêu phát hiện bằng số, đối chiếu, chủ sở hữu, quyền truy cập, quy định, hạn, chỉ số.'
  },
  stages: [['research', 'Đối chiếu'], ['create', 'Phát hiện & email'], ['handoff', 'Chuẩn hoá & bàn giao']],
  assistant: {
    research: {
      title: 'Đối chiếu',
      guided: [
        'Mỗi phòng tính doanh thu thế nào?',
        'Chênh lệch giữa các con số có giải thích hết được không?',
        'Ai đang sửa dữ liệu gốc, ai đang xem được dữ liệu cá nhân?'
      ],
      sample: 'Ghi chú mẫu — Tài chính 412 tỷ (đã giao, trừ hàng trả, không VAT); Marketing 438 tỷ (chưa trừ hàng trả); Kinh doanh 455 tỷ (mọi đơn, gồm huỷ và VAT). Chênh: 26 tỷ hàng trả, 17 tỷ đơn huỷ và VAT. 18% bản ghi khách trùng, 3 phòng cùng sửa bảng gốc. 41 người xuất được dữ liệu khách, chỉ 9 cần. Chị Vân duyệt trước 13/1, họp 15/1.',
      self: [
        'Có con số nào "sai" không, hay chỉ khác định nghĩa?',
        'Ai nên chịu trách nhiệm định nghĩa doanh thu?',
        'Quyền nào vượt nhu cầu?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và giải thích, ví dụ "26 tỷ chênh là hàng trả lại".',
        'Số lớn nhất gồm đơn bị huỷ và VAT, không phải doanh thu.',
        'Công cụ không thay được việc thống nhất định nghĩa.'
      ],
      sample: 'Ví dụ cho phát hiện "định nghĩa" — Số liệu: Tài chính 412 tỷ, Marketing 438 tỷ, Kinh doanh 455 tỷ; chênh 26 tỷ là hàng trả lại, 17 tỷ là đơn huỷ và VAT; không có từ điển dữ liệu, không chỉ số nào có chủ sở hữu.',
      self: [
        'Phát hiện có số không?',
        'Có giải thích được chênh lệch không?',
        'Có nhắc tới quyền truy cập dữ liệu cá nhân không?'
      ]
    },
    post: {
      title: 'Viết email chủ sở hữu số liệu',
      guided: [
        'Gửi chị Vân, đồng gửi chị Linh. Câu đầu: việc chị cần làm và hạn 13/1.',
        'Nêu 3 con số, vì sao khác, đề xuất định nghĩa chuẩn.',
        'Chỉ đính kèm bản nháp từ điển. Không gửi file khách hàng.'
      ],
      sample: 'Tiêu đề: Đề nghị chị duyệt định nghĩa "doanh thu thuần" trước 13/1. Nội dung: Chị Vân ơi, em đề nghị chị làm chủ sở hữu chỉ số doanh thu và duyệt định nghĩa trước 13/1 để kịp họp 15/1. Ba phòng ra 412, 438 và 455 tỷ vì 3 cách tính: chênh 26 tỷ là hàng trả lại, 17 tỷ là đơn huỷ và VAT. Em đề xuất báo cáo lãnh đạo dùng doanh thu thuần 412 tỷ; số của Marketing đổi tên thành "doanh thu trước trả hàng", số của Kinh doanh là "giá trị đặt hàng". Em gửi kèm bản nháp từ điển và bảng đối chiếu.',
      self: [
        'Chị Vân đọc câu đầu có biết phải làm gì không?',
        'Chênh lệch có được giải thích không?',
        'Có gửi dữ liệu cá nhân không?'
      ]
    },
    plan: {
      title: 'Việc chuẩn hoá và chỉ số',
      guided: [
        'Việc tốt: thống nhất định nghĩa có chủ sở hữu, sửa nguồn gây trùng, thu quyền thừa.',
        'Dùng số lớn nhất hay mua công cụ trước không giải quyết gốc.',
        'Chỉ số tốt đo việc dùng định nghĩa chuẩn, chất lượng và quyền truy cập.'
      ],
      sample: 'Việc: từ điển dữ liệu với "doanh thu thuần" do Tài chính sở hữu; chỉ hệ thống bán hàng ghi vào bảng khách gốc, gộp bản ghi trùng; thu quyền xuất của 32 người. Chỉ số: tỷ lệ báo cáo lãnh đạo dùng định nghĩa chuẩn (100%) và số người có quyền vượt nhu cầu (0).',
      self: [
        'Mỗi chỉ số có người chịu trách nhiệm chưa?',
        'Bản ghi trùng có bị tạo lại không?',
        'Chỉ số có đo được kết quả không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Linh',
      guided: [
        'Trả lời thẳng: vì sao khác, chuẩn hoá thế nào.',
        'Trả lời 2 ý kiến bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Ba con số 412, 438, 455 tỷ không sai, mà là 3 định nghĩa: chênh 26 tỷ hàng trả lại, 17 tỷ đơn huỷ và VAT. Dùng 455 tỷ là báo cả đơn bị huỷ và thuế thành doanh thu. Mua phần mềm 2 tỷ không giúp gì nếu chưa thống nhất định nghĩa và chủ sở hữu. Em đề xuất chị Vân sở hữu "doanh thu thuần" cho báo cáo lãnh đạo, duyệt trước 13/1. Ngoài ra 18% bản ghi khách trùng vì 3 phòng cùng sửa bảng gốc, và 41 người xuất được dữ liệu khách hàng trong khi chỉ 9 người cần. Em theo dõi tỷ lệ báo cáo dùng định nghĩa chuẩn và số người có quyền thừa.',
      self: [
        'Bạn có giải thích được chênh lệch không?',
        'Có trả lời 2 ý kiến không?',
        'Có xử lý quyền truy cập không?'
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
        'Nếu là khách hàng, bạn muốn bao nhiêu người xem được số điện thoại của mình?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('biggest')) notes.push('455 tỷ gồm đơn bị huỷ và VAT, không phải doanh thu.');
    if (has('eachown')) notes.push('Ban giám đốc cần một định nghĩa có chủ sở hữu cho báo cáo lãnh đạo.');
    if (has('buytool')) notes.push('Công cụ không thay được việc thống nhất định nghĩa và chủ sở hữu.');
    if (has('lockall')) notes.push('Khoá hết làm các phòng không làm việc được; cấp quyền theo nhu cầu.');
    if (!has('definitions') && !has('bridge')) notes.push('Kiểm tra lại đối chiếu: 26 tỷ hàng trả, 17 tỷ đơn huỷ và VAT.');
    if (p.post.channel === 'allstaff') notes.push('Định nghĩa chưa duyệt không gửi toàn công ty.');
    if (p.post.channel === 'vendor') notes.push('Việc cần làm trước là chủ sở hữu duyệt định nghĩa.');
    if (p.post.channel === 'board') notes.push('Không gửi 455 tỷ cho Ban giám đốc như doanh thu.');
    if (p.post.quote === 'custexport') notes.push('Không gửi dữ liệu cá nhân của khách hàng để minh hoạ.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/13\/1|15\/1|hạn|duyệt/.test(text)) notes.push('Email chưa nêu việc cần duyệt và hạn.');
    if (!/412|26 tỷ|trả lại|định nghĩa/.test(text)) notes.push('Email chưa giải thích vì sao các con số khác nhau.');
    if (p.plan.channels.includes('usebiggest')) notes.push('Dùng 455 tỷ làm báo cáo lãnh đạo sai bản chất doanh thu.');
    if (p.plan.channels.includes('tooltfirst')) notes.push('Mua công cụ trước khi có định nghĩa dễ lãng phí 2 tỷ.');
    if (p.plan.kpis.every(k => ['tables', 'dashboards'].includes(k))) notes.push('Số bảng và số dashboard không đo được dữ liệu có thống nhất không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đối chiếu 3 con số doanh thu (412, 438, 455 tỷ) của 3 phòng, giải thích toàn bộ chênh lệch; đề xuất từ điển dữ liệu có chủ sở hữu, xử lý 18% bản ghi trùng và thu hồi quyền xuất dữ liệu khách hàng của 32 người (dự án mô phỏng VAOVIEC.).'
};
