// MISSION_041 · Key Account Executive (Quản lý khách hàng trọng điểm) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Chuỗi Sao Việt, hợp đồng và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_041',
  role: 'Key Account Executive',
  roleVi: 'Chuyên viên Quản lý khách hàng trọng điểm',
  company: 'NOVA Commerce',
  manager: 'Anh Dũng · Trưởng phòng Kinh doanh doanh nghiệp',
  managerShort: 'anh Dũng',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'deal',
    slug: 'key-account-executive',
    storageKey: 'vaoviec-workspace-mission-041-v1',
    caseName: 'NOVA Commerce · Đàm phán hợp đồng năm mới với chuỗi điện máy Sao Việt',
    topic: 'quản lý khách hàng trọng điểm',
    tabs: { brief: 'Yêu cầu từ anh Dũng', data: 'Doanh số, công nợ & đề nghị', evp: 'Nhận định', post: 'Email khách hàng', plan: 'Kế hoạch hợp tác & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc doanh số theo cửa hàng, lợi nhuận, công nợ và đề nghị của Sao Việt. Khách trọng điểm cần được giữ, nhưng mỗi nhượng bộ phải đổi lấy điều có lợi cho cả hai bên.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho buổi đàm phán và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Chiết khấu thêm 8% làm lợi nhuận gộp giảm từ 1,08 tỷ xuống 0,6 tỷ…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Kinh doanh doanh nghiệp, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi chị Thảo, trưởng ngành hàng của Sao Việt. Câu đầu nêu đề xuất chính của NOVA.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: NOVA đề xuất thưởng 3% theo sản lượng và trưng bày tại 40 cửa hàng', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Đề xuất, điều kiện, lợi ích cho Sao Việt, về công nợ, lịch họp…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc trong kế hoạch', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cho kế hoạch hợp tác và đúng 2 chỉ số theo dõi.', channelLegend: 'Việc trong kế hoạch', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: doanh số 7,2 tỷ, công nợ quá hạn về 0 trước 31/1', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, có thương hiệu đồ gia dụng riêng. Chuỗi điện máy Sao Việt (giả lập) bán sản phẩm NOVA tại 120 cửa hàng.',
    'Sao Việt mang về 6 tỷ doanh thu mỗi năm, là khách hàng doanh nghiệp lớn nhất của NOVA.',
    'Bạn là chuyên viên quản lý khách hàng trọng điểm mới. Anh Dũng giao bạn chuẩn bị đàm phán hợp đồng năm mới.'
  ],
  roleIntro: [
    'Chuyên viên Quản lý khách hàng trọng điểm (Key Account) phụ trách vài khách hàng lớn: hiểu kinh doanh của họ, lập kế hoạch hợp tác chung, đàm phán điều khoản, theo dõi doanh số, công nợ và giải quyết vấn đề.',
    'Khách lớn thường đòi thêm chiết khấu. Nghề này không nhượng bộ không điều kiện, mà đổi mỗi nhượng bộ lấy điều giúp cả hai bên bán được nhiều hơn.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho khách, chọn việc trong kế hoạch và 2 chỉ số, rồi trả lời anh Dũng.'
  ],
  brief: {
    from: 'Anh Dũng',
    subject: 'Đàm phán hợp đồng Sao Việt năm mới',
    body: [
      'Chào em,',
      'Sao Việt gửi đề nghị cho năm mới. Em giúp anh: (1) chọn 3 nhận định, có số; (2) viết email cho chị Thảo; (3) chọn việc cho kế hoạch hợp tác và 2 chỉ số.',
      'Lưu ý: có bạn nói "khách lớn nhất, cứ đồng ý hết cho giữ khách". Có bạn khác muốn dọa ngừng giao hàng nếu không trả nợ quá hạn ngay.',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'request',
      title: 'Đề nghị của Sao Việt',
      meta: 'Email chị Thảo gửi tuần trước',
      facts: [
        'Chiết khấu thêm 8% trên mọi đơn hàng năm mới.',
        'Kéo dài hạn thanh toán từ 30 lên 60 ngày.',
        'Phí trưng bày Tết 200 triệu cho vị trí đầu cửa hàng.',
        'Lý do nêu: một thương hiệu khác chào chiết khấu cao hơn.'
      ]
    },
    {
      id: 'sales',
      title: 'Doanh số và lợi nhuận với Sao Việt',
      meta: '12 tháng; đơn vị: tỷ đồng',
      head: ['Chỉ số', 'Giá trị'],
      rows: [
        ['Doanh thu', '6,0'],
        ['Lợi nhuận gộp (18%)', '1,08'],
        ['Doanh thu từ 40 cửa hàng có trưng bày tốt', '4,5 (75%)'],
        ['Doanh thu từ 80 cửa hàng còn lại', '1,5 (25%)']
      ]
    },
    {
      id: 'ar',
      title: 'Công nợ',
      meta: 'Từ Kế toán công nợ',
      facts: [
        'Công nợ hiện tại 1,6 tỷ, trong đó 1,1 tỷ quá hạn trung bình 45 ngày.',
        'Hợp đồng hiện tại: hạn 30 ngày; quá hạn trên 60 ngày NOVA được tạm dừng giao hàng mới sau khi báo trước bằng văn bản 7 ngày.'
      ]
    },
    {
      id: 'calc',
      title: 'Tính nhanh các phương án',
      meta: 'Ghi chú của bạn',
      facts: [
        'Đồng ý chiết khấu 8%: mất 480 triệu, lợi nhuận gộp còn khoảng 0,6 tỷ; cộng phí trưng bày 200 triệu thì còn khoảng 0,4 tỷ.',
        'Thưởng 3% chỉ khi doanh số đạt 7,2 tỷ (+20%) và trưng bày đầu cửa hàng tại 40 cửa hàng bán tốt: chi 216 triệu, lợi nhuận gộp giữ khoảng 1,08 tỷ.',
        'Hạn thanh toán 60 ngày chỉ xem xét khi công nợ quá hạn về 0.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ khách hàng cần',
      tags: ['Phù hợp gửi Sao Việt', 'Không gửi khách'],
      quotes: [
        { id: 'jbp', name: 'Phân tích doanh số sản phẩm NOVA theo cửa hàng Sao Việt và đề xuất trưng bày', role: 'Số liệu chung của hai bên', text: 'Giúp Sao Việt thấy cửa hàng nào bán tốt.', consent: true },
        { id: 'margin', name: 'Bảng giá vốn và biên lợi nhuận của NOVA với từng khách hàng', role: 'Tài liệu nội bộ', text: 'Biên lợi nhuận, giá cho khách khác.', consent: false }
      ],
      note: 'Biên lợi nhuận và giá cho khách khác là bí mật kinh doanh của NOVA.'
    }
  ],
  pillars: [
    { id: 'margin', label: 'Đồng ý chiết khấu 8% và phí trưng bày làm lợi nhuận gộp giảm hơn một nửa', meta: '1,08 tỷ → khoảng 0,4 tỷ' },
    { id: 'stores', label: '40 cửa hàng trưng bày tốt mang 75% doanh thu', meta: '4,5/6 tỷ' },
    { id: 'overdue', label: 'Công nợ quá hạn 1,1 tỷ cần giải quyết trước khi kéo dài hạn thanh toán', meta: 'Quá hạn trung bình 45 ngày' },
    { id: 'conditional', label: 'Nhượng bộ có điều kiện: thưởng 3% khi đạt 7,2 tỷ và trưng bày tốt', meta: 'Chi 216 triệu, lợi nhuận gộp giữ ~1,08 tỷ' },
    { id: 'yesall', label: 'Đồng ý hết vì là khách lớn nhất', meta: 'Giữ khách' },
    { id: 'threaten', label: 'Dọa ngừng giao hàng ngay nếu không trả nợ', meta: 'Gây áp lực' },
    { id: 'matchrival', label: 'Chiết khấu cao hơn thương hiệu kia bằng mọi giá', meta: 'Cạnh tranh' },
    { id: 'all120', label: 'Trưng bày đều ở cả 120 cửa hàng', meta: 'Phủ rộng' }
  ],
  postChannels: [
    ['thao', 'Chị Thảo · Trưởng ngành hàng Sao Việt, đồng gửi anh Dũng'],
    ['stores', 'Quản lý 120 cửa hàng Sao Việt'],
    ['rivalbrand', 'Thương hiệu đối thủ để hỏi mức chiết khấu'],
    ['social', 'Đăng lên trang Facebook của NOVA']
  ],
  planChannels: [
    ['rebate', 'Thưởng 3% theo sản lượng khi đạt 7,2 tỷ, kèm trưng bày đầu cửa hàng tại 40 cửa hàng bán tốt'],
    ['arplan', 'Lịch trả công nợ quá hạn 1,1 tỷ trong 4 tuần; xem xét 45 ngày khi quá hạn về 0'],
    ['review', 'Họp quý xem doanh số theo cửa hàng, điều chỉnh trưng bày và sản phẩm'],
    ['give8', 'Chiết khấu 8% trên mọi đơn, hạn thanh toán 60 ngày ngay'],
    ['stop', 'Tạm dừng giao hàng ngay hôm nay']
  ],
  kpis: [
    ['sellout', 'Doanh số bán ra tại cửa hàng Sao Việt'],
    ['gp', 'Lợi nhuận gộp từ khách hàng Sao Việt'],
    ['overdue', 'Công nợ quá hạn'],
    ['meetings', 'Số cuộc họp với khách'],
    ['skus', 'Số sản phẩm được niêm yết']
  ],
  event: {
    id: 'E41-thao-goi',
    at: '15:20',
    from: 'Anh Dũng',
    subject: 'Chị Thảo gọi',
    body: [
      'Em ơi, chị Thảo gọi: "Bên kia chào thêm 10%. Không có 8% thì tuần sau tôi giảm một nửa chỗ trưng bày của NOVA."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Thảo thế nào?',
    hint: 'Gợi ý: hỏi điều kiện kèm theo đề nghị của bên kia, nhắc doanh số NOVA tại 40 cửa hàng, đưa phương án thưởng theo sản lượng, đề nghị họp, không nhượng bộ ngay qua điện thoại.',
    min: 60
  },
  handoff: {
    subject: 'Đề xuất đàm phán hợp đồng Sao Việt',
    question: 'Mình nên đề xuất gì với Sao Việt và vì sao? Em trả lời thế nào với ý kiến "đồng ý hết" và "dọa ngừng giao hàng"?',
    hint: 'Nêu tác động lên lợi nhuận, nhượng bộ có điều kiện, công nợ, cửa hàng ưu tiên, kế hoạch hợp tác, chỉ số.'
  },
  stages: [['research', 'Hiểu khách hàng'], ['create', 'Nhận định & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Hiểu khách hàng',
      guided: [
        'Tính tác động của từng đề nghị lên lợi nhuận của NOVA.',
        'Xem doanh số theo cửa hàng: tiền thật đến từ đâu.',
        'Kiểm tra công nợ và điều khoản hợp đồng hiện tại.'
      ],
      sample: 'Ghi chú mẫu — Doanh thu 6 tỷ, LNG 18% = 1,08 tỷ. 8% → mất 480 triệu; + 200 triệu trưng bày → LNG còn ~0,4 tỷ. 40 cửa hàng = 75% doanh thu. Công nợ 1,6 tỷ, quá hạn 1,1 tỷ, trung bình 45 ngày. Phương án: thưởng 3% khi đạt 7,2 tỷ + trưng bày 40 cửa hàng → chi 216 triệu, LNG ~1,08 tỷ.',
      self: [
        'Mỗi đề nghị của khách tốn NOVA bao nhiêu?',
        'Cửa hàng nào tạo ra doanh số?',
        'Có nên nới hạn thanh toán khi đang quá hạn không?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "40 cửa hàng mang 75% doanh thu".',
        'Đồng ý hết làm mất hơn nửa lợi nhuận; dọa ngừng giao hàng làm hỏng quan hệ và chưa đúng điều kiện hợp đồng (quá hạn trung bình 45, chưa tới 60 ngày).',
        'Nhượng bộ tốt gắn với điều kiện giúp cả hai bên.'
      ],
      sample: 'Ví dụ cho nhận định "nhượng bộ có điều kiện" — Số liệu: thưởng 3% chỉ khi doanh số đạt 7,2 tỷ (+20%) và trưng bày tại 40 cửa hàng bán tốt; chi 216 triệu nhưng lợi nhuận gộp giữ khoảng 1,08 tỷ.',
      self: [
        'Nhận định có số không?',
        'Nhượng bộ có điều kiện đổi lại không?',
        'Nó giữ được quan hệ lâu dài không?'
      ]
    },
    post: {
      title: 'Viết email khách hàng',
      guided: [
        'Gửi chị Thảo, đồng gửi anh Dũng. Câu đầu: đề xuất chính của NOVA.',
        'Nêu lợi ích cho Sao Việt, điều kiện, cách giải quyết công nợ, lịch họp. Giọng hợp tác.',
        'Chỉ đính kèm phân tích doanh số theo cửa hàng. Không gửi biên lợi nhuận NOVA.'
      ],
      sample: 'Tiêu đề: NOVA đề xuất thưởng 3% theo sản lượng và trưng bày tại 40 cửa hàng. Nội dung: Chào chị Thảo, NOVA đề xuất thưởng 3% trên toàn bộ doanh số năm khi Sao Việt đạt 7,2 tỷ (tăng 20%), kèm trưng bày đầu cửa hàng tại 40 cửa hàng đang mang 75% doanh số sản phẩm NOVA. Về hạn thanh toán, NOVA sẵn sàng xem xét 45 ngày khi khoản quá hạn 1,1 tỷ được thanh toán theo lịch 4 tuần mình thống nhất. Em gửi kèm phân tích doanh số theo cửa hàng. Mình hẹn họp thứ Ba tới để chốt nhé chị.',
      self: [
        'Chị Thảo đọc câu đầu có biết NOVA đề xuất gì không?',
        'Email có cho thấy lợi ích của Sao Việt không?',
        'Tệp đính kèm có lộ biên lợi nhuận không?'
      ]
    },
    plan: {
      title: 'Kế hoạch và chỉ số',
      guided: [
        'Kế hoạch hợp tác: thưởng theo kết quả, trưng bày đúng cửa hàng, lịch trả nợ, họp định kỳ.',
        'Chiết khấu 8% ngay hay dừng giao hàng hôm nay đều đi quá xa.',
        'Chỉ số tốt đo doanh số bán ra, lợi nhuận và công nợ, không chỉ đếm số họp.'
      ],
      sample: 'Kế hoạch: thưởng 3% khi đạt 7,2 tỷ + trưng bày 40 cửa hàng; lịch trả 1,1 tỷ trong 4 tuần; họp quý theo doanh số cửa hàng. Chỉ số: lợi nhuận gộp từ Sao Việt (giữ ~1,08 tỷ) và công nợ quá hạn (về 0 trước 31/1).',
      self: [
        'NOVA có giữ được lợi nhuận không?',
        'Sao Việt có lý do để đồng ý không?',
        'Chỉ số có đo tiền thật không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Dũng',
      guided: [
        'Trả lời thẳng: đề xuất gì, đổi lại điều gì.',
        'Trả lời "đồng ý hết" và "dọa ngừng giao hàng" bằng số liệu và hợp đồng.',
        'Nêu chỉ số.'
      ],
      sample: 'Em đề xuất thay chiết khấu 8% bằng thưởng 3% khi Sao Việt đạt 7,2 tỷ, kèm trưng bày tại 40 cửa hàng mang 75% doanh thu; lợi nhuận gộp giữ khoảng 1,08 tỷ thay vì còn 0,4 tỷ nếu đồng ý hết. Hạn thanh toán chỉ xem xét 45 ngày khi 1,1 tỷ quá hạn được trả theo lịch 4 tuần. Không dọa ngừng giao hàng: nợ quá hạn trung bình 45 ngày, chưa tới mốc 60 ngày trong hợp đồng, và Sao Việt là khách lớn nhất. Em theo dõi lợi nhuận gộp và công nợ quá hạn.',
      self: [
        'Bạn có nêu tác động lợi nhuận không?',
        'Câu trả lời về công nợ có dựa vào hợp đồng không?',
        'Anh Dũng có biết điều kiện để nhượng bộ không?'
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
        'Nếu là chị Thảo, bạn có thấy đề xuất đáng cân nhắc không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('yesall')) notes.push('Đồng ý hết làm lợi nhuận gộp từ 1,08 tỷ còn khoảng 0,4 tỷ.');
    if (has('threaten')) notes.push('Nợ quá hạn trung bình 45 ngày, chưa tới mốc 60 ngày; dọa ngừng giao hàng làm hỏng quan hệ.');
    if (has('matchrival')) notes.push('Chiết khấu bằng mọi giá không cho thấy bên kia kèm điều kiện gì; NOVA cần giữ lợi nhuận.');
    if (has('all120')) notes.push('80 cửa hàng còn lại chỉ mang 25% doanh thu; trưng bày nên tập trung 40 cửa hàng bán tốt.');
    if (!has('margin')) notes.push('Kiểm tra lại tác động: chiết khấu 8% + phí trưng bày làm lợi nhuận gộp còn khoảng 0,4 tỷ.');
    if (p.post.channel === 'stores') notes.push('Đàm phán hợp đồng làm với trưởng ngành hàng, không gửi quản lý cửa hàng.');
    if (p.post.channel === 'rivalbrand') notes.push('Email cần gửi khách hàng Sao Việt.');
    if (p.post.channel === 'social') notes.push('Điều khoản thương mại không đăng công khai.');
    if (p.post.quote === 'margin') notes.push('Biên lợi nhuận và giá cho khách khác là bí mật kinh doanh.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/3\s?%|thưởng|sản lượng|điều kiện/.test(text)) notes.push('Email chưa nêu nhượng bộ có điều kiện.');
    if (/8\s?%/.test(text) && /đồng ý/.test(text) && !/không/.test(text)) notes.push('Email có vẻ đồng ý chiết khấu 8% không điều kiện.');
    if (p.plan.channels.includes('give8')) notes.push('Chiết khấu 8% và 60 ngày ngay làm mất lợi nhuận và tăng rủi ro công nợ.');
    if (p.plan.channels.includes('stop')) notes.push('Dừng giao hàng hôm nay chưa đúng điều kiện hợp đồng (quá hạn trên 60 ngày, báo trước 7 ngày).');
    if (p.plan.kpis.every(k => ['meetings', 'skus'].includes(k))) notes.push('Số cuộc họp và số sản phẩm niêm yết không cho biết hợp tác có hiệu quả.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Chuẩn bị đàm phán với khách hàng doanh nghiệp lớn nhất (6 tỷ/năm): tính tác động của đề nghị chiết khấu lên lợi nhuận, đề xuất thưởng theo sản lượng gắn với trưng bày tại cửa hàng bán tốt, lịch xử lý công nợ quá hạn (dự án mô phỏng VAOVIEC.).'
};
