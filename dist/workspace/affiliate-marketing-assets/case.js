// MISSION_075 · Affiliate Marketing Executive tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Đối tác, đơn hàng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_075',
  role: 'Affiliate Marketing Executive',
  roleVi: 'Chuyên viên Tiếp thị liên kết',
  company: 'NOVA Commerce',
  manager: 'Chị Trang · Trưởng phòng Marketing',
  managerShort: 'chị Trang',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'payout',
    slug: 'affiliate-marketing',
    storageKey: 'vaoviec-workspace-mission-075-v1',
    caseName: 'NOVA Commerce · Hoa hồng tiếp thị liên kết tháng 3 trước ngày trả',
    topic: 'tiếp thị liên kết',
    tabs: { brief: 'Yêu cầu từ chị Trang', data: 'Đơn theo đối tác, dấu hiệu & điều khoản', evp: 'Phát hiện chính', post: 'Email Kế toán trưởng', plan: 'Điều chỉnh & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc đơn hàng theo nhóm đối tác, dấu hiệu bất thường và điều khoản chương trình. Tiếp thị liên kết tốt trả tiền cho đơn mà đối tác thật sự mang lại, phát hiện gian lận sớm, và xử lý theo đúng điều khoản.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất trước ngày trả hoa hồng và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Đối tác X có 210 đơn trong 2 ngày, 38% bị huỷ…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Marketing, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi chị Thu, Kế toán trưởng, trước ngày trả hoa hồng 5/4. Câu đầu nêu việc chị cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Tạm giữ 31 triệu hoa hồng của đối tác X, trả đúng hạn phần còn lại', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cần làm, số tiền, lý do theo điều khoản, thời hạn kiểm tra…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Điều chỉnh', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 điều chỉnh cho chương trình và đúng 2 chỉ số theo dõi.', channelLegend: 'Điều chỉnh', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: khách mới chiếm trên 50% đơn affiliate', error: 'Chọn ít nhất 1 điều chỉnh và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, trả hoa hồng 8% cho đối tác tiếp thị liên kết (affiliate) mang về đơn hàng.',
    'Tháng 3 có 1.400 đơn qua affiliate, hoa hồng tạm tính 210 triệu, trả ngày 5/4.',
    'Bạn là chuyên viên affiliate mới. Chị Trang giao bạn rà soát trước ngày trả và đề xuất điều chỉnh chương trình.'
  ],
  roleIntro: [
    'Chuyên viên Tiếp thị liên kết (Affiliate Marketing) tìm và quản lý đối tác giới thiệu sản phẩm (blogger, trang so sánh, trang mã giảm giá…), theo dõi đơn, tính và trả hoa hồng.',
    'Khi muốn tăng đơn, phản xạ là "tăng hoa hồng cho tất cả". Nghề này xem đối tác nào mang về khách thật, đối tác nào chỉ chen vào đơn có sẵn, và chặn gian lận.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho Kế toán trưởng, chọn điều chỉnh và 2 chỉ số, rồi trả lời chị Trang.'
  ],
  brief: {
    from: 'Chị Trang',
    subject: 'Rà soát hoa hồng affiliate tháng 3',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 phát hiện, có số; (2) viết email cho chị Thu bên Kế toán; (3) chọn điều chỉnh và 2 chỉ số.',
      'Lưu ý: có bạn muốn "tăng hoa hồng lên 12% cho tất cả để tăng đơn". Có bạn nói "cứ trả hết cho nhanh, đối tác kêu thì mệt".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'partners',
      title: 'Đơn affiliate tháng 3 theo nhóm đối tác',
      meta: '1.400 đơn, hoa hồng tạm tính 210 triệu',
      head: ['Nhóm', 'Đơn', 'Khách mới', 'Huỷ, hoàn'],
      rows: [
        ['Trang mã giảm giá', '868 (62%)', '12%', '6%'],
        ['Blogger đánh giá sản phẩm', '252 (18%)', '74%', '4%'],
        ['Đối tác X (mới tham gia)', '210 (15%)', '91%', '38%'],
        ['Khác', '70 (5%)', '40%', '5%']
      ]
    },
    {
      id: 'signals',
      title: 'Dấu hiệu cần xem',
      meta: 'Từ hệ thống theo dõi',
      facts: [
        '71% đơn từ trang mã giảm giá: khách đã có hàng trong giỏ trước khi bấm vào mã.',
        'Đối tác X: 210 đơn trong 2 ngày, nhiều đơn giao cùng vài địa chỉ; hoa hồng tạm tính khoảng 31 triệu.',
        '3 đối tác đặt quảng cáo tìm kiếm với từ khoá thương hiệu "NOVA", làm tăng chi phí quảng cáo của chính công ty.'
      ]
    },
    {
      id: 'terms',
      title: 'Điều khoản chương trình',
      meta: 'Điều khoản giả lập',
      facts: [
        'Hoa hồng tính trên đơn không bị huỷ, hoàn trong 30 ngày.',
        'Công ty được tạm giữ tối đa 10 ngày để kiểm tra đơn bất thường, có thông báo lý do.',
        'Cấm đặt quảng cáo với từ khoá thương hiệu NOVA.'
      ]
    },
    {
      id: 'time',
      title: 'Thời gian',
      meta: 'Lịch trả',
      facts: [
        'Hôm nay 3/4. Kế toán chuyển hoa hồng ngày 5/4.',
        'Kế toán cần danh sách điều chỉnh trước 12:00 ngày 4/4.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Kế toán trưởng', 'Không gửi'],
      quotes: [
        { id: 'evidence', name: 'Bảng đơn của đối tác X: thời gian, tỷ lệ huỷ, địa chỉ trùng (đã che thông tin khách)', role: 'Bằng chứng kiểm tra', text: 'Không có thông tin cá nhân của khách.', consent: true },
        { id: 'custlist', name: 'Danh sách tên, số điện thoại, địa chỉ khách của 210 đơn', role: 'Dữ liệu cá nhân', text: 'Kế toán không cần dữ liệu khách để tạm giữ thanh toán.', consent: false }
      ],
      note: 'Che thông tin cá nhân của khách trong bằng chứng.'
    }
  ],
  pillars: [
    { id: 'coupon', label: 'Trang mã giảm giá chen vào đơn có sẵn', meta: '62% đơn, 71% khách đã có giỏ hàng' },
    { id: 'review', label: 'Blogger mang về khách mới', meta: '74% khách mới, huỷ 4%' },
    { id: 'fraud', label: 'Đối tác X có dấu hiệu bất thường', meta: '210 đơn/2 ngày, huỷ 38%, ~31 triệu' },
    { id: 'brandbid', label: 'Đối tác đặt quảng cáo từ khoá thương hiệu', meta: '3 đối tác, vi phạm điều khoản' },
    { id: 'raise12', label: 'Tăng hoa hồng lên 12% cho tất cả', meta: 'Tăng đơn' },
    { id: 'payall', label: 'Trả hết cho nhanh', meta: 'Đỡ phiền' },
    { id: 'morecoupon', label: 'Dồn thêm cho trang mã giảm giá', meta: 'Nhiều đơn nhất' },
    { id: 'stopall', label: 'Dừng cả chương trình affiliate', meta: 'Tránh rủi ro' }
  ],
  postChannels: [
    ['thu', 'Chị Thu · Kế toán trưởng, đồng gửi chị Trang'],
    ['allpartners', 'Toàn bộ đối tác affiliate'],
    ['partnerx', 'Đối tác X, kèm cáo buộc gian lận'],
    ['forum', 'Nhóm cộng đồng affiliate trên mạng xã hội']
  ],
  planChannels: [
    ['hold', 'Tạm giữ ~31 triệu của đối tác X, kiểm tra trong 10 ngày theo điều khoản; trả đúng hạn cho đối tác khác'],
    ['tiered', 'Hoa hồng theo loại khách: khách mới 10%, khách cũ 3%; trang mã giảm giá chỉ trả cho mã độc quyền'],
    ['brandrule', 'Nhắc lại cấm từ khoá thương hiệu; đối tác vi phạm lần 2 bị ngừng'],
    ['raiseall', 'Tăng hoa hồng lên 12% cho tất cả'],
    ['stopprogram', 'Dừng toàn bộ chương trình']
  ],
  kpis: [
    ['newcust', 'Tỷ lệ đơn affiliate từ khách mới'],
    ['netcost', 'Hoa hồng trên mỗi đơn không bị huỷ'],
    ['cancelrate', 'Tỷ lệ đơn huỷ, hoàn theo từng đối tác'],
    ['clicks', 'Số lượt nhấp'],
    ['signups', 'Số đối tác đăng ký']
  ],
  event: {
    id: 'E75-doa-boc-phot',
    at: '15:20',
    from: 'Chị Trang',
    subject: 'Đối tác X nhắn',
    body: [
      'Em ơi, đối tác X nhắn: "Sao chưa trả hoa hồng? Không trả tôi đăng bài bóc phốt NOVA."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời đối tác X thế nào?',
    hint: 'Gợi ý: trả lời lịch sự, riêng tư; theo điều khoản công ty tạm giữ tối đa 10 ngày để kiểm tra; nêu tiêu chí; đơn hợp lệ sẽ được trả; không cáo buộc công khai.',
    min: 60
  },
  handoff: {
    subject: 'Hoa hồng affiliate tháng 3',
    question: 'Trả hoa hồng tháng 3 thế nào và chương trình nên đổi gì? Em trả lời thế nào với ý kiến "tăng 12% cho tất cả" và "trả hết cho nhanh"?',
    hint: 'Nêu phát hiện bằng số, điều khoản, số tiền tạm giữ, điều chỉnh, chỉ số.'
  },
  stages: [['research', 'Rà soát'], ['create', 'Phát hiện & email'], ['handoff', 'Điều chỉnh & bàn giao']],
  assistant: {
    research: {
      title: 'Rà soát đơn',
      guided: [
        'Nhóm đối tác nào mang về khách mới, nhóm nào chỉ chen vào đơn có sẵn?',
        'Đối tác nào có tỷ lệ huỷ, hoàn bất thường?',
        'Có ai vi phạm điều khoản không?'
      ],
      sample: 'Ghi chú mẫu — 1.400 đơn, 210 triệu. Trang mã 868 đơn (62%), khách mới 12%, 71% đã có giỏ. Blogger 252 (18%), khách mới 74%, huỷ 4%. Đối tác X 210 đơn/2 ngày, huỷ 38%, địa chỉ trùng, ~31 triệu. 3 đối tác đặt từ khoá "NOVA". Tạm giữ tối đa 10 ngày. Kế toán cần trước 12:00 ngày 4/4; trả 5/4.',
      self: [
        'Đơn nào sẽ có dù không có đối tác?',
        'Đâu là dấu hiệu gian lận?',
        'Điều khoản cho phép làm gì?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và chỉ ra giá trị thật của đối tác.',
        'Tăng 12% cho tất cả là trả thêm cho cả đơn khách đã có sẵn trong giỏ.',
        'Trả hết là trả ~31 triệu cho đơn có thể gian lận.'
      ],
      sample: 'Ví dụ cho phát hiện "đối tác X" — Số liệu: 210 đơn trong 2 ngày, 38% bị huỷ hoặc hoàn, nhiều đơn giao cùng vài địa chỉ; hoa hồng tạm tính khoảng 31 triệu.',
      self: [
        'Phát hiện có số không?',
        'Có chỉ ra đối tác nào thật sự có giá trị không?',
        'Có dựa vào điều khoản không?'
      ]
    },
    post: {
      title: 'Viết email Kế toán trưởng',
      guided: [
        'Gửi chị Thu, đồng gửi chị Trang. Câu đầu: việc chị cần làm và hạn.',
        'Nêu số tiền tạm giữ, lý do theo điều khoản, thời hạn kiểm tra, phần còn lại trả đúng hạn.',
        'Chỉ đính kèm bảng bằng chứng đã che thông tin khách.'
      ],
      sample: 'Tiêu đề: Tạm giữ ~31 triệu hoa hồng của đối tác X, trả đúng hạn phần còn lại. Nội dung: Chị Thu ơi, chị giúp em tạm giữ khoảng 31 triệu hoa hồng của đối tác X trong đợt trả 5/4, các đối tác khác vẫn trả đúng hạn. Đối tác X có 210 đơn trong 2 ngày, 38% bị huỷ hoặc hoàn, nhiều đơn cùng địa chỉ. Theo điều khoản, công ty được tạm giữ tối đa 10 ngày để kiểm tra; em sẽ báo kết quả trước 15/4, đơn hợp lệ sẽ trả bổ sung. Em gửi kèm bảng bằng chứng đã che thông tin khách.',
      self: [
        'Chị Thu đọc câu đầu có biết phải làm gì không?',
        'Có căn cứ điều khoản không?',
        'Có gửi dữ liệu khách không?'
      ]
    },
    plan: {
      title: 'Điều chỉnh và chỉ số',
      guided: [
        'Điều chỉnh tốt trả nhiều hơn cho khách mới, ít hơn cho đơn có sẵn, và chặn vi phạm.',
        'Tăng cho tất cả hay dừng cả chương trình đều bỏ qua khác biệt giữa các đối tác.',
        'Chỉ số tốt đo khách mới và chi phí trên đơn thật.'
      ],
      sample: 'Điều chỉnh: tạm giữ đối tác X theo điều khoản; hoa hồng 10% khách mới, 3% khách cũ; nhắc cấm từ khoá thương hiệu. Chỉ số: tỷ lệ khách mới (lên trên 50%) và hoa hồng trên mỗi đơn không bị huỷ.',
      self: [
        'Có trả đúng cho giá trị thật không?',
        'Có chặn được gian lận không?',
        'Chỉ số có đo khách mới không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Trang',
      guided: [
        'Trả lời thẳng: trả thế nào, đổi gì.',
        'Trả lời 2 ý kiến bằng số liệu và điều khoản.',
        'Nêu chỉ số.'
      ],
      sample: 'Tháng 3 trả đúng hạn cho các đối tác, trừ khoảng 31 triệu của đối tác X: 210 đơn trong 2 ngày, huỷ 38%, cùng địa chỉ; điều khoản cho tạm giữ 10 ngày. Tăng 12% cho tất cả là trả thêm cho trang mã giảm giá, nơi 62% đơn nhưng 71% khách đã có giỏ và chỉ 12% khách mới; blogger mới là nhóm mang khách mới (74%). Trả hết cho nhanh là trả cho đơn có thể gian lận. Em đề xuất hoa hồng theo loại khách và nhắc cấm từ khoá thương hiệu. Em theo dõi tỷ lệ khách mới và hoa hồng trên đơn không bị huỷ.',
      self: [
        'Bạn có nêu phát hiện bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có dựa vào điều khoản không?'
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
        'Nếu là một blogger làm thật, bạn thấy cách trả hoa hồng mới có công bằng không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('raise12')) notes.push('Tăng cho tất cả là trả thêm cho đơn khách đã có sẵn trong giỏ.');
    if (has('payall')) notes.push('Trả hết là trả ~31 triệu cho đơn có dấu hiệu gian lận; điều khoản cho tạm giữ 10 ngày.');
    if (has('morecoupon')) notes.push('Trang mã giảm giá chỉ 12% khách mới, 71% khách đã có giỏ.');
    if (has('stopall')) notes.push('Dừng cả chương trình mất luôn blogger mang về 74% khách mới.');
    if (!has('fraud')) notes.push('Kiểm tra lại đối tác X: 210 đơn/2 ngày, huỷ 38%.');
    if (p.post.channel === 'allpartners') notes.push('Việc tạm giữ thanh toán cần Kế toán làm, không cần gửi mọi đối tác.');
    if (p.post.channel === 'partnerx') notes.push('Không cáo buộc trước khi kiểm tra xong; báo lý do tạm giữ theo điều khoản.');
    if (p.post.channel === 'forum') notes.push('Không đưa vụ việc lên mạng xã hội.');
    if (p.post.quote === 'custlist') notes.push('Danh sách khách có dữ liệu cá nhân; Kế toán không cần.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/31|tạm giữ/.test(text)) notes.push('Email chưa nêu số tiền tạm giữ.');
    if (!/10 ngày|điều khoản|5\/4|4\/4/.test(text)) notes.push('Email chưa nêu căn cứ hoặc thời hạn.');
    if (p.plan.channels.includes('raiseall')) notes.push('Tăng 12% cho tất cả tăng chi phí cho đơn có sẵn.');
    if (p.plan.channels.includes('stopprogram')) notes.push('Dừng chương trình bỏ cả đối tác mang khách mới.');
    if (p.plan.kpis.every(k => ['clicks', 'signups'].includes(k))) notes.push('Lượt nhấp và số đối tác đăng ký không đo được đơn thật.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà soát hoa hồng tiếp thị liên kết 1.400 đơn trước ngày trả: tạm giữ ~31 triệu của đối tác có 38% đơn huỷ theo điều khoản, chỉ ra trang mã giảm giá chỉ 12% khách mới, đề xuất hoa hồng theo loại khách (dự án mô phỏng VAOVIEC.).'
};
