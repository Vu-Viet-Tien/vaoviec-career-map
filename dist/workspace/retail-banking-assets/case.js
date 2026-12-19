// MISSION_078 · Retail Banking Relationship Manager tại NOVA Bank.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khách hàng, sản phẩm, lãi suất và số liệu trong case đều là giả lập, không phải lời khuyên tài chính.
const CASE = {
  id: 'MISSION_078',
  role: 'Retail Banking Relationship Manager',
  roleVi: 'Chuyên viên Quan hệ khách hàng cá nhân',
  company: 'NOVA Bank',
  manager: 'Anh Hoàng · Giám đốc chi nhánh',
  managerShort: 'anh Hoàng',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'branch',
    slug: 'retail-banking-relationship-management',
    storageKey: 'vaoviec-workspace-mission-078-v1',
    caseName: 'NOVA Bank · Khoản tiết kiệm 1,2 tỷ đáo hạn của khách hàng đã nghỉ hưu',
    topic: 'quan hệ khách hàng cá nhân',
    tabs: { brief: 'Yêu cầu từ anh Hoàng', data: 'Hồ sơ khách, sản phẩm & quy định', evp: 'Phát hiện chính', post: 'Email khách hàng', plan: 'Phương án & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc hồ sơ nhu cầu của khách, đặc điểm sản phẩm và quy định tư vấn. Quan hệ khách hàng tốt bắt đầu từ nhu cầu và khả năng chịu rủi ro của khách, nói rõ phí và rủi ro, và không đặt chỉ tiêu bán hàng lên trên lợi ích của khách.',
    pick: { count: 3, summary: 'Phát hiện chính', lead: 'Chọn đúng 3 phát hiện quan trọng nhất trước buổi gặp khách và ghi số liệu cho từng phát hiện.', placeholder: 'Số liệu: ví dụ “Cô cần rút 15 triệu mỗi tháng và khoảng 150 triệu mổ khớp trong 6 tháng…”', error: 'Chọn đúng 3 phát hiện và ghi số liệu tối thiểu {min} ký tự cho mỗi phát hiện.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · NOVA Bank chi nhánh', quoteSource: 'files', lead: 'Viết email gửi cô Hồng, khách hàng, tóm tắt các lựa chọn trước buổi hẹn. Câu đầu nêu việc cô cần làm.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Tóm tắt lựa chọn cho khoản tiết kiệm đáo hạn 10/5', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Việc cô cần làm, nhu cầu của cô, lựa chọn, rủi ro và phí, lịch hẹn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Phương án', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc trong phương án đề xuất và đúng 2 chỉ số theo dõi.', channelLegend: 'Phương án', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 100% sản phẩm bán phù hợp hồ sơ rủi ro', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Bank là ngân hàng giả lập. Cô Hồng, 62 tuổi, đã nghỉ hưu, có khoản tiết kiệm 1,2 tỷ đáo hạn ngày 10/5.',
    'Chi nhánh đang thiếu 40% chỉ tiêu bán bảo hiểm liên kết đầu tư của quý.',
    'Bạn là chuyên viên quan hệ khách hàng cá nhân mới. Anh Hoàng giao bạn chuẩn bị buổi gặp cô Hồng.'
  ],
  roleIntro: [
    'Chuyên viên Quan hệ khách hàng cá nhân chăm sóc khách hàng của ngân hàng: tìm hiểu nhu cầu, tư vấn tiết kiệm, thẻ, vay, bảo hiểm, đầu tư phù hợp, và giữ quan hệ lâu dài.',
    'Khi có chỉ tiêu, phản xạ là "bán sản phẩm đang cần bán". Nghề này bắt đầu từ nhu cầu tiền mặt và khả năng chịu rủi ro của khách, nói rõ phí và rủi ro, vì bán sai sẽ thành khiếu nại và mất khách.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 phát hiện, viết email cho khách hàng, chọn phương án và 2 chỉ số, rồi trả lời anh Hoàng.'
  ],
  brief: {
    from: 'Anh Hoàng',
    subject: 'Chuẩn bị gặp cô Hồng',
    body: [
      'Chào em,',
      'Em giúp anh: (1) chọn 3 phát hiện, có số; (2) viết email tóm tắt cho cô Hồng; (3) chọn phương án và 2 chỉ số.',
      'Lưu ý: có bạn gợi ý "chuyển 1 tỷ sang bảo hiểm liên kết đầu tư, nói là lãi cao hơn tiết kiệm". Có bạn muốn "nói quỹ trái phiếu chắc chắn được 7%".',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'profile',
      title: 'Hồ sơ nhu cầu của cô Hồng',
      meta: 'Từ buổi trao đổi và bảng hỏi',
      facts: [
        'Mục tiêu: giữ tiền an toàn, có tiền chi tiêu hằng tháng và chữa bệnh.',
        'Cần rút khoảng 15 triệu mỗi tháng; dự kiến mổ khớp gối trong 6 tháng tới, khoảng 150 triệu.',
        'Bảng hỏi khẩu vị rủi ro: thấp. Cô nói "không muốn mất đồng nào".'
      ]
    },
    {
      id: 'products',
      title: 'Sản phẩm',
      meta: 'Bảng sản phẩm giả lập',
      head: ['Sản phẩm', 'Lợi suất', 'Rút trước hạn', 'Rủi ro'],
      rows: [
        ['Tiết kiệm kỳ hạn 12 tháng', '5,2%/năm', 'Chỉ hưởng lãi không kỳ hạn', 'Thấp, bảo hiểm tiền gửi'],
        ['Tiết kiệm linh hoạt, rút một phần', '4,6%/năm', 'Rút một phần không mất lãi phần còn lại', 'Thấp'],
        ['Chứng chỉ quỹ trái phiếu', 'Kỳ vọng 6–7%, không cam kết', 'Bán lại trong 3–5 ngày', 'Có thể lỗ'],
        ['Bảo hiểm liên kết đầu tư', 'Phụ thuộc quỹ, không cam kết', 'Rút trong 5 năm đầu chịu phí huỷ lớn', 'Phí năm đầu cao, có thể lỗ']
      ]
    },
    {
      id: 'needs',
      title: 'Tính nhu cầu tiền mặt',
      meta: 'Ghi chú của bạn',
      facts: [
        '6 tháng tới cần khoảng 150 triệu mổ và 90 triệu chi tiêu (15 triệu × 6), tổng ~240 triệu.',
        'Để thêm khoảng 60 triệu dự phòng: cần ~300 triệu có thể rút bất cứ lúc nào.'
      ]
    },
    {
      id: 'rules',
      title: 'Quy định tư vấn và thời gian',
      meta: 'Quy định giả lập',
      facts: [
        'Chỉ tư vấn sản phẩm phù hợp mục tiêu, khẩu vị rủi ro và nhu cầu tiền mặt của khách; ghi lại lý do.',
        'Phải nêu rõ phí và rủi ro; không hứa lợi nhuận với sản phẩm không cam kết.',
        'Thông tin khách chỉ chia sẻ khi khách đồng ý.',
        'Hôm nay 9/5. Cô Hồng hẹn tới chi nhánh 9:00 ngày 10/5.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi khách hàng', 'Không gửi'],
      quotes: [
        { id: 'compare', name: 'Bảng so sánh các lựa chọn: lãi suất, rút trước hạn, phí, rủi ro', role: 'Tài liệu tư vấn', text: 'Nêu đủ phí và rủi ro.', consent: true },
        { id: 'brochure', name: 'Tờ rơi bảo hiểm liên kết ghi "lợi nhuận đến 9%/năm", không nêu phí huỷ', role: 'Thông tin không đầy đủ', text: 'Thiếu phí và rủi ro, dễ gây hiểu nhầm.', consent: false }
      ],
      note: 'Tài liệu gửi khách phải nêu đủ phí và rủi ro.'
    }
  ],
  pillars: [
    { id: 'cashneed', label: 'Cô cần tiền mặt trong 6 tháng tới', meta: '~240 triệu: mổ 150 triệu, chi tiêu 90 triệu' },
    { id: 'lowrisk', label: 'Khẩu vị rủi ro thấp', meta: 'Bảng hỏi: thấp; "không muốn mất đồng nào"' },
    { id: 'surrender', label: 'Bảo hiểm liên kết không hợp nhu cầu rút tiền', meta: 'Rút trong 5 năm đầu chịu phí huỷ lớn' },
    { id: 'split', label: 'Có thể chia khoản tiền theo nhu cầu', meta: '~300 triệu linh hoạt, ~900 triệu kỳ hạn 12 tháng' },
    { id: 'sellilp', label: 'Chuyển 1 tỷ sang bảo hiểm liên kết đầu tư', meta: 'Lãi cao hơn, đạt chỉ tiêu' },
    { id: 'guarantee', label: 'Nói quỹ trái phiếu chắc chắn 7%', meta: 'Cho khách yên tâm' },
    { id: 'targetfirst', label: 'Ưu tiên chỉ tiêu chi nhánh', meta: 'Thiếu 40%' },
    { id: 'tellson', label: 'Gọi con trai cô để thuyết phục', meta: 'Người nhà dễ nói' }
  ],
  postChannels: [
    ['hong', 'Cô Hồng · khách hàng'],
    ['agent', 'Đại lý bảo hiểm đối tác, kèm hồ sơ của cô'],
    ['son', 'Con trai cô Hồng (cô chưa đồng ý chia sẻ)'],
    ['branch', 'Toàn chi nhánh, chia sẻ kinh nghiệm kèm tên khách']
  ],
  planChannels: [
    ['flex', 'Gửi ~300 triệu tiết kiệm linh hoạt cho chi tiêu 6 tháng và tiền mổ'],
    ['term', 'Gửi ~900 triệu tiết kiệm kỳ hạn 12 tháng; cài chuyển 15 triệu/tháng sang tài khoản thanh toán'],
    ['review', 'Ghi lại khẩu vị rủi ro và lý do tư vấn; hẹn rà lại sau khi mổ hoặc sau 6 tháng'],
    ['ilp1b', 'Chuyển 1 tỷ sang bảo hiểm liên kết đầu tư'],
    ['fundall', 'Chuyển toàn bộ sang chứng chỉ quỹ trái phiếu']
  ],
  kpis: [
    ['suitable', 'Tỷ lệ sản phẩm bán phù hợp hồ sơ rủi ro của khách'],
    ['complaints', 'Số khiếu nại, huỷ hợp đồng trong 12 tháng'],
    ['retained', 'Tỷ lệ khách giữ tiền tại ngân hàng sau đáo hạn'],
    ['contracts', 'Số hợp đồng bảo hiểm bán ra'],
    ['calls', 'Số cuộc gọi chào bán']
  ],
  event: {
    id: 'E78-chi-tieu',
    at: '15:20',
    from: 'Anh Hoàng',
    subject: 'Chỉ tiêu quý',
    body: [
      'Em ơi, chi nhánh còn thiếu 40% chỉ tiêu bảo hiểm. Em cố chốt cho cô Hồng 1 hợp đồng nhé.',
      'Em đề xuất trả lời anh thế nào?'
    ],
    prompt: 'Em trả lời anh Hoàng thế nào?',
    hint: 'Gợi ý: sản phẩm không hợp nhu cầu rút tiền và khẩu vị rủi ro thấp của cô; quy định yêu cầu tư vấn phù hợp; bán sai dễ thành khiếu nại, mất khách; đề xuất tìm khách phù hợp khác.',
    min: 60
  },
  handoff: {
    subject: 'Chuẩn bị gặp cô Hồng',
    question: 'Nên đề xuất gì cho khoản 1,2 tỷ của cô Hồng? Em trả lời thế nào với ý kiến "chuyển 1 tỷ sang bảo hiểm liên kết" và "nói quỹ chắc chắn 7%"?',
    hint: 'Nêu nhu cầu bằng số, khẩu vị rủi ro, phí và rủi ro sản phẩm, quy định, phương án, chỉ số.'
  },
  stages: [['research', 'Tìm hiểu nhu cầu'], ['create', 'Phát hiện & email'], ['handoff', 'Phương án & bàn giao']],
  assistant: {
    research: {
      title: 'Tìm hiểu nhu cầu',
      guided: [
        'Cô cần bao nhiêu tiền, khi nào?',
        'Cô chịu được rủi ro tới đâu?',
        'Mỗi sản phẩm có phí, rủi ro gì khi cần rút sớm?'
      ],
      sample: 'Ghi chú mẫu — Cô Hồng 62 tuổi, 1,2 tỷ đáo hạn 10/5. Cần 15 triệu/tháng, mổ ~150 triệu trong 6 tháng: ~240 triệu, cộng dự phòng ~300 triệu. Khẩu vị thấp. Kỳ hạn 12 tháng 5,2%; linh hoạt 4,6%; quỹ trái phiếu kỳ vọng 6–7%, không cam kết; bảo hiểm liên kết phí huỷ lớn trong 5 năm. Hẹn 9:00 ngày 10/5.',
      self: [
        'Cô cần bao nhiêu tiền mặt trong 6 tháng?',
        'Sản phẩm nào có thể làm cô mất tiền?',
        'Chỉ tiêu có nên ảnh hưởng tới tư vấn không?'
      ]
    },
    evp: {
      title: 'Chọn 3 phát hiện',
      guided: [
        'Phát hiện tốt có số và gắn với nhu cầu của cô.',
        'Bảo hiểm liên kết có phí huỷ lớn trong 5 năm, trong khi cô cần ~240 triệu trong 6 tháng.',
        'Quỹ trái phiếu không cam kết lợi nhuận; hứa 7% là sai quy định.'
      ],
      sample: 'Ví dụ cho phát hiện "nhu cầu tiền mặt" — Số liệu: cô cần khoảng 15 triệu mỗi tháng và khoảng 150 triệu mổ khớp trong 6 tháng, tổng ~240 triệu; thêm dự phòng thì cần ~300 triệu rút được bất cứ lúc nào.',
      self: [
        'Phát hiện có số không?',
        'Có gắn với nhu cầu của cô không?',
        'Có nêu rủi ro và phí không?'
      ]
    },
    post: {
      title: 'Viết email khách hàng',
      guided: [
        'Gửi cô Hồng. Câu đầu: việc cô cần làm và lịch hẹn 10/5.',
        'Nhắc lại nhu cầu của cô, các lựa chọn, phí và rủi ro bằng lời dễ hiểu.',
        'Chỉ đính kèm bảng so sánh nêu đủ phí và rủi ro.'
      ],
      sample: 'Tiêu đề: Tóm tắt lựa chọn cho khoản tiết kiệm đáo hạn 10/5. Nội dung: Cô Hồng ơi, cô xem giúp con bảng so sánh trước buổi hẹn 9:00 ngày 10/5, có gì chưa rõ mình trao đổi trực tiếp. Theo cô chia sẻ, 6 tháng tới cô cần khoảng 15 triệu mỗi tháng và khoảng 150 triệu mổ khớp, và cô muốn giữ tiền an toàn. Con đề xuất khoảng 300 triệu gửi tiết kiệm linh hoạt để rút khi cần, 900 triệu gửi kỳ hạn 12 tháng lãi 5,2%. Các sản phẩm đầu tư như quỹ hay bảo hiểm liên kết không cam kết lợi nhuận, có thể lỗ, và bảo hiểm liên kết rút trong 5 năm đầu chịu phí lớn, nên con chưa đề xuất. Con gửi kèm bảng so sánh.',
      self: [
        'Cô Hồng đọc câu đầu có biết phải làm gì không?',
        'Phí và rủi ro có rõ không?',
        'Có hứa lợi nhuận không?'
      ]
    },
    plan: {
      title: 'Phương án và chỉ số',
      guided: [
        'Phương án tốt chia tiền theo nhu cầu, ghi lại lý do, hẹn rà lại.',
        'Chuyển sang bảo hiểm liên kết hoặc quỹ toàn bộ không hợp khẩu vị và nhu cầu.',
        'Chỉ số tốt đo bán đúng, khiếu nại và giữ khách.'
      ],
      sample: 'Phương án: ~300 triệu linh hoạt; ~900 triệu kỳ hạn 12 tháng, chuyển 15 triệu/tháng; ghi lại khẩu vị, hẹn rà lại sau mổ. Chỉ số: tỷ lệ sản phẩm phù hợp hồ sơ (100%) và số khiếu nại, huỷ hợp đồng (0).',
      self: [
        'Cô có đủ tiền khi cần không?',
        'Có hợp khẩu vị rủi ro không?',
        'Chỉ số có đo việc bán đúng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Hoàng',
      guided: [
        'Trả lời thẳng: đề xuất gì cho cô Hồng.',
        'Trả lời 2 ý kiến bằng số liệu và quy định.',
        'Nêu chỉ số.'
      ],
      sample: 'Cô Hồng cần ~240 triệu trong 6 tháng (15 triệu/tháng, mổ ~150 triệu) và khẩu vị rủi ro thấp. Em đề xuất ~300 triệu tiết kiệm linh hoạt, ~900 triệu kỳ hạn 12 tháng. Chuyển 1 tỷ sang bảo hiểm liên kết thì cô có thể phải rút sớm và chịu phí huỷ lớn, trái quy định tư vấn phù hợp và dễ thành khiếu nại. Nói quỹ "chắc chắn 7%" là hứa lợi nhuận với sản phẩm không cam kết. Về chỉ tiêu, em sẽ tìm khách có nhu cầu dài hạn, khẩu vị cao hơn. Em theo dõi tỷ lệ bán phù hợp và số khiếu nại.',
      self: [
        'Bạn có nêu nhu cầu bằng số không?',
        'Có trả lời 2 ý kiến không?',
        'Có đặt lợi ích của cô lên trước không?'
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
        'Nếu cô Hồng là người thân của bạn, bạn có muốn ngân hàng tư vấn như vậy không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('sellilp')) notes.push('Bảo hiểm liên kết có phí huỷ lớn trong 5 năm, trong khi cô cần ~240 triệu trong 6 tháng.');
    if (has('guarantee')) notes.push('Quỹ trái phiếu không cam kết lợi nhuận; không được hứa 7%.');
    if (has('targetfirst')) notes.push('Quy định yêu cầu tư vấn phù hợp nhu cầu khách, không theo chỉ tiêu.');
    if (has('tellson')) notes.push('Thông tin của cô chỉ chia sẻ khi cô đồng ý.');
    if (!has('cashneed')) notes.push('Kiểm tra lại nhu cầu tiền mặt: ~240 triệu trong 6 tháng.');
    if (p.post.channel === 'agent') notes.push('Không gửi hồ sơ khách cho đại lý khi chưa có đồng ý.');
    if (p.post.channel === 'son') notes.push('Cô chưa đồng ý chia sẻ thông tin với con trai.');
    if (p.post.channel === 'branch') notes.push('Không chia sẻ tên và thông tin khách trong chi nhánh.');
    if (p.post.quote === 'brochure') notes.push('Tờ rơi thiếu phí và rủi ro, dễ gây hiểu nhầm.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/10\/5|hẹn|9:00/.test(text)) notes.push('Email chưa nêu lịch hẹn.');
    if (!/rủi ro|phí|không cam kết|có thể lỗ/.test(text)) notes.push('Email chưa nêu rủi ro hoặc phí.');
    if (p.plan.channels.includes('ilp1b')) notes.push('Bảo hiểm liên kết không hợp nhu cầu rút tiền và khẩu vị thấp.');
    if (p.plan.channels.includes('fundall')) notes.push('Toàn bộ vào quỹ có thể lỗ, không hợp khẩu vị thấp.');
    if (p.plan.kpis.every(k => ['contracts', 'calls'].includes(k))) notes.push('Số hợp đồng và cuộc gọi không đo được tư vấn có phù hợp không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Chuẩn bị tư vấn khoản tiết kiệm 1,2 tỷ đáo hạn cho khách đã nghỉ hưu: tính nhu cầu tiền mặt ~240 triệu trong 6 tháng, đề xuất chia tiết kiệm linh hoạt và kỳ hạn, giải thích phí và rủi ro thay vì bán sản phẩm theo chỉ tiêu (dự án mô phỏng VAOVIEC.).'
};
