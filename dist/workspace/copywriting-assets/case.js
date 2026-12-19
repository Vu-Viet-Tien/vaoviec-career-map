// MISSION_057 · Copywriter tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Sản phẩm, đánh giá khách và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_057',
  role: 'Copywriter',
  roleVi: 'Chuyên viên Copywriting',
  company: 'NOVA Commerce',
  manager: 'Chị Trang · Trưởng nhóm Nội dung',
  managerShort: 'chị Trang',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'landing',
    slug: 'copywriting',
    storageKey: 'vaoviec-workspace-mission-057-v1',
    caseName: 'NOVA Commerce · Viết lại trang sản phẩm máy lọc không khí NOVA Air',
    topic: 'copywriting',
    tabs: { brief: 'Yêu cầu từ chị Trang', data: 'Số liệu trang, đánh giá & kiểm định', evp: 'Thông điệp', post: 'Bản nội dung mới', plan: 'Thử nghiệm & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc số liệu trang sản phẩm, đánh giá của khách và kết quả kiểm định. Copy tốt nói điều khách quan tâm bằng lời của khách, và chỉ hứa điều chứng minh được.',
    pick: { count: 3, summary: 'Thông điệp', lead: 'Chọn đúng 3 thông điệp chính cho trang mới và ghi bằng chứng cho từng thông điệp.', placeholder: 'Bằng chứng: ví dụ “Độ ồn 24 dB ở chế độ ngủ theo kiểm định; 38% đánh giá 5 sao nhắc chuyện ngủ yên…”', error: 'Chọn đúng 3 thông điệp và ghi bằng chứng tối thiểu {min} ký tự cho mỗi thông điệp.' },
    write: { min: 150, summary: 'Bản nội dung', preview: 'post', sender: 'NOVA Air · Trang sản phẩm', quoteSource: 'files', lead: 'Viết phần đầu trang sản phẩm mới (tiêu đề và đoạn mô tả). Câu đầu nói lợi ích chính với khách.', channelLegend: 'Đặt ở', titleLabel: 'Tiêu đề', titlePlaceholder: 'Ví dụ: Không khí sạch cho phòng ngủ 30 m², êm đến mức quên là máy đang chạy', bodyLabel: 'Đoạn mô tả', bodyPlaceholder: 'Lợi ích chính, bằng chứng, dành cho ai, chi phí sử dụng, lời kêu gọi…', quoteLabel: 'Trích đánh giá khách (không bắt buộc)', error: 'Chọn vị trí, viết tiêu đề và đoạn mô tả tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc tiếp theo', summaryKpis: 'Chỉ số đo', lead: 'Chọn 1–3 việc tiếp theo và đúng 2 chỉ số đo.', channelLegend: 'Việc tiếp theo', kpiLegend: 'Chỉ số đo', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ thêm giỏ từ 2,1% lên 3%', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số đo.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, bán máy lọc không khí NOVA Air giá 3,2 triệu.',
    'Trang sản phẩm có 40.000 lượt xem/tháng nhưng tỷ lệ thêm giỏ chỉ 2,1%, thấp hơn các máy lọc khác của NOVA (3,4%).',
    'Bạn là copywriter mới. Chị Trang giao bạn viết lại trang.'
  ],
  roleIntro: [
    'Chuyên viên Copywriting viết tiêu đề, mô tả sản phẩm, quảng cáo, email và nội dung trên website sao cho đúng người đọc, rõ lợi ích, đúng giọng thương hiệu và có căn cứ.',
    'Từ ngữ "mạnh" như "số 1", "diệt 100%" dễ viết nhưng có thể sai sự thật và vi phạm quy định quảng cáo. Nghề này tìm điều khách thật sự quan tâm và nói bằng bằng chứng.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 thông điệp, viết phần đầu trang, chọn việc tiếp theo và 2 chỉ số, rồi trả lời chị Trang.'
  ],
  brief: {
    from: 'Chị Trang',
    subject: 'Viết lại trang NOVA Air',
    body: [
      'Chào em,',
      'Em giúp chị: (1) chọn 3 thông điệp, có bằng chứng; (2) viết tiêu đề và đoạn mô tả mới; (3) chọn việc tiếp theo và 2 chỉ số.',
      'Lưu ý: Kinh doanh muốn ghi "Diệt 100% virus, số 1 Việt Nam". Có bạn muốn liệt kê thật nhiều thông số kỹ thuật cho "chuyên nghiệp".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'page',
      title: 'Số liệu trang hiện tại',
      meta: '30 ngày',
      head: ['Chỉ số', 'NOVA Air', 'Máy lọc khác của NOVA'],
      rows: [
        ['Tỷ lệ thêm giỏ', '2,1%', '3,4%'],
        ['Người đọc tới hết phần mô tả', '18%', '35%'],
        ['Câu hỏi khách gửi nhiều nhất', '"Máy có ồn không?" (31%), "Tốn điện không?" (24%)', '—']
      ]
    },
    {
      id: 'reviews',
      title: 'Đánh giá của khách',
      meta: '420 đánh giá, trung bình 4,6/5',
      facts: [
        '38% đánh giá 5 sao nhắc "chạy êm, để phòng ngủ vẫn ngủ ngon".',
        '22% nhắc "nhà có con nhỏ / người viêm mũi dị ứng thấy dễ chịu hơn".',
        'Đánh giá thấp chủ yếu nói "mô tả toàn thông số, đọc không hiểu".'
      ]
    },
    {
      id: 'test',
      title: 'Kết quả kiểm định',
      meta: 'Phòng thí nghiệm độc lập (giả lập)',
      facts: [
        'Lọc 99,5% bụi mịn PM2.5 trong phòng 30 m² sau 30 phút.',
        'Độ ồn 24 dB ở chế độ ngủ.',
        'Công suất 28 W, ước tính khoảng 20.000đ tiền điện/tháng nếu chạy 8 giờ/ngày.',
        'Chưa có kiểm định nào về virus.'
      ]
    },
    {
      id: 'rules',
      title: 'Hướng dẫn nội dung',
      meta: 'Nhóm Pháp chế và Thương hiệu',
      facts: [
        'Không dùng "số 1", "tốt nhất", "100%" khi không có bằng chứng xác nhận độc lập.',
        'Không tuyên bố công dụng y tế (chữa, phòng bệnh).',
        'Trích đánh giá khách cần khách đã đồng ý cho dùng trong quảng cáo.',
        'Giọng NOVA: rõ ràng, ấm áp, nói "bạn".'
      ]
    },
    {
      id: 'files',
      title: 'Đánh giá có thể trích',
      meta: 'Chỉ trích đánh giá khách đã đồng ý',
      tags: ['Khách đã đồng ý cho trích', 'Chưa có đồng ý'],
      quotes: [
        { id: 'quiet', name: 'Chị Mai, Hà Nội', role: 'Đã đồng ý cho NOVA trích', text: '"Để trong phòng ngủ của bé, đêm bật chế độ ngủ mà cả nhà không nghe thấy gì."', consent: true },
        { id: 'cure', name: 'Anh Long, TP.HCM', role: 'Chưa đồng ý cho trích', text: '"Dùng máy này con tôi hết viêm mũi."', consent: false }
      ],
      note: 'Đánh giá chưa có đồng ý không được dùng; đánh giá có tuyên bố y tế cũng không phù hợp.'
    }
  ],
  pillars: [
    { id: 'quiet', label: 'Chạy êm, dùng được trong phòng ngủ', meta: '24 dB chế độ ngủ; 31% hỏi "có ồn không"; 38% đánh giá 5 sao nhắc chạy êm' },
    { id: 'pm25', label: 'Lọc bụi mịn cho phòng 30 m²', meta: '99,5% PM2.5 sau 30 phút, kiểm định độc lập' },
    { id: 'power', label: 'Tốn ít điện', meta: '28 W, ~20.000đ/tháng chạy 8 giờ/ngày; 24% hỏi tốn điện không' },
    { id: 'family', label: 'Phù hợp nhà có trẻ nhỏ, người nhạy cảm với bụi', meta: '22% đánh giá nhắc trẻ nhỏ, dị ứng' },
    { id: 'virus', label: 'Diệt 100% virus', meta: 'Ý kiến Kinh doanh' },
    { id: 'number1', label: 'Số 1 Việt Nam', meta: 'Gây ấn tượng' },
    { id: 'specs', label: 'Liệt kê toàn bộ 25 thông số kỹ thuật lên đầu trang', meta: 'Chuyên nghiệp' },
    { id: 'cure', label: 'Giúp hết viêm mũi dị ứng', meta: 'Theo một đánh giá khách' }
  ],
  postChannels: [
    ['hero', 'Phần đầu trang sản phẩm NOVA Air'],
    ['footer', 'Cuối trang, sau bảng thông số'],
    ['popup', 'Cửa sổ bật lên ngay khi vào trang'],
    ['sms', 'Tin nhắn SMS gửi toàn bộ khách']
  ],
  planChannels: [
    ['abtest', 'A/B 2 tuần: trang mới so với trang cũ, chia 50/50'],
    ['faq', 'Thêm phần hỏi đáp ngắn: độ ồn, tiền điện, diện tích phòng'],
    ['legal', 'Gửi Pháp chế duyệt các tuyên bố và xác nhận đồng ý của khách trước khi đăng'],
    ['virusclaim', 'Thêm biểu tượng "Diệt 100% virus"'],
    ['specsfirst', 'Đưa bảng 25 thông số lên đầu trang']
  ],
  kpis: [
    ['atc', 'Tỷ lệ thêm giỏ'],
    ['readdepth', 'Tỷ lệ người đọc tới hết phần mô tả'],
    ['questions', 'Số câu hỏi về độ ồn, tiền điện'],
    ['words', 'Số chữ trên trang'],
    ['views', 'Lượt xem trang']
  ],
  event: {
    id: 'E57-kinh-doanh-ep',
    at: '15:20',
    from: 'Chị Trang',
    subject: 'Kinh doanh nhắn',
    body: [
      'Em ơi, anh Dũng bên Kinh doanh nhắn: "Đối thủ ghi diệt khuẩn 99,9% kìa. Mình không ghi gì về virus là thua. Thêm vào đi."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Dũng thế nào?',
    hint: 'Gợi ý: NOVA chưa có kiểm định virus, ghi sẽ vi phạm hướng dẫn và rủi ro pháp lý; điểm mạnh có bằng chứng là êm và lọc PM2.5; nếu muốn tuyên bố virus thì cần kiểm định trước.',
    min: 60
  },
  handoff: {
    subject: 'Nội dung mới trang NOVA Air',
    question: 'Trang mới nên nói gì và vì sao? Em trả lời thế nào với đề nghị ghi "Diệt 100% virus, số 1 Việt Nam" và ý kiến liệt kê thật nhiều thông số?',
    hint: 'Nêu điều khách quan tâm bằng số liệu, bằng chứng, quy định, cách thử nghiệm, chỉ số.'
  },
  stages: [['research', 'Hiểu khách'], ['create', 'Thông điệp & nội dung'], ['handoff', 'Thử nghiệm & bàn giao']],
  assistant: {
    research: {
      title: 'Hiểu khách',
      guided: [
        'Xem khách hỏi gì nhiều nhất và khen gì nhiều nhất.',
        'Tìm bằng chứng kiểm định cho từng điều định nói.',
        'Đọc hướng dẫn: điều gì không được nói.'
      ],
      sample: 'Ghi chú mẫu — Thêm giỏ 2,1% (máy khác 3,4%); đọc hết mô tả 18% (35%). Khách hỏi: ồn không 31%, tốn điện không 24%. Đánh giá 4,6/5: chạy êm 38%, trẻ nhỏ/dị ứng 22%; chê mô tả toàn thông số. Kiểm định: 99,5% PM2.5 trong 30 phút, phòng 30 m²; 24 dB; 28 W, ~20.000đ/tháng; chưa kiểm định virus. Không "số 1", "100%", không công dụng y tế.',
      self: [
        'Khách lo điều gì trước khi mua?',
        'Điều gì bạn chứng minh được?',
        'Điều gì không được nói?'
      ]
    },
    evp: {
      title: 'Chọn 3 thông điệp',
      guided: [
        'Thông điệp tốt trả lời câu hỏi của khách và có bằng chứng, ví dụ "24 dB ở chế độ ngủ".',
        '"Diệt 100% virus" chưa có kiểm định; "số 1" không có xác nhận.',
        '"Hết viêm mũi" là tuyên bố y tế.'
      ],
      sample: 'Ví dụ cho thông điệp "tốn ít điện" — Bằng chứng: công suất 28 W, khoảng 20.000đ tiền điện/tháng nếu chạy 8 giờ/ngày; 24% câu hỏi của khách là "tốn điện không".',
      self: [
        'Thông điệp có bằng chứng không?',
        'Nó trả lời câu hỏi nào của khách?',
        'Nó có vi phạm hướng dẫn không?'
      ]
    },
    post: {
      title: 'Viết phần đầu trang',
      guided: [
        'Đặt ở phần đầu trang. Câu đầu nói lợi ích chính bằng lời của khách.',
        'Đưa bằng chứng (24 dB, 99,5% PM2.5, 20.000đ/tháng), dành cho ai, lời kêu gọi. Giọng ấm, nói "bạn".',
        'Chỉ trích đánh giá khách đã đồng ý, không có tuyên bố y tế.'
      ],
      sample: 'Tiêu đề: Không khí sạch cho phòng ngủ 30 m², êm đến mức bạn quên máy đang chạy. Mô tả: NOVA Air lọc 99,5% bụi mịn PM2.5 trong phòng 30 m² chỉ sau 30 phút (kết quả kiểm định độc lập). Ở chế độ ngủ, máy chỉ 24 dB, nhỏ hơn tiếng thì thầm, nên bạn có thể đặt ngay trong phòng của bé. Chạy 8 tiếng mỗi đêm tốn khoảng 20.000đ tiền điện một tháng. Hơn 400 gia đình đã chấm 4,6/5. Thêm vào giỏ để nhận máy trong 2 ngày.',
      self: [
        'Câu đầu có nói lợi ích khách quan tâm không?',
        'Mỗi con số có bằng chứng không?',
        'Có từ nào bị cấm không?'
      ]
    },
    plan: {
      title: 'Thử nghiệm và chỉ số',
      guided: [
        'Việc tốt: thử nghiệm có đối chứng, trả lời câu hỏi thường gặp, duyệt pháp chế.',
        'Biểu tượng virus và bảng thông số lên đầu đi ngược bằng chứng và phản hồi của khách.',
        'Chỉ số tốt đo hành vi mua và đọc: thêm giỏ, đọc hết mô tả.'
      ],
      sample: 'Việc: A/B 2 tuần; thêm hỏi đáp về độ ồn, tiền điện, diện tích; Pháp chế duyệt trước khi đăng. Chỉ số: tỷ lệ thêm giỏ (2,1% → 3%) và tỷ lệ đọc hết mô tả (18% → 30%).',
      self: [
        'Có đối chứng không?',
        'Có duyệt tuyên bố trước khi đăng không?',
        'Chỉ số có đo hành vi mua không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Trang',
      guided: [
        'Trả lời thẳng: trang mới nói gì, vì sao.',
        'Trả lời đề nghị "diệt virus, số 1" và "nhiều thông số" bằng số liệu và hướng dẫn.',
        'Nêu cách thử và chỉ số.'
      ],
      sample: 'Trang mới tập trung vào điều khách hỏi và khen nhiều nhất: chạy êm (24 dB, 31% câu hỏi về độ ồn, 38% đánh giá 5 sao), lọc PM2.5 cho phòng 30 m² (99,5% sau 30 phút), tốn ít điện (~20.000đ/tháng). "Diệt 100% virus, số 1 Việt Nam" không có kiểm định hay xác nhận, vi phạm hướng dẫn và rủi ro pháp lý. Liệt kê nhiều thông số đi ngược phản hồi khách "đọc không hiểu", và hiện chỉ 18% đọc hết mô tả; thông số để ở cuối. Em đề xuất A/B 2 tuần, Pháp chế duyệt trước, đo tỷ lệ thêm giỏ và tỷ lệ đọc hết mô tả.',
      self: [
        'Bạn có dùng lời và câu hỏi của khách không?',
        'Mọi tuyên bố có bằng chứng không?',
        'Có cách đo hiệu quả không?'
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
        'Nếu là phụ huynh tìm máy cho phòng bé, bạn có muốn mua sau khi đọc không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('virus')) notes.push('Chưa có kiểm định virus; "100%" vi phạm hướng dẫn nội dung.');
    if (has('number1')) notes.push('"Số 1" cần xác nhận độc lập, NOVA chưa có.');
    if (has('specs')) notes.push('Khách chê mô tả toàn thông số; chỉ 18% đọc hết mô tả.');
    if (has('cure')) notes.push('"Hết viêm mũi" là tuyên bố y tế, không được dùng.');
    if (!has('quiet')) notes.push('Kiểm tra lại điều khách quan tâm: 31% hỏi "máy có ồn không", máy 24 dB ở chế độ ngủ.');
    if (p.post.channel === 'footer') notes.push('Lợi ích chính cần ở đầu trang; chỉ 18% đọc tới cuối.');
    if (p.post.channel === 'popup') notes.push('Cửa sổ bật lên ngay khi vào trang dễ gây khó chịu; nội dung chính nên ở đầu trang.');
    if (p.post.channel === 'sms') notes.push('Việc cần làm là viết lại trang sản phẩm.');
    if (p.post.quote === 'cure') notes.push('Đánh giá này chưa có đồng ý và có tuyên bố y tế.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (/100\s?%|số 1|tốt nhất|virus/.test(text)) notes.push('Nội dung có từ ngữ không có bằng chứng hoặc bị cấm ("100%", "số 1", "tốt nhất", virus).');
    if (/chữa|hết viêm|phòng bệnh/.test(text)) notes.push('Nội dung có tuyên bố y tế.');
    if (!/24\s?db|êm|ồn/.test(text)) notes.push('Nội dung chưa trả lời câu hỏi "máy có ồn không".');
    if (p.plan.channels.includes('virusclaim')) notes.push('Biểu tượng "Diệt 100% virus" không có bằng chứng.');
    if (p.plan.channels.includes('specsfirst')) notes.push('Đưa thông số lên đầu đi ngược phản hồi của khách.');
    if (p.plan.kpis.every(k => ['words', 'views'].includes(k))) notes.push('Số chữ và lượt xem không cho biết nội dung có giúp khách mua.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Viết lại trang sản phẩm máy lọc không khí từ câu hỏi và đánh giá của 420 khách: chọn thông điệp có bằng chứng kiểm định (24 dB, 99,5% PM2.5, ~20.000đ điện/tháng), loại tuyên bố không chứng minh được và đề xuất A/B (dự án mô phỏng VAOVIEC.).'
};
