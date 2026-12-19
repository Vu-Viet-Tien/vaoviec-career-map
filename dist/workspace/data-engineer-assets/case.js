// MISSION_052 · Data Engineer tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Hệ thống, đường ống dữ liệu và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_052',
  role: 'Data Engineer',
  roleVi: 'Kỹ sư dữ liệu',
  company: 'NOVA Commerce',
  manager: 'Anh Hưng · Trưởng nhóm Nền tảng dữ liệu',
  managerShort: 'anh Hưng',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'dag',
    slug: 'data-engineer',
    storageKey: 'vaoviec-workspace-mission-052-v1',
    caseName: 'NOVA Commerce · Báo cáo doanh thu buổi sáng liên tục trễ và sai số',
    topic: 'kỹ thuật dữ liệu',
    tabs: { brief: 'Yêu cầu từ anh Hưng', data: 'Nhật ký chạy, sự cố & chi phí', evp: 'Nhận định', post: 'Email người dùng báo cáo', plan: 'Cải tiến & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc nhật ký chạy đường ống dữ liệu, danh sách sự cố và chi phí. Kỹ sư dữ liệu tốt tìm nguyên nhân gốc, làm cho dữ liệu đúng và đúng giờ, rồi báo người dùng rõ ràng.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất về báo cáo buổi sáng và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Bước nạp đơn hàng chiếm 3 giờ 10 phút vì nạp lại toàn bộ 40 triệu dòng mỗi đêm…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Nền tảng dữ liệu, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi chị Trâm, Trưởng nhóm Phân tích kinh doanh (người dùng chính của báo cáo). Câu đầu nêu nguyên nhân và khi nào báo cáo ổn định.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Báo cáo doanh thu sẽ có trước 7:00 từ thứ Hai; đã tìm ra nguyên nhân số sai ngày 9/12', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Nguyên nhân, đã sửa gì, sẽ sửa gì, khi nào xong, cách nhận cảnh báo, việc cần người dùng…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Cải tiến', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 cải tiến cho đường ống dữ liệu và đúng 2 chỉ số theo dõi.', channelLegend: 'Cải tiến', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 95% ngày báo cáo sẵn sàng trước 7:00', error: 'Chọn ít nhất 1 cải tiến và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Mỗi sáng, ban giám đốc họp lúc 8:00 dựa trên báo cáo doanh thu ngày hôm trước.',
    'Đường ống dữ liệu chạy từ 0:30, lấy dữ liệu đơn hàng, thanh toán, hoàn tiền vào kho dữ liệu rồi tính báo cáo.',
    'Bạn là kỹ sư dữ liệu mới. Anh Hưng giao bạn xử lý tình trạng báo cáo trễ và sai.'
  ],
  roleIntro: [
    'Kỹ sư dữ liệu xây dựng và vận hành đường ống đưa dữ liệu từ các hệ thống vào kho dữ liệu: lấy dữ liệu, làm sạch, biến đổi, kiểm tra chất lượng, giám sát và tối ưu chi phí.',
    'Khi báo cáo chậm, phản xạ phổ biến là mua máy mạnh hơn. Nghề này đo xem thời gian và lỗi nằm ở bước nào, rồi sửa đúng chỗ.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho người dùng báo cáo, chọn cải tiến và 2 chỉ số, rồi trả lời anh Hưng.'
  ],
  brief: {
    from: 'Anh Hưng',
    subject: 'Báo cáo buổi sáng',
    body: [
      'Chào em,',
      'Tháng này báo cáo doanh thu trễ quá 8:00 nhiều lần, và ngày 9/12 có số sai. Em giúp anh: (1) chọn 3 nhận định, có số; (2) viết email cho chị Trâm; (3) chọn cải tiến và 2 chỉ số.',
      'Lưu ý: có bạn muốn "tăng gấp 4 cấu hình máy chủ cho nhanh". Có bạn khác muốn "chạy lại toàn bộ dữ liệu 3 năm cho chắc".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'runs',
      title: 'Nhật ký chạy 20 ngày gần nhất',
      meta: 'Bắt đầu 0:30; cần xong trước 7:00',
      head: ['Bước', 'Thời gian trung bình', 'Ghi chú'],
      rows: [
        ['Nạp đơn hàng', '3 giờ 10 phút', 'Nạp lại toàn bộ 40 triệu dòng mỗi đêm'],
        ['Nạp thanh toán, hoàn tiền', '40 phút', 'Chỉ nạp dữ liệu mới'],
        ['Tính bảng báo cáo', '1 giờ 50 phút', 'Chờ bước nạp đơn hàng xong mới chạy'],
        ['Tổng', '5 giờ 40 phút', 'Trễ sau 7:00: 7/20 ngày; sau 8:00: 4/20 ngày']
      ]
    },
    {
      id: 'incident',
      title: 'Sự cố số sai ngày 9/12',
      meta: 'Điều tra ban đầu',
      facts: [
        'Hệ thống thanh toán đổi tên cột "amount" thành "amount_vnd" ngày 8/12 mà không báo trước.',
        'Đường ống không lỗi, nạp giá trị trống; doanh thu ngày 8/12 trên báo cáo thấp hơn thực tế 38%.',
        'Không có bước kiểm tra tự động nào phát hiện; chị Trâm phát hiện khi họp lúc 8:15.'
      ]
    },
    {
      id: 'data',
      title: 'Dữ liệu đơn hàng',
      meta: 'Phân tích của bạn',
      facts: [
        'Mỗi đêm chỉ khoảng 120.000 đơn mới hoặc thay đổi trên tổng 40 triệu dòng (0,3%).',
        'Bảng đơn hàng có cột "updated_at" đáng tin cậy.',
        'Nạp tăng dần (chỉ dữ liệu mới/thay đổi) ước tính rút bước nạp đơn hàng còn khoảng 15 phút.'
      ]
    },
    {
      id: 'cost',
      title: 'Chi phí và phương án',
      meta: 'Bảng giá nền tảng',
      facts: [
        'Máy chủ hiện tại 18 triệu/tháng. Gấp 4 cấu hình: 72 triệu/tháng; thử nghiệm nhanh cho thấy bước nạp đơn hàng chỉ giảm còn khoảng 2 giờ vì bị giới hạn tốc độ đọc từ hệ thống nguồn.',
        'Chạy lại 3 năm dữ liệu: khoảng 30 giờ, khoá hệ thống nguồn trong lúc chạy.',
        'Thêm kiểm tra chất lượng (số dòng, tổng tiền so với hệ thống nguồn, cột trống): khoảng 3 ngày công.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi người dùng báo cáo', 'Không gửi'],
      quotes: [
        { id: 'postmortem', name: 'Báo cáo sự cố 9/12: nguyên nhân, ảnh hưởng, đã sửa và việc tiếp theo', role: 'Tài liệu cho người dùng', text: 'Không có thông tin truy cập.', consent: true },
        { id: 'creds', name: 'File cấu hình đường ống kèm mật khẩu kết nối cơ sở dữ liệu', role: 'Thông tin bảo mật', text: 'Không bao giờ gửi qua email.', consent: false }
      ],
      note: 'Mật khẩu và chuỗi kết nối chỉ lưu trong kho bí mật của hệ thống.'
    }
  ],
  pillars: [
    { id: 'fullload', label: 'Bước nạp đơn hàng chậm vì nạp lại toàn bộ dữ liệu mỗi đêm', meta: '3 giờ 10 phút cho 40 triệu dòng, chỉ 0,3% thay đổi' },
    { id: 'incremental', label: 'Nạp tăng dần rút thời gian chạy đủ để kịp 7:00', meta: 'Nạp đơn hàng còn ~15 phút; tổng ~2 giờ 45 phút' },
    { id: 'quality', label: 'Thiếu kiểm tra chất lượng nên số sai không bị phát hiện', meta: 'Cột đổi tên, doanh thu thấp 38%, phát hiện lúc 8:15' },
    { id: 'contract', label: 'Hệ thống nguồn đổi cấu trúc dữ liệu không báo trước', meta: 'Cột "amount" → "amount_vnd" ngày 8/12' },
    { id: 'bigger', label: 'Tăng gấp 4 cấu hình máy chủ cho nhanh', meta: '72 triệu/tháng' },
    { id: 'rerun3y', label: 'Chạy lại toàn bộ 3 năm dữ liệu cho chắc', meta: 'An toàn tuyệt đối' },
    { id: 'blameuser', label: 'Do người dùng xem báo cáo quá sớm', meta: 'Chờ đến 9:00' },
    { id: 'manual', label: 'Mỗi sáng một người kiểm tra số bằng tay', meta: 'Nhanh, không cần sửa hệ thống' }
  ],
  postChannels: [
    ['tram', 'Chị Trâm · Trưởng nhóm Phân tích kinh doanh, đồng gửi anh Hưng'],
    ['board', 'Toàn ban giám đốc, kèm chi tiết kỹ thuật'],
    ['payteam', 'Nhóm hệ thống thanh toán, trách lỗi đổi tên cột'],
    ['allstaff', 'Toàn công ty']
  ],
  planChannels: [
    ['incr', 'Chuyển bước nạp đơn hàng sang nạp tăng dần theo updated_at, kiểm tra đối chiếu tuần đầu'],
    ['dq', 'Thêm kiểm tra chất lượng: số dòng, tổng tiền so với nguồn, cột trống; lỗi thì dừng và cảnh báo trước 6:00'],
    ['schema', 'Thống nhất với nhóm thanh toán: báo trước 7 ngày khi đổi cấu trúc; cảnh báo tự động khi cột thay đổi'],
    ['scaleup', 'Tăng gấp 4 cấu hình máy chủ'],
    ['fullrerun', 'Chạy lại toàn bộ 3 năm dữ liệu mỗi tuần']
  ],
  kpis: [
    ['ontime', 'Tỷ lệ ngày báo cáo sẵn sàng trước 7:00'],
    ['dqfail', 'Số lỗi dữ liệu bị phát hiện trước người dùng'],
    ['cost', 'Chi phí nền tảng mỗi tháng'],
    ['jobs', 'Số tác vụ trong đường ống'],
    ['lines', 'Số dòng code đã viết']
  ],
  event: {
    id: 'E52-sua-tay',
    at: '15:20',
    from: 'Anh Hưng',
    subject: 'Đề nghị từ chị Trâm',
    body: [
      'Em ơi, chị Trâm hỏi: "Ngày 8/12 sai 38%, em sửa thẳng con số trên bảng báo cáo cho kịp họp mai được không?"',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Trâm thế nào?',
    hint: 'Gợi ý: không sửa tay trên bảng kết quả, nạp lại đúng ngày 8/12 từ nguồn với cột mới, đối chiếu tổng với hệ thống thanh toán, báo thời gian xong.',
    min: 60
  },
  handoff: {
    subject: 'Xử lý báo cáo buổi sáng',
    question: 'Vì sao báo cáo trễ và sai, mình sửa thế nào? Em trả lời thế nào với đề xuất tăng gấp 4 máy chủ và chạy lại 3 năm dữ liệu?',
    hint: 'Nêu bước chậm và lý do, nguyên nhân số sai, cải tiến, chi phí, chỉ số.'
  },
  stages: [['research', 'Tìm nguyên nhân'], ['create', 'Nhận định & email'], ['handoff', 'Cải tiến & bàn giao']],
  assistant: {
    research: {
      title: 'Tìm nguyên nhân',
      guided: [
        'Đọc nhật ký: bước nào chiếm nhiều thời gian nhất và vì sao.',
        'Điều tra sự cố: dữ liệu sai từ đâu, vì sao không ai phát hiện sớm.',
        'So chi phí và hiệu quả của từng phương án.'
      ],
      sample: 'Ghi chú mẫu — Tổng 5 giờ 40 phút; nạp đơn hàng 3 giờ 10 phút (nạp lại 40 triệu dòng, chỉ 0,3% thay đổi). Trễ sau 7:00: 7/20 ngày, sau 8:00: 4/20. Nạp tăng dần: ~15 phút → tổng ~2 giờ 45 phút. Sự cố 9/12: cột amount đổi tên, nạp giá trị trống, doanh thu thấp 38%, không có kiểm tra. Máy gấp 4: 72 triệu/tháng, chỉ còn ~2 giờ cho bước nạp. Chạy lại 3 năm: 30 giờ, khoá nguồn. Kiểm tra chất lượng: 3 ngày công.',
      self: [
        'Thời gian nằm ở bước nào?',
        'Vì sao số sai không bị phát hiện?',
        'Phương án nào sửa đúng nguyên nhân?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "nạp lại 40 triệu dòng mỗi đêm khi chỉ 0,3% thay đổi".',
        'Máy mạnh hơn bị giới hạn tốc độ đọc từ nguồn, tốn gấp 4 mà chưa kịp giờ.',
        'Kiểm tra tay mỗi sáng dễ sót và không bền.'
      ],
      sample: 'Ví dụ cho nhận định "thiếu kiểm tra chất lượng" — Số liệu: ngày 8/12 cột amount đổi tên, đường ống nạp giá trị trống, doanh thu báo cáo thấp hơn thực tế 38%; không có kiểm tra tự động, chị Trâm phát hiện trong cuộc họp lúc 8:15.',
      self: [
        'Nhận định có số không?',
        'Nó chỉ ra nguyên nhân gốc chưa?',
        'Nó có giúp chọn cách sửa không?'
      ]
    },
    post: {
      title: 'Viết email người dùng báo cáo',
      guided: [
        'Gửi chị Trâm, đồng gửi anh Hưng. Câu đầu: nguyên nhân và khi nào ổn định.',
        'Nêu ngắn gọn, dễ hiểu: đã sửa gì, sẽ sửa gì, ngày nào, chị sẽ nhận cảnh báo thế nào.',
        'Chỉ đính kèm báo cáo sự cố. Không gửi file cấu hình có mật khẩu.'
      ],
      sample: 'Tiêu đề: Báo cáo doanh thu sẽ có trước 7:00 từ thứ Hai; số ngày 8/12 đã được sửa. Nội dung: Chào chị Trâm, báo cáo trễ vì mỗi đêm hệ thống nạp lại toàn bộ 40 triệu đơn hàng, mất hơn 3 giờ. Từ thứ Hai, bên em chỉ nạp đơn mới và đơn thay đổi, dự kiến báo cáo xong khoảng 3:15. Số ngày 8/12 thấp 38% vì hệ thống thanh toán đổi tên một cột; em đã nạp lại ngày này và đối chiếu tổng tiền khớp với hệ thống thanh toán. Tuần sau bên em thêm kiểm tra tự động: nếu số lệch, chị sẽ nhận cảnh báo trước 6:00 thay vì thấy số sai trong cuộc họp. Em gửi kèm báo cáo sự cố.',
      self: [
        'Chị Trâm đọc câu đầu có biết khi nào ổn không?',
        'Email có dễ hiểu với người không làm kỹ thuật không?',
        'Tệp đính kèm có thông tin bảo mật không?'
      ]
    },
    plan: {
      title: 'Cải tiến và chỉ số',
      guided: [
        'Cải tiến tốt sửa nguyên nhân gốc: nạp tăng dần, kiểm tra chất lượng, thoả thuận thay đổi cấu trúc dữ liệu.',
        'Máy gấp 4 tốn kém mà không sửa nguyên nhân; chạy lại 3 năm khoá hệ thống nguồn.',
        'Chỉ số tốt đo điều người dùng cần: đúng giờ, lỗi được phát hiện trước, chi phí.'
      ],
      sample: 'Cải tiến: nạp tăng dần, đối chiếu tuần đầu; kiểm tra chất lượng, dừng và cảnh báo trước 6:00; thoả thuận báo trước 7 ngày khi đổi cấu trúc. Chỉ số: tỷ lệ ngày sẵn sàng trước 7:00 (≥ 95%) và số lỗi dữ liệu phát hiện trước người dùng.',
      self: [
        'Cải tiến có sửa nguyên nhân gốc không?',
        'Chi phí có hợp lý không?',
        'Chỉ số có đo điều người dùng quan tâm không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Hưng',
      guided: [
        'Trả lời thẳng: vì sao trễ, vì sao sai, sửa thế nào.',
        'Trả lời đề xuất máy gấp 4 và chạy lại 3 năm bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Báo cáo trễ vì bước nạp đơn hàng nạp lại 40 triệu dòng mỗi đêm (3 giờ 10 phút) trong khi chỉ 0,3% thay đổi; chuyển sang nạp tăng dần còn khoảng 15 phút, tổng chạy khoảng 2 giờ 45 phút, xong trước 7:00. Số sai ngày 8/12 do hệ thống thanh toán đổi tên cột và không có kiểm tra chất lượng; em thêm kiểm tra số dòng, tổng tiền, cột trống (3 ngày công) và đề nghị nhóm thanh toán báo trước khi đổi cấu trúc. Máy gấp 4 tốn 72 triệu/tháng mà bước nạp vẫn mất khoảng 2 giờ vì giới hạn đọc từ nguồn. Chạy lại 3 năm mất 30 giờ và khoá nguồn, chỉ cần nạp lại ngày 8/12. Em theo dõi tỷ lệ đúng giờ và số lỗi phát hiện trước người dùng.',
      self: [
        'Bạn có chỉ ra bước chậm và lý do không?',
        'Có so chi phí các phương án không?',
        'Có cách ngăn sự cố lặp lại không?'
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
        'Nếu là chị Trâm, bạn có tin báo cáo hơn sau email này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('bigger')) notes.push('Máy gấp 4 tốn 72 triệu/tháng mà bước nạp vẫn ~2 giờ vì giới hạn đọc từ nguồn.');
    if (has('rerun3y')) notes.push('Chạy lại 3 năm mất 30 giờ và khoá hệ thống nguồn; chỉ cần nạp lại ngày bị lỗi.');
    if (has('blameuser')) notes.push('Ban giám đốc họp 8:00; báo cáo cần sẵn sàng trước 7:00.');
    if (has('manual')) notes.push('Kiểm tra tay dễ sót; cần kiểm tra chất lượng tự động.');
    if (!has('fullload')) notes.push('Kiểm tra lại nhật ký: nạp đơn hàng 3 giờ 10 phút vì nạp lại toàn bộ 40 triệu dòng.');
    if (p.post.channel === 'board') notes.push('Người dùng chính là chị Trâm; chi tiết kỹ thuật không cần gửi ban giám đốc.');
    if (p.post.channel === 'payteam') notes.push('Email cần báo người dùng báo cáo; với nhóm thanh toán nên thống nhất quy trình, không trách lỗi.');
    if (p.post.channel === 'allstaff') notes.push('Thông tin sự cố gửi đúng người dùng báo cáo.');
    if (p.post.quote === 'creds') notes.push('Mật khẩu kết nối không bao giờ gửi qua email.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/7:00|7 giờ|trước 7|thứ hai/.test(text)) notes.push('Email chưa nêu khi nào báo cáo đúng giờ.');
    if (!/kiểm tra|cảnh báo/.test(text)) notes.push('Email chưa nêu cách phát hiện số sai sớm.');
    if (p.plan.channels.includes('scaleup')) notes.push('Tăng máy không sửa nguyên nhân là nạp lại toàn bộ.');
    if (p.plan.channels.includes('fullrerun')) notes.push('Chạy lại 3 năm mỗi tuần khoá nguồn 30 giờ.');
    if (p.plan.kpis.every(k => ['jobs', 'lines'].includes(k))) notes.push('Số tác vụ và số dòng code không cho biết báo cáo có đúng và đúng giờ.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Xử lý đường ống dữ liệu báo cáo buổi sáng trễ và sai: tìm bước nạp lại toàn bộ 40 triệu dòng, đề xuất nạp tăng dần rút từ hơn 3 giờ xuống ~15 phút, thêm kiểm tra chất lượng dữ liệu thay vì tăng gấp 4 máy chủ (dự án mô phỏng VAOVIEC.).'
};
