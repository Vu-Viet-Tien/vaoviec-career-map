// MISSION_019 · BI Analyst (Phân tích và báo cáo BI) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Dashboard, số liệu và mọi người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_019',
  role: 'BI Analyst',
  roleVi: 'Chuyên viên Phân tích và báo cáo BI',
  company: 'NOVA Commerce',
  manager: 'Chị Linh · Trưởng nhóm Dữ liệu',
  managerShort: 'chị Linh',
  deadline: '11:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'datalab',
    slug: 'business-intelligence-analyst',
    storageKey: 'vaoviec-workspace-mission-019-v1',
    caseName: 'NOVA Commerce · Kiểm tra con số “doanh thu tăng 18%” trên dashboard',
    topic: 'báo cáo BI',
    tabs: { brief: 'Yêu cầu từ chị Linh', data: 'Dashboard & kiểm tra dữ liệu', evp: 'Phát hiện', post: 'Email báo cáo', plan: 'Sửa lỗi & theo dõi', handoff: 'Bàn giao' },
    dataLead: 'Đọc dashboard doanh thu theo ngày, nhật ký nạp dữ liệu, kết quả kiểm tra và định nghĩa chỉ số. Con số đẹp cần được kiểm tra trước khi đưa lên họp.',
    pick: { count: 3, summary: 'Phát hiện', lead: 'Chọn đúng 3 phát hiện quan trọng nhất và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Dữ liệu ngày 12/12 nạp 2 lần, 412 dòng trùng, khoảng 80 triệu…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Dữ liệu, NOVA Commerce', quoteSource: 'files', lead: 'Viết email báo cáo số doanh thu tuần 50 đã kiểm tra. Câu đầu nêu con số đúng.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Doanh thu tuần 50 đã kiểm tra: +7%, không phải +18%', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Số đúng, số trên dashboard, từng lỗi và mức ảnh hưởng, việc đang sửa…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc sửa', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc sửa và đúng 2 chỉ số theo dõi chất lượng báo cáo.', channelLegend: 'Việc sửa', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: lệch so với số Kế toán đối soát ≤ 1% mỗi tuần', error: 'Chọn ít nhất 1 việc sửa và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Ban giám đốc xem dashboard doanh thu mỗi sáng thứ Hai.',
    'Dashboard đang báo doanh thu tuần 50 (9–15/12) là 2,36 tỷ, tăng 18% so với tuần 49 (2,00 tỷ). Giám đốc muốn đưa con số này vào họp lúc 11:00.',
    'Bạn là chuyên viên BI mới. Chị Linh giao bạn kiểm tra con số trước khi gửi.'
  ],
  roleIntro: [
    'Chuyên viên Phân tích và báo cáo BI xây dashboard, viết truy vấn, đối chiếu số liệu giữa các nguồn, giải thích biến động và giúp quản lý ra quyết định từ dữ liệu.',
    'Một con số sai trên dashboard có thể dẫn tới quyết định sai về ngân sách và kế hoạch. Báo số đúng, kể cả khi số đó kém đẹp hơn, là trách nhiệm chính của nghề.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email báo cáo, chọn việc sửa và 2 chỉ số, rồi trả lời chị Linh.'
  ],
  brief: {
    from: 'Chị Linh',
    subject: 'Kiểm tra số doanh thu tuần 50 trước họp 11:00',
    body: [
      'Chào em,',
      'Dashboard báo tuần 50 tăng 18%, nhưng chị thấy hơi lạ. Em giúp chị: (1) kiểm tra và chọn 3 phát hiện, có số; (2) viết email báo cáo số đã kiểm tra; (3) chọn việc sửa và 2 chỉ số theo dõi.',
      'Lưu ý: anh Quân bên Marketing đã thấy số 18% và muốn đề xuất tăng ngân sách quảng cáo. Anh ấy bảo "số trên dashboard thì cứ báo thế, sửa sau cũng được".',
      'Chị cần trước 11:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'dashboard',
      title: 'Dashboard doanh thu tuần 50 theo ngày',
      meta: 'Đơn vị: triệu đồng · tổng 2.360 triệu',
      head: ['Ngày', 'Doanh thu trên dashboard', 'Số đơn', 'Ghi chú'],
      rows: [
        ['9/12', '300', '1.020', ''],
        ['10/12', '320', '1.090', 'Hệ thống đơn thêm trạng thái “Hủy bởi khách”'],
        ['11/12', '310', '1.050', ''],
        ['12/12', '560', '1.980', 'Sale 12.12'],
        ['13/12', '300', '1.010', ''],
        ['14/12', '290', '990', ''],
        ['15/12', '280', '960', '']
      ]
    },
    {
      id: 'log',
      title: 'Nhật ký nạp dữ liệu & kết quả kiểm tra',
      meta: 'Từ hệ thống dữ liệu',
      facts: [
        'Ngày 12/12, tác vụ nạp dữ liệu chạy 2 lần do lỗi hẹn giờ: 412 dòng đơn bị trùng mã, tổng khoảng 80 triệu.',
        'Từ 10/12, trạng thái mới “Hủy bởi khách” không nằm trong danh sách loại trừ của bộ lọc. Đơn ở trạng thái này trong tuần 50: khoảng 140 triệu.',
        'Tuần 49 không có dòng trùng và không có trạng thái mới; tuần 49 khớp số Kế toán đối soát.',
        'Lượt truy cập website tuần 50 tăng 22%, chủ yếu ngày 12/12.'
      ]
    },
    {
      id: 'definition',
      title: 'Định nghĩa chỉ số “Doanh thu thuần” và đối soát',
      meta: 'Từ từ điển dữ liệu và Kế toán',
      facts: [
        'Doanh thu thuần = tổng giá trị đơn không bị hủy, mỗi mã đơn tính một lần.',
        'Số Kế toán đối soát sơ bộ tuần 50: khoảng 2,15 tỷ (lệch nhỏ do thời điểm ghi nhận phí vận chuyển).',
        'Bốn tuần trước tuần 50, doanh thu dao động 1,95–2,02 tỷ; tuần 49 (2,00 tỷ) là bình thường.'
      ]
    },
    {
      id: 'calc',
      title: 'Tính lại nhanh',
      meta: 'Ghi chú của bạn khi kiểm tra',
      facts: [
        'Tuần 50 sau khi bỏ đơn hủy và dòng trùng: 2.360 − 140 − 80 = 2.140 triệu.',
        'So với tuần 49 (2.000 triệu): tăng khoảng 7%, không phải 18%.',
        'Ngày 12/12 sau khi bỏ dòng trùng vẫn cao hơn ngày thường khoảng 150–180 triệu: phần lớn mức tăng đến từ một ngày sale.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi', 'Không gửi rộng'],
      quotes: [
        { id: 'recon', name: 'Bảng đối chiếu: dashboard, số đã sửa, số Kế toán theo ngày', role: 'Số tổng hợp, không có thông tin khách', text: 'Từng ngày, từng lỗi và mức ảnh hưởng.', consent: true },
        { id: 'raw', name: 'File xuất toàn bộ đơn tuần 50 kèm tên, số điện thoại khách', role: 'Dữ liệu chi tiết có thông tin cá nhân', text: '7.100 dòng đơn hàng.', consent: false }
      ],
      note: 'File xuất đơn có tên và số điện thoại khách. Không gửi qua email cho người không cần dữ liệu chi tiết.'
    }
  ],
  pillars: [
    { id: 'cancel', label: 'Đơn “Hủy bởi khách” bị tính vào doanh thu từ 10/12', meta: 'Khoảng 140 triệu' },
    { id: 'dup', label: 'Dữ liệu ngày 12/12 nạp 2 lần tạo dòng trùng', meta: '412 dòng, khoảng 80 triệu' },
    { id: 'real', label: 'Tăng trưởng thật khoảng 7%, chủ yếu từ ngày sale 12/12', meta: '2,14 tỷ so với 2,00 tỷ; khớp Kế toán 2,15 tỷ' },
    { id: 'traffic', label: 'Lượt truy cập tăng 22% chứng minh doanh thu +18% là đúng', meta: 'Truy cập website' },
    { id: 'week49', label: 'Tuần 49 thấp bất thường nên so sánh bị phóng đại', meta: 'Tuần 49: 2,00 tỷ' },
    { id: 'budget', label: 'Doanh thu tăng 18% nên tăng ngân sách quảng cáo', meta: 'Đề xuất của anh Quân' },
    { id: 'orders', label: 'Số đơn tăng nên không cần kiểm tra doanh thu', meta: 'Số đơn' },
    { id: 'chart', label: 'Biểu đồ dùng sai màu làm người xem hiểu nhầm', meta: 'Trình bày' }
  ],
  postChannels: [
    ['linh', 'Chị Linh · Trưởng nhóm Dữ liệu (người duyệt số trước họp)'],
    ['all', 'Nhóm chat toàn công ty'],
    ['quan', 'Anh Quân · Marketing, kèm file xuất đơn'],
    ['none', 'Chưa gửi, sửa dashboard xong tuần sau báo']
  ],
  planChannels: [
    ['filter', 'Thêm “Hủy bởi khách” vào bộ lọc loại trừ và tính lại từ 10/12'],
    ['dedupe', 'Loại dòng trùng theo mã đơn, thêm cảnh báo khi tác vụ nạp chạy 2 lần'],
    ['note', 'Ghi chú trên dashboard: số tuần 50 đã sửa, ngày 12/12 là ngày sale'],
    ['keep', 'Giữ số 18% vì Giám đốc đã thấy, sửa âm thầm tuần sau'],
    ['rebuild', 'Xoá dashboard và làm lại từ đầu trong tuần này']
  ],
  kpis: [
    ['recon', 'Mức lệch giữa dashboard và số Kế toán đối soát mỗi tuần'],
    ['incidents', 'Số lần phải sửa số sau khi đã công bố'],
    ['freshness', 'Tỷ lệ ngày dữ liệu nạp đúng hạn, không trùng'],
    ['views', 'Số lượt xem dashboard'],
    ['charts', 'Số biểu đồ trên dashboard']
  ],
  event: {
    id: 'E19-giam-doc-hoi',
    at: '10:20',
    from: 'Chị Linh',
    subject: 'Giám đốc hỏi số ngay',
    body: [
      'Em ơi, Giám đốc nhắn hỏi số tuần 50 ngay bây giờ để đưa vào slide, trong khi bộ lọc trên dashboard chưa kịp sửa xong.',
      'Em đề xuất mình trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời Giám đốc thế nào?',
    hint: 'Gợi ý: đưa số nào, nói rõ số đó đã kiểm tra ra sao, dashboard đang hiển thị gì, khi nào sửa xong.',
    min: 60
  },
  handoff: {
    subject: 'Số doanh thu tuần 50 đã kiểm tra',
    question: 'Tuần 50 thật sự tăng bao nhiêu, vì sao dashboard báo 18%? Em trả lời thế nào với đề xuất tăng ngân sách của anh Quân?',
    hint: 'Nêu số đúng và cách tính, từng lỗi và mức ảnh hưởng, phần tăng đến từ đâu, việc sửa và chỉ số theo dõi.'
  },
  stages: [['research', 'Kiểm tra số liệu'], ['create', 'Phát hiện & email'], ['handoff', 'Sửa lỗi & bàn giao']],
  assistant: {
    research: {
      title: 'Kiểm tra số liệu',
      guided: [
        'Bắt đầu từ ngày bất thường: ngày nào lệch nhiều nhất, có thay đổi gì trong hệ thống hay nhật ký nạp dữ liệu không?',
        'So với định nghĩa chỉ số: doanh thu thuần không gồm đơn hủy và mỗi mã đơn tính một lần.',
        'Đối chiếu với một nguồn độc lập, ví dụ số Kế toán.'
      ],
      sample: 'Ghi chú mẫu — Dashboard 2.360 triệu. Từ 10/12 đơn “Hủy bởi khách” chưa bị loại: ~140 triệu. 12/12 nạp 2 lần: 412 dòng trùng, ~80 triệu. Số đúng ~2.140 triệu, +7% so với 2.000; Kế toán ~2,15 tỷ. Tuần 49 bình thường (4 tuần 1,95–2,02 tỷ). Phần tăng chủ yếu ngày 12/12.',
      self: [
        'Có lỗi nào trong cách lọc hay nạp dữ liệu không?',
        'Số đã sửa có khớp nguồn độc lập không?',
        'Mức tăng đến đều mỗi ngày hay từ một ngày?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và giải thích được chênh lệch, ví dụ "412 dòng trùng ngày 12/12, ~80 triệu".',
        'Truy cập hay số đơn tăng không chứng minh doanh thu đúng: dòng trùng cũng làm số đơn tăng.',
        'Tuần 49 nằm trong khoảng bình thường, nên lỗi không nằm ở mốc so sánh.'
      ],
      sample: 'Ví dụ cho phát hiện "tăng trưởng thật" — Số liệu: 2.360 − 140 − 80 = 2.140 triệu, +7% so với tuần 49 (2.000 triệu), khớp Kế toán ~2,15 tỷ; phần tăng chủ yếu từ ngày sale 12/12.',
      self: [
        'Phát hiện có con số không?',
        'Nó giải thích được chênh lệch giữa 18% và số đúng không?',
        'Bạn có đang dùng một số liệu khác để "chứng minh" số sai không?'
      ]
    },
    post: {
      title: 'Viết email báo cáo',
      guided: [
        'Gửi người duyệt số trước họp. Câu đầu nêu số đúng: khoảng 2,14 tỷ, +7%.',
        'Nêu từng lỗi, mức ảnh hưởng, và việc đang sửa trên dashboard.',
        'Chỉ đính kèm bảng đối chiếu. Không gửi file có tên, số điện thoại khách.'
      ],
      sample: 'Tiêu đề: Doanh thu tuần 50 đã kiểm tra: ~2,14 tỷ, +7% (không phải +18%). Nội dung: Chào chị Linh, số đúng tuần 50 là khoảng 2,14 tỷ, tăng 7% so với tuần 49, khớp số Kế toán sơ bộ 2,15 tỷ. Dashboard đang báo 2,36 tỷ vì 2 lỗi: đơn “Hủy bởi khách” từ 10/12 chưa bị loại (~140 triệu) và dữ liệu 12/12 nạp 2 lần (412 dòng, ~80 triệu). Phần tăng chủ yếu đến từ ngày sale 12/12. Em đang sửa bộ lọc và loại dòng trùng, dự kiến xong trong hôm nay. Em gửi kèm bảng đối chiếu theo ngày.',
      self: [
        'Người đọc câu đầu có biết số đúng không?',
        'Mỗi lỗi có số tiền không?',
        'Tệp đính kèm có lộ thông tin khách không?'
      ]
    },
    plan: {
      title: 'Việc sửa và chỉ số',
      guided: [
        'Sửa đúng gốc lỗi: bộ lọc trạng thái và tác vụ nạp trùng, rồi ghi chú cho người xem.',
        'Giữ số sai hay xoá làm lại cả dashboard đều không giải quyết vấn đề trước họp.',
        'Chỉ số tốt đo độ tin cậy của số: lệch với Kế toán, số lần phải sửa sau khi công bố, dữ liệu nạp đúng.'
      ],
      sample: 'Việc sửa: thêm “Hủy bởi khách” vào bộ lọc loại trừ và tính lại từ 10/12; loại trùng theo mã đơn và cảnh báo khi nạp 2 lần; ghi chú trên dashboard. Chỉ số: lệch so với Kế toán (≤ 1%) và số lần sửa số sau khi công bố (mục tiêu 0).',
      self: [
        'Việc nào ngăn lỗi lặp lại tuần sau?',
        'Người xem dashboard có biết số đã được sửa không?',
        'Chỉ số có đo được độ đúng của số không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Linh',
      guided: [
        'Trả lời thẳng: tăng khoảng 7%, không phải 18%, và vì sao.',
        'Trả lời đề xuất ngân sách bằng số đã kiểm tra.',
        'Nêu việc sửa và cách theo dõi.'
      ],
      sample: 'Tuần 50 tăng khoảng 7% (2,14 tỷ so với 2,00 tỷ), khớp Kế toán 2,15 tỷ. Dashboard báo 18% vì tính cả đơn “Hủy bởi khách” (~140 triệu) và dòng trùng ngày 12/12 (~80 triệu). Phần tăng chủ yếu từ ngày sale 12/12, nên chưa đủ căn cứ để tăng ngân sách quảng cáo theo mức 18%; nếu cần, anh Quân nên xem hiệu quả theo từng kênh trên số đã sửa. Em sửa bộ lọc và loại trùng trong hôm nay, theo dõi lệch với Kế toán và số lần phải sửa sau khi công bố.',
      self: [
        'Bạn có nêu số đúng và cách tính không?',
        'Câu trả lời cho anh Quân có dựa vào số đã kiểm tra không?',
        'Chị Linh có biết khi nào dashboard đúng lại không?'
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
        'Nếu là Giám đốc, bạn có tin con số trong email này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('traffic')) notes.push('Truy cập tăng không chứng minh doanh thu đúng. Lỗi bộ lọc và dòng trùng vẫn làm số doanh thu bị đội lên.');
    if (has('week49')) notes.push('Tuần 49 (2,00 tỷ) nằm trong khoảng bình thường 1,95–2,02 tỷ và khớp Kế toán. Lỗi nằm ở tuần 50.');
    if (has('budget')) notes.push('Mức 18% chưa đúng, nên chưa phải căn cứ tăng ngân sách. Số đã kiểm tra là khoảng +7%.');
    if (has('orders')) notes.push('Số đơn cũng bị đội lên vì 412 dòng trùng. Số đơn tăng không thay cho việc kiểm tra.');
    if (has('chart')) notes.push('Màu biểu đồ không phải nguyên nhân. Hai lỗi dữ liệu làm số tuần 50 cao hơn khoảng 220 triệu.');
    if (!has('cancel') || !has('dup')) notes.push('Kiểm tra lại nguồn lệch: đơn “Hủy bởi khách” (~140 triệu) và dòng trùng ngày 12/12 (~80 triệu).');
    if (p.post.channel === 'all') notes.push('Số chưa được duyệt thì không gửi toàn công ty. Gửi chị Linh để duyệt trước họp.');
    if (p.post.channel === 'quan') notes.push('Gửi Marketing file có thông tin khách là không cần thiết. Gửi người duyệt số trước.');
    if (p.post.channel === 'none') notes.push('Họp lúc 11:00 sẽ dùng số sai nếu bạn không báo. Gửi số đã kiểm tra ngay.');
    if (p.post.quote === 'raw') notes.push('File xuất đơn có tên và số điện thoại khách. Chỉ gửi bảng đối chiếu tổng hợp.');
    const text = `${p.post.title}\n${p.post.body}`;
    if (!/7\s?%|2[.,]14|2\.140|2140/.test(text)) notes.push('Email chưa nêu số đúng (khoảng 2,14 tỷ, +7%).');
    if (p.plan.channels.includes('keep')) notes.push('Giữ số sai khi đã biết là sai làm mất niềm tin vào dashboard. Báo số đúng và ghi chú rõ.');
    if (p.plan.channels.includes('rebuild')) notes.push('Làm lại cả dashboard không kịp họp và không cần thiết. Sửa đúng 2 gốc lỗi.');
    if (p.plan.kpis.every(k => ['views', 'charts'].includes(k))) notes.push('Lượt xem và số biểu đồ không cho biết số có đúng không. Hãy đo lệch với Kế toán hoặc số lần phải sửa.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Kiểm tra dashboard doanh thu tuần, phát hiện lỗi bộ lọc trạng thái hủy và dữ liệu nạp trùng làm số tăng 18% thay vì 7%; đối chiếu với số Kế toán, báo cáo số đúng trước họp và đề xuất sửa gốc lỗi kèm chỉ số độ tin cậy (dự án mô phỏng VAOVIEC.).'
};
