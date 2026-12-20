// MISSION_062 · Product Operations Specialist tại NOVA Software.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Phản hồi, khách hàng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_062',
  role: 'Product Operations Specialist',
  roleVi: 'Chuyên viên Vận hành sản phẩm',
  company: 'NOVA Software',
  manager: 'Anh Khoa · Trưởng bộ phận Sản phẩm',
  managerShort: 'anh Khoa',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'roadmap',
    slug: 'product-operations',
    storageKey: 'vaoviec-workspace-mission-062-v1',
    caseName: 'NOVA Software · Tổng hợp 1.240 phản hồi khách hàng để chọn ưu tiên quý',
    topic: 'vận hành sản phẩm',
    tabs: { brief: 'Yêu cầu từ anh Khoa', data: 'Phản hồi, doanh thu & dữ liệu sử dụng', evp: 'Nhận định', post: 'Email họp ưu tiên', plan: 'Quy trình & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc phản hồi khách hàng đã gom, dữ liệu doanh thu và dữ liệu sử dụng. Vận hành sản phẩm tốt làm sạch phản hồi, gắn với tác động kinh doanh, và dựng quy trình để đội sản phẩm quyết định nhanh và đúng.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho buổi họp chọn ưu tiên và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Lỗi đồng bộ chậm: 120 phiếu hỗ trợ, 9 khách lớn nêu khi gia hạn…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Vận hành sản phẩm, NOVA Software', quoteSource: 'files', lead: 'Viết email gửi các thành viên họp ưu tiên quý (Sản phẩm, Kỹ thuật, Kinh doanh, CSKH). Câu đầu nêu đề xuất ưu tiên và điều cần chốt.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề xuất ưu tiên quý 1: sửa đồng bộ chậm và xuất hoá đơn tự động', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Đề xuất, số liệu phản hồi, tác động doanh thu, điều chưa chắc, quyết định cần chốt…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong quy trình', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cải tiến quy trình phản hồi và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc trong quy trình', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ phản hồi trùng dưới 10%', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Software là công ty phần mềm giả lập, bán phần mềm quản lý bán hàng cho 2.300 cửa hàng, gói miễn phí và gói trả phí.',
    'Phản hồi khách đến từ 4 kênh: phiếu hỗ trợ, khảo sát, đội Kinh doanh, bình chọn trên diễn đàn. Chưa ai tổng hợp chung.',
    'Bạn là chuyên viên vận hành sản phẩm mới. Anh Khoa giao bạn chuẩn bị cho buổi họp chọn ưu tiên quý 1.'
  ],
  roleIntro: [
    'Chuyên viên Vận hành sản phẩm xây quy trình, công cụ và dữ liệu giúp đội sản phẩm làm việc tốt: gom phản hồi, theo dõi chỉ số sản phẩm, điều phối phát hành, chuẩn bị dữ liệu cho các buổi ra quyết định.',
    'Đếm số lượt bình chọn là cách nhanh để xếp ưu tiên, nhưng dễ thiên về nhóm nói nhiều. Nghề này làm sạch dữ liệu, gắn phản hồi với tác động thật, và để người có quyền quyết định thấy đủ bức tranh.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho buổi họp ưu tiên, chọn việc cải tiến quy trình và 2 chỉ số, rồi trả lời anh Khoa.'
  ],
  brief: {
    from: 'Anh Khoa',
    subject: 'Chuẩn bị họp ưu tiên quý 1',
    body: [
      'Chào em,',
      'Em giúp anh: (1) chọn 3 nhận định, có số; (2) viết email gửi các thành viên họp ưu tiên; (3) chọn việc cải tiến quy trình phản hồi và 2 chỉ số.',
      'Lưu ý: có bạn muốn "xếp theo số lượt bình chọn cho công bằng", tức là làm giao diện tối trước. Kinh doanh muốn "làm hết những gì khách lớn xin".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'feedback',
      title: 'Phản hồi sau khi làm sạch',
      meta: '1.240 phản hồi, 4 kênh, quý 4',
      head: ['Chủ đề', 'Số phản hồi (đã gộp trùng)', 'Nguồn chính'],
      rows: [
        ['Giao diện tối', '210', 'Bình chọn diễn đàn; 88% từ gói miễn phí'],
        ['Đồng bộ dữ liệu chậm giữa máy bán hàng và điện thoại', '120', 'Phiếu hỗ trợ; 71% từ gói trả phí'],
        ['Xuất hoá đơn điện tử tự động', '64', 'Đội Kinh doanh và khảo sát; khách gói trả phí'],
        ['Phản hồi trùng nhau giữa các kênh (đã gộp)', '470 (38%)', '—']
      ]
    },
    {
      id: 'revenue',
      title: 'Tác động doanh thu',
      meta: 'Tài chính và CSKH',
      facts: [
        'Khách nêu "đồng bộ chậm" chiếm 23% doanh thu gói trả phí; 9 khách lớn nhắc lỗi này khi đàm phán gia hạn quý 1.',
        'Khách xin xuất hoá đơn tự động chiếm 41% doanh thu; 5 khách đang dùng phần mềm khác song song cho việc này.',
        'Khách xin giao diện tối chủ yếu dùng gói miễn phí; tỷ lệ chuyển lên gói trả phí của nhóm này 1,2%.'
      ]
    },
    {
      id: 'usage',
      title: 'Dữ liệu sử dụng và năng lực',
      meta: 'Đội Kỹ thuật',
      facts: [
        'Thời gian đồng bộ trung bình 4,5 phút ở giờ cao điểm, mục tiêu dưới 30 giây.',
        'Ước tính công sức: sửa đồng bộ 5 tuần, xuất hoá đơn 6 tuần, giao diện tối 3 tuần. Quý 1 có khoảng 11 tuần làm việc của đội.',
        'Đồng bộ chậm mới có số đo từ tháng 10; chưa biết bao nhiêu khách bị ảnh hưởng mà không báo.'
      ]
    },
    {
      id: 'requests',
      title: 'Danh sách khách lớn xin',
      meta: 'Từ đội Kinh doanh',
      facts: [
        '14 yêu cầu riêng từ 6 khách lớn; 9 yêu cầu chỉ 1 khách cần.',
        'Làm hết 14 yêu cầu ước tính 19 tuần.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi họp nội bộ', 'Không gửi'],
      quotes: [
        { id: 'summary', name: 'Bảng tổng hợp phản hồi theo chủ đề, gói, doanh thu, công sức ước tính', role: 'Tài liệu tổng hợp', text: 'Không có thông tin liên hệ khách.', consent: true },
        { id: 'contacts', name: 'Danh sách 1.240 phản hồi kèm tên, email, số điện thoại khách', role: 'Dữ liệu cá nhân', text: 'Chỉ CSKH dùng khi cần liên hệ lại.', consent: false }
      ],
      note: 'Thông tin liên hệ khách không gửi rộng qua email.'
    }
  ],
  pillars: [
    { id: 'sync', label: 'Đồng bộ chậm ảnh hưởng khách trả phí và gia hạn', meta: '120 phản hồi, 71% gói trả phí; 23% doanh thu; 9 khách lớn nêu khi gia hạn' },
    { id: 'invoice', label: 'Xuất hoá đơn tự động gắn với nhóm khách chiếm nhiều doanh thu', meta: '64 phản hồi, khách chiếm 41% doanh thu; 5 khách dùng phần mềm song song' },
    { id: 'dedupe', label: 'Phản hồi trùng giữa các kênh làm sai số đếm', meta: '470/1.240 (38%) trùng' },
    { id: 'capacity', label: 'Năng lực quý 1 chỉ đủ cho 2 việc lớn', meta: '~11 tuần; đồng bộ 5 + hoá đơn 6' },
    { id: 'votes', label: 'Xếp theo số lượt bình chọn, làm giao diện tối trước', meta: '210 phản hồi, cao nhất' },
    { id: 'allbig', label: 'Làm hết những gì khách lớn xin', meta: '14 yêu cầu, ~19 tuần' },
    { id: 'ceo', label: 'Để giám đốc tự chọn, không cần dữ liệu', meta: 'Cho nhanh' },
    { id: 'everything', label: 'Chia đội làm cả 3 việc cùng lúc', meta: 'Không bỏ ai' }
  ],
  postChannels: [
    ['prio', 'Thành viên họp ưu tiên quý (Sản phẩm, Kỹ thuật, Kinh doanh, CSKH), đồng gửi anh Khoa'],
    ['customers', 'Toàn bộ 2.300 khách hàng'],
    ['forum', 'Diễn đàn người dùng'],
    ['salesonly', 'Chỉ đội Kinh doanh']
  ],
  planChannels: [
    ['single', 'Gom phản hồi 4 kênh về một nơi, gắn thẻ chủ đề, gói và doanh thu; tự động gộp trùng'],
    ['measure', 'Theo dõi thời gian đồng bộ cho mọi khách, không chỉ khách báo lỗi'],
    ['close', 'Báo lại cho khách đã phản hồi khi có quyết định hoặc khi phát hành'],
    ['votesonly', 'Xếp ưu tiên chỉ theo số lượt bình chọn'],
    ['bigonly', 'Chỉ nhận phản hồi từ khách lớn']
  ],
  kpis: [
    ['dupe', 'Tỷ lệ phản hồi trùng sau khi gom'],
    ['tagged', 'Tỷ lệ phản hồi được gắn chủ đề và doanh thu trong 3 ngày'],
    ['closed', 'Tỷ lệ khách được báo lại sau khi có quyết định'],
    ['count', 'Tổng số phản hồi thu được'],
    ['meetings', 'Số buổi họp ưu tiên']
  ],
  event: {
    id: 'E62-kinh-doanh-gap',
    at: '15:20',
    from: 'Anh Khoa',
    subject: 'Kinh doanh nhắn',
    body: [
      'Em ơi, Kinh doanh nhắn: "Một khách lớn dọa không gia hạn nếu không có báo cáo riêng theo mẫu của họ trong quý 1. Đưa lên ưu tiên số 1 nhé."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời Kinh doanh thế nào?',
    hint: 'Gợi ý: hỏi giá trị hợp đồng và công sức, so với đồng bộ và hoá đơn; đưa vào buổi họp để cùng quyết với đủ số liệu; tìm cách tạm như xuất dữ liệu để khách tự làm báo cáo.',
    min: 60
  },
  handoff: {
    subject: 'Chuẩn bị họp ưu tiên quý 1',
    question: 'Quý 1 nên ưu tiên gì và vì sao? Em trả lời thế nào với ý kiến "xếp theo lượt bình chọn" và "làm hết những gì khách lớn xin"?',
    hint: 'Nêu dữ liệu đã làm sạch, tác động doanh thu, năng lực, điều chưa chắc, quy trình, chỉ số.'
  },
  stages: [['research', 'Làm sạch phản hồi'], ['create', 'Nhận định & email'], ['handoff', 'Quy trình & bàn giao']],
  assistant: {
    research: {
      title: 'Làm sạch phản hồi',
      guided: [
        'Gộp phản hồi trùng giữa các kênh trước khi đếm.',
        'Gắn mỗi chủ đề với gói, doanh thu và nguy cơ mất khách.',
        'So công sức với năng lực quý.'
      ],
      sample: 'Ghi chú mẫu — 1.240 phản hồi, 470 trùng (38%). Giao diện tối 210, 88% gói miễn phí, chuyển gói 1,2%. Đồng bộ chậm 120, 71% trả phí, 23% doanh thu, 9 khách lớn nêu khi gia hạn; 4,5 phút giờ cao điểm. Hoá đơn tự động 64, khách 41% doanh thu, 5 khách dùng phần mềm song song. Công sức: đồng bộ 5, hoá đơn 6, giao diện tối 3 tuần; quý 1 ~11 tuần. Khách lớn: 14 yêu cầu, ~19 tuần.',
      self: [
        'Số đếm có bị trùng không?',
        'Chủ đề nào gắn với doanh thu và gia hạn?',
        'Đội làm được bao nhiêu trong quý?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "120 phản hồi đồng bộ chậm, khách chiếm 23% doanh thu".',
        'Lượt bình chọn nhiều nhất đến từ gói miễn phí ít chuyển đổi.',
        'Làm hết yêu cầu khách lớn mất 19 tuần, gấp gần 2 lần năng lực.'
      ],
      sample: 'Ví dụ cho nhận định "trùng" — Số liệu: 470/1.240 phản hồi (38%) trùng nhau giữa phiếu hỗ trợ, khảo sát, Kinh doanh và diễn đàn; đếm thô sẽ thổi phồng chủ đề được gửi qua nhiều kênh.',
      self: [
        'Nhận định có số không?',
        'Nó gắn với tác động kinh doanh không?',
        'Nó có giúp buổi họp quyết định không?'
      ]
    },
    post: {
      title: 'Viết email họp ưu tiên',
      guided: [
        'Gửi các thành viên họp, đồng gửi anh Khoa. Câu đầu: đề xuất ưu tiên và điều cần chốt.',
        'Nêu số liệu đã làm sạch, doanh thu, công sức, điều chưa chắc.',
        'Chỉ đính kèm bảng tổng hợp. Không gửi danh sách có thông tin liên hệ khách.'
      ],
      sample: 'Tiêu đề: Đề xuất ưu tiên quý 1: sửa đồng bộ chậm và xuất hoá đơn tự động. Nội dung: Chào các anh chị, em đề xuất quý 1 làm 2 việc: sửa đồng bộ chậm (5 tuần) và xuất hoá đơn tự động (6 tuần), vừa đủ khoảng 11 tuần của đội. Sau khi gộp 470 phản hồi trùng, đồng bộ chậm có 120 phản hồi, 71% từ gói trả phí, khách chiếm 23% doanh thu và 9 khách lớn nêu khi gia hạn. Hoá đơn tự động gắn với khách chiếm 41% doanh thu. Giao diện tối có 210 phản hồi nhưng 88% từ gói miễn phí, tỷ lệ chuyển gói 1,2%. Điều chưa chắc: số khách bị đồng bộ chậm mà không báo. Mình cần chốt trong buổi họp thứ Năm. Em gửi kèm bảng tổng hợp.',
      self: [
        'Người đọc thấy ngay đề xuất không?',
        'Số liệu đã làm sạch chưa?',
        'Có nêu điều chưa chắc không?'
      ]
    },
    plan: {
      title: 'Quy trình và chỉ số',
      guided: [
        'Việc tốt: gom một nơi và gộp trùng, đo cho mọi khách, báo lại cho khách.',
        'Chỉ theo bình chọn hay chỉ nghe khách lớn đều thiên lệch.',
        'Chỉ số tốt đo chất lượng quy trình: trùng, gắn thẻ đúng hạn, báo lại khách.'
      ],
      sample: 'Việc: gom 4 kênh, gắn thẻ, tự động gộp trùng; đo thời gian đồng bộ cho mọi khách; báo lại khách khi có quyết định. Chỉ số: tỷ lệ trùng (< 10%) và tỷ lệ gắn thẻ trong 3 ngày (≥ 90%).',
      self: [
        'Quý sau có làm nhanh hơn không?',
        'Có bớt thiên lệch không?',
        'Chỉ số có đo được quy trình tốt lên không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Khoa',
      guided: [
        'Trả lời thẳng: ưu tiên gì, vì sao.',
        'Trả lời 2 ý kiến bằng số liệu.',
        'Nêu chỉ số.'
      ],
      sample: 'Em đề xuất quý 1 ưu tiên sửa đồng bộ chậm và xuất hoá đơn tự động, tổng 11 tuần, vừa năng lực. Đồng bộ chậm gắn với 23% doanh thu và 9 khách lớn đang gia hạn; hoá đơn gắn với 41% doanh thu. Xếp theo lượt bình chọn sẽ đưa giao diện tối lên đầu, nhưng 88% đến từ gói miễn phí với tỷ lệ chuyển gói 1,2%, và 38% phản hồi bị trùng nên đếm thô dễ sai. Làm hết yêu cầu khách lớn mất khoảng 19 tuần, trong đó 9 yêu cầu chỉ 1 khách cần. Em đề xuất gom phản hồi một nơi và gộp trùng, theo dõi tỷ lệ trùng và tỷ lệ gắn thẻ trong 3 ngày.',
      self: [
        'Bạn có dùng số đã làm sạch không?',
        'Đề xuất có vừa năng lực không?',
        'Có quy trình cho quý sau không?'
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
        'Nếu là trưởng nhóm Kỹ thuật, bạn có đồng ý với đề xuất này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('votes')) notes.push('88% bình chọn giao diện tối từ gói miễn phí, chuyển gói 1,2%; 38% phản hồi bị trùng.');
    if (has('allbig')) notes.push('14 yêu cầu khách lớn mất ~19 tuần, gần gấp đôi năng lực quý.');
    if (has('ceo')) notes.push('Nhiệm vụ là chuẩn bị dữ liệu để buổi họp quyết định.');
    if (has('everything')) notes.push('Cả 3 việc cần ~14 tuần, vượt ~11 tuần năng lực.');
    if (!has('sync') && !has('invoice')) notes.push('Kiểm tra lại tác động doanh thu: đồng bộ chậm 23%, hoá đơn 41% doanh thu.');
    if (p.post.channel === 'customers') notes.push('Ưu tiên chưa chốt thì không thông báo cho khách.');
    if (p.post.channel === 'forum') notes.push('Đề xuất nội bộ không đăng lên diễn đàn.');
    if (p.post.channel === 'salesonly') notes.push('Buổi họp cần cả Sản phẩm, Kỹ thuật, Kinh doanh, CSKH.');
    if (p.post.quote === 'contacts') notes.push('Thông tin liên hệ khách không gửi rộng.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/doanh thu|trả phí|gia hạn/.test(text)) notes.push('Email chưa gắn đề xuất với tác động doanh thu.');
    if (!/tuần|năng lực/.test(text)) notes.push('Email chưa nêu công sức so với năng lực quý.');
    if (p.plan.channels.includes('votesonly')) notes.push('Chỉ theo bình chọn thiên về nhóm nói nhiều.');
    if (p.plan.channels.includes('bigonly')) notes.push('Chỉ nghe khách lớn bỏ sót vấn đề của nhiều khách khác.');
    if (p.plan.kpis.every(k => ['count', 'meetings'].includes(k))) notes.push('Tổng số phản hồi và số buổi họp không đo được chất lượng quy trình.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Tổng hợp 1.240 phản hồi khách hàng từ 4 kênh: gộp 38% trùng, gắn chủ đề với doanh thu và gia hạn, đề xuất 2 ưu tiên vừa năng lực quý và dựng quy trình gom phản hồi một nơi (dự án mô phỏng VAOVIEC.).'
};
