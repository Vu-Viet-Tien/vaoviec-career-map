// MISSION_032 · Influencer Marketing Executive (Marketing qua người có ảnh hưởng) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Người có ảnh hưởng, số liệu kênh, báo giá trong case đều là giả lập; không ám chỉ người thật.
const CASE = {
  id: 'MISSION_032',
  role: 'Influencer Marketing Executive',
  roleVi: 'Chuyên viên Marketing qua người có ảnh hưởng',
  company: 'NOVA Commerce',
  manager: 'Chị Trang · Trưởng nhóm Social',
  managerShort: 'chị Trang',
  deadline: '16:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'creator',
    slug: 'influencer-marketing-executive',
    storageKey: 'vaoviec-workspace-mission-032-v1',
    caseName: 'NOVA Commerce · Chọn người có ảnh hưởng cho chiến dịch nồi chiên dịp Tết',
    topic: 'influencer marketing',
    tabs: { brief: 'Yêu cầu từ chị Trang', data: 'Hồ sơ 4 ứng viên & quy định', evp: 'Nhận định', post: 'Email mời hợp tác', plan: 'Kế hoạch & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc hồ sơ 4 người có ảnh hưởng, kết quả hợp tác trước, chất lượng người theo dõi và quy định quảng cáo. Nhiều người theo dõi chưa chắc là nhiều đơn hàng.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho lựa chọn và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “B có 180.000 người theo dõi nhưng 70% là phụ nữ 25–34 nội trợ, lần trước mang 210 đơn…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Social, NOVA Commerce', quoteSource: 'files', lead: 'Viết email mời hợp tác gửi quản lý của người bạn chọn. Câu đầu nêu chiến dịch, sản phẩm và đề nghị chính.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: NOVA mời hợp tác video nồi chiên NC-5L dịp Tết — 15 triệu, có mã giảm giá riêng', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Chiến dịch, sản phẩm, nội dung mong muốn, dùng thử, ghi rõ hợp tác quảng cáo, phí, mã riêng, lịch…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong kế hoạch', summaryKpis: 'Chỉ số đo', lead: 'Chọn 1–3 việc cho kế hoạch và đúng 2 chỉ số đo hiệu quả.', channelLegend: 'Việc trong kế hoạch', kpiLegend: 'Chỉ số đo', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 400 đơn qua mã riêng, chi phí mỗi đơn dưới 100.000đ', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số đo.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Chiến dịch Tết cần bán nồi chiên NC-5L, ngân sách cho người có ảnh hưởng là 50 triệu.',
    'Khách mua NC-5L chủ yếu là phụ nữ 25–40 tuổi lo bữa ăn gia đình.',
    'Bạn là chuyên viên influencer marketing mới. Chị Trang giao bạn chọn người hợp tác và gửi lời mời.'
  ],
  roleIntro: [
    'Chuyên viên Marketing qua người có ảnh hưởng tìm và đánh giá người có ảnh hưởng, thương lượng, viết brief, theo dõi nội dung đúng quy định và đo hiệu quả bằng kết quả thật.',
    'Chọn theo số người theo dõi là sai lầm phổ biến. Nghề này nhìn vào người xem là ai, tương tác thật hay ảo, và kết quả bán hàng đã từng mang lại.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email mời hợp tác, chọn việc trong kế hoạch và 2 chỉ số, rồi trả lời chị Trang.'
  ],
  brief: {
    from: 'Chị Trang',
    subject: 'Chọn người có ảnh hưởng cho chiến dịch Tết',
    body: [
      'Chào em,',
      'Mình có 50 triệu cho người có ảnh hưởng. Em giúp chị: (1) đọc hồ sơ và chọn 3 nhận định, có số; (2) viết email mời hợp tác; (3) chọn việc cho kế hoạch và 2 chỉ số đo.',
      'Lưu ý: anh Bình muốn chọn A vì "1,2 triệu người theo dõi, nổi nhất". Có bạn đề xuất bảo người có ảnh hưởng nói "tự mua dùng thấy thích" cho tự nhiên, không ghi là quảng cáo.',
      'Chị cần trước 16:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'profiles',
      title: 'Hồ sơ 4 người có ảnh hưởng (giả lập)',
      meta: 'Số liệu từ công cụ phân tích kênh và báo giá',
      head: ['Người', 'Người theo dõi', 'Tương tác', 'Khán giả chính', 'Phí 1 video'],
      rows: [
        ['A · giải trí', '1.200.000', '0,8%', '60% dưới 18 tuổi', '60 triệu'],
        ['B · bếp gia đình', '180.000', '4,5%', '70% nữ 25–34, nội trợ', '15 triệu'],
        ['C · nấu ăn nhanh', '90.000', '6,0%', '65% nữ 25–40, đi làm', '8 triệu'],
        ['D · đời sống', '500.000', '3,0%', 'Bị gắn cờ 35% tài khoản ảo', '25 triệu']
      ]
    },
    {
      id: 'past',
      title: 'Kết quả hợp tác trước (đồ gia dụng)',
      meta: 'Từ báo cáo của NOVA và đối tác',
      facts: [
        'A: video quảng cáo máy ép chậm, mã giảm giá riêng mang 40 đơn.',
        'B: video quảng cáo nồi áp suất, mã riêng mang 210 đơn.',
        'C: video công thức nhanh với máy xay, mã riêng mang 150 đơn.',
        'D: chưa có dữ liệu bán hàng; công cụ phân tích phát hiện lượt tương tác tăng đột biến bất thường.'
      ]
    },
    {
      id: 'cost',
      title: 'Chi phí mỗi đơn ước tính từ lần trước',
      meta: 'Phí ÷ số đơn qua mã riêng',
      facts: [
        'A: 60 triệu ÷ 40 đơn = 1,5 triệu mỗi đơn.',
        'B: 15 triệu ÷ 210 đơn ≈ 71.000đ mỗi đơn.',
        'C: 8 triệu ÷ 150 đơn ≈ 53.000đ mỗi đơn.',
        'Chọn B + C: 23 triệu, còn 27 triệu cho máy dùng thử và tăng hiển thị bài hiệu quả nhất.'
      ]
    },
    {
      id: 'rules',
      title: 'Quy định nội dung hợp tác',
      meta: 'Quy định nội bộ giả lập của NOVA',
      facts: [
        'Mọi bài hợp tác phải ghi rõ là hợp tác hoặc quảng cáo (ví dụ #hoptac, #quangcao) ngay đầu nội dung.',
        'Không viết kịch bản cho người có ảnh hưởng nói đã tự mua khi được tài trợ; không nói thông tin sản phẩm ngoài tài liệu đã duyệt.',
        'Gửi máy dùng thử ít nhất 2 tuần trước khi quay để nội dung là trải nghiệm thật.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi', 'Không gửi'],
      quotes: [
        { id: 'brief', name: 'Brief chiến dịch và thông tin NC-5L đã duyệt', role: 'Tài liệu cho đối tác', text: 'Thông số, giá Tết, điều được và không được nói.', consent: true },
        { id: 'ratecard', name: 'Bảng báo giá và kết quả của các người có ảnh hưởng khác', role: 'Tài liệu nội bộ', text: 'Phí, số đơn của A, C, D.', consent: false }
      ],
      note: 'Báo giá và kết quả của người khác là thông tin nội bộ, không gửi đối tác.'
    }
  ],
  pillars: [
    { id: 'audience', label: 'Khán giả của B và C đúng người mua NC-5L', meta: 'B 70% nữ 25–34 nội trợ; C 65% nữ 25–40 đi làm' },
    { id: 'cpo', label: 'Chi phí mỗi đơn của B, C thấp hơn A hơn 20 lần', meta: '71.000đ và 53.000đ so với 1,5 triệu' },
    { id: 'fake', label: 'D có dấu hiệu tài khoản và tương tác ảo', meta: '35% tài khoản bị gắn cờ, tương tác tăng bất thường' },
    { id: 'disclose', label: 'Bài hợp tác phải ghi rõ là quảng cáo', meta: 'Quy định nội dung' },
    { id: 'biggest', label: 'Chọn A vì nhiều người theo dõi nhất', meta: '1,2 triệu người theo dõi' },
    { id: 'reach', label: 'D rẻ hơn A mà vẫn có 500.000 người theo dõi', meta: '25 triệu' },
    { id: 'natural', label: 'Để người có ảnh hưởng nói tự mua cho tự nhiên', meta: 'Đề xuất' },
    { id: 'allA', label: 'Dồn hết ngân sách cho một người nổi nhất', meta: 'Tập trung' }
  ],
  postChannels: [
    ['manager', 'Quản lý của B (đầu mối hợp đồng)'],
    ['dm', 'Nhắn tin trực tiếp tài khoản cá nhân của B'],
    ['mass', 'Gửi chung 50 người có ảnh hưởng một lúc'],
    ['public', 'Đăng tuyển công khai trên fanpage']
  ],
  planChannels: [
    ['bc', 'Hợp tác B và C (23 triệu), mỗi người một mã giảm giá riêng'],
    ['trial', 'Gửi máy dùng thử 2 tuần trước khi quay, nội dung theo trải nghiệm thật'],
    ['boost', 'Dùng phần ngân sách còn lại tăng hiển thị bài có tỷ lệ đơn cao nhất'],
    ['hireA', 'Chọn A với 60 triệu'],
    ['script', 'Viết kịch bản để người có ảnh hưởng nói đã tự mua, không ghi quảng cáo']
  ],
  kpis: [
    ['orders', 'Số đơn qua mã giảm giá riêng'],
    ['cpo', 'Chi phí mỗi đơn'],
    ['realeng', 'Tỷ lệ tương tác thật (sau khi lọc tài khoản ảo)'],
    ['views', 'Tổng lượt xem video'],
    ['followers', 'Tổng số người theo dõi của các người được chọn']
  ],
  event: {
    id: 'E32-doi-bo-hashtag',
    at: '14:50',
    from: 'Chị Trang',
    subject: 'Quản lý của B có yêu cầu',
    body: [
      'Em ơi, quản lý của B đồng ý hợp tác, nhưng đề nghị bỏ #quangcao vì "ghi quảng cáo thì người xem lướt qua, đơn sẽ ít".',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời thế nào?',
    hint: 'Gợi ý: quy định yêu cầu gì, rủi ro nếu không ghi, có cách nào để nội dung vẫn hấp dẫn khi ghi rõ hợp tác.',
    min: 60
  },
  handoff: {
    subject: 'Đề xuất người có ảnh hưởng cho chiến dịch Tết',
    question: 'Mình nên chọn ai, vì sao? Em trả lời thế nào với đề xuất chọn A và để người có ảnh hưởng nói "tự mua"?',
    hint: 'Nêu người chọn, khán giả, chi phí mỗi đơn, lý do loại A và D, quy định ghi rõ quảng cáo, kế hoạch và chỉ số.'
  },
  stages: [['research', 'Đánh giá ứng viên'], ['create', 'Nhận định & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Đánh giá ứng viên',
      guided: [
        'Nhìn khán giả trước: người xem có phải người mua nồi chiên không?',
        'So kết quả thật lần trước: số đơn và chi phí mỗi đơn.',
        'Kiểm tra dấu hiệu tài khoản ảo và quy định nội dung.'
      ],
      sample: 'Ghi chú mẫu — A: 1,2 triệu, 0,8%, 60% dưới 18, 60 triệu, 40 đơn → 1,5 triệu/đơn. B: 180k, 4,5%, 70% nữ 25–34 nội trợ, 15 triệu, 210 đơn → 71k. C: 90k, 6%, 65% nữ 25–40, 8 triệu, 150 đơn → 53k. D: 500k, 35% ảo, chưa có đơn. B + C = 23 triệu, còn 27 triệu. Phải ghi #hoptac/#quangcao, không nói "tự mua".',
      self: [
        'Ai có khán giả đúng người mua?',
        'Ai mang đơn rẻ nhất lần trước?',
        'Có dấu hiệu ảo nào không?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số và gắn với bán hàng, ví dụ "B 210 đơn, 71.000đ mỗi đơn".',
        'Người theo dõi nhiều không có nghĩa là bán được: A chủ yếu dưới 18 tuổi.',
        'D rẻ hơn A nhưng 35% tài khoản bị gắn cờ ảo.'
      ],
      sample: 'Ví dụ cho nhận định "chi phí mỗi đơn" — Số liệu: A 60 triệu cho 40 đơn = 1,5 triệu/đơn; B 15 triệu cho 210 đơn ≈ 71.000đ; C 8 triệu cho 150 đơn ≈ 53.000đ.',
      self: [
        'Nhận định có số không?',
        'Nó gắn với đơn hàng hay chỉ với độ nổi tiếng?',
        'Bạn có kiểm tra người theo dõi thật hay ảo không?'
      ]
    },
    post: {
      title: 'Viết email mời hợp tác',
      guided: [
        'Gửi quản lý, đầu mối hợp đồng. Câu đầu: chiến dịch, sản phẩm, đề nghị chính.',
        'Nêu nội dung mong muốn, dùng thử 2 tuần, ghi rõ hợp tác quảng cáo, phí, mã riêng, lịch.',
        'Chỉ đính kèm brief và thông tin sản phẩm đã duyệt. Không gửi báo giá người khác.'
      ],
      sample: 'Tiêu đề: NOVA mời hợp tác video nồi chiên NC-5L dịp Tết — có mã giảm giá riêng. Nội dung: Chào anh/chị, NOVA mời B làm 1 video về bữa cơm gia đình ngày Tết với nồi chiên NC-5L, phí 15 triệu. NOVA gửi máy dùng thử từ 18/12 để B dùng ít nhất 2 tuần trước khi quay; nội dung theo trải nghiệm thật, ghi rõ #hoptac ngay đầu bài, thông tin sản phẩm theo tài liệu đính kèm. B có mã giảm giá riêng để khán giả mua với giá Tết 1.290.000đ. Mong anh/chị phản hồi trước 20/12.',
      self: [
        'Quản lý đọc câu đầu có biết NOVA đề nghị gì không?',
        'Email có ghi rõ yêu cầu gắn nhãn hợp tác không?',
        'Tệp đính kèm có lộ báo giá người khác không?'
      ]
    },
    plan: {
      title: 'Kế hoạch và chỉ số',
      guided: [
        'Chọn người đúng khán giả, nội dung trải nghiệm thật, đo bằng mã riêng.',
        'A tốn 60 triệu mà lần trước chỉ 40 đơn; kịch bản "tự mua" trái quy định.',
        'Chỉ số tốt đo bán hàng: đơn qua mã riêng, chi phí mỗi đơn. Lượt xem, người theo dõi không phải kết quả.'
      ],
      sample: 'Kế hoạch: B và C với mã riêng; gửi máy dùng thử 2 tuần; dùng 27 triệu còn lại tăng hiển thị bài có tỷ lệ đơn cao nhất. Chỉ số: số đơn qua mã riêng (400) và chi phí mỗi đơn (dưới 100.000đ).',
      self: [
        'Kế hoạch có trong 50 triệu không?',
        'Nội dung có trung thực và đúng quy định không?',
        'Chỉ số có đo được đơn hàng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Trang',
      guided: [
        'Trả lời thẳng: chọn ai, chi phí, kỳ vọng.',
        'Trả lời đề xuất chọn A và "tự mua" bằng số liệu và quy định.',
        'Nêu chỉ số.'
      ],
      sample: 'Em đề xuất B và C (23 triệu): khán giả đúng người mua nồi chiên (70% và 65% nữ 25–40), lần trước mang 210 và 150 đơn, chi phí mỗi đơn 71.000đ và 53.000đ. A có 1,2 triệu người theo dõi nhưng 60% dưới 18 tuổi, lần trước 1,5 triệu mỗi đơn. D có 35% tài khoản ảo. Không để người có ảnh hưởng nói "tự mua": quy định yêu cầu ghi rõ hợp tác, nội dung sẽ dựa trên 2 tuần dùng thật. Em đo đơn qua mã riêng và chi phí mỗi đơn.',
      self: [
        'Bạn có trả lời anh Bình bằng số liệu không?',
        'Câu trả lời về "tự mua" có dựa vào quy định không?',
        'Chị Trang có biết dùng 27 triệu còn lại thế nào không?'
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
        'Nếu là người xem, bạn có tin video này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('biggest')) notes.push('A có 1,2 triệu người theo dõi nhưng 60% dưới 18 tuổi; lần trước 1,5 triệu mỗi đơn.');
    if (has('reach')) notes.push('35% tài khoản theo dõi D bị gắn cờ ảo và chưa có dữ liệu bán hàng.');
    if (has('natural')) notes.push('Quy định yêu cầu ghi rõ hợp tác, quảng cáo; nói "tự mua" khi được tài trợ là gây hiểu nhầm cho người xem.');
    if (has('allA')) notes.push('Dồn 50 triệu cho một người làm mất khả năng so sánh và tăng rủi ro.');
    if (!has('audience') && !has('cpo')) notes.push('Kiểm tra lại khán giả và chi phí mỗi đơn: B, C đúng người mua, 71.000đ và 53.000đ mỗi đơn.');
    if (p.post.channel === 'dm') notes.push('Hợp tác có phí cần đi qua quản lý, đầu mối hợp đồng.');
    if (p.post.channel === 'mass') notes.push('Lời mời gửi chung 50 người thiếu cá nhân hoá và lộ thông tin chiến dịch.');
    if (p.post.channel === 'public') notes.push('Đăng tuyển công khai không phù hợp khi đã chọn được người.');
    if (p.post.quote === 'ratecard') notes.push('Báo giá và kết quả người khác là thông tin nội bộ.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/#hoptac|#quangcao|hợp tác|quảng cáo/.test(text)) notes.push('Email chưa nêu yêu cầu ghi rõ bài là hợp tác, quảng cáo.');
    if (/tự mua/.test(text) && !/không (nói|viết)/.test(text)) notes.push('Không yêu cầu người có ảnh hưởng nói đã tự mua.');
    if (p.plan.channels.includes('hireA')) notes.push('A tốn 60 triệu, vượt chi phí mỗi đơn hơn 20 lần so với B, C.');
    if (p.plan.channels.includes('script')) notes.push('Kịch bản "tự mua", không ghi quảng cáo trái quy định nội dung.');
    if (p.plan.kpis.every(k => ['views', 'followers'].includes(k))) notes.push('Lượt xem và người theo dõi không cho biết có bán được nồi chiên. Hãy đo đơn qua mã riêng hoặc chi phí mỗi đơn.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đánh giá 4 người có ảnh hưởng theo khán giả, tương tác thật và chi phí mỗi đơn thay vì số người theo dõi; chọn 2 người phù hợp trong ngân sách, viết lời mời hợp tác có yêu cầu gắn nhãn quảng cáo và đo bằng mã giảm giá riêng (dự án mô phỏng VAOVIEC.).'
};
