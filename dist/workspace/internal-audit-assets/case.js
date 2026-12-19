// MISSION_046 · Internal Auditor (Kiểm toán nội bộ) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Nhà cung cấp, đơn mua hàng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_046',
  role: 'Internal Auditor',
  roleVi: 'Chuyên viên Kiểm toán nội bộ',
  company: 'NOVA Commerce',
  manager: 'Chị Diệp · Trưởng Kiểm toán nội bộ',
  managerShort: 'chị Diệp',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'workpaper',
    slug: 'internal-auditor',
    storageKey: 'vaoviec-workspace-mission-046-v1',
    caseName: 'NOVA Commerce · Kiểm toán quy trình mua hàng và chọn nhà cung cấp',
    topic: 'kiểm toán nội bộ',
    tabs: { brief: 'Yêu cầu từ chị Diệp', data: 'Mẫu kiểm tra & phát hiện', evp: 'Phát hiện kiểm toán', post: 'Email Ban kiểm toán', plan: 'Khuyến nghị & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả kiểm tra mẫu 60 đơn mua hàng, dữ liệu nhà cung cấp và ý kiến phản hồi của phòng Mua hàng. Phát hiện kiểm toán tốt dựa trên bằng chứng, nói rõ rủi ro và khuyến nghị làm được.',
    pick: { count: 3, summary: 'Phát hiện', lead: 'Chọn đúng 3 phát hiện kiểm toán quan trọng nhất và ghi bằng chứng cho từng phát hiện.', placeholder: 'Bằng chứng: ví dụ “18/60 đơn trên 50 triệu chỉ có 1 báo giá, tổng 2,1 tỷ…”', error: 'Chọn đúng 3 phát hiện và ghi bằng chứng tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Kiểm toán nội bộ, NOVA Commerce', quoteSource: 'files', lead: 'Viết email tóm tắt kết quả kiểm toán gửi Ban kiểm toán. Câu đầu nêu mức đánh giá chung và phát hiện quan trọng nhất.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Kiểm toán mua hàng: cần cải thiện, 30% đơn lớn thiếu báo giá cạnh tranh', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Đánh giá chung, phát hiện kèm bằng chứng, rủi ro, khuyến nghị, ý kiến bộ phận, hạn khắc phục…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Khuyến nghị', summaryKpis: 'Chỉ số theo dõi khắc phục', lead: 'Chọn 1–3 khuyến nghị và đúng 2 chỉ số theo dõi khắc phục.', channelLegend: 'Khuyến nghị', kpiLegend: 'Chỉ số theo dõi khắc phục', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 100% đơn trên 50 triệu có 3 báo giá trước 31/3', error: 'Chọn ít nhất 1 khuyến nghị và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, mua hàng hoá và dịch vụ khoảng 80 tỷ mỗi năm.',
    'Kế hoạch kiểm toán năm nay có quy trình mua hàng vì chi phí vận hành tăng 18%.',
    'Bạn là chuyên viên kiểm toán nội bộ mới. Chị Diệp giao bạn tổng hợp kết quả gửi Ban kiểm toán.'
  ],
  roleIntro: [
    'Chuyên viên Kiểm toán nội bộ lập kế hoạch kiểm toán theo rủi ro, chọn mẫu, kiểm tra chứng từ, đánh giá kiểm soát, viết phát hiện kèm bằng chứng và khuyến nghị, rồi theo dõi khắc phục.',
    'Kiểm toán nội bộ độc lập với bộ phận được kiểm toán: không bỏ phát hiện vì bị phản đối, nhưng cũng không kết luận quá bằng chứng.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho Ban kiểm toán, chọn khuyến nghị và 2 chỉ số, rồi trả lời chị Diệp.'
  ],
  brief: {
    from: 'Chị Diệp',
    subject: 'Tổng hợp kiểm toán mua hàng',
    body: [
      'Chào em,',
      'Em tổng hợp giúp chị: (1) chọn 3 phát hiện, có bằng chứng; (2) viết email tóm tắt gửi Ban kiểm toán; (3) chọn khuyến nghị và 2 chỉ số theo dõi khắc phục.',
      'Lưu ý: anh Lực, Trưởng phòng Mua hàng, đề nghị "bỏ phát hiện nhà cung cấp vì làm xấu phòng". Có bạn trong nhóm muốn ghi "phát hiện gian lận" cho mạnh.',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'sample',
      title: 'Kiểm tra mẫu 60 đơn mua hàng trên 50 triệu',
      meta: 'Chọn ngẫu nhiên từ 9 tháng; tổng giá trị mẫu 7 tỷ',
      head: ['Phát hiện', 'Số đơn', 'Giá trị'],
      rows: [
        ['Chỉ có 1 báo giá (quy định: tối thiểu 3)', '18', '2,1 tỷ'],
        ['Tách đơn: cùng nhà cung cấp, cùng tuần, mỗi đơn dưới 50 triệu', '9 nhóm (27 đơn)', '1,2 tỷ'],
        ['Không có biên bản nghiệm thu khi thanh toán', '6', '0,5 tỷ']
      ]
    },
    {
      id: 'vendor',
      title: 'Dữ liệu nhà cung cấp',
      meta: 'Đối chiếu danh mục nhà cung cấp',
      facts: [
        'Nhà cung cấp X nhận 11/18 đơn một báo giá; giá in ấn cao hơn mức thị trường khảo sát khoảng 15%.',
        'Nhà cung cấp X có cùng địa chỉ đăng ký với một công ty mà người thân của một nhân viên Mua hàng là cổ đông (theo thông tin đăng ký doanh nghiệp công khai, chưa xác minh với nhân viên).',
        'Danh mục nhà cung cấp chưa có tờ khai xung đột lợi ích.'
      ]
    },
    {
      id: 'response',
      title: 'Ý kiến phòng Mua hàng',
      meta: 'Họp kết thúc kiểm toán',
      facts: [
        'Đồng ý về báo giá và nghiệm thu; giải thích nhiều đơn gấp nên chỉ lấy 1 báo giá.',
        'Không đồng ý phát hiện về nhà cung cấp X, đề nghị bỏ khỏi báo cáo.',
        'Cam kết dùng mẫu so sánh 3 báo giá trên hệ thống từ quý 1.'
      ]
    },
    {
      id: 'standard',
      title: 'Nguyên tắc kiểm toán nội bộ',
      meta: 'Quy chế giả lập của NOVA',
      facts: [
        'Phát hiện được báo cáo dựa trên bằng chứng; ý kiến của bộ phận được ghi kèm, không dùng để bỏ phát hiện.',
        'Dấu hiệu gian lận chưa được xác minh báo riêng cho Trưởng Kiểm toán và Ban kiểm toán, không ghi kết luận gian lận trong báo cáo phát hành rộng.',
        'Mỗi khuyến nghị có người chịu trách nhiệm và hạn khắc phục.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Ban kiểm toán', 'Chỉ dùng trong nhóm xác minh'],
      quotes: [
        { id: 'report', name: 'Báo cáo kiểm toán dự thảo kèm ý kiến phòng Mua hàng và kế hoạch khắc phục', role: 'Báo cáo chính thức', text: 'Phát hiện, bằng chứng, khuyến nghị.', consent: true },
        { id: 'personal', name: 'Hồ sơ quan hệ gia đình và thông tin cá nhân của nhân viên Mua hàng', role: 'Tài liệu xác minh', text: 'Chưa xác minh, có thông tin cá nhân.', consent: false }
      ],
      note: 'Thông tin cá nhân phục vụ xác minh chỉ chia sẻ trong nhóm xác minh theo quy trình.'
    }
  ],
  pillars: [
    { id: 'quotes', label: 'Đơn lớn thiếu báo giá cạnh tranh', meta: '18/60 đơn, 2,1 tỷ; quy định 3 báo giá' },
    { id: 'split', label: 'Dấu hiệu tách đơn để né ngưỡng 50 triệu', meta: '9 nhóm, 27 đơn, 1,2 tỷ' },
    { id: 'vendorx', label: 'Tập trung vào một nhà cung cấp, giá cao hơn thị trường, có dấu hiệu xung đột lợi ích cần xác minh', meta: '11/18 đơn; cao hơn ~15%; chưa có tờ khai xung đột lợi ích' },
    { id: 'receipt', label: 'Thanh toán không có biên bản nghiệm thu', meta: '6 đơn, 0,5 tỷ' },
    { id: 'drop', label: 'Bỏ phát hiện nhà cung cấp X theo đề nghị của phòng Mua hàng', meta: 'Giữ quan hệ' },
    { id: 'fraud', label: 'Kết luận gian lận trong báo cáo', meta: 'Cho mạnh' },
    { id: 'urgent', label: 'Chấp nhận lý do "đơn gấp" cho mọi đơn một báo giá', meta: 'Bộ phận đã giải thích' },
    { id: 'extrapolate', label: 'Kết luận cả năm thất thoát 12 tỷ bằng cách nhân tỷ lệ mẫu', meta: 'Con số lớn gây chú ý' }
  ],
  postChannels: [
    ['committee', 'Ban kiểm toán, đồng gửi chị Diệp'],
    ['allstaff', 'Toàn công ty để răn đe'],
    ['vendorx', 'Nhà cung cấp X'],
    ['purchasing', 'Nhóm chat phòng Mua hàng']
  ],
  planChannels: [
    ['threequotes', 'Hệ thống chặn duyệt đơn trên 50 triệu khi chưa đủ 3 báo giá; đơn gấp cần Giám đốc tài chính duyệt ngoại lệ'],
    ['coi', 'Tờ khai xung đột lợi ích hằng năm cho phòng Mua hàng; chuyển dấu hiệu nhà cung cấp X cho nhóm xác minh'],
    ['split', 'Báo cáo hằng tháng các đơn cùng nhà cung cấp trong 7 ngày cộng dồn vượt 50 triệu; bắt buộc nghiệm thu trước thanh toán'],
    ['fire', 'Đề nghị kỷ luật nhân viên Mua hàng ngay'],
    ['ban', 'Ngừng mua hàng từ mọi nhà cung cấp có báo giá cao hơn thị trường']
  ],
  kpis: [
    ['compliance', 'Tỷ lệ đơn trên 50 triệu có đủ 3 báo giá'],
    ['splitcount', 'Số nhóm đơn có dấu hiệu tách đơn'],
    ['overdue', 'Số khuyến nghị quá hạn khắc phục'],
    ['pages', 'Số trang báo cáo kiểm toán'],
    ['meetings', 'Số buổi họp với phòng Mua hàng']
  ],
  event: {
    id: 'E46-luc-goi',
    at: '15:10',
    from: 'Chị Diệp',
    subject: 'Anh Lực gọi',
    body: [
      'Em ơi, anh Lực gọi: "Nếu kiểm toán vẫn giữ phát hiện về nhà cung cấp X, anh sẽ báo Tổng giám đốc là kiểm toán làm khó phòng anh."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Lực thế nào?',
    hint: 'Gợi ý: phát hiện dựa trên bằng chứng, ý kiến của phòng được ghi kèm đầy đủ, phần xung đột lợi ích đang xác minh nên chưa kết luận, mời bổ sung bằng chứng.',
    min: 60
  },
  handoff: {
    subject: 'Tóm tắt kiểm toán mua hàng',
    question: 'Phát hiện nào quan trọng nhất và khuyến nghị gì? Em xử lý thế nào với đề nghị bỏ phát hiện nhà cung cấp X và ý kiến ghi "gian lận"?',
    hint: 'Nêu phát hiện kèm bằng chứng, rủi ro, khuyến nghị có người phụ trách và hạn, cách xử lý dấu hiệu chưa xác minh, chỉ số.'
  },
  stages: [['research', 'Đọc bằng chứng'], ['create', 'Phát hiện & email'], ['handoff', 'Khuyến nghị & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc bằng chứng',
      guided: [
        'Đối chiếu từng phát hiện với quy định: quy định gì, thực tế ra sao, bao nhiêu đơn, bao nhiêu tiền.',
        'Phân biệt điều đã có bằng chứng và điều mới là dấu hiệu cần xác minh.',
        'Đọc ý kiến của bộ phận và nguyên tắc kiểm toán.'
      ],
      sample: 'Ghi chú mẫu — Mẫu 60 đơn > 50 triệu, 7 tỷ. 1 báo giá: 18 đơn, 2,1 tỷ (quy định 3). Tách đơn: 9 nhóm, 27 đơn, 1,2 tỷ. Thiếu nghiệm thu: 6 đơn, 0,5 tỷ. Nhà cung cấp X: 11/18 đơn một báo giá, giá cao ~15%; dấu hiệu quan hệ với người thân nhân viên, chưa xác minh; chưa có tờ khai xung đột lợi ích. Mua hàng đồng ý 2 phát hiện, phản đối phát hiện X.',
      self: [
        'Phát hiện nào có bằng chứng đầy đủ?',
        'Điều gì mới là dấu hiệu?',
        'Mẫu 60 đơn có cho phép kết luận cả năm không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có bằng chứng: số đơn, giá trị, quy định bị vi phạm.',
        'Không bỏ phát hiện vì bị phản đối; cũng không ghi "gian lận" khi chưa xác minh.',
        'Nhân tỷ lệ mẫu ra cả năm thành con số thất thoát là vượt quá bằng chứng.'
      ],
      sample: 'Ví dụ cho phát hiện "tách đơn" — Bằng chứng: 9 nhóm gồm 27 đơn, cùng nhà cung cấp trong cùng tuần, mỗi đơn dưới 50 triệu, tổng 1,2 tỷ; khi cộng dồn, mỗi nhóm vượt ngưỡng phải lấy 3 báo giá.',
      self: [
        'Phát hiện có bằng chứng và số tiền không?',
        'Bạn có kết luận quá bằng chứng không?',
        'Ý kiến của bộ phận có được ghi không?'
      ]
    },
    post: {
      title: 'Viết email Ban kiểm toán',
      guided: [
        'Gửi Ban kiểm toán, đồng gửi chị Diệp. Câu đầu: mức đánh giá chung và phát hiện quan trọng nhất.',
        'Nêu phát hiện kèm bằng chứng, ý kiến phòng Mua hàng, khuyến nghị, người phụ trách, hạn; nói rõ phần xung đột lợi ích đang được xác minh riêng.',
        'Chỉ đính kèm báo cáo dự thảo. Không gửi hồ sơ cá nhân nhân viên.'
      ],
      sample: 'Tiêu đề: Kiểm toán mua hàng: cần cải thiện, 30% đơn lớn thiếu báo giá cạnh tranh. Nội dung: Kính gửi Ban kiểm toán, quy trình mua hàng được đánh giá "cần cải thiện": trong mẫu 60 đơn trên 50 triệu, 18 đơn (2,1 tỷ) chỉ có 1 báo giá, 9 nhóm đơn (1,2 tỷ) có dấu hiệu tách đơn né ngưỡng, 6 đơn (0,5 tỷ) thanh toán khi chưa nghiệm thu. Phòng Mua hàng đồng ý 2 phát hiện về báo giá và nghiệm thu, cam kết dùng mẫu so sánh 3 báo giá từ quý 1. Một nhà cung cấp nhận 11/18 đơn một báo giá với giá cao hơn thị trường khoảng 15%; dấu hiệu liên quan đang được xác minh riêng và sẽ báo cáo chị Diệp. Khuyến nghị kèm người phụ trách và hạn có trong báo cáo dự thảo đính kèm.',
      self: [
        'Ban kiểm toán đọc câu đầu có biết mức đánh giá không?',
        'Email có ghi ý kiến của phòng Mua hàng không?',
        'Có câu nào kết luận gian lận hay lộ thông tin cá nhân không?'
      ]
    },
    plan: {
      title: 'Khuyến nghị và chỉ số',
      guided: [
        'Khuyến nghị tốt sửa nguyên nhân, có người phụ trách và hạn: kiểm soát trên hệ thống, tờ khai xung đột lợi ích, phát hiện tách đơn.',
        'Kỷ luật ngay hay ngừng mọi nhà cung cấp là vượt bằng chứng.',
        'Chỉ số tốt đo việc khắc phục: tỷ lệ tuân thủ báo giá, số nhóm tách đơn, khuyến nghị quá hạn.'
      ],
      sample: 'Khuyến nghị: hệ thống chặn đơn > 50 triệu thiếu 3 báo giá (Trưởng phòng Mua hàng, 31/3); tờ khai xung đột lợi ích và chuyển dấu hiệu X cho nhóm xác minh; báo cáo tách đơn hằng tháng và nghiệm thu bắt buộc. Chỉ số: tỷ lệ đơn đủ 3 báo giá (100%) và số khuyến nghị quá hạn (0).',
      self: [
        'Khuyến nghị có sửa đúng nguyên nhân không?',
        'Có người phụ trách và hạn không?',
        'Chỉ số có đo được việc khắc phục không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Diệp',
      guided: [
        'Trả lời thẳng: phát hiện nào quan trọng nhất, khuyến nghị gì.',
        'Trả lời đề nghị bỏ phát hiện và ý kiến ghi "gian lận" bằng nguyên tắc kiểm toán.',
        'Nêu chỉ số.'
      ],
      sample: 'Phát hiện quan trọng nhất là đơn lớn thiếu báo giá cạnh tranh: 18/60 đơn, 2,1 tỷ, trong đó 11 đơn vào cùng nhà cung cấp X với giá cao hơn thị trường khoảng 15%; kèm 9 nhóm tách đơn (1,2 tỷ) và 6 đơn thiếu nghiệm thu. Em giữ phát hiện X vì có bằng chứng, ghi kèm ý kiến phản đối của phòng Mua hàng. Em không ghi "gian lận" vì dấu hiệu quan hệ với người thân nhân viên chưa xác minh; phần này báo riêng chị và chuyển nhóm xác minh. Em cũng không nhân tỷ lệ mẫu thành con số thất thoát cả năm. Khuyến nghị: chặn trên hệ thống, tờ khai xung đột lợi ích, báo cáo tách đơn. Em theo dõi tỷ lệ đơn đủ 3 báo giá và số khuyến nghị quá hạn.',
      self: [
        'Bạn có giữ phát hiện có bằng chứng không?',
        'Bạn có tránh kết luận quá bằng chứng không?',
        'Khuyến nghị có người phụ trách và hạn không?'
      ]
    },
    feedback: {
      title: 'Đọc nhận xét và sửa bài',
      guided: [
        'Đọc từng tiêu chí chưa đạt và phần gợi ý. Sửa đúng chỗ được góp ý trước khi nộp lại.',
        'Mỗi lần nộp lại là một phiên bản mới, bạn có thể so sánh trong Hồ sơ trải nghiệm.'
      ],
      self: [
        'Tiêu chí nào chưa đạt và bằng chứng nào giúp bạn sửa?',
        'Nếu là phòng Mua hàng, bạn có thấy báo cáo công bằng không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('drop')) notes.push('Phát hiện có bằng chứng được giữ; ý kiến phản đối của bộ phận được ghi kèm.');
    if (has('fraud')) notes.push('Dấu hiệu chưa xác minh không được ghi là gian lận trong báo cáo; báo riêng và chuyển xác minh.');
    if (has('urgent')) notes.push('"Đơn gấp" cần được duyệt ngoại lệ; 18 đơn và 9 nhóm tách đơn cho thấy vấn đề lặp lại.');
    if (has('extrapolate')) notes.push('Mẫu 60 đơn không đủ để kết luận con số thất thoát cả năm.');
    if (!has('quotes')) notes.push('Kiểm tra lại phát hiện báo giá: 18/60 đơn, 2,1 tỷ chỉ có 1 báo giá.');
    if (p.post.channel === 'allstaff') notes.push('Báo cáo kiểm toán gửi Ban kiểm toán, không phát hành toàn công ty.');
    if (p.post.channel === 'vendorx') notes.push('Kết quả kiểm toán không gửi nhà cung cấp.');
    if (p.post.channel === 'purchasing') notes.push('Tóm tắt kết quả cần gửi Ban kiểm toán; phòng Mua hàng đã trao đổi ở buổi họp kết thúc.');
    if (p.post.quote === 'personal') notes.push('Hồ sơ cá nhân phục vụ xác minh chỉ dùng trong nhóm xác minh.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (/gian lận/.test(text) && !/chưa|không|xác minh/.test(text)) notes.push('Email có vẻ kết luận gian lận khi chưa xác minh.');
    if (!/báo giá/.test(text)) notes.push('Email chưa nêu phát hiện về báo giá cạnh tranh.');
    if (p.plan.channels.includes('fire')) notes.push('Kỷ luật cần kết quả xác minh, không đề nghị ngay từ dấu hiệu.');
    if (p.plan.channels.includes('ban')) notes.push('Ngừng mọi nhà cung cấp giá cao là vượt bằng chứng và gây gián đoạn.');
    if (p.plan.kpis.every(k => ['pages', 'meetings'].includes(k))) notes.push('Số trang báo cáo và số buổi họp không cho biết rủi ro có được khắc phục.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Kiểm toán quy trình mua hàng qua mẫu 60 đơn (7 tỷ): phát hiện 30% đơn lớn thiếu báo giá cạnh tranh, dấu hiệu tách đơn và thanh toán thiếu nghiệm thu; viết phát hiện dựa trên bằng chứng, xử lý dấu hiệu xung đột lợi ích đúng quy trình (dự án mô phỏng VAOVIEC.).'
};
