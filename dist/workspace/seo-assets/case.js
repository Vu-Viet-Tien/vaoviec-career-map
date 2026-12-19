// MISSION_022 · SEO Specialist (Tối ưu công cụ tìm kiếm) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Website, số liệu tìm kiếm và mọi người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_022',
  role: 'SEO Specialist',
  roleVi: 'Chuyên viên Tối ưu công cụ tìm kiếm',
  company: 'NOVA Commerce',
  manager: 'Anh Khôi · Trưởng nhóm Marketing số',
  managerShort: 'anh Khôi',
  deadline: '15:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'serp',
    slug: 'seo-specialist',
    storageKey: 'vaoviec-workspace-mission-022-v1',
    caseName: 'NOVA Commerce · Lượt truy cập tự nhiên giảm 31% sau khi đổi giao diện website',
    topic: 'SEO',
    tabs: { brief: 'Yêu cầu từ anh Khôi', data: 'Số liệu tìm kiếm & kỹ thuật', evp: 'Nguyên nhân', post: 'Email cho nhóm Web', plan: 'Việc sửa & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc số liệu lượt click từ tìm kiếm trước và sau khi chuyển website, kết quả quét kỹ thuật và lịch thay đổi. Tìm nguyên nhân giải thích được phần lượt click bị mất.',
    pick: { count: 3, summary: 'Nguyên nhân', lead: 'Chọn đúng 3 nguyên nhân chính và ghi số liệu cho từng nguyên nhân.', placeholder: 'Số liệu: ví dụ “120 URL cũ trả lỗi 404, mất khoảng 3.900 click mỗi tuần…”', error: 'Chọn đúng 3 nguyên nhân và ghi số liệu tối thiểu {min} ký tự cho mỗi nguyên nhân.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Marketing số, NOVA Commerce', quoteSource: 'files', lead: 'Viết email nhờ nhóm Web sửa lỗi. Câu đầu nêu việc cần sửa và mức ảnh hưởng.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Cần 301 cho 120 URL cũ và bỏ noindex blog — đang mất ~5.200 click/tuần', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Lỗi, số URL, mức ảnh hưởng, việc cần làm theo thứ tự ưu tiên, cách kiểm tra lại…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc sửa', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc sửa và đúng 2 chỉ số theo dõi phục hồi.', channelLegend: 'Việc sửa', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: click tự nhiên về ≥ 17.000/tuần trong 6 tuần', error: 'Chọn ít nhất 1 việc sửa và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Website vừa chuyển sang giao diện và cấu trúc đường dẫn mới ngày 18/11.',
    'Sau 4 tuần, lượt click từ kết quả tìm kiếm tự nhiên giảm từ khoảng 18.000 xuống 12.400 mỗi tuần (−31%).',
    'Bạn là chuyên viên SEO mới. Anh Khôi giao bạn tìm nguyên nhân và nhờ nhóm Web sửa.'
  ],
  roleIntro: [
    'Chuyên viên SEO nghiên cứu từ khoá, tối ưu nội dung và kỹ thuật website, theo dõi thứ hạng và lượt truy cập từ công cụ tìm kiếm, phối hợp với nhóm Web và nội dung.',
    'Khi lượt truy cập giảm, việc đầu tiên là tìm nguyên nhân có số liệu, không phải làm thêm thật nhiều thứ. Các cách "đi tắt" như mua liên kết hay nhồi từ khoá có thể khiến website bị phạt.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nguyên nhân, viết email cho nhóm Web, chọn việc sửa và 2 chỉ số, rồi trả lời anh Khôi.'
  ],
  brief: {
    from: 'Anh Khôi',
    subject: 'Lượt truy cập tự nhiên giảm sau khi đổi web',
    body: [
      'Chào em,',
      'Từ khi đổi web, click từ tìm kiếm giảm 31%. Em giúp anh: (1) tìm và chọn 3 nguyên nhân chính, có số; (2) viết email nhờ nhóm Web sửa; (3) chọn việc sửa và 2 chỉ số theo dõi.',
      'Lưu ý: có agency chào gói "200 backlink, lên top trong 2 tuần" giá 15 triệu. Bạn Vy bên nội dung thì đề xuất thêm cụm "nồi chiên không dầu" thật nhiều lần vào mọi trang.',
      'Anh cần trước 15:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'clicks',
      title: 'Click từ tìm kiếm tự nhiên theo nhóm trang (trung bình mỗi tuần)',
      meta: 'Từ công cụ quản lý tìm kiếm · 4 tuần trước và sau 18/11',
      head: ['Nhóm trang', 'Trước', 'Sau', 'Thay đổi'],
      rows: [
        ['Trang sản phẩm cũ /san-pham/...', '6.200', '2.300', '−3.900'],
        ['Blog /blog/...', '1.600', '300', '−1.300'],
        ['Trang sản phẩm mới (45 trang)', '1.100', '700', '−400'],
        ['Trang danh mục, trang chủ', '9.100', '9.100', '0'],
        ['Tổng', '18.000', '12.400', '−5.600']
      ]
    },
    {
      id: 'crawl',
      title: 'Kết quả quét kỹ thuật website',
      meta: 'Công cụ quét nội bộ, ngày 12/12',
      facts: [
        '120 đường dẫn cũ /san-pham/... trả lỗi 404, không có chuyển hướng 301 sang đường dẫn mới tương ứng.',
        'Toàn bộ trang /blog/ còn thẻ noindex sót lại từ bản thử nghiệm (staging).',
        '45 trang sản phẩm mới có thẻ canonical trỏ về trang chủ thay vì chính trang đó.',
        'Tốc độ tải trang trung bình 2,1 giây, tương đương trước khi đổi web.'
      ]
    },
    {
      id: 'context',
      title: 'Bối cảnh & thị trường',
      meta: 'Ghi chú của nhóm Marketing số',
      facts: [
        'Trong 4 tuần qua không có thông báo cập nhật thuật toán lớn; lượt click của trang danh mục, trang chủ giữ nguyên.',
        'Nhu cầu tìm "nồi chiên" theo mùa ổn định so với cùng kỳ.',
        'Quy định NOVA: không mua liên kết, không nhồi từ khoá; nội dung viết cho người đọc.'
      ]
    },
    {
      id: 'mapping',
      title: 'Bảng đối chiếu đường dẫn cũ → mới',
      meta: 'Nhóm Web lập khi chuyển web, chưa dùng',
      facts: [
        'Đã có sẵn 120 cặp đường dẫn cũ → mới, ví dụ /san-pham/noi-chien-nc5l → /noi-chien/nc-5l.',
        'Nhóm Web ước tính thêm chuyển hướng 301 mất khoảng 2 giờ; bỏ noindex blog mất 15 phút; sửa canonical 45 trang mất khoảng 1 giờ.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi nhóm Web', 'Không gửi qua email'],
      quotes: [
        { id: 'urls', name: 'Danh sách 120 URL lỗi, 45 trang canonical sai và mục blog noindex', role: 'Kết quả quét kỹ thuật', text: 'Kèm bảng đối chiếu đường dẫn cũ → mới.', consent: true },
        { id: 'cms', name: 'Tài khoản và mật khẩu quản trị website', role: 'Thông tin đăng nhập', text: 'Để nhóm Web vào sửa cho nhanh.', consent: false }
      ],
      note: 'Không gửi tài khoản, mật khẩu qua email. Nhóm Web có quyền truy cập riêng.'
    }
  ],
  pillars: [
    { id: 'redirect', label: '120 URL cũ trả 404 vì thiếu chuyển hướng 301', meta: 'Mất khoảng 3.900 click mỗi tuần' },
    { id: 'noindex', label: 'Blog còn thẻ noindex từ bản thử nghiệm', meta: 'Mất khoảng 1.300 click mỗi tuần' },
    { id: 'canonical', label: '45 trang sản phẩm mới có canonical trỏ về trang chủ', meta: 'Mất khoảng 400 click mỗi tuần' },
    { id: 'mappingready', label: 'Bảng đối chiếu đường dẫn đã có sẵn, sửa nhanh', meta: 'Khoảng 3 giờ 15 phút cho cả 3 lỗi' },
    { id: 'algo', label: 'Google cập nhật thuật toán nên click giảm', meta: 'Giả thuyết' },
    { id: 'backlink', label: 'Website thiếu backlink nên cần mua 200 liên kết', meta: 'Gói của agency' },
    { id: 'keyword', label: 'Trang chưa lặp từ khoá đủ nhiều', meta: 'Đề xuất của bạn Vy' },
    { id: 'speed', label: 'Website mới tải chậm hơn nên bị tụt hạng', meta: 'Tốc độ' }
  ],
  postChannels: [
    ['web', 'Anh Đạt · Trưởng nhóm Web (người sửa)'],
    ['agency', 'Agency bán gói backlink'],
    ['all', 'Toàn công ty'],
    ['vy', 'Bạn Vy · Nội dung']
  ],
  planChannels: [
    ['redirect', 'Thêm chuyển hướng 301 cho 120 URL cũ theo bảng đối chiếu'],
    ['noindex', 'Bỏ noindex ở blog, gửi lại sơ đồ trang (sitemap)'],
    ['canonical', 'Sửa canonical 45 trang sản phẩm mới về chính trang đó'],
    ['buylinks', 'Mua gói 200 backlink 15 triệu'],
    ['stuff', 'Thêm cụm “nồi chiên không dầu” 30 lần vào mỗi trang']
  ],
  kpis: [
    ['clicks', 'Click tự nhiên mỗi tuần theo nhóm trang'],
    ['errors', 'Số URL lỗi 404 hoặc bị loại khỏi chỉ mục'],
    ['rank', 'Thứ hạng 10 từ khoá ưu tiên'],
    ['density', 'Số lần lặp từ khoá trên mỗi trang'],
    ['links', 'Số backlink mua thêm']
  ],
  event: {
    id: 'E22-chi-kip-mot-viec',
    at: '14:00',
    from: 'Anh Khôi',
    subject: 'Nhóm Web chỉ kịp một phần hôm nay',
    body: [
      'Em ơi, anh Đạt báo hôm nay nhóm Web chỉ còn khoảng 2 giờ rảnh, phần còn lại phải để sang tuần sau.',
      'Em đề xuất làm việc nào trước?'
    ],
    prompt: 'Em đề xuất ưu tiên việc nào trong 2 giờ hôm nay, vì sao?',
    hint: 'Gợi ý: so mức click bị mất và thời gian sửa của từng lỗi, việc nào nhanh mà ảnh hưởng lớn.',
    min: 60
  },
  handoff: {
    subject: 'Nguyên nhân click tự nhiên giảm và kế hoạch sửa',
    question: 'Vì sao click giảm 31%, mình sửa gì trước? Em trả lời thế nào với gói backlink và đề xuất lặp từ khoá?',
    hint: 'Nêu từng nguyên nhân và số click bị mất, thứ tự sửa và thời gian, lý do không mua backlink hay nhồi từ khoá, chỉ số theo dõi.'
  },
  stages: [['research', 'Tìm nguyên nhân'], ['create', 'Nguyên nhân & email'], ['handoff', 'Việc sửa & bàn giao']],
  assistant: {
    research: {
      title: 'Tìm nguyên nhân',
      guided: [
        'Chia lượt click theo nhóm trang: nhóm nào mất, nhóm nào giữ nguyên?',
        'Ghép từng nhóm bị mất với lỗi kỹ thuật tìm thấy khi quét.',
        'Loại trừ giả thuyết không có số liệu: thuật toán, tốc độ, mùa vụ.'
      ],
      sample: 'Ghi chú mẫu — Mất 5.600 click/tuần: sản phẩm cũ −3.900 (120 URL 404, thiếu 301); blog −1.300 (noindex sót từ staging); 45 trang mới −400 (canonical về trang chủ). Danh mục, trang chủ giữ nguyên → không phải thuật toán. Tốc độ 2,1 giây như cũ. Sửa: 301 ~2 giờ, noindex 15 phút, canonical ~1 giờ.',
      self: [
        'Nhóm trang nào mất click?',
        'Lỗi kỹ thuật nào khớp với từng nhóm?',
        'Giả thuyết nào không có số liệu ủng hộ?'
      ]
    },
    evp: {
      title: 'Chọn 3 nguyên nhân',
      guided: [
        'Nguyên nhân tốt giải thích được một phần click bị mất bằng số.',
        'Nếu là thuật toán, trang danh mục cũng sẽ giảm; nhưng chúng giữ nguyên.',
        'Mua liên kết, nhồi từ khoá không sửa được lỗi 404 hay noindex và trái quy định.'
      ],
      sample: 'Ví dụ cho nguyên nhân "noindex" — Số liệu: toàn bộ /blog/ còn thẻ noindex từ staging, click blog giảm 1.600 → 300 mỗi tuần (−1.300); sửa mất khoảng 15 phút.',
      self: [
        'Nguyên nhân có số click bị mất không?',
        'Ba nguyên nhân cộng lại có giải thích được 5.600 click không?',
        'Bạn có đang chọn giả thuyết không có số liệu không?'
      ]
    },
    post: {
      title: 'Viết email cho nhóm Web',
      guided: [
        'Gửi người sửa. Câu đầu: việc cần làm và số click đang mất.',
        'Sắp xếp theo thứ tự ưu tiên, nêu số URL và cách kiểm tra lại.',
        'Đính kèm danh sách URL. Không gửi tài khoản, mật khẩu qua email.'
      ],
      sample: 'Tiêu đề: Cần 301 cho 120 URL cũ, bỏ noindex blog, sửa canonical 45 trang — đang mất ~5.600 click/tuần. Nội dung: Chào anh Đạt, sau khi đổi web click tự nhiên giảm 18.000 → 12.400/tuần. Em đề xuất thứ tự: (1) bỏ noindex ở /blog/ (15 phút, ~1.300 click); (2) thêm 301 cho 120 URL cũ theo bảng đối chiếu (~2 giờ, ~3.900 click); (3) sửa canonical 45 trang mới về chính trang (~1 giờ). Sau khi sửa, em gửi lại sitemap và kiểm tra lỗi trong công cụ quản lý tìm kiếm. Em gửi kèm danh sách URL.',
      self: [
        'Anh Đạt đọc câu đầu có biết cần làm gì không?',
        'Thứ tự ưu tiên có lý do không?',
        'Tệp đính kèm có thông tin đăng nhập không?'
      ]
    },
    plan: {
      title: 'Việc sửa và chỉ số',
      guided: [
        'Sửa đúng 3 lỗi kỹ thuật đã tìm thấy.',
        'Mua liên kết và nhồi từ khoá trái quy định, có thể khiến website bị phạt.',
        'Chỉ số tốt đo phục hồi: click theo nhóm trang, số URL lỗi, thứ hạng từ khoá ưu tiên.'
      ],
      sample: 'Việc: 301 cho 120 URL cũ; bỏ noindex blog và gửi lại sitemap; sửa canonical 45 trang. Chỉ số: click tự nhiên mỗi tuần theo nhóm trang (mục tiêu ≥ 17.000) và số URL lỗi 404 hoặc bị loại khỏi chỉ mục (về 0).',
      self: [
        'Việc nào sửa phần click mất lớn nhất?',
        'Việc nào trái quy định?',
        'Chỉ số có cho biết lỗi đã được sửa không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Khôi',
      guided: [
        'Trả lời thẳng: 3 nguyên nhân, mỗi nguyên nhân mất bao nhiêu click.',
        'Nêu thứ tự sửa và thời gian.',
        'Trả lời gói backlink và đề xuất lặp từ khoá bằng số liệu và quy định.'
      ],
      sample: 'Click giảm 5.600/tuần vì 3 lỗi khi chuyển web: 120 URL cũ thiếu 301 (−3.900), blog còn noindex (−1.300), 45 trang mới canonical sai (−400). Trang danh mục giữ nguyên nên không phải do thuật toán. Sửa cả 3 mất khoảng 3 giờ 15 phút; nếu chỉ có 2 giờ hôm nay, em ưu tiên bỏ noindex (15 phút) rồi 301. Gói backlink và lặp từ khoá không sửa được các lỗi này và trái quy định, có thể làm website bị phạt. Em theo dõi click theo nhóm trang và số URL lỗi.',
      self: [
        'Bạn có giải thích đủ 5.600 click không?',
        'Thứ tự ưu tiên có dựa vào ảnh hưởng và thời gian sửa không?',
        'Bạn trả lời agency và bạn Vy bằng số liệu hay cảm tính?'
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
        'Nếu là anh Đạt, bạn có biết bắt đầu sửa từ đâu sau khi đọc email không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('algo')) notes.push('Trang danh mục, trang chủ giữ nguyên 9.100 click và không có thông báo cập nhật thuật toán. Lỗi nằm ở các nhóm trang bị đổi.');
    if (has('backlink')) notes.push('Thiếu liên kết không giải thích được lỗi 404 hay noindex. Mua liên kết trái quy định và có thể bị phạt.');
    if (has('keyword')) notes.push('Lặp từ khoá không sửa được lỗi kỹ thuật và trái quy định viết cho người đọc.');
    if (has('speed')) notes.push('Tốc độ tải 2,1 giây, tương đương trước khi đổi web.');
    if (!has('redirect')) notes.push('Kiểm tra lại phần mất lớn nhất: 120 URL cũ trả 404 vì thiếu 301 (−3.900 click/tuần).');
    if (p.post.channel === 'agency') notes.push('Email cần gửi người sửa website, không phải agency bán liên kết.');
    if (p.post.channel === 'all') notes.push('Gửi toàn công ty không giúp sửa lỗi. Gửi trưởng nhóm Web.');
    if (p.post.channel === 'vy') notes.push('Các lỗi là lỗi kỹ thuật, cần nhóm Web sửa.');
    if (p.post.quote === 'cms') notes.push('Không gửi tài khoản, mật khẩu qua email. Nhóm Web có quyền truy cập riêng.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/301|chuyển hướng|redirect/.test(text)) notes.push('Email chưa nêu việc thêm chuyển hướng 301 cho 120 URL cũ.');
    if (p.plan.channels.includes('buylinks')) notes.push('Mua 200 backlink trái quy định, tốn 15 triệu và có thể làm website bị phạt.');
    if (p.plan.channels.includes('stuff')) notes.push('Lặp từ khoá 30 lần làm nội dung khó đọc và có thể bị coi là spam.');
    if (p.plan.kpis.every(k => ['density', 'links'].includes(k))) notes.push('Mật độ từ khoá và số liên kết mua không cho biết lỗi đã được sửa. Hãy đo click theo nhóm trang hoặc số URL lỗi.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích lượt click tự nhiên giảm 31% sau khi chuyển website, xác định 3 lỗi kỹ thuật (thiếu 301, noindex sót, canonical sai) giải thích toàn bộ 5.600 click/tuần bị mất; viết yêu cầu sửa có thứ tự ưu tiên và chỉ số theo dõi phục hồi (dự án mô phỏng VAOVIEC.).'
};
