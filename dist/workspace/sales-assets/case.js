// MISSION_025 · Sales Executive (Bán hàng) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khách hàng, giá, tồn kho và chính sách trong case đều là giả lập.
const CASE = {
  id: 'MISSION_025',
  role: 'Sales Executive',
  roleVi: 'Chuyên viên Bán hàng',
  company: 'NOVA Commerce',
  manager: 'Anh Dũng · Trưởng nhóm Kinh doanh doanh nghiệp',
  managerShort: 'anh Dũng',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'pipeline',
    slug: 'sales',
    storageKey: 'vaoviec-workspace-mission-025-v1',
    caseName: 'NOVA Commerce · Đề xuất 300 phần quà Tết cho khách doanh nghiệp',
    topic: 'bán hàng doanh nghiệp',
    tabs: { brief: 'Yêu cầu từ anh Dũng', data: 'Nhu cầu khách & sản phẩm', evp: 'Nhận định', post: 'Email đề xuất', plan: 'Phương án & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc ghi chú cuộc gọi với khách, khảo sát nhân viên của khách, bảng giá, tồn kho và chính sách chiết khấu. Gói đắt nhất chưa chắc là gói khách cần.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho đề xuất và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “68% nhân viên Hải Âu chọn nồi chiên; gói B 1,22 triệu/phần, 300 phần là 366 triệu…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Kinh doanh doanh nghiệp, NOVA Commerce', quoteSource: 'files', lead: 'Viết email đề xuất gửi khách. Câu đầu nêu gói đề xuất, tổng giá và ngày giao.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: NOVA đề xuất 300 phần quà nồi chiên in logo Hải Âu — giao trước 20/1', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Gói đề xuất và lý do theo nhu cầu, giá, chiết khấu, lịch giao, mẫu logo, bước tiếp theo…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Phương án', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc trong phương án và đúng 2 chỉ số theo dõi hiệu quả bán hàng.', channelLegend: 'Phương án', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: chốt đơn trước 25/12, biên lợi nhuận gộp ≥ 18%', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, có nhóm Kinh doanh doanh nghiệp bán quà tặng, đồ gia dụng số lượng lớn.',
    'Công ty Hải Âu (giả lập, 300 nhân viên) muốn mua 300 phần quà Tết cho nhân viên, ngân sách tối đa 450 triệu, cần giao trước 20/1 tới 3 văn phòng.',
    'Bạn là chuyên viên bán hàng mới. Anh Dũng giao bạn chuẩn bị đề xuất gửi chị Hoa, Trưởng phòng Hành chính Hải Âu.'
  ],
  roleIntro: [
    'Chuyên viên Bán hàng tìm hiểu nhu cầu khách, tư vấn giải pháp, báo giá, thương lượng trong quyền hạn, theo dõi giao hàng và chăm sóc để khách mua lại.',
    'Bán tốt không phải là chốt bằng mọi giá. Hứa điều không làm được hay giảm giá quá quyền hạn đều để lại hậu quả cho đồng nghiệp và khách.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email đề xuất, chọn phương án và 2 chỉ số, rồi trả lời anh Dũng.'
  ],
  brief: {
    from: 'Anh Dũng',
    subject: 'Đề xuất quà Tết cho Hải Âu',
    body: [
      'Chào em,',
      'Hải Âu là khách mới, nếu làm tốt năm sau họ mua tiếp. Em giúp anh: (1) đọc nhu cầu và chọn 3 nhận định, có số; (2) viết email đề xuất gửi chị Hoa; (3) chọn phương án và 2 chỉ số theo dõi.',
      'Lưu ý: bạn Tuấn trong nhóm khuyên "chào gói đắt nhất cho doanh số cao, khách kêu thì giảm 15% chốt luôn", và cứ hứa giao hết ngày 10/1 cho khách yên tâm.',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'call',
      title: 'Ghi chú cuộc gọi với chị Hoa',
      meta: 'Cuộc gọi tìm hiểu nhu cầu, 12/12',
      facts: [
        'Ngân sách tối đa 450 triệu cho 300 phần (1,5 triệu/phần), đã gồm VAT và giao hàng.',
        'Cần in logo Hải Âu lên quà; giao tới 3 văn phòng (Hà Nội 150, Bắc Ninh 100, Hải Phòng 50) trước 20/1.',
        'Chị Hoa muốn "quà dùng được ngay, nhân viên trẻ thích", cần xuất hoá đơn VAT và xem mẫu logo trước khi chốt.',
        'Người quyết định cuối là anh Phát, Giám đốc Hải Âu, nhưng mọi trao đổi đi qua chị Hoa.'
      ]
    },
    {
      id: 'survey',
      title: 'Khảo sát nhanh nhân viên Hải Âu (chị Hoa gửi)',
      meta: '212 người trả lời',
      facts: [
        '68% chọn nồi chiên không dầu; 21% chọn bộ nồi inox; 11% khác.',
        '70% nhân viên ở trọ hoặc căn hộ nhỏ, bếp hạn chế.'
      ]
    },
    {
      id: 'packages',
      title: 'Gói quà & giá doanh nghiệp (đã gồm VAT, giao hàng)',
      meta: 'Bảng giá nội bộ được phép báo cho khách',
      head: ['Gói', 'Nội dung', 'Giá/phần', '300 phần'],
      rows: [
        ['A', 'Bộ nồi inox 3 món, khắc logo', '1.450.000đ', '435 triệu'],
        ['B', 'Nồi chiên NC-5L, in logo, hộp quà', '1.220.000đ', '366 triệu'],
        ['C', 'Nồi chiên NC-5L + bộ nồi inox, in logo', '2.690.000đ', '807 triệu']
      ]
    },
    {
      id: 'stock',
      title: 'Tồn kho & chính sách chiết khấu',
      meta: 'Từ Kho và quy định Kinh doanh',
      facts: [
        'NC-5L: còn 180 chiếc giao được từ 10/1; thêm 200 chiếc về kho 15/1, giao được từ 16/1.',
        'In logo mất 5 ngày làm việc sau khi khách duyệt mẫu.',
        'Chiết khấu đơn từ 200 phần: chuyên viên được chủ động tối đa 5%; trên 5% đến 8% cần Trưởng nhóm duyệt; trên 8% cần Giám đốc Kinh doanh duyệt.',
        'Không cam kết ngày giao khi chưa có xác nhận của Kho.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ khách cần',
      tags: ['Được phép gửi khách', 'Không gửi khách'],
      quotes: [
        { id: 'quote', name: 'Báo giá chính thức gói B kèm ảnh sản phẩm và mẫu vị trí in logo', role: 'Tài liệu báo giá', text: 'Giá, thời hạn báo giá, điều kiện giao hàng.', consent: true },
        { id: 'margin', name: 'Bảng giá vốn và biên lợi nhuận các gói', role: 'Tài liệu nội bộ', text: 'Giá nhập, chi phí in, biên lợi nhuận từng gói.', consent: false }
      ],
      note: 'Bảng giá vốn và biên lợi nhuận là tài liệu nội bộ. Không gửi khách.'
    }
  ],
  pillars: [
    { id: 'fit', label: 'Nồi chiên hợp nhu cầu nhân viên Hải Âu nhất', meta: '68% chọn nồi chiên, 70% ở nhà bếp nhỏ' },
    { id: 'budget', label: 'Gói B nằm trong ngân sách, còn dư để thêm thiệp hoặc chiết khấu', meta: '366/450 triệu' },
    { id: 'stockplan', label: 'Tồn kho chỉ đủ 180 chiếc ngày 10/1, cần giao 2 đợt', meta: '180 từ 10/1, 120 từ 16/1, vẫn trước 20/1' },
    { id: 'logo', label: 'Cần khách duyệt mẫu logo sớm để kịp in', meta: 'In mất 5 ngày làm việc' },
    { id: 'packC', label: 'Chào gói C vì doanh số cao nhất', meta: '807 triệu, gần gấp đôi ngân sách' },
    { id: 'discount15', label: 'Giảm 15% ngay để chốt nhanh', meta: 'Ý kiến bạn Tuấn' },
    { id: 'promise10', label: 'Hứa giao toàn bộ 300 phần ngày 10/1', meta: 'Cho khách yên tâm' },
    { id: 'ceo', label: 'Nên làm việc thẳng với Giám đốc Hải Âu, bỏ qua chị Hoa', meta: 'Người quyết định cuối' }
  ],
  postChannels: [
    ['hoa', 'Chị Hoa · Trưởng phòng Hành chính Hải Âu (đầu mối)'],
    ['phat', 'Anh Phát · Giám đốc Hải Âu qua tin nhắn cá nhân'],
    ['mass', 'Gửi chung cho 20 khách doanh nghiệp khác'],
    ['team', 'Nhóm chat Kinh doanh NOVA']
  ],
  planChannels: [
    ['twowaves', 'Giao 2 đợt: 180 phần từ 10/1, 120 phần từ 16/1, đều trước 20/1, đã xác nhận với Kho'],
    ['disc5', 'Chiết khấu 5% trong quyền hạn nếu chốt trước 25/12'],
    ['mockup', 'Gửi mẫu in logo trước 20/12 để khách duyệt sớm'],
    ['disc15', 'Giảm 15% không cần xin duyệt để chốt ngay'],
    ['all10', 'Cam kết giao toàn bộ 300 phần ngày 10/1']
  ],
  kpis: [
    ['winrate', 'Tỷ lệ chốt đề xuất với khách doanh nghiệp'],
    ['margin', 'Biên lợi nhuận gộp trên đơn'],
    ['ontime', 'Tỷ lệ phần quà giao đúng hạn, đúng văn phòng'],
    ['calls', 'Số cuộc gọi với khách'],
    ['quotes', 'Số báo giá đã gửi']
  ],
  event: {
    id: 'E25-doi-thu-ep-gia',
    at: '15:20',
    from: 'Anh Dũng',
    subject: 'Khách báo đối thủ rẻ hơn',
    body: [
      'Em ơi, chị Hoa nhắn: một bên khác chào nồi chiên 1,1 triệu/phần, nhưng không in logo và giao ngày 25/1. Chị hỏi NOVA có giảm xuống bằng không.',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Hoa thế nào?',
    hint: 'Gợi ý: so sánh đúng điều kiện (logo, ngày giao so với hạn 20/1), giảm được bao nhiêu trong quyền hạn, cần xin duyệt gì, không nói xấu đối thủ.',
    min: 60
  },
  handoff: {
    subject: 'Đề xuất quà Tết cho Hải Âu',
    question: 'Mình nên chào gói nào, giá và lịch giao thế nào? Em trả lời thế nào với gợi ý chào gói đắt nhất, giảm 15% và hứa giao hết ngày 10/1?',
    hint: 'Nêu gói và lý do theo nhu cầu khách, tổng giá so với ngân sách, chiết khấu trong quyền hạn, lịch giao theo tồn kho, chỉ số theo dõi.'
  },
  stages: [['research', 'Hiểu nhu cầu khách'], ['create', 'Nhận định & email'], ['handoff', 'Phương án & bàn giao']],
  assistant: {
    research: {
      title: 'Hiểu nhu cầu khách',
      guided: [
        'Bắt đầu từ nhu cầu: ngân sách, hạn giao, logo, người nhận quà thích gì.',
        'Ghép từng gói với nhu cầu: gói nào đúng điều nhân viên muốn và nằm trong ngân sách?',
        'Kiểm tra khả năng giao: tồn kho, thời gian in logo, quyền chiết khấu.'
      ],
      sample: 'Ghi chú mẫu — Ngân sách 450 triệu/300 phần, giao trước 20/1, in logo, 3 văn phòng. 68% chọn nồi chiên, 70% bếp nhỏ. Gói B 1,22 triệu × 300 = 366 triệu; A 435 triệu; C 807 triệu (vượt). Tồn NC-5L: 180 từ 10/1, +200 từ 16/1 → giao 2 đợt. In logo 5 ngày sau duyệt mẫu. Chiết khấu tự chủ ≤ 5%.',
      self: [
        'Gói nào đúng nhu cầu nhân viên nhất?',
        'Có đủ hàng giao trước 20/1 không?',
        'Bạn được giảm tối đa bao nhiêu?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số và gắn với đề xuất, ví dụ "68% nhân viên chọn nồi chiên".',
        'Gói đắt nhất vượt gần gấp đôi ngân sách; chào gói đó dễ mất khách.',
        'Hứa điều Kho chưa xác nhận hay giảm giá quá quyền hạn là rủi ro cho cả nhóm.'
      ],
      sample: 'Ví dụ cho nhận định "tồn kho" — Số liệu: NC-5L còn 180 chiếc giao từ 10/1, thêm 200 chiếc giao từ 16/1; giao 2 đợt (180 + 120) vẫn kịp hạn 20/1, nhưng không thể giao toàn bộ ngày 10/1.',
      self: [
        'Nhận định có con số không?',
        'Nó giúp khách quyết định hay chỉ tăng doanh số cho mình?',
        'Bạn có đang hứa điều chưa được xác nhận không?'
      ]
    },
    post: {
      title: 'Viết email đề xuất',
      guided: [
        'Gửi đầu mối của khách. Câu đầu: gói đề xuất, tổng giá, ngày giao.',
        'Giải thích vì sao gói hợp nhu cầu (khảo sát), lịch giao 2 đợt, mẫu logo, bước tiếp theo.',
        'Chỉ đính kèm báo giá. Không gửi giá vốn và biên lợi nhuận.'
      ],
      sample: 'Tiêu đề: NOVA đề xuất 300 phần quà nồi chiên in logo Hải Âu — 366 triệu, giao trước 20/1. Nội dung: Chào chị Hoa, theo khảo sát 68% anh chị em Hải Âu chọn nồi chiên, NOVA đề xuất gói B: nồi chiên NC-5L in logo, hộp quà, 1.220.000đ/phần, tổng 366 triệu (đã gồm VAT, giao hàng), trong ngân sách 450 triệu. Nếu chốt trước 25/12, NOVA giảm thêm 5%. Lịch giao 2 đợt: 180 phần từ 10/1 (Hà Nội, Hải Phòng), 120 phần từ 16/1 (Bắc Ninh), đều trước 20/1. Em gửi mẫu logo trước 20/12 để chị duyệt. Em gửi kèm báo giá chính thức.',
      self: [
        'Chị Hoa đọc câu đầu có đủ để báo anh Phát không?',
        'Lịch giao có đúng tồn kho không?',
        'Tệp đính kèm có lộ giá vốn không?'
      ]
    },
    plan: {
      title: 'Phương án và chỉ số',
      guided: [
        'Phương án phải làm được: giao theo tồn kho, chiết khấu trong quyền hạn, có mẫu logo sớm.',
        'Giảm 15% không xin duyệt và hứa giao hết 10/1 là cam kết không giữ được.',
        'Chỉ số tốt đo kết quả bán hàng thật: tỷ lệ chốt, biên lợi nhuận, giao đúng hạn. Số cuộc gọi, số báo giá chỉ đo công sức.'
      ],
      sample: 'Phương án: giao 2 đợt đã xác nhận với Kho; chiết khấu 5% nếu chốt trước 25/12; gửi mẫu logo trước 20/12. Chỉ số: tỷ lệ phần quà giao đúng hạn (100%) và biên lợi nhuận gộp trên đơn.',
      self: [
        'Mỗi việc có trong quyền hạn của bạn không?',
        'Kho đã xác nhận lịch giao chưa?',
        'Chỉ số có cho biết đơn hàng có lời và khách hài lòng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Dũng',
      guided: [
        'Trả lời thẳng: gói nào, giá, lịch giao.',
        'Trả lời gợi ý của bạn Tuấn bằng ngân sách khách, chính sách chiết khấu và tồn kho.',
        'Nêu việc cần anh duyệt nếu khách ép giá.'
      ],
      sample: 'Em đề xuất gói B: nồi chiên in logo, 366 triệu cho 300 phần, đúng nhu cầu (68% nhân viên chọn nồi chiên) và trong ngân sách 450 triệu. Gói C 807 triệu gần gấp đôi ngân sách nên dễ mất khách. Em chỉ chiết khấu 5% trong quyền hạn; nếu khách ép thêm, em sẽ xin anh duyệt tới 8%, không giảm 15%. Tồn kho chỉ đủ 180 chiếc ngày 10/1, nên em đề xuất giao 2 đợt, vẫn trước 20/1, thay vì hứa giao hết 10/1. Em theo dõi tỷ lệ giao đúng hạn và biên lợi nhuận gộp.',
      self: [
        'Bạn có nêu gói, giá, lịch giao không?',
        'Câu trả lời cho bạn Tuấn có dựa vào chính sách không?',
        'Anh Dũng có biết khi nào cần duyệt thêm không?'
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
        'Nếu là chị Hoa, bạn có đủ thông tin để trình Giám đốc không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('packC')) notes.push('Gói C 807 triệu gần gấp đôi ngân sách 450 triệu của khách.');
    if (has('discount15')) notes.push('Chuyên viên chỉ được chủ động giảm tối đa 5%; trên 8% cần Giám đốc Kinh doanh duyệt.');
    if (has('promise10')) notes.push('Kho chỉ có 180 chiếc giao từ 10/1. Hứa giao hết 300 phần ngày 10/1 là không giữ được.');
    if (has('ceo')) notes.push('Khách muốn mọi trao đổi đi qua chị Hoa. Bỏ qua đầu mối làm mất lòng người đang giúp mình.');
    if (!has('fit')) notes.push('Kiểm tra lại nhu cầu: 68% nhân viên Hải Âu chọn nồi chiên.');
    if (p.post.channel === 'phat') notes.push('Gửi đề xuất cho đầu mối (chị Hoa), không nhắn cá nhân Giám đốc khách.');
    if (p.post.channel === 'mass') notes.push('Đề xuất viết riêng cho Hải Âu, không gửi chung cho khách khác.');
    if (p.post.channel === 'team') notes.push('Email đề xuất cần gửi khách. Báo nhóm ở phần bàn giao.');
    if (p.post.quote === 'margin') notes.push('Bảng giá vốn và biên lợi nhuận là tài liệu nội bộ. Chỉ gửi báo giá chính thức.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/20\/1|2 đợt|hai đợt|16\/1|10\/1/.test(text)) notes.push('Email chưa nêu lịch giao (2 đợt, trước 20/1).');
    if (/15\s?%/.test(text)) notes.push('Không chào giảm 15%: vượt quyền hạn chiết khấu.');
    if (p.plan.channels.includes('disc15')) notes.push('Giảm 15% không xin duyệt là vượt quyền hạn và làm mất biên lợi nhuận.');
    if (p.plan.channels.includes('all10')) notes.push('Cam kết giao hết ngày 10/1 trái với tồn kho và quy định chưa có xác nhận của Kho.');
    if (p.plan.kpis.every(k => ['calls', 'quotes'].includes(k))) notes.push('Số cuộc gọi và số báo giá chỉ đo công sức. Hãy đo tỷ lệ chốt, biên lợi nhuận hoặc giao đúng hạn.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Lập đề xuất 300 phần quà Tết cho khách doanh nghiệp dựa trên khảo sát nhu cầu, chọn gói trong ngân sách (366/450 triệu), lịch giao 2 đợt theo tồn kho và chiết khấu trong quyền hạn; xử lý khi khách so giá với đối thủ (dự án mô phỏng VAOVIEC.).'
};
