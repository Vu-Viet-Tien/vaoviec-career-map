// MISSION_038 · Sales Operations Executive (Vận hành bán hàng) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Dữ liệu CRM, tỷ lệ chốt và hoa hồng trong case đều là giả lập.
const CASE = {
  id: 'MISSION_038',
  role: 'Sales Operations Executive',
  roleVi: 'Chuyên viên Vận hành bán hàng',
  company: 'NOVA Commerce',
  manager: 'Anh Dũng · Trưởng phòng Kinh doanh doanh nghiệp',
  managerShort: 'anh Dũng',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'quota',
    slug: 'sales-operations',
    storageKey: 'vaoviec-workspace-mission-038-v1',
    caseName: 'NOVA Commerce · Làm sạch pipeline và dự báo doanh số quý 1',
    topic: 'vận hành bán hàng',
    tabs: { brief: 'Yêu cầu từ anh Dũng', data: 'Pipeline, tỷ lệ chốt & hoa hồng', evp: 'Nhận định', post: 'Email đội bán hàng', plan: 'Quy trình & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc pipeline trên CRM, tỷ lệ chốt theo giai đoạn, định nghĩa giai đoạn và cách tính hoa hồng. Dự báo tốt dựa trên dữ liệu sạch và xác suất thật, không cộng dồn mọi cơ hội.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho dự báo và quy trình, ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Pipeline 18 tỷ nhưng theo tỷ lệ chốt chỉ khoảng 6,65 tỷ…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Vận hành bán hàng, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi đội bán hàng doanh nghiệp. Câu đầu nêu việc cần làm và hạn.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Cập nhật 42 cơ hội không có hoạt động trên 60 ngày trước thứ Sáu', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, hạn, định nghĩa giai đoạn, vì sao, hỗ trợ từ Vận hành bán hàng…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong quy trình', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cải thiện quy trình và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc trong quy trình', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: sai lệch dự báo quý dưới 10%, dưới 5% cơ hội quá 60 ngày không hoạt động', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, có mảng bán hàng cho doanh nghiệp (quà Tết, thiết bị văn phòng) với 8 nhân viên kinh doanh.',
    'Thứ Hai tới, anh Dũng trình Ban Giám đốc dự báo doanh số quý 1. Mục tiêu quý 1 là 7 tỷ.',
    'Bạn là chuyên viên vận hành bán hàng mới. Anh Dũng giao bạn chuẩn bị số liệu và rà quy trình.'
  ],
  roleIntro: [
    'Chuyên viên Vận hành bán hàng (Sales Operations) quản lý dữ liệu CRM, định nghĩa quy trình bán hàng, lập báo cáo và dự báo, tính hoa hồng, và giúp đội kinh doanh làm việc hiệu quả hơn.',
    'Pipeline đẹp trên giấy có thể dẫn tới dự báo sai và trả hoa hồng sai. Nghề này giữ dữ liệu sạch, quy tắc rõ, và dự báo dựa trên xác suất thật.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho đội bán hàng, chọn việc cải thiện quy trình và 2 chỉ số, rồi trả lời anh Dũng.'
  ],
  brief: {
    from: 'Anh Dũng',
    subject: 'Dự báo quý 1 và pipeline',
    body: [
      'Chào em,',
      'Thứ Hai anh trình dự báo quý 1. Em giúp anh: (1) chọn 3 nhận định, có số; (2) viết email cho đội bán hàng; (3) chọn việc cải thiện quy trình và 2 chỉ số.',
      'Lưu ý: có bạn đề xuất "báo cả 18 tỷ pipeline cho Ban Giám đốc thấy mình vượt mục tiêu". Tuấn để 4 tỷ ở giai đoạn Chờ ký và muốn giữ nguyên.',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'pipeline',
      title: 'Pipeline quý 1 trên CRM',
      meta: 'Đơn vị: tỷ đồng; tỷ lệ chốt lịch sử 4 quý gần nhất',
      head: ['Giai đoạn', 'Giá trị', 'Tỷ lệ chốt lịch sử', 'Giá trị kỳ vọng'],
      rows: [
        ['Đã báo giá', '7,0', '15%', '1,05'],
        ['Đàm phán', '6,0', '35%', '2,10'],
        ['Chờ ký', '5,0', '70%', '3,50'],
        ['Tổng', '18,0', '', '6,65']
      ]
    },
    {
      id: 'hygiene',
      title: 'Tình trạng dữ liệu',
      meta: 'Kiểm tra CRM sáng nay',
      facts: [
        '42 cơ hội, tổng 6,3 tỷ (35% pipeline) không có hoạt động nào trên 60 ngày; lịch sử cho thấy nhóm này chỉ chốt khoảng 5%.',
        '4 tỷ của Tuấn ở Chờ ký thuộc 2 khách chưa gửi bản nháp hợp đồng.',
        '11 cơ hội thiếu ngày dự kiến chốt.'
      ]
    },
    {
      id: 'stages',
      title: 'Định nghĩa giai đoạn',
      meta: 'Quy trình bán hàng giả lập của NOVA',
      facts: [
        'Đã báo giá: khách đã nhận báo giá chính thức.',
        'Đàm phán: khách phản hồi về giá hoặc điều khoản.',
        'Chờ ký: khách đã gửi bản nháp hợp đồng hoặc đơn đặt hàng chờ phê duyệt.',
        'Cơ hội không có hoạt động trên 60 ngày phải được cập nhật hoặc đóng.'
      ]
    },
    {
      id: 'commission',
      title: 'Hoa hồng quý 4',
      meta: 'Từ bảng tính hoa hồng',
      facts: [
        'Hoa hồng đang tính 3% trên đơn đã ký, kể cả đơn bị huỷ sau đó.',
        'Quý 4 có 420 triệu đơn bị huỷ sau khi ký; NOVA đã trả thừa khoảng 12,6 triệu hoa hồng.',
        'Quy chế hoa hồng ghi tính trên doanh thu đã giao và thu tiền; bảng tính chưa làm đúng quy chế.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi đội bán hàng', 'Không gửi cả đội'],
      quotes: [
        { id: 'stale', name: 'Danh sách 42 cơ hội cần cập nhật, chia theo người phụ trách', role: 'Danh sách việc', text: 'Mỗi người thấy cơ hội của mình và cột cần cập nhật.', consent: true },
        { id: 'payout', name: 'Bảng hoa hồng chi tiết từng nhân viên quý 4', role: 'Thông tin thu nhập cá nhân', text: 'Thu nhập từng người.', consent: false }
      ],
      note: 'Hoa hồng từng người là thông tin thu nhập cá nhân, không gửi cả đội.'
    }
  ],
  pillars: [
    { id: 'weighted', label: 'Dự báo theo tỷ lệ chốt chỉ khoảng 6,65 tỷ, dưới mục tiêu 7 tỷ', meta: '1,05 + 2,10 + 3,50; pipeline thô 18 tỷ' },
    { id: 'stale', label: '35% pipeline không có hoạt động trên 60 ngày', meta: '42 cơ hội, 6,3 tỷ, lịch sử chỉ chốt ~5%' },
    { id: 'stage', label: '4 tỷ của Tuấn chưa đúng định nghĩa Chờ ký', meta: 'Khách chưa gửi bản nháp hợp đồng' },
    { id: 'commission', label: 'Hoa hồng đang tính cả đơn bị huỷ, trái quy chế', meta: '420 triệu đơn huỷ, trả thừa ~12,6 triệu' },
    { id: 'raw18', label: 'Báo cáo 18 tỷ pipeline là dự báo', meta: 'Cho thấy vượt mục tiêu' },
    { id: 'keep', label: 'Giữ 4 tỷ ở Chờ ký vì Tuấn tự tin', meta: 'Ý kiến cá nhân' },
    { id: 'silentdelete', label: 'Tự xoá 42 cơ hội cũ mà không hỏi người phụ trách', meta: 'Cho sạch nhanh' },
    { id: 'clawall', label: 'Trừ ngay hoa hồng thừa vào lương tháng này không báo trước', meta: 'Thu hồi nhanh' }
  ],
  postChannels: [
    ['team', 'Đội 8 nhân viên kinh doanh doanh nghiệp, đồng gửi anh Dũng'],
    ['company', 'Toàn công ty'],
    ['bod', 'Ban Giám đốc'],
    ['tuan', 'Riêng Tuấn']
  ],
  planChannels: [
    ['cleanup', 'Đội bán hàng cập nhật hoặc đóng 42 cơ hội cũ trước thứ Sáu; nhắc tự động khi quá 60 ngày'],
    ['stagegate', 'Bắt buộc đính kèm bản nháp hợp đồng khi chuyển sang Chờ ký; thêm ngày dự kiến chốt'],
    ['commfix', 'Sửa bảng tính hoa hồng theo quy chế từ quý 1; báo anh Dũng phương án xử lý 12,6 triệu'],
    ['report18', 'Báo cáo 18 tỷ là dự báo quý 1'],
    ['deleteall', 'Tự xoá toàn bộ cơ hội cũ trên CRM']
  ],
  kpis: [
    ['fcerr', 'Sai lệch giữa dự báo và doanh số thực tế của quý'],
    ['stalepct', 'Tỷ lệ giá trị pipeline không có hoạt động trên 60 ngày'],
    ['commerr', 'Số khoản hoa hồng tính sai'],
    ['deals', 'Số cơ hội tạo mới trên CRM'],
    ['logins', 'Số lần đăng nhập CRM']
  ],
  event: {
    id: 'E38-tuan-phan-doi',
    at: '15:20',
    from: 'Anh Dũng',
    subject: 'Tuấn phản đối',
    body: [
      'Em ơi, Tuấn nhắn: "2 khách đó chắc chắn ký, chỉ là chưa gửi giấy tờ. Chuyển về Đàm phán thì mình bị đánh giá thấp."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời Tuấn thế nào?',
    hint: 'Gợi ý: định nghĩa giai đoạn áp dụng cho mọi người, giai đoạn ảnh hưởng tới dự báo chứ không phải đánh giá cá nhân, khi nào chuyển lại Chờ ký, có thể ghi chú gì.',
    min: 60
  },
  handoff: {
    subject: 'Dự báo quý 1 và rà quy trình bán hàng',
    question: 'Dự báo quý 1 nên là bao nhiêu, vì sao? Em trả lời thế nào với đề xuất báo 18 tỷ và giữ 4 tỷ của Tuấn ở Chờ ký?',
    hint: 'Nêu dự báo theo tỷ lệ chốt, phần rủi ro từ cơ hội cũ và giai đoạn sai, so với mục tiêu, việc làm sạch dữ liệu, hoa hồng, chỉ số.'
  },
  stages: [['research', 'Đọc pipeline'], ['create', 'Nhận định & email'], ['handoff', 'Quy trình & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc pipeline',
      guided: [
        'Nhân giá trị từng giai đoạn với tỷ lệ chốt lịch sử để có giá trị kỳ vọng.',
        'Kiểm tra dữ liệu: cơ hội cũ, giai đoạn sai định nghĩa, thiếu ngày chốt.',
        'Đối chiếu bảng tính hoa hồng với quy chế.'
      ],
      sample: 'Ghi chú mẫu — 7 × 15% + 6 × 35% + 5 × 70% = 6,65 tỷ, dưới mục tiêu 7 tỷ. 42 cơ hội 6,3 tỷ không hoạt động > 60 ngày, chỉ chốt ~5%. 4 tỷ của Tuấn ở Chờ ký nhưng khách chưa gửi bản nháp; nếu về Đàm phán, kỳ vọng giảm 4 × (70% − 35%) = 1,4 tỷ. Hoa hồng tính cả 420 triệu đơn huỷ, thừa ~12,6 triệu.',
      self: [
        'Dự báo theo xác suất là bao nhiêu?',
        'Phần nào của pipeline đáng ngờ?',
        'Quy chế hoa hồng nói gì?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "pipeline 18 tỷ nhưng kỳ vọng 6,65 tỷ".',
        'Pipeline thô không phải dự báo.',
        'Tự xoá dữ liệu hay trừ lương không báo trước làm mất lòng tin của đội.'
      ],
      sample: 'Ví dụ cho nhận định "cơ hội cũ" — Số liệu: 42 cơ hội, 6,3 tỷ (35% pipeline) không có hoạt động trên 60 ngày; lịch sử nhóm này chỉ chốt khoảng 5%, nên dự báo thực tế có thể còn thấp hơn 6,65 tỷ.',
      self: [
        'Nhận định có số không?',
        'Nó giúp dự báo sát hơn không?',
        'Cách xử lý có công bằng với đội bán hàng không?'
      ]
    },
    post: {
      title: 'Viết email đội bán hàng',
      guided: [
        'Gửi đội 8 người, đồng gửi anh Dũng. Câu đầu: việc cần làm và hạn.',
        'Nêu định nghĩa giai đoạn, vì sao cần làm, Vận hành bán hàng hỗ trợ gì.',
        'Chỉ đính kèm danh sách cơ hội cần cập nhật. Không gửi hoa hồng từng người.'
      ],
      sample: 'Tiêu đề: Cập nhật 42 cơ hội không có hoạt động trên 60 ngày trước thứ Sáu. Nội dung: Chào cả đội, để anh Dũng trình dự báo quý 1 vào thứ Hai, nhờ mọi người cập nhật hoặc đóng 42 cơ hội không có hoạt động trên 60 ngày trước 17:00 thứ Sáu. Mỗi cơ hội cần ngày dự kiến chốt và giai đoạn đúng định nghĩa: Chờ ký là khi khách đã gửi bản nháp hợp đồng hoặc đơn đặt hàng. Danh sách theo từng người em gửi kèm. Ai cần em hỗ trợ cập nhật hàng loạt thì nhắn em.',
      self: [
        'Đội đọc câu đầu có biết làm gì, hạn khi nào không?',
        'Định nghĩa giai đoạn có rõ không?',
        'Tệp đính kèm có lộ thu nhập ai không?'
      ]
    },
    plan: {
      title: 'Quy trình và chỉ số',
      guided: [
        'Làm sạch dữ liệu cùng người phụ trách, đặt điều kiện chuyển giai đoạn, sửa hoa hồng theo quy chế.',
        'Báo 18 tỷ hay tự xoá cơ hội đều làm dữ liệu sai theo hướng khác.',
        'Chỉ số tốt đo độ chính xác: sai lệch dự báo, tỷ lệ pipeline cũ, lỗi hoa hồng.'
      ],
      sample: 'Việc: đội cập nhật hoặc đóng 42 cơ hội trước thứ Sáu, nhắc tự động khi quá 60 ngày; bắt buộc đính kèm bản nháp khi sang Chờ ký; sửa bảng hoa hồng từ quý 1. Chỉ số: sai lệch dự báo quý (< 10%) và tỷ lệ pipeline cũ (< 5%).',
      self: [
        'Dữ liệu có tự bẩn lại sau 2 tháng không?',
        'Quy tắc có áp dụng cho mọi người không?',
        'Chỉ số có đo độ chính xác không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Dũng',
      guided: [
        'Trả lời thẳng: dự báo bao nhiêu, rủi ro gì.',
        'Trả lời đề xuất 18 tỷ và 4 tỷ của Tuấn bằng số liệu và định nghĩa.',
        'Nêu việc làm sạch, hoa hồng, chỉ số.'
      ],
      sample: 'Em đề xuất trình dự báo khoảng 6,65 tỷ theo tỷ lệ chốt lịch sử, dưới mục tiêu 7 tỷ, và nêu rủi ro: nếu 4 tỷ của Tuấn về đúng giai đoạn Đàm phán thì giảm thêm khoảng 1,4 tỷ; 6,3 tỷ cơ hội cũ chỉ chốt khoảng 5%. Báo 18 tỷ là cộng mọi cơ hội, không phải dự báo, sẽ làm Ban Giám đốc lên kế hoạch sai. Đội cập nhật 42 cơ hội trước thứ Sáu. Hoa hồng đang tính cả đơn huỷ, trả thừa khoảng 12,6 triệu; em đề xuất sửa từ quý 1 và anh quyết cách xử lý phần thừa. Em theo dõi sai lệch dự báo và tỷ lệ pipeline cũ.',
      self: [
        'Bạn có đưa con số dự báo và rủi ro không?',
        'Câu trả lời về Tuấn có dựa vào định nghĩa không?',
        'Anh Dũng có biết việc tiếp theo không?'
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
        'Nếu là Ban Giám đốc, bạn có tin dự báo này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('raw18')) notes.push('18 tỷ là tổng pipeline, không phải dự báo. Theo tỷ lệ chốt chỉ khoảng 6,65 tỷ.');
    if (has('keep')) notes.push('Khách của Tuấn chưa gửi bản nháp hợp đồng, chưa đúng định nghĩa Chờ ký.');
    if (has('silentdelete')) notes.push('Tự xoá cơ hội có thể mất cơ hội thật; người phụ trách cần cập nhật hoặc đóng.');
    if (has('clawall')) notes.push('Xử lý hoa hồng thừa cần anh Dũng quyết và báo trước cho nhân viên.');
    if (!has('weighted')) notes.push('Kiểm tra lại dự báo theo tỷ lệ chốt: 1,05 + 2,10 + 3,50 = 6,65 tỷ.');
    if (p.post.channel === 'company') notes.push('Việc cập nhật pipeline là của đội bán hàng doanh nghiệp, không gửi toàn công ty.');
    if (p.post.channel === 'bod') notes.push('Email này giao việc cho đội bán hàng; Ban Giám đốc nhận dự báo qua anh Dũng.');
    if (p.post.channel === 'tuan') notes.push('42 cơ hội thuộc nhiều người; cần gửi cả đội.');
    if (p.post.quote === 'payout') notes.push('Hoa hồng từng người là thông tin thu nhập cá nhân.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/60 ngày|42/.test(text)) notes.push('Email chưa nêu 42 cơ hội hoặc mốc 60 ngày.');
    if (!/thứ sáu|hạn|trước/.test(text)) notes.push('Email chưa nêu hạn cập nhật.');
    if (p.plan.channels.includes('report18')) notes.push('Báo 18 tỷ làm Ban Giám đốc lên kế hoạch sai.');
    if (p.plan.channels.includes('deleteall')) notes.push('Tự xoá toàn bộ cơ hội cũ có thể mất cơ hội thật và lịch sử.');
    if (p.plan.kpis.every(k => ['deals', 'logins'].includes(k))) notes.push('Số cơ hội tạo mới và số lần đăng nhập không đo độ chính xác của dự báo.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà pipeline CRM 18 tỷ, lập dự báo theo tỷ lệ chốt lịch sử (6,65 tỷ), phát hiện 35% cơ hội không hoạt động và giai đoạn sai định nghĩa, sửa cách tính hoa hồng theo quy chế, đặt quy tắc chuyển giai đoạn (dự án mô phỏng VAOVIEC.).'
};
