// MISSION_028 · Sales Admin (Hỗ trợ hành chính kinh doanh) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Đơn hàng, đại lý, bảng giá và quy định trong case đều là giả lập.
const CASE = {
  id: 'MISSION_028',
  role: 'Sales Admin',
  roleVi: 'Chuyên viên Hỗ trợ hành chính kinh doanh',
  company: 'NOVA Commerce',
  manager: 'Chị Lan · Trưởng nhóm Hỗ trợ kinh doanh',
  managerShort: 'chị Lan',
  deadline: '16:00 hôm nay (giờ chốt đơn của Kho)',
  duration: '15–20 phút',
  ui: {
    skin: 'orderdesk',
    slug: 'sales-admin',
    storageKey: 'vaoviec-workspace-mission-028-v1',
    caseName: 'NOVA Commerce · Kiểm tra 6 đơn đại lý trước giờ chốt xuất kho',
    topic: 'hỗ trợ kinh doanh',
    tabs: { brief: 'Yêu cầu từ chị Lan', data: 'Đơn hàng & điều kiện', evp: 'Đơn cần xử lý', post: 'Email gửi Kinh doanh', plan: 'Xử lý & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc 6 đơn đại lý, bảng giá, hạn mức công nợ, quy định chứng từ và tồn kho. Đối chiếu từng đơn trước khi chuyển Kho.',
    pick: { count: 3, summary: 'Đơn cần xử lý', lead: 'Chọn đúng 3 vấn đề quan trọng nhất cần xử lý trước giờ chốt và ghi số liệu cho từng vấn đề.', placeholder: 'Số liệu: ví dụ “DH-802 Tân Long dùng bảng giá tháng 11, thấp hơn 8%, chênh 9,6 triệu…”', error: 'Chọn đúng 3 vấn đề và ghi số liệu tối thiểu {min} ký tự cho mỗi vấn đề.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Hỗ trợ kinh doanh, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi trưởng nhóm Kinh doanh về tình trạng 6 đơn. Câu đầu nêu đơn nào xuất được hôm nay, đơn nào cần bổ sung.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: 6 đơn đại lý 16/12: xuất 2 đơn, 3 đơn cần bổ sung trước 15:30, 1 đơn trùng', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Từng đơn, vấn đề, việc cần Kinh doanh bổ sung, hạn, đơn đã chuyển Kho…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý và đúng 2 chỉ số theo dõi chất lượng xử lý đơn.', channelLegend: 'Việc xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: ≥ 95% đơn đúng ngay lần đầu', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, có kênh bán sỉ cho đại lý. Đơn đại lý được nhóm Hỗ trợ kinh doanh kiểm tra rồi chuyển Kho trước 16:00 để xuất trong ngày.',
    'Hôm nay có 6 đơn, tổng 385 triệu. Nhóm Kinh doanh đang chạy chỉ tiêu cuối tháng.',
    'Bạn là chuyên viên hỗ trợ kinh doanh mới. Chị Lan giao bạn kiểm tra 6 đơn.'
  ],
  roleIntro: [
    'Chuyên viên Hỗ trợ hành chính kinh doanh nhập và kiểm tra đơn, đối chiếu giá, hợp đồng, công nợ, chứng từ, phối hợp Kho và Kế toán, theo dõi giao hàng và báo cáo cho nhóm Kinh doanh.',
    'Một đơn sai giá, sai chứng từ hay trùng lặp khi đã xuất kho rất tốn công sửa. Nghề này giữ cho đơn đúng ngay lần đầu, kể cả khi bị hối thúc.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 vấn đề, viết email gửi Kinh doanh, chọn việc xử lý và 2 chỉ số, rồi trả lời chị Lan.'
  ],
  brief: {
    from: 'Chị Lan',
    subject: 'Kiểm tra 6 đơn đại lý hôm nay',
    body: [
      'Chào em,',
      'Hôm nay có 6 đơn đại lý. Em giúp chị: (1) đối chiếu và chọn 3 vấn đề cần xử lý, có số; (2) viết email gửi anh Dũng bên Kinh doanh về tình trạng các đơn; (3) chọn việc xử lý và 2 chỉ số.',
      'Lưu ý: anh Dũng nhắn "xuất hết hôm nay cho kịp chỉ tiêu, sai đâu sửa sau". Bạn Tuấn bên Kinh doanh còn bảo Tân Long là khách quen, cứ giữ giá cũ.',
      'Kho chốt đơn lúc 16:00. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'orders',
      title: '6 đơn đại lý ngày 16/12',
      meta: 'Đơn vị: triệu đồng · từ email và Zalo của Kinh doanh',
      head: ['Mã đơn', 'Đại lý', 'Giá trị', 'Ghi chú khi nhập'],
      rows: [
        ['DH-801', 'Bếp Việt', '85', 'Chỉ có tin nhắn Zalo, chưa có đơn đặt hàng (PO) ký'],
        ['DH-802', 'Tân Long', '120', 'Đơn giá theo bảng giá tháng 11'],
        ['DH-803', 'Gia Phúc', '60', 'Đơn chịu, thanh toán 30 ngày'],
        ['DH-804', 'Minh An', '45', 'Nhận qua email 9:10, có PO ký'],
        ['DH-805', 'Minh An', '45', 'Nhận qua Zalo 9:40, cùng mặt hàng, số lượng với DH-804'],
        ['DH-806', 'Tân Long', '30', '30 máy xay MX-15, có PO ký, đơn giá tháng 12']
      ]
    },
    {
      id: 'price',
      title: 'Bảng giá & hợp đồng',
      meta: 'Từ nhóm Kinh doanh',
      facts: [
        'Bảng giá tháng 12 áp dụng cho mọi đơn từ 1/12; giá tháng 12 cao hơn tháng 11 khoảng 8% cho nhóm nồi chiên.',
        'DH-802 tính theo giá tháng 11: thấp hơn giá đúng khoảng 9,6 triệu.',
        'Giá khác bảng giá cần Trưởng nhóm Kinh doanh duyệt bằng email.'
      ]
    },
    {
      id: 'credit',
      title: 'Công nợ & chứng từ',
      meta: 'Từ Kế toán phải thu và quy định đơn hàng',
      facts: [
        'Gia Phúc: dư nợ 240 triệu, hạn mức 200 triệu, có 140 triệu quá hạn trên 30 ngày; không nhận đơn chịu mới khi chưa có duyệt bằng văn bản.',
        'Đơn từ 50 triệu cần PO có chữ ký, đóng dấu của đại lý trước khi xuất kho.',
        'Minh An xác nhận qua điện thoại chỉ đặt một đơn 45 triệu; tin nhắn Zalo là gửi lại cho chắc.'
      ]
    },
    {
      id: 'stock',
      title: 'Tồn kho hôm nay',
      meta: 'Từ Kho Bắc Ninh',
      facts: [
        'Máy xay MX-15 còn 40 chiếc; nồi chiên NC-5L đủ cho tất cả các đơn.',
        'Kho cần danh sách đơn được duyệt trước 16:00; đơn chuyển sau 16:00 xuất ngày hôm sau.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi nội bộ', 'Không gửi'],
      quotes: [
        { id: 'checklist', name: 'Bảng kiểm tra 6 đơn: giá, PO, hạn mức, trùng lặp, trạng thái', role: 'Tài liệu xử lý đơn', text: 'Từng đơn và việc cần bổ sung.', consent: true },
        { id: 'allcredit', name: 'Báo cáo công nợ toàn bộ đại lý kèm hạn mức', role: 'Tài liệu của Kế toán', text: 'Dư nợ, quá hạn của tất cả đại lý.', consent: false }
      ],
      note: 'Báo cáo công nợ toàn bộ đại lý là tài liệu của Kế toán, chỉ chia sẻ theo phân quyền.'
    }
  ],
  pillars: [
    { id: 'price802', label: 'DH-802 Tân Long dùng bảng giá tháng 11', meta: 'Thấp hơn khoảng 8%, chênh 9,6 triệu' },
    { id: 'credit803', label: 'DH-803 Gia Phúc vượt hạn mức, có nợ quá hạn', meta: 'Dư nợ 240/200 triệu, 140 triệu quá hạn trên 30 ngày' },
    { id: 'dup805', label: 'DH-805 trùng DH-804 của Minh An', meta: 'Cùng mặt hàng, số lượng; khách xác nhận chỉ một đơn 45 triệu' },
    { id: 'po801', label: 'DH-801 Bếp Việt 85 triệu chưa có PO ký', meta: 'Đơn từ 50 triệu cần PO ký' },
    { id: 'shipall', label: 'Xuất hết 6 đơn hôm nay cho kịp chỉ tiêu', meta: 'Ý kiến anh Dũng' },
    { id: 'oldprice', label: 'Giữ giá cũ cho Tân Long vì khách quen', meta: 'Ý kiến bạn Tuấn' },
    { id: 'merge', label: 'Gộp 2 đơn Minh An thành đơn 90 triệu', meta: 'Cho tiện' },
    { id: 'stock806', label: 'DH-806 không đủ hàng', meta: 'MX-15' }
  ],
  postChannels: [
    ['dung', 'Anh Dũng · Trưởng nhóm Kinh doanh'],
    ['dealers', 'Nhóm Zalo chung của các đại lý'],
    ['warehouse', 'Kho, đề nghị xuất cả 6 đơn'],
    ['accounting', 'Kế toán, đề nghị nâng hạn mức Gia Phúc']
  ],
  planChannels: [
    ['passok', 'Chuyển Kho ngay DH-804 và DH-806 (75 triệu) đã đủ điều kiện'],
    ['fixhold', 'Giữ DH-801, DH-802, DH-803 tới khi có PO ký, giá đúng hoặc duyệt bằng văn bản; huỷ DH-805 trùng'],
    ['dedupe', 'Đề nghị đại lý gửi đơn qua một kênh duy nhất, đánh số PO để tránh trùng'],
    ['shipall', 'Xuất cả 6 đơn trước 16:00, sai đâu sửa sau'],
    ['keepprice', 'Giữ giá tháng 11 cho Tân Long không cần duyệt']
  ],
  kpis: [
    ['firsttime', 'Tỷ lệ đơn đúng ngay lần đầu (không phải sửa, huỷ sau khi xuất)'],
    ['returned', 'Số đơn bị trả về hoặc điều chỉnh vì sai giá, sai chứng từ'],
    ['cycle', 'Thời gian từ khi nhận đơn tới khi chuyển Kho'],
    ['entered', 'Số đơn nhập mỗi ngày'],
    ['emails', 'Số email gửi Kinh doanh']
  ],
  event: {
    id: 'E28-po-gan-gio',
    at: '15:35',
    from: 'Chị Lan',
    subject: 'Bếp Việt gửi PO sát giờ',
    body: [
      'Em ơi, Bếp Việt vừa gửi ảnh chụp PO đã ký cho DH-801, nhưng số lượng trên PO là 80 chiếc, trong khi tin nhắn Zalo ghi 85 chiếc.',
      'Còn 25 phút nữa Kho chốt đơn. Em xử lý thế nào?'
    ],
    prompt: 'Em xử lý DH-801 thế nào?',
    hint: 'Gợi ý: căn cứ nào là chính thức, có cần xác nhận lại với khách không, chuyển Kho số lượng nào, báo Kinh doanh gì.',
    min: 60
  },
  handoff: {
    subject: 'Tình trạng 6 đơn đại lý ngày 16/12',
    question: 'Hôm nay xuất được đơn nào, đơn nào phải chờ, vì sao? Em trả lời thế nào với đề nghị xuất hết cho kịp chỉ tiêu và giữ giá cũ cho Tân Long?',
    hint: 'Nêu từng đơn và trạng thái, số tiền, việc cần bổ sung, lý do không xuất hết, cách tránh lỗi lặp lại, chỉ số theo dõi.'
  },
  stages: [['research', 'Đối chiếu đơn'], ['create', 'Vấn đề & email'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Đối chiếu đơn',
      guided: [
        'Với mỗi đơn, kiểm tra 4 điểm: giá đúng bảng giá, chứng từ (PO ký), hạn mức công nợ, trùng lặp.',
        'Kiểm tra tồn kho cho mặt hàng có số lượng hạn chế.',
        'Phân loại: chuyển Kho được ngay, cần bổ sung, cần huỷ.'
      ],
      sample: 'Ghi chú mẫu — DH-801 Bếp Việt 85 triệu: chưa có PO ký (đơn ≥ 50 triệu). DH-802 Tân Long 120: giá tháng 11, thiếu ~9,6 triệu. DH-803 Gia Phúc 60: vượt hạn mức 240/200, 140 quá hạn. DH-804 Minh An 45: đủ. DH-805: trùng DH-804, khách xác nhận một đơn. DH-806 Tân Long 30: 30 MX-15, kho còn 40, đủ. Chuyển ngay: 804 + 806 = 75 triệu.',
      self: [
        'Đơn nào đủ cả 4 điều kiện?',
        'Đơn nào thiếu chứng từ, sai giá, vượt hạn mức?',
        'Có đơn nào bị nhập hai lần không?'
      ]
    },
    evp: {
      title: 'Chọn 3 vấn đề',
      guided: [
        'Vấn đề tốt có số và căn cứ quy định, ví dụ "DH-802 thiếu 9,6 triệu do giá tháng 11".',
        'Kiểm tra lại trước khi kết luận: DH-806 cần 30 MX-15, kho còn 40.',
        'Gộp hai đơn trùng thành 90 triệu là giao gấp đôi thứ khách đặt.'
      ],
      sample: 'Ví dụ cho vấn đề "đơn trùng" — Số liệu: DH-805 (Zalo 9:40) cùng mặt hàng, số lượng với DH-804 (email 9:10, có PO); Minh An xác nhận chỉ đặt một đơn 45 triệu, nên huỷ DH-805.',
      self: [
        'Vấn đề có số tiền hoặc số lượng không?',
        'Căn cứ là quy định nào?',
        'Bạn có đang coi một đơn đúng là sai không?'
      ]
    },
    post: {
      title: 'Viết email gửi Kinh doanh',
      guided: [
        'Gửi trưởng nhóm Kinh doanh. Câu đầu: đơn nào đã chuyển Kho, đơn nào cần bổ sung trước giờ chốt.',
        'Mỗi đơn cần bổ sung: thiếu gì, ai cần làm, hạn mấy giờ.',
        'Chỉ đính kèm bảng kiểm tra đơn. Không gửi công nợ toàn bộ đại lý.'
      ],
      sample: 'Tiêu đề: 6 đơn đại lý 16/12: đã chuyển Kho 2 đơn, 3 đơn cần bổ sung trước 15:30, 1 đơn trùng. Nội dung: Chào anh Dũng, em đã chuyển Kho DH-804 (Minh An 45 triệu) và DH-806 (Tân Long 30 triệu). Cần bổ sung trước 15:30: DH-801 Bếp Việt 85 triệu chưa có PO ký; DH-802 Tân Long 120 triệu đang theo giá tháng 11, thiếu khoảng 9,6 triệu, nhờ anh sửa giá hoặc duyệt bằng email; DH-803 Gia Phúc vượt hạn mức (240/200 triệu, 140 quá hạn), cần duyệt bằng văn bản. DH-805 trùng DH-804, Minh An xác nhận một đơn, em huỷ. Em gửi kèm bảng kiểm tra.',
      self: [
        'Anh Dũng đọc câu đầu có biết đơn nào đã đi không?',
        'Mỗi đơn chờ có việc và hạn rõ không?',
        'Tệp đính kèm có lộ công nợ đại lý khác không?'
      ]
    },
    plan: {
      title: 'Việc xử lý và chỉ số',
      guided: [
        'Đơn đủ điều kiện thì chuyển ngay; đơn thiếu thì giữ và nêu rõ cần gì.',
        'Xuất hết rồi sửa sau và giữ giá cũ không có duyệt đều tạo việc sửa tốn kém sau này.',
        'Chỉ số tốt đo chất lượng xử lý: đơn đúng ngay lần đầu, đơn bị điều chỉnh, thời gian xử lý.'
      ],
      sample: 'Việc: chuyển Kho DH-804, DH-806; giữ DH-801, 802, 803 tới khi đủ căn cứ, huỷ DH-805; đề nghị đại lý gửi đơn qua một kênh, đánh số PO. Chỉ số: tỷ lệ đơn đúng ngay lần đầu (≥ 95%) và thời gian từ nhận đơn tới chuyển Kho.',
      self: [
        'Đơn đủ điều kiện có bị giữ lại không cần thiết không?',
        'Việc nào giúp tránh đơn trùng lần sau?',
        'Chỉ số có đo được chất lượng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Lan',
      guided: [
        'Trả lời thẳng: đơn nào đã đi, đơn nào chờ, vì sao.',
        'Trả lời đề nghị xuất hết và giữ giá cũ bằng quy định và chi phí sửa sau.',
        'Nêu việc giúp tránh lặp lại và chỉ số.'
      ],
      sample: 'Hôm nay em đã chuyển Kho DH-804 và DH-806 (75 triệu). DH-801 chờ PO ký, DH-802 cần sửa giá (thiếu 9,6 triệu) hoặc có duyệt bằng email, DH-803 Gia Phúc vượt hạn mức nên cần duyệt bằng văn bản; DH-805 trùng nên huỷ. Xuất hết rồi sửa sau sẽ làm thất thu 9,6 triệu, giao gấp đôi cho Minh An và tăng nợ khó đòi ở Gia Phúc. Em đề nghị đại lý gửi đơn qua một kênh có số PO; theo dõi tỷ lệ đơn đúng ngay lần đầu và thời gian xử lý.',
      self: [
        'Bạn có nêu trạng thái từng đơn không?',
        'Câu trả lời cho anh Dũng có dựa vào quy định không?',
        'Có việc nào giúp tránh lặp lại không?'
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
        'Nếu là Kho, bạn có biết chắc đơn nào cần xuất không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('shipall')) notes.push('Xuất hết 6 đơn sẽ thất thu 9,6 triệu ở DH-802, giao trùng cho Minh An và tăng rủi ro nợ ở Gia Phúc.');
    if (has('oldprice')) notes.push('Bảng giá tháng 12 áp dụng từ 1/12; giá khác cần Trưởng nhóm duyệt bằng email.');
    if (has('merge')) notes.push('Minh An chỉ đặt một đơn 45 triệu. Gộp thành 90 triệu là giao gấp đôi.');
    if (has('stock806')) notes.push('DH-806 cần 30 máy xay MX-15, kho còn 40 chiếc: đủ hàng.');
    if (!has('price802') && !has('credit803')) notes.push('Kiểm tra lại giá DH-802 (thiếu 9,6 triệu) và hạn mức Gia Phúc ở DH-803.');
    if (p.post.channel === 'dealers') notes.push('Tình trạng đơn và công nợ của từng đại lý không gửi vào nhóm chung.');
    if (p.post.channel === 'warehouse') notes.push('Chỉ chuyển Kho đơn đủ điều kiện. Email tình trạng cần gửi Kinh doanh để bổ sung.');
    if (p.post.channel === 'accounting') notes.push('Nâng hạn mức không phải việc của Hỗ trợ kinh doanh đề nghị. Gửi Kinh doanh để xin duyệt theo quy định.');
    if (p.post.quote === 'allcredit') notes.push('Báo cáo công nợ toàn bộ đại lý là tài liệu của Kế toán. Chỉ gửi bảng kiểm tra 6 đơn.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/dh-80|801|802|803/.test(text)) notes.push('Email chưa nêu mã đơn cụ thể và việc cần bổ sung.');
    if (p.plan.channels.includes('shipall')) notes.push('Xuất cả 6 đơn rồi sửa sau trái quy định và tốn công thu hồi.');
    if (p.plan.channels.includes('keepprice')) notes.push('Giữ giá tháng 11 không có duyệt làm thất thu khoảng 9,6 triệu.');
    if (p.plan.kpis.every(k => ['entered', 'emails'].includes(k))) notes.push('Số đơn nhập và số email chỉ đo khối lượng việc. Hãy đo tỷ lệ đơn đúng ngay lần đầu hoặc số đơn phải điều chỉnh.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Kiểm tra 6 đơn đại lý (385 triệu) trước giờ chốt kho theo bảng giá, chứng từ, hạn mức công nợ và trùng lặp; chuyển kho đơn đủ điều kiện, nêu rõ việc cần bổ sung cho từng đơn và đề xuất quy trình nhận đơn một kênh (dự án mô phỏng VAOVIEC.).'
};
