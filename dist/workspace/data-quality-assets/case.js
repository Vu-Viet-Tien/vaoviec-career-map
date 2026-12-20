// MISSION_035 · Data Quality Analyst (Phân tích chất lượng dữ liệu) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Dữ liệu sản phẩm, lỗi và quy định trong case đều là giả lập.
const CASE = {
  id: 'MISSION_035',
  role: 'Data Quality Analyst',
  roleVi: 'Chuyên viên Phân tích chất lượng dữ liệu',
  company: 'NOVA Commerce',
  manager: 'Chị Linh · Trưởng nhóm Dữ liệu',
  managerShort: 'chị Linh',
  deadline: '16:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'dqrules',
    slug: 'data-quality-analysis',
    storageKey: 'vaoviec-workspace-mission-035-v1',
    caseName: 'NOVA Commerce · Kiểm tra dữ liệu sản phẩm trước đợt đồng bộ giá Tết',
    topic: 'chất lượng dữ liệu',
    tabs: { brief: 'Yêu cầu từ chị Linh', data: 'Kết quả kiểm tra & quy định', evp: 'Lỗi ưu tiên', post: 'Email chủ dữ liệu', plan: 'Xử lý & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả chạy quy tắc kiểm tra trên 8.400 sản phẩm, tác động của từng lỗi và quy định về chủ dữ liệu. Lỗi nhiều nhất chưa chắc là lỗi cần xử lý trước.',
    pick: { count: 3, summary: 'Lỗi ưu tiên', lead: 'Chọn đúng 3 lỗi hoặc nhận định cần ưu tiên và ghi số liệu, tác động cho từng lỗi.', placeholder: 'Số liệu: ví dụ “46 sản phẩm giá bán thấp hơn giá vốn sau lần nhập 10/12, lệch dấu thập phân…”', error: 'Chọn đúng 3 lỗi và ghi số liệu tối thiểu {min} ký tự cho mỗi lỗi.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Dữ liệu, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi chủ dữ liệu giá. Câu đầu nêu lỗi gì, bao nhiêu sản phẩm, việc cần làm ngay.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Cần tạm ẩn 46 sản phẩm giá bán thấp hơn giá vốn trước 14:00', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Lỗi, số lượng, nguyên nhân nghi ngờ, tác động, việc cần chủ dữ liệu làm, việc nhóm Dữ liệu làm, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý và đúng 2 chỉ số theo dõi chất lượng dữ liệu.', channelLegend: 'Việc xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 99,5% sản phẩm đạt quy tắc giá trước mỗi lần đồng bộ', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, có 8.400 sản phẩm. Tối nay NOVA đồng bộ bảng giá Tết lên web và 3 sàn thương mại điện tử.',
    'Nhóm Dữ liệu chạy bộ quy tắc kiểm tra trước mỗi lần đồng bộ.',
    'Bạn là chuyên viên chất lượng dữ liệu mới. Chị Linh giao bạn đọc kết quả và xử lý trước giờ đồng bộ.'
  ],
  roleIntro: [
    'Chuyên viên Phân tích chất lượng dữ liệu viết và chạy quy tắc kiểm tra, phát hiện lỗi, đánh giá tác động, phối hợp với chủ dữ liệu để sửa tận gốc và theo dõi chỉ số chất lượng theo thời gian.',
    'Dữ liệu sai đi vào báo cáo, giá bán, phí giao hàng. Nghề này ưu tiên lỗi theo tác động, không theo số lượng, và để đúng người sửa đúng dữ liệu.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 lỗi ưu tiên, viết email cho chủ dữ liệu, chọn việc xử lý và 2 chỉ số, rồi trả lời chị Linh.'
  ],
  brief: {
    from: 'Chị Linh',
    subject: 'Kết quả kiểm tra trước đồng bộ giá Tết',
    body: [
      'Chào em,',
      '20:00 tối nay đồng bộ giá Tết. Em giúp chị: (1) chọn 3 lỗi cần ưu tiên, có số và tác động; (2) viết email cho chủ dữ liệu giá; (3) chọn việc xử lý và 2 chỉ số theo dõi.',
      'Lưu ý: anh Đức bên Kỹ thuật đề xuất "chạy lệnh xoá tự động 312 bản ghi trùng và sửa thẳng giá trên hệ thống cho nhanh". Có bạn muốn tạm tắt quy tắc giá để báo cáo đạt 99%.',
      'Chị cần trước 16:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'results',
      title: 'Kết quả chạy quy tắc kiểm tra',
      meta: '8.400 sản phẩm, chạy lúc 9:00 hôm nay',
      head: ['Quy tắc', 'Số sản phẩm lỗi', 'Tỷ lệ', 'Tác động'],
      rows: [
        ['Giá bán không thấp hơn giá vốn', '46', '0,5%', 'Đã có 38 đơn đặt với giá sai từ 10/12'],
        ['Khối lượng phải có (dùng tính phí giao)', '1.150', '13,7%', 'Phí giao tính 0đ; tháng 11 NOVA bù khoảng 85 triệu'],
        ['Mỗi mã vạch chỉ một bản ghi', '312', '3,7%', 'Tồn kho chia đôi, web báo hết hàng sai'],
        ['Thuộc tính màu phải có', '2.300', '27,4%', 'Chỉ ảnh hưởng bộ lọc màu trên web']
      ]
    },
    {
      id: 'cause',
      title: 'Nguyên nhân nghi ngờ',
      meta: 'Ghi chú điều tra của bạn',
      facts: [
        '46 sản phẩm giá sai đều nằm trong file nhập ngày 10/12; giá bị lệch dấu thập phân, ví dụ 1.290.000đ thành 129.000đ.',
        '312 bản ghi trùng: cùng mã vạch nhưng 2 mã nội bộ; 140 cặp có tồn kho ở cả hai bản ghi và lịch sử đơn hàng riêng.',
        '1.150 sản phẩm thiếu khối lượng chủ yếu là hàng mới nhập từ tháng 9, biểu mẫu nhập không bắt buộc ô khối lượng.'
      ]
    },
    {
      id: 'owners',
      title: 'Quy định chủ dữ liệu',
      meta: 'Quy định quản trị dữ liệu giả lập của NOVA',
      facts: [
        'Giá bán: chủ dữ liệu là Ngành hàng (chị Vân). Khối lượng: Kho. Mã sản phẩm: Ngành hàng phối hợp Kho.',
        'Nhóm Dữ liệu phát hiện, báo cáo, đề xuất quy tắc; không tự sửa dữ liệu nghiệp vụ trên hệ thống thật.',
        'Lỗi giá nghiêm trọng: chủ dữ liệu được quyền tạm ẩn sản phẩm ngay; mọi thay đổi giá có lưu vết.'
      ]
    },
    {
      id: 'sync',
      title: 'Thông tin đợt đồng bộ',
      meta: 'Lịch Kỹ thuật',
      facts: [
        '20:00 hôm nay đồng bộ giá lên web và 3 sàn. Sau đồng bộ, giá sai sẽ xuất hiện ở 4 nơi.',
        'Bộ quy tắc có thể chặn sản phẩm không đạt khỏi đợt đồng bộ, các sản phẩm khác vẫn đi tiếp.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Cần cho chủ dữ liệu giá', 'Không cần gửi'],
      quotes: [
        { id: 'list46', name: 'Danh sách 46 sản phẩm: mã, giá hiện tại, giá vốn, giá trong file trước 10/12', role: 'Bằng chứng lỗi', text: 'Đủ để chị Vân kiểm tra và sửa.', consent: true },
        { id: 'customers', name: 'Thông tin khách của 38 đơn (tên, số điện thoại, địa chỉ)', role: 'Dữ liệu cá nhân', text: 'Không cần để sửa giá.', consent: false }
      ],
      note: 'Sửa giá không cần dữ liệu cá nhân của khách. Việc xử lý 38 đơn do Chăm sóc khách hàng làm theo quy trình riêng.'
    }
  ],
  pillars: [
    { id: 'price', label: '46 sản phẩm giá bán thấp hơn giá vốn', meta: 'Lệch dấu thập phân từ file 10/12; 38 đơn đã đặt; đồng bộ 20:00 sẽ lan ra 4 nơi' },
    { id: 'weight', label: '1.150 sản phẩm thiếu khối lượng làm phí giao 0đ', meta: 'Tháng 11 bù khoảng 85 triệu; biểu mẫu không bắt buộc ô này' },
    { id: 'dupe', label: '312 bản ghi trùng mã vạch, cần gộp có kiểm tra', meta: '140 cặp có tồn kho và lịch sử đơn ở cả hai' },
    { id: 'block', label: 'Chặn sản phẩm không đạt quy tắc giá khỏi đợt đồng bộ', meta: 'Các sản phẩm khác vẫn đi tiếp' },
    { id: 'color', label: 'Thiếu màu là lỗi ưu tiên số 1 vì nhiều nhất', meta: '2.300 sản phẩm' },
    { id: 'autodelete', label: 'Chạy lệnh xoá tự động 312 bản ghi trùng', meta: 'Đề xuất của Kỹ thuật' },
    { id: 'selffix', label: 'Nhóm Dữ liệu tự sửa giá trên hệ thống thật', meta: 'Cho nhanh' },
    { id: 'disable', label: 'Tạm tắt quy tắc giá để báo cáo đạt 99%', meta: 'Cho đẹp số' }
  ],
  postChannels: [
    ['van', 'Chị Vân · Trưởng ngành hàng, chủ dữ liệu giá'],
    ['company', 'Nhóm chat toàn công ty'],
    ['vendor', 'Nhà cung cấp phần mềm quản lý sản phẩm'],
    ['buyers', 'Khách đã đặt 38 đơn']
  ],
  planChannels: [
    ['hidefix', 'Đề nghị chị Vân tạm ẩn 46 sản phẩm và sửa giá trước 20:00; chặn sản phẩm chưa đạt khỏi đồng bộ'],
    ['formrule', 'Bắt buộc ô khối lượng và quy tắc giá ngay trong biểu mẫu nhập; Kho bổ sung 1.150 sản phẩm'],
    ['mergereview', 'Lập danh sách 312 cặp trùng để Ngành hàng và Kho duyệt gộp, giữ tồn kho và lịch sử'],
    ['autodel', 'Chạy lệnh xoá tự động bản ghi trùng'],
    ['ruleoff', 'Tắt quy tắc giá cho đến sau Tết']
  ],
  kpis: [
    ['passrate', 'Tỷ lệ sản phẩm đạt quy tắc giá và khối lượng trước mỗi lần đồng bộ'],
    ['incidents', 'Số sự cố dữ liệu ảnh hưởng tới khách hoặc doanh thu'],
    ['ttf', 'Thời gian từ khi phát hiện tới khi chủ dữ liệu sửa xong'],
    ['rows', 'Số dòng dữ liệu đã quét'],
    ['rules', 'Số quy tắc kiểm tra đã viết']
  ],
  event: {
    id: 'E35-38-don',
    at: '14:30',
    from: 'Chị Linh',
    subject: 'Ngành hàng hỏi về 38 đơn',
    body: [
      'Em ơi, chị Vân đã ẩn 46 sản phẩm. Giờ chị ấy hỏi: "38 đơn đặt với giá sai thì nhóm Dữ liệu huỷ hết giúp chị luôn được không?"',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Vân thế nào?',
    hint: 'Gợi ý: vai trò của nhóm Dữ liệu, ai quyết định xử lý đơn với khách, dữ liệu nào nhóm Dữ liệu có thể cung cấp, cách tránh lặp lại.',
    min: 60
  },
  handoff: {
    subject: 'Kết quả kiểm tra dữ liệu trước đồng bộ giá Tết',
    question: 'Lỗi nào cần xử lý trước 20:00, ai làm gì? Em trả lời thế nào với đề xuất xoá tự động bản ghi trùng và tắt quy tắc giá?',
    hint: 'Nêu thứ tự ưu tiên theo tác động, chủ dữ liệu, việc chặn khỏi đồng bộ, rủi ro của xoá tự động, cách sửa tận gốc và chỉ số.'
  },
  stages: [['research', 'Đọc kết quả kiểm tra'], ['create', 'Lỗi ưu tiên & email'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc kết quả kiểm tra',
      guided: [
        'Với mỗi lỗi, hỏi: ảnh hưởng tới khách, tiền hay chỉ hiển thị? Có lan rộng sau 20:00 không?',
        'Tìm nguyên nhân gốc: lỗi đến từ đâu, có lặp lại không?',
        'Xem ai là chủ dữ liệu và nhóm Dữ liệu được làm gì.'
      ],
      sample: 'Ghi chú mẫu — Giá: 46 (0,5%), lệch dấu thập phân file 10/12, 38 đơn, lan ra 4 nơi lúc 20:00 → ưu tiên 1, chủ dữ liệu chị Vân. Khối lượng: 1.150 (13,7%), phí giao 0đ, bù 85 triệu/tháng, biểu mẫu không bắt buộc → sửa tận gốc. Trùng: 312, 140 cặp có tồn và lịch sử → không xoá tự động. Màu: 2.300 nhưng chỉ ảnh hưởng bộ lọc.',
      self: [
        'Lỗi nào gây thiệt hại tiền ngay?',
        'Lỗi nào sẽ lan rộng sau đồng bộ?',
        'Ai có quyền sửa từng loại dữ liệu?'
      ]
    },
    evp: {
      title: 'Chọn 3 lỗi ưu tiên',
      guided: [
        'Ưu tiên theo tác động, ví dụ "46 sản phẩm giá thấp hơn giá vốn, 38 đơn, đồng bộ lúc 20:00".',
        'Lỗi màu nhiều nhất nhưng tác động nhỏ.',
        'Xoá tự động hay tắt quy tắc che lỗi chứ không sửa lỗi.'
      ],
      sample: 'Ví dụ cho lỗi "khối lượng" — Số liệu: 1.150 sản phẩm (13,7%) thiếu khối lượng nên phí giao tính 0đ, tháng 11 NOVA bù khoảng 85 triệu; nguyên nhân là biểu mẫu nhập không bắt buộc ô khối lượng từ tháng 9.',
      self: [
        'Lỗi có số lượng và tác động không?',
        'Bạn có ưu tiên theo số lượng thay vì tác động không?',
        'Cách xử lý có sửa tận gốc không?'
      ]
    },
    post: {
      title: 'Viết email cho chủ dữ liệu',
      guided: [
        'Gửi chị Vân, chủ dữ liệu giá. Câu đầu: 46 sản phẩm giá thấp hơn giá vốn, cần tạm ẩn và sửa trước 20:00.',
        'Nêu nguyên nhân nghi ngờ, tác động, việc nhóm Dữ liệu sẽ làm (chặn khỏi đồng bộ, kiểm tra lại).',
        'Chỉ đính kèm danh sách 46 sản phẩm. Không gửi dữ liệu cá nhân khách.'
      ],
      sample: 'Tiêu đề: Cần tạm ẩn 46 sản phẩm giá bán thấp hơn giá vốn trước 20:00. Nội dung: Chào chị Vân, kiểm tra sáng nay thấy 46 sản phẩm có giá bán thấp hơn giá vốn, đều từ file nhập 10/12, giá lệch dấu thập phân (ví dụ 1.290.000đ thành 129.000đ); đã có 38 đơn. Nhờ chị tạm ẩn ngay và sửa giá trước 18:00 để kịp đồng bộ 20:00. Nhóm Dữ liệu sẽ chặn các sản phẩm chưa đạt khỏi đợt đồng bộ và kiểm tra lại lúc 18:30. Em gửi kèm danh sách 46 sản phẩm với giá hiện tại, giá vốn và giá trước 10/12.',
      self: [
        'Chị Vân đọc câu đầu có biết phải làm gì ngay không?',
        'Email có nói rõ nhóm Dữ liệu làm gì không?',
        'Tệp đính kèm có dữ liệu cá nhân khách không?'
      ]
    },
    plan: {
      title: 'Việc xử lý và chỉ số',
      guided: [
        'Chặn lỗi nghiêm trọng trước đồng bộ, sửa tận gốc ở biểu mẫu nhập, gộp trùng có người duyệt.',
        'Xoá tự động có thể mất tồn kho và lịch sử đơn của 140 cặp; tắt quy tắc chỉ làm đẹp báo cáo.',
        'Chỉ số tốt đo chất lượng và tác động: tỷ lệ đạt quy tắc, số sự cố ảnh hưởng khách, thời gian sửa.'
      ],
      sample: 'Việc: chị Vân tạm ẩn và sửa 46 sản phẩm, chặn sản phẩm chưa đạt khỏi đồng bộ; bắt buộc ô khối lượng và quy tắc giá trong biểu mẫu, Kho bổ sung 1.150 sản phẩm; danh sách 312 cặp trùng để duyệt gộp. Chỉ số: tỷ lệ đạt quy tắc trước đồng bộ (99,5%) và số sự cố ảnh hưởng khách.',
      self: [
        'Giá sai còn có thể lên 4 nơi lúc 20:00 không?',
        'Lỗi có lặp lại ở lần nhập sau không?',
        'Chỉ số có đo tác động hay chỉ đo khối lượng việc?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Linh',
      guided: [
        'Trả lời thẳng: lỗi nào trước, ai làm gì trước 20:00.',
        'Trả lời đề xuất xoá tự động và tắt quy tắc bằng số liệu và quy định.',
        'Nêu cách sửa tận gốc và chỉ số.'
      ],
      sample: 'Ưu tiên 1 là 46 sản phẩm giá thấp hơn giá vốn: đã có 38 đơn và sẽ lan ra 4 nơi lúc 20:00; chị Vân ẩn và sửa, nhóm mình chặn sản phẩm chưa đạt khỏi đồng bộ. Ưu tiên 2 là 1.150 sản phẩm thiếu khối lượng, mỗi tháng bù khoảng 85 triệu phí giao; sửa tận gốc bằng biểu mẫu bắt buộc. Không xoá tự động 312 bản ghi trùng vì 140 cặp có tồn kho và lịch sử đơn ở cả hai; cần duyệt gộp. Không tắt quy tắc giá vì lỗi vẫn còn, chỉ là không thấy. Em theo dõi tỷ lệ đạt quy tắc trước đồng bộ và số sự cố ảnh hưởng khách.',
      self: [
        'Bạn có nêu thứ tự ưu tiên và lý do không?',
        'Câu trả lời cho Kỹ thuật có dựa vào số liệu không?',
        'Có cách để lỗi không lặp lại không?'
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
        'Nếu là chủ dữ liệu, bạn có biết phải làm gì sau khi đọc email không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('color')) notes.push('Thiếu màu nhiều nhất (2.300) nhưng chỉ ảnh hưởng bộ lọc. Giá sai và khối lượng thiếu gây thiệt hại tiền.');
    if (has('autodelete')) notes.push('140 cặp trùng có tồn kho và lịch sử đơn ở cả hai bản ghi. Xoá tự động có thể làm mất dữ liệu.');
    if (has('selffix')) notes.push('Theo quy định, nhóm Dữ liệu không tự sửa dữ liệu nghiệp vụ; chủ dữ liệu giá là Ngành hàng.');
    if (has('disable')) notes.push('Tắt quy tắc không sửa lỗi, chỉ làm lỗi không hiện trên báo cáo.');
    if (!has('price')) notes.push('Kiểm tra lại lỗi giá: 46 sản phẩm thấp hơn giá vốn, 38 đơn, sẽ lan ra 4 nơi lúc 20:00.');
    if (p.post.channel === 'company') notes.push('Lỗi dữ liệu cần gửi đúng chủ dữ liệu, không gửi nhóm toàn công ty.');
    if (p.post.channel === 'vendor') notes.push('Lỗi đến từ file nhập, cần chủ dữ liệu sửa, không phải nhà cung cấp phần mềm.');
    if (p.post.channel === 'buyers') notes.push('Liên hệ khách do Chăm sóc khách hàng làm theo quy trình. Email này cần gửi chủ dữ liệu giá.');
    if (p.post.quote === 'customers') notes.push('Sửa giá không cần tên, số điện thoại, địa chỉ khách.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/46/.test(text)) notes.push('Email chưa nêu số 46 sản phẩm bị lỗi giá.');
    if (!/20:00|20h|đồng bộ/.test(text)) notes.push('Email chưa nêu hạn trước đợt đồng bộ 20:00.');
    if (p.plan.channels.includes('autodel')) notes.push('Xoá tự động có thể mất tồn kho và lịch sử đơn.');
    if (p.plan.channels.includes('ruleoff')) notes.push('Tắt quy tắc giá cho phép giá sai lên web và sàn.');
    if (p.plan.kpis.every(k => ['rows', 'rules'].includes(k))) notes.push('Số dòng quét và số quy tắc chỉ đo khối lượng việc. Hãy đo tỷ lệ đạt hoặc số sự cố.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích kết quả kiểm tra chất lượng 8.400 bản ghi sản phẩm, ưu tiên lỗi theo tác động (giá thấp hơn giá vốn, thiếu khối lượng làm mất phí giao), phối hợp chủ dữ liệu chặn lỗi trước đồng bộ và đề xuất sửa tận gốc ở biểu mẫu nhập (dự án mô phỏng VAOVIEC.).'
};
