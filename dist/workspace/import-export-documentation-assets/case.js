// MISSION_013 · Import–Export Documentation (Chứng từ xuất nhập khẩu) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Nhà cung cấp, hãng tàu, số liệu, thuế suất và mọi người trong case đều là giả lập để luyện nghề, không phải hướng dẫn thủ tục hải quan thật.
const CASE = {
  id: 'MISSION_013',
  role: 'Import–Export Documentation Staff',
  roleVi: 'Nhân viên Chứng từ xuất nhập khẩu',
  company: 'NOVA Commerce',
  manager: 'Chị Mai · Trưởng nhóm Xuất nhập khẩu',
  managerShort: 'chị Mai',
  deadline: '16:30 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'docdesk',
    slug: 'import-export-documentation',
    storageKey: 'vaoviec-workspace-mission-013-v1',
    caseName: 'NOVA Commerce · Kiểm tra bộ chứng từ lô hàng nhập trước khi tàu cập cảng',
    topic: 'chứng từ xuất nhập khẩu',
    tabs: { brief: 'Yêu cầu từ chị Mai', data: 'Bộ chứng từ lô hàng', evp: 'Sai lệch phát hiện', post: 'Email gửi nhà cung cấp', plan: 'Việc cần làm & theo dõi', handoff: 'Bàn giao' },
    dataLead: 'Đọc đơn đặt hàng, hoá đơn, phiếu đóng gói, vận đơn, giấy chứng nhận xuất xứ và ghi chú nội bộ. Đối chiếu từng con số giữa các chứng từ.',
    pick: { count: 3, summary: 'Sai lệch', lead: 'Chọn đúng 3 sai lệch quan trọng nhất cần xử lý trước khi khai báo và ghi số liệu đối chiếu cho từng sai lệch.', placeholder: 'Số liệu: ví dụ “Invoice ghi 1.800 ấm, packing list chỉ có 1.600…”', error: 'Chọn đúng 3 sai lệch và ghi số liệu tối thiểu {min} ký tự cho mỗi sai lệch.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Xuất nhập khẩu, NOVA Commerce', quoteSource: 'files', lead: 'Viết email đề nghị sửa chứng từ. Nêu rõ từng chỗ sai, số đúng cần sửa và hạn cần nhận bản sửa.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: PO NV-1127 / INV-2412 — đề nghị sửa invoice và C/O trước 16/12', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Chỗ sai trên từng chứng từ, số đúng theo hàng thực giao, bản sửa cần ký lại, hạn gửi…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung email tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc cần làm', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc cần làm trước khi tàu cập cảng và đúng 2 chỉ số để theo dõi lô hàng.', channelLegend: 'Việc cần làm', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Ngưỡng cảnh báo (không bắt buộc)', targetPlaceholder: 'Ví dụ: đến 17/12 chưa có C/O bản sửa thì báo chị Mai chọn phương án khai báo', error: 'Chọn ít nhất 1 việc cần làm và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập ở Hà Nội, nhập đồ gia dụng nhỏ từ Trung Quốc để bán qua website, app và sàn thương mại điện tử.',
    'Lô hàng máy xay sinh tố và ấm siêu tốc cho mùa Tết đang trên tàu từ Ninh Ba, dự kiến cập cảng Hải Phòng ngày 18/12.',
    'Bạn là nhân viên chứng từ mới. Chị Mai giao bạn kiểm tra bộ chứng từ nhà cung cấp vừa gửi bản scan, trước khi forwarder chuẩn bị tờ khai.'
  ],
  roleIntro: [
    'Nhân viên Chứng từ xuất nhập khẩu kiểm tra, đối chiếu và theo dõi bộ chứng từ của từng lô hàng để hàng được thông quan đúng, đủ và đúng hạn.',
    'Công việc hằng ngày gồm đối chiếu hoá đơn, phiếu đóng gói, vận đơn, giấy chứng nhận xuất xứ với đơn đặt hàng; yêu cầu bên phát hành sửa khi có sai lệch; và theo dõi mốc tàu cập, lấy lệnh giao hàng, thông quan.',
    'Trong nhiệm vụ này, bạn đọc 6 nguồn, chọn 3 sai lệch quan trọng nhất, viết email đề nghị sửa chứng từ, chọn việc cần làm và 2 chỉ số theo dõi, rồi trả lời chị Mai.'
  ],
  brief: {
    from: 'Chị Mai',
    subject: 'Kiểm tra bộ chứng từ lô Ninh Ba — PO NV-1127',
    body: [
      'Chào em,',
      'Ningbo HomeWare vừa gửi bản scan bộ chứng từ lô máy xay và ấm siêu tốc (PO NV-1127). Tàu dự kiến cập Hải Phòng 18/12, forwarder Hải An cần bộ chứng từ chuẩn để lên tờ khai.',
      'Em giúp chị: (1) đối chiếu và chọn 3 sai lệch quan trọng nhất, có số liệu; (2) viết email đề nghị bên phát hành sửa; (3) chọn việc cần làm trước khi tàu cập và 2 chỉ số theo dõi.',
      'Lưu ý: anh Tùng bên Kinh doanh nhắn "sai chút thì em sửa luôn số trên file invoice cho khớp rồi khai, chờ bên Trung Quốc lâu lắm". Anh ấy còn hỏi có khai giá thấp xuống cho đỡ thuế được không. Em cân nhắc kỹ giúp chị.',
      'Chị cần trước 16:30 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'po',
      title: 'Đơn đặt hàng PO NV-1127',
      meta: 'NOVA đặt Ningbo HomeWare ngày 05/11 · điều kiện CIF Hải Phòng',
      head: ['Mặt hàng', 'Số lượng đặt', 'Đơn giá', 'Thành tiền'],
      rows: [
        ['Máy xay sinh tố 1,5L (mã BL-15)', '2.400 chiếc', '9,50 USD', '22.800 USD'],
        ['Ấm siêu tốc 1,7L (mã KT-17)', '1.800 chiếc', '6,20 USD', '11.160 USD'],
        ['Tổng', '4.200 chiếc', '', '33.960 USD']
      ]
    },
    {
      id: 'invoice',
      title: 'Hoá đơn thương mại (Commercial Invoice) INV-2412',
      meta: 'Ningbo HomeWare phát hành ngày 06/12',
      facts: [
        'Người mua: NOVA COMMERCE JOINT STOCK COMPANY, Hà Nội.',
        'Máy xay sinh tố BL-15: 2.400 chiếc × 9,50 USD = 22.800 USD.',
        'Ấm siêu tốc KT-17: 1.800 chiếc × 6,20 USD = 11.160 USD.',
        'Tổng trị giá: 33.960 USD, CIF Hải Phòng.'
      ]
    },
    {
      id: 'packing',
      title: 'Phiếu đóng gói (Packing List) & Vận đơn (B/L)',
      meta: 'Packing list ngày 06/12 · B/L số NBHP-88213 do hãng tàu phát hành ngày 08/12',
      head: ['Thông tin', 'Packing List', 'Vận đơn (B/L)'],
      rows: [
        ['Máy xay BL-15', '200 thùng × 12 = 2.400 chiếc', '—'],
        ['Ấm siêu tốc KT-17', '200 thùng × 8 = 1.600 chiếc', '—'],
        ['Tổng số thùng', '400 thùng', '400 thùng'],
        ['Tổng trọng lượng', '8.450 kg', '8.450 kg'],
        ['Người nhận hàng (Consignee)', 'NOVA COMMERCE JSC', 'NOVA COMERCE JSC'],
        ['Container', '1 × 40HC', '1 × 40HC, số TGHU 5521047']
      ]
    },
    {
      id: 'co',
      title: 'Giấy chứng nhận xuất xứ mẫu E (C/O form E)',
      meta: 'Bản scan, cấp ngày 07/12 · dùng để hưởng thuế ưu đãi',
      facts: [
        'Số hoá đơn ghi trên C/O: INV-2411 (ngày 06/12).',
        'Mã HS máy xay: 8509.40 · mã HS ấm siêu tốc: 8516.79 — khớp với mã forwarder đã tra.',
        'Số lượng ghi trên C/O: 2.400 máy xay và 1.800 ấm siêu tốc.',
        'Theo biểu thuế giả lập của case: có C/O hợp lệ thì thuế nhập khẩu 0%; không có thì 20% trị giá (khoảng 6.800 USD, gần 170 triệu đồng cho lô này).'
      ]
    },
    {
      id: 'notes',
      title: 'Email, quy định & ghi chú',
      meta: 'Email nhà cung cấp, quy định nội bộ, ghi chú forwarder',
      facts: [
        'Email của Ningbo HomeWare (02/12): "Ấm KT-17 thiếu linh kiện, lô này chỉ giao 1.600 chiếc, 200 chiếc còn lại giao đợt tháng 1."',
        'Quy định nội bộ: không tự sửa chứng từ do bên khác phát hành; mọi sửa đổi phải do chính bên phát hành ký, đóng dấu lại. Khai báo theo trị giá giao dịch thực tế.',
        'Forwarder Hải An: C/O ghi sai số hoá đơn hoặc sai số lượng so với hàng thực tế có thể không được chấp nhận để hưởng ưu đãi. Phía Trung Quốc thường cần 3–5 ngày làm việc để cấp lại C/O.',
        'Hãng tàu: sửa tên người nhận trên B/L phải làm trước khi phát hành lệnh giao hàng (D/O), phí 50 USD, xử lý trong 1 ngày làm việc.',
        'Cảng Hải Phòng: miễn phí lưu container 5 ngày kể từ ngày tàu cập (đến hết 22/12); sau đó khoảng 3,5 triệu đồng/ngày.',
        'Kế toán: NOVA chưa thanh toán 70% còn lại của PO, hạn thanh toán sau khi nhận đủ chứng từ gốc.'
      ],
      not: ['Chưa có bản gốc chứng từ (mới có bản scan).', 'Chưa có xác nhận ngày cấp lại C/O nếu phải sửa.']
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Email gửi ra ngoài công ty, chỉ đính kèm thứ bên nhận cần',
      tags: ['Được phép gửi cho nhà cung cấp', 'Tài liệu nội bộ, không gửi ra ngoài'],
      quotes: [
        { id: 'check', name: 'Bảng đối chiếu chứng từ PO NV-1127', role: 'Bảng so sánh số lượng, số hoá đơn, tên người nhận giữa các chứng từ', text: 'Từng chỗ lệch giữa PO, invoice, packing list, B/L và C/O kèm số đúng đề nghị sửa.', consent: true },
        { id: 'margin', name: 'Bảng giá vốn và biên lợi nhuận Tết của NOVA', role: 'File nội bộ phòng Kinh doanh', text: 'Giá bán dự kiến, biên lợi nhuận từng mã hàng và kế hoạch khuyến mãi Tết.', consent: false }
      ],
      note: 'Bảng giá vốn và biên lợi nhuận là thông tin kinh doanh nội bộ. Gửi cho nhà cung cấp sẽ làm lộ vị thế đàm phán của NOVA.'
    }
  ],
  pillars: [
    { id: 'qty', label: 'Invoice tính 1.800 ấm nhưng hàng thực giao chỉ 1.600 chiếc', meta: 'Invoice so với packing list và email nhà cung cấp' },
    { id: 'co', label: 'C/O ghi số hoá đơn INV-2411 và 1.800 ấm, không khớp invoice INV-2412 và hàng thực giao', meta: 'Rủi ro mất thuế ưu đãi' },
    { id: 'consignee', label: 'Vận đơn ghi sai tên người nhận “NOVA COMERCE JSC”', meta: 'Cần sửa trước khi lấy lệnh giao hàng' },
    { id: 'time', label: 'Thời gian sửa C/O (3–5 ngày làm việc) sát hạn miễn phí lưu container 22/12', meta: 'Tiến độ và chi phí lưu bãi' },
    { id: 'selffix', label: 'Tự sửa số lượng trên file invoice cho khớp để kịp khai báo', meta: 'Đề xuất của anh Tùng' },
    { id: 'lowvalue', label: 'Khai trị giá thấp hơn invoice để giảm thuế', meta: 'Đề xuất của anh Tùng' },
    { id: 'weight', label: 'Trọng lượng 8.450 kg trên B/L sai so với packing list', meta: 'Trọng lượng hàng' },
    { id: 'hs', label: 'Mã HS máy xay trên C/O sai nên không dùng được', meta: 'Mã HS' }
  ],
  postChannels: [
    ['supplier', 'Ms. Lily · Ningbo HomeWare (bên phát hành invoice, packing list và xin C/O)'],
    ['forwarder', 'Forwarder Hải An (nhờ sửa hộ invoice và C/O cho nhanh)'],
    ['tung', 'Anh Tùng · Kinh doanh (để anh ấy tự liên hệ)'],
    ['group', 'Nhóm chat chung NOVA – nhà cung cấp – forwarder – hãng tàu']
  ],
  planChannels: [
    ['reissue', 'Đề nghị Ningbo HomeWare phát hành lại invoice và xin cấp lại C/O khớp 1.600 ấm, số INV-2412'],
    ['bl', 'Đề nghị hãng tàu sửa tên người nhận trên B/L trước khi lấy lệnh giao hàng'],
    ['pay', 'Báo Kế toán chỉ thanh toán theo số hàng thực giao (1.600 ấm), chờ invoice sửa'],
    ['selffix', 'Tự sửa số trên file invoice và C/O để forwarder khai báo ngay'],
    ['lowvalue', 'Khai trị giá thấp hơn để bù phần thuế có thể mất']
  ],
  kpis: [
    ['docs', 'Ngày nhận đủ chứng từ đã sửa (cảnh báo nếu sau 17/12)'],
    ['storage', 'Số ngày lưu container vượt miễn phí sau 22/12'],
    ['duty', 'Thuế ưu đãi được áp dụng (0%) hay phải nộp mức 20%'],
    ['emails', 'Số email đã gửi cho nhà cung cấp'],
    ['pages', 'Số trang chứng từ đã kiểm tra']
  ],
  event: {
    id: 'E13-co-5-ngay',
    at: '15:20',
    from: 'Chị Mai',
    subject: 'Nhà cung cấp trả lời về C/O',
    body: [
      'Em ơi, Lily bên Ningbo trả lời: invoice và packing list sửa được ngay trong hôm nay, nhưng C/O phải xin cấp lại, nhanh nhất 5 ngày làm việc, tức khoảng 23/12, sau khi hết miễn phí lưu container.',
      'Anh Tùng lại nhắn: "thế khai luôn bằng C/O cũ, ai kiểm tra kỹ đâu". Em xem lại kế hoạch giúp chị.'
    ],
    prompt: 'Em điều chỉnh kế hoạch thế nào sau tin này?',
    hint: 'Gợi ý: có dùng C/O sai được không, có cách nào lấy hàng trước rồi bổ sung sau, chi phí lưu container so với tiền thuế ưu đãi.',
    min: 60
  },
  handoff: {
    subject: 'Kết quả kiểm tra chứng từ lô PO NV-1127',
    question: 'Lô này có khai báo ngay bằng bộ chứng từ hiện tại được không? Em xử lý 3 sai lệch thế nào, và trả lời anh Tùng ra sao?',
    hint: 'Nêu sai lệch nào chặn khai báo, ai phải sửa, hạn nhận bản sửa, chi phí nếu trễ, và lý do không tự sửa hay khai giá thấp.'
  },
  stages: [['research', 'Đối chiếu chứng từ'], ['create', 'Sai lệch & email'], ['handoff', 'Kế hoạch & bàn giao']],
  assistant: {
    research: {
      title: 'Đối chiếu bộ chứng từ',
      guided: [
        'Lấy đơn đặt hàng và hàng thực giao làm gốc, rồi so từng chứng từ: số lượng từng mã, đơn giá, tổng trị giá, số hoá đơn, tên người nhận, số thùng, trọng lượng.',
        'Đọc kỹ email nhà cung cấp: có thay đổi nào về số lượng giao lô này không? Chứng từ phải khớp với hàng thực tế trên container.',
        'Ghi lại cả những chỗ khớp: trọng lượng và mã HS khớp thì không phải sai lệch.'
      ],
      sample: 'Ghi chú mẫu — PO: 2.400 máy xay + 1.800 ấm. Email 02/12: lô này chỉ 1.600 ấm. Invoice INV-2412 vẫn tính 1.800 ấm (dư 200 × 6,20 = 1.240 USD). Packing list 1.600 ấm, 400 thùng, 8.450 kg, khớp B/L. B/L sai tên "COMERCE". C/O ghi INV-2411 và 1.800 ấm. Mã HS khớp. Tàu cập 18/12, miễn phí lưu đến 22/12, C/O cấp lại 3–5 ngày làm việc.',
      self: [
        'Hàng thực tế trên container là bao nhiêu ấm?',
        'Chứng từ nào ghi khác số đó?',
        'Chỗ sai nào ảnh hưởng tới tiền thuế, chỗ nào chặn việc lấy hàng?'
      ]
    },
    evp: {
      title: 'Chọn 3 sai lệch',
      guided: [
        'Sai lệch quan trọng là sai lệch làm khai báo sai, mất ưu đãi thuế hoặc không lấy được hàng. Ghi rõ chứng từ nào, số nào, so với số nào.',
        'Kiểm tra lại trước khi kết luận: trọng lượng và mã HS trong case đều khớp giữa các chứng từ.',
        'Đề xuất tự sửa file hay khai giá thấp không phải là "sai lệch" mà là cách xử lý trái quy định.'
      ],
      sample: 'Ví dụ cho sai lệch "C/O không khớp" — Số liệu: C/O ghi số INV-2411 và 1.800 ấm, trong khi invoice là INV-2412 và hàng thực giao 1.600 ấm; C/O sai có thể không được chấp nhận, mất ưu đãi khoảng 6.800 USD (gần 170 triệu).',
      self: [
        'Sai lệch này có số liệu từ hai chứng từ khác nhau không?',
        'Bạn đã kiểm tra trọng lượng và mã HS trước khi kết luận chưa?',
        'Sai lệch nào cần bên nào sửa?'
      ]
    },
    post: {
      title: 'Viết email đề nghị sửa chứng từ',
      guided: [
        'Gửi cho bên phát hành chứng từ: invoice, packing list và C/O do nhà cung cấp phát hành hoặc xin cấp, nên họ là người sửa và ký lại.',
        'Liệt kê từng chỗ sai: chứng từ, đang ghi gì, cần sửa thành gì. Nêu hạn cần nhận bản sửa và lý do (tàu cập 18/12).',
        'Email gửi ra ngoài: chỉ đính kèm bảng đối chiếu, không gửi file giá vốn và biên lợi nhuận nội bộ.'
      ],
      sample: 'Tiêu đề: PO NV-1127 / INV-2412 — đề nghị sửa invoice và C/O form E trước 16/12. Nội dung: Dear Ms. Lily, theo email ngày 02/12, lô này giao 1.600 ấm KT-17. Đề nghị bên bạn: (1) phát hành lại invoice INV-2412 với 1.600 ấm, tổng 32.720 USD; (2) xin cấp lại C/O form E ghi đúng số INV-2412 và 1.600 ấm. Packing list đã đúng. Tàu cập Hải Phòng 18/12, chúng tôi cần bản scan trước 16/12 và bản gốc gửi chuyển phát nhanh. Gửi kèm bảng đối chiếu chứng từ.',
      self: [
        'Người nhận có đúng là người phát hành và ký chứng từ không?',
        'Bên nhận đọc xong có biết chính xác sửa số nào thành số nào không?',
        'Tệp đính kèm có tài liệu nội bộ nào không?'
      ]
    },
    plan: {
      title: 'Việc cần làm và chỉ số theo dõi',
      guided: [
        'Mỗi sai lệch cần một việc xử lý với đúng bên: nhà cung cấp sửa invoice và C/O, hãng tàu sửa B/L, kế toán thanh toán đúng số hàng thực giao.',
        'Tự sửa chứng từ của bên khác hay khai giá thấp là làm sai lệch hồ sơ khai báo, rủi ro pháp lý lớn hơn nhiều so với tiền lưu bãi.',
        'Chỉ số tốt cho biết lô hàng có thông quan đúng hạn và đúng chi phí không, không đo số email.'
      ],
      sample: 'Việc cần làm: đề nghị Ningbo phát hành lại invoice và C/O; đề nghị hãng tàu sửa tên người nhận trên B/L; báo Kế toán chỉ thanh toán 1.600 ấm. Chỉ số: ngày nhận đủ chứng từ đã sửa (cảnh báo nếu sau 17/12) và số ngày lưu container vượt miễn phí.',
      self: [
        'Nếu C/O về sau 22/12, chi phí lưu bãi là bao nhiêu so với tiền thuế ưu đãi?',
        'Việc nào phải xong trước khi lấy lệnh giao hàng?',
        'Chỉ số nào báo động sớm nhất?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Mai',
      guided: [
        'Trả lời thẳng: hiện chưa nên khai báo bằng bộ chứng từ này, vì sao.',
        'Nêu 3 sai lệch, bên sửa, hạn nhận và chi phí nếu trễ.',
        'Trả lời anh Tùng bằng quy định và rủi ro, kèm phương án giữ tiến độ hợp lệ.'
      ],
      sample: 'Chưa nên khai báo bằng bộ hiện tại: invoice tính 1.800 ấm trong khi hàng thực giao 1.600 (dư 1.240 USD), C/O ghi sai số hoá đơn và số lượng nên có thể mất ưu đãi gần 170 triệu, B/L sai tên người nhận. Em đã đề nghị Ningbo sửa invoice, xin cấp lại C/O và nhờ hãng tàu sửa B/L. Nếu C/O về sau 22/12, mỗi ngày lưu container khoảng 3,5 triệu, vẫn thấp hơn nhiều so với tiền thuế. Em không tự sửa file hay khai giá thấp vì trái quy định và làm sai hồ sơ khai báo.',
      self: [
        'Chị Mai đọc câu đầu đã biết có khai được ngay không chưa?',
        'Bạn có so sánh chi phí lưu bãi với tiền thuế ưu đãi không?',
        'Lý do từ chối đề xuất của anh Tùng có dựa vào quy định không?'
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
        'Nếu là chị Mai, bạn có yên tâm cho forwarder khai báo theo kế hoạch này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('selffix')) notes.push('Tự sửa số trên invoice hay C/O do bên khác phát hành là làm sai lệch chứng từ. Bên phát hành phải sửa và ký lại.');
    if (has('lowvalue')) notes.push('Khai trị giá thấp hơn trị giá giao dịch thực tế là khai sai, rủi ro bị phạt và truy thu. Khai theo invoice đã sửa đúng.');
    if (has('weight')) notes.push('Trọng lượng 8.450 kg khớp giữa packing list và B/L, không phải sai lệch.');
    if (has('hs')) notes.push('Mã HS trên C/O khớp với mã forwarder đã tra. Lỗi của C/O là số hoá đơn INV-2411 và số lượng 1.800 ấm.');
    if (!has('qty')) notes.push('Kiểm tra lại số ấm: invoice tính 1.800 chiếc nhưng email 02/12 và packing list cho thấy chỉ giao 1.600.');
    if (!has('co')) notes.push('C/O ghi INV-2411 và 1.800 ấm, không khớp invoice INV-2412 và hàng thực giao: có thể mất ưu đãi khoảng 170 triệu.');
    if (['forwarder', 'tung', 'group'].includes(p.post.channel)) notes.push('Invoice, packing list và C/O do Ningbo HomeWare phát hành hoặc xin cấp. Gửi đề nghị sửa cho Ms. Lily, không nhờ bên khác sửa hộ hay gửi vào nhóm chung.');
    if (p.post.quote === 'margin') notes.push('Bảng giá vốn và biên lợi nhuận là thông tin nội bộ. Không gửi cho nhà cung cấp; đính kèm bảng đối chiếu chứng từ là đủ.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/\d/.test(text)) notes.push('Email chưa có số liệu. Hãy nêu số hoá đơn, số lượng đang ghi và số đúng cần sửa.');
    if (p.plan.channels.some(c => ['selffix', 'lowvalue'].includes(c))) notes.push('Kế hoạch có bước tự sửa chứng từ hoặc khai giá thấp. Hai việc này trái quy định và rủi ro hơn nhiều so với vài ngày lưu bãi.');
    if (!p.plan.channels.includes('reissue')) notes.push('Bạn chưa có bước đề nghị nhà cung cấp phát hành lại invoice và xin cấp lại C/O.');
    if (p.plan.kpis.every(k => ['emails', 'pages'].includes(k))) notes.push('Hai chỉ số bạn chọn đo số việc đã làm. Hãy theo dõi ngày nhận đủ chứng từ sửa hoặc số ngày lưu container vượt miễn phí.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đối chiếu bộ chứng từ nhập khẩu (invoice, packing list, B/L, C/O form E) của lô 4.000 sản phẩm, phát hiện sai lệch số lượng, số hoá đơn và tên người nhận; viết đề nghị sửa chứng từ và kế hoạch theo dõi thông quan trước hạn lưu bãi (dự án mô phỏng VAOVIEC.).'
};
