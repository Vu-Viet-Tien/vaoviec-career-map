// MISSION_083 · Sales Accountant (Kế toán bán hàng) tại Công ty TNHH Thương mại và Dịch vụ Giang Anh.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Tình huống, nhân vật, khách hàng, giá bán và chứng từ trong case đều là giả lập để luyện nghề.
// Số kiểm tra: nháp 39,10 triệu; đúng để phát hành hôm nay 22,95 triệu; chênh 16,15 = 10,88 + 0,88 + 0,39 + 4,00.
const CASE = {
  id: 'MISSION_083',
  role: 'Sales Accountant',
  roleVi: 'Kế toán bán hàng',
  company: 'Công ty TNHH Thương mại và Dịch vụ Giang Anh',
  manager: 'Chị Vân · Kế toán trưởng',
  managerShort: 'chị Vân',
  deadline: '16:30 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'stationery',
    slug: 'sales-accounting',
    storageKey: 'vaoviec-workspace-mission-083-v1',
    caseName: 'Giang Anh · Rà 5 hoá đơn văn phòng phẩm trước khi phát hành',
    topic: 'hoá đơn bán hàng',
    tabs: { brief: 'Yêu cầu từ chị Vân', data: 'Hoá đơn, giao hàng & giá', evp: 'Điểm cần sửa', post: 'Email cho khách', plan: 'Xử lý & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đặt từng hoá đơn nháp cạnh biên bản giao hàng, bảng giá và hợp đồng. Hoá đơn đúng khi khớp cả số lượng, đơn vị tính, đơn giá và thời điểm giao.',
    pick: { count: 3, summary: 'Điểm cần sửa', lead: 'Chọn đúng 3 điểm cần xử lý trước khi phát hành, ghi số liệu và cách sửa cho từng điểm.', placeholder: 'Số liệu: ví dụ “Hoá đơn nháp ghi …, chứng từ ghi …, chênh … đồng, sửa thành …”', error: 'Chọn đúng 3 điểm và ghi số liệu tối thiểu {min} ký tự cho mỗi điểm.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Kế toán, Công ty Giang Anh', quoteSource: 'files', lead: 'Viết email cho Trường Tiểu học Hoa Mai để thống nhất số lượng và số tiền trước khi phát hành hoá đơn. Câu đầu nêu việc cần khách xác nhận.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Nhờ cô xác nhận số lượng sổ A5 trước khi xuất hoá đơn hôm nay', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Số lượng thực nhận, số tiền trên hoá đơn, phần giao bù, việc cần xác nhận và hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý và đúng 2 chỉ số theo dõi chất lượng hoá đơn.', channelLegend: 'Việc xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 100% hoá đơn khớp biên bản giao hàng trước khi phát hành', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'Công ty TNHH Thương mại và Dịch vụ Giang Anh bán văn phòng phẩm cho văn phòng, trường học và phòng khám: giấy in, sổ, bìa hồ sơ, bút, mực in.',
    'Đơn hàng thường nhỏ nhưng nhiều mặt hàng và nhiều đơn vị tính: giấy bán theo ram hoặc thùng, bút theo hộp, sổ theo quyển.',
    'Hôm nay là 30/11. Có 5 hoá đơn nháp chờ phát hành, tổng 39.100.000đ. Tình huống, khách hàng và số liệu trong bài là giả lập để luyện nghề.'
  ],
  roleIntro: [
    'Kế toán bán hàng kiểm tra đơn hàng, lập hoá đơn, ghi nhận doanh thu và công nợ, đối chiếu với kho và trả lời khách về chứng từ.',
    'Hoá đơn sai kéo theo doanh thu, công nợ và thuế cùng sai. Sửa bản nháp mất vài phút, còn sửa hoá đơn đã gửi khách thì phải làm thêm chứng từ và làm phiền khách.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 điểm cần sửa, viết email cho khách, chọn việc xử lý và 2 chỉ số, rồi trả lời chị Vân.'
  ],
  brief: {
    from: 'Chị Vân',
    subject: 'Rà 5 hoá đơn văn phòng phẩm trước khi phát hành',
    body: [
      'Chào em,',
      'Cuối tháng có 5 hoá đơn nháp, tổng 39.100.000đ. Em giúp chị: (1) đối chiếu và chọn 3 điểm cần sửa trước khi phát hành, có số; (2) viết email cho Trường Tiểu học Hoa Mai để thống nhất hoá đơn của họ; (3) chọn việc xử lý và 2 chỉ số theo dõi.',
      'Lưu ý: anh Dũng bên Kinh doanh nhắn "cứ xuất hết cả 5 hoá đơn hôm nay cho đủ doanh số tháng 11, sai đâu tháng sau điều chỉnh". Chị muốn nghe ý kiến của em sau khi xem chứng từ.',
      'Chị cần trước 16:30 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'drafts',
      title: '5 hoá đơn nháp chờ phát hành',
      meta: 'Lập sáng 30/11 · đơn vị: đồng, chưa gồm thuế GTGT',
      head: ['Bản nháp', 'Khách hàng', 'Mặt hàng', 'Số lượng', 'Đơn giá', 'Thành tiền'],
      rows: [
        ['N01', 'Công ty Minh Khôi', 'Giấy in A4 70gsm', '40 ram', '340.000', '13.600.000'],
        ['N02', 'Trường Tiểu học Hoa Mai', 'Sổ lò xo A5', '500 quyển', '22.000', '11.000.000'],
        ['N03', 'Phòng khám An Tâm', 'Bìa còng 7cm', '60 cái', '45.000', '2.700.000'],
        ['N04', 'Văn phòng luật Tín Nghĩa', 'Hộp mực in', '12 hộp', '650.000', '7.800.000'],
        ['N05', 'Công ty Bảo Long', 'Bút bi xanh', '50 hộp', '80.000', '4.000.000']
      ]
    },
    {
      id: 'delivery',
      title: 'Phiếu xuất kho & biên bản giao hàng',
      meta: 'Từ Kho, cập nhật 11:00 ngày 30/11',
      head: ['Đơn', 'Khách hàng', 'Kho xuất', 'Khách ký nhận', 'Ghi chú'],
      rows: [
        ['N01', 'Công ty Minh Khôi', '8 thùng', '8 thùng', 'Giao 30/11'],
        ['N02', 'Trường Tiểu học Hoa Mai', '500 quyển', '460 quyển', '40 quyển ướt bìa, khách trả lại; Kho hẹn giao bù 3/12'],
        ['N03', 'Phòng khám An Tâm', '60 cái', '60 cái', 'Giao 30/11'],
        ['N04', 'Văn phòng luật Tín Nghĩa', '12 hộp', '12 hộp', 'Giao 30/11'],
        ['N05', 'Công ty Bảo Long', 'Chưa xuất', 'Chưa giao', 'Hẹn giao 2/12']
      ]
    },
    {
      id: 'prices',
      title: 'Bảng giá bán tháng 11',
      meta: 'Giá giả lập, chưa gồm thuế GTGT',
      head: ['Mặt hàng', 'Đơn vị tính', 'Giá bán', 'Quy cách'],
      rows: [
        ['Giấy in A4 70gsm', 'Ram', '68.000', '500 tờ'],
        ['Giấy in A4 70gsm', 'Thùng', '340.000', '5 ram'],
        ['Sổ lò xo A5', 'Quyển', '22.000', '100 trang'],
        ['Bìa còng 7cm', 'Cái', '45.000', 'Khổ A4'],
        ['Hộp mực in', 'Hộp', '650.000', '1 hộp'],
        ['Bút bi xanh', 'Hộp', '80.000', '20 cây']
      ]
    },
    {
      id: 'rules',
      title: 'Hợp đồng khách hàng & quy tắc hoá đơn',
      meta: 'Hồ sơ và quy trình nội bộ giả lập',
      facts: [
        'Hợp đồng Văn phòng luật Tín Nghĩa: chiết khấu 5% trên giá bán cho mặt hàng mực in, trừ thẳng vào đơn giá.',
        'Minh Khôi, Hoa Mai, An Tâm, Bảo Long: mua theo bảng giá, không có chiết khấu riêng.',
        'Lập hoá đơn khi đã giao hàng, theo số lượng khách ký nhận. Hàng giao nhiều lần thì mỗi lần giao lập hoá đơn cho phần đã giao.',
        'Bản nháp được sửa tự do. Hoá đơn đã phát hành mà sai thì phải lập hoá đơn điều chỉnh hoặc thay thế và làm việc lại với khách, không xoá đi được.',
        'Biên bản giao hàng có chữ ký hai bên là chứng từ gốc, Kế toán không tự sửa. Kế toán trưởng duyệt trước khi phát hành.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi Hoa Mai', 'Không gửi'],
      quotes: [
        { id: 'handover', name: 'Biên bản giao hàng đơn N02 có chữ ký của trường', role: 'Chứng từ của riêng Hoa Mai', text: 'Ghi số lượng giao, số lượng nhận và số trả lại.', consent: true },
        { id: 'allprices', name: 'Bảng giá và chiết khấu của tất cả khách hàng', role: 'Tài liệu nội bộ', text: 'Có mức chiết khấu riêng và công nợ từng khách.', consent: false }
      ],
      note: 'Bảng chiết khấu và công nợ của khách khác là thông tin nội bộ. Không gửi ra ngoài.'
    }
  ],
  pillars: [
    { id: 'unit', label: 'N01 Minh Khôi: số lượng tính theo ram nhưng đơn giá là giá thùng', meta: 'Giấy A4, 8 thùng = 40 ram' },
    { id: 'short', label: 'N02 Hoa Mai: hoá đơn ghi 500 quyển, trường ký nhận 460', meta: '40 quyển ướt bìa trả lại' },
    { id: 'early', label: 'N05 Bảo Long: hàng chưa giao nên chưa lập hoá đơn', meta: 'Hẹn giao 2/12' },
    { id: 'discount', label: 'N04 Tín Nghĩa: chưa trừ chiết khấu 5% theo hợp đồng', meta: '12 hộp mực in' },
    { id: 'antam', label: 'N03 An Tâm: đơn giá bìa còng sai so với bảng giá', meta: '60 cái × 45.000đ' },
    { id: 'stock500', label: 'N02 giữ 500 quyển vì phiếu xuất kho ghi 500', meta: 'Lấy theo số Kho xuất' },
    { id: 'later', label: 'Phát hành cả 5 hoá đơn hôm nay, sai thì điều chỉnh tháng sau', meta: 'Gợi ý của anh Dũng' },
    { id: 'small', label: 'Chênh dưới 1 triệu thì không cần sửa', meta: 'Bỏ qua khoản nhỏ' }
  ],
  postChannels: [
    ['hoamai', 'Cô Hạnh · Kế toán Trường Tiểu học Hoa Mai (đồng gửi chị Vân)'],
    ['group', 'Nhóm Zalo khách hàng văn phòng phẩm Giang Anh'],
    ['dung', 'Anh Dũng · Kinh doanh, nhờ báo miệng với trường'],
    ['minhkhoi', 'Công ty Minh Khôi, nhờ xác nhận giúp']
  ],
  planChannels: [
    ['fix', 'Sửa bản nháp N01, N02, N04 theo chứng từ, trình chị Vân duyệt rồi mới phát hành'],
    ['hold', 'Giữ N05 Bảo Long, lập hoá đơn khi khách ký nhận hàng ngày 2/12'],
    ['check', 'Khai báo quy đổi thùng/ram và chiết khấu hợp đồng trong phần mềm, đối chiếu biên bản giao trước khi phát hành'],
    ['issueall', 'Phát hành cả 5 hoá đơn hôm nay, sai thì điều chỉnh tháng sau'],
    ['editdoc', 'Sửa biên bản giao hàng của Hoa Mai thành 500 quyển cho khớp hoá đơn']
  ],
  kpis: [
    ['firstright', 'Tỷ lệ hoá đơn khớp đơn hàng, biên bản giao và giá ngay lần lập đầu'],
    ['reissue', 'Số hoá đơn phải điều chỉnh hoặc thay thế sau khi phát hành'],
    ['lag', 'Thời gian từ lúc khách ký nhận tới lúc phát hành hoá đơn'],
    ['count', 'Số hoá đơn phát hành mỗi ngày'],
    ['value', 'Tổng giá trị hoá đơn phát hành trong tháng']
  ],
  event: {
    id: 'E83-xin-ghi-du-500',
    at: '15:20',
    from: 'Chị Vân',
    subject: 'Trường Hoa Mai xin ghi đủ 500 quyển',
    body: [
      'Em ơi, cô Hạnh bên Hoa Mai vừa gọi: trường muốn hoá đơn hôm nay ghi luôn đủ 500 quyển cho gọn hồ sơ, 40 quyển còn lại giao bù 3/12 cũng được.',
      'Trường là khách lâu năm nên chị không muốn trả lời cứng quá. Em đề xuất mình trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời đề nghị ghi đủ 500 quyển của trường thế nào?',
    hint: 'Gợi ý: hôm nay hoá đơn ghi bao nhiêu và vì sao, 40 quyển giao bù xử lý ra sao, giúp trường gọn hồ sơ bằng cách nào.',
    min: 60
  },
  handoff: {
    subject: 'Kết quả rà 5 hoá đơn văn phòng phẩm ngày 30/11',
    question: 'Hôm nay mình phát hành được những hoá đơn nào, tổng bao nhiêu? Và em trả lời anh Dũng thế nào về việc xuất cả 5 cho đủ doanh số?',
    hint: 'Nêu hoá đơn phát hành được và số tiền đúng, hoá đơn giữ lại, lý do theo chứng từ, cách tránh lặp lại.'
  },
  stages: [['research', 'Đối chiếu chứng từ'], ['create', 'Điểm sửa & email'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Đối chiếu chứng từ',
      guided: [
        'Đi từng đơn N01 đến N05: số lượng, đơn vị tính, đơn giá, ngày giao.',
        'Số lượng trên hoá đơn so với số khách ký nhận, không phải số Kho xuất.',
        'Đơn giá phải cùng đơn vị tính với số lượng, và kiểm tra khách có chiết khấu riêng không.'
      ],
      sample: 'Ghi chú mẫu — N01: 8 thùng = 40 ram, giá ram 68.000 nên đúng là 2.720.000 (nháp 13.600.000). N02: ký nhận 460 × 22.000 = 10.120.000 (nháp 11.000.000). N03: 60 × 45.000 = 2.700.000, khớp. N04: 650.000 − 5% = 617.500 × 12 = 7.410.000 (nháp 7.800.000). N05: chưa giao, giữ lại. Phát hành hôm nay: 2.720.000 + 10.120.000 + 2.700.000 + 7.410.000 = 22.950.000.',
      self: [
        'Số lượng và đơn giá có cùng đơn vị tính không?',
        'Khách đã ký nhận bao nhiêu?',
        'Đơn nào đã khớp hoàn toàn?'
      ]
    },
    evp: {
      title: 'Chọn 3 điểm cần sửa',
      guided: [
        'Điểm tốt có đủ: hoá đơn nháp ghi gì, chứng từ ghi gì, chênh bao nhiêu, sửa thành bao nhiêu.',
        'Ưu tiên điểm làm sai số tiền nhiều hoặc sai thời điểm lập hoá đơn.',
        'Khoản chênh nhỏ vẫn là hoá đơn sai: khách sẽ thấy khi đối chiếu hợp đồng.'
      ],
      sample: 'Ví dụ cho N04 — Số liệu: nháp 12 × 650.000 = 7.800.000đ; hợp đồng chiết khấu 5% nên đơn giá 617.500đ, đúng là 7.410.000đ, chênh 390.000đ. Cách sửa: sửa đơn giá trên bản nháp trước khi trình duyệt.',
      self: [
        'Bạn dẫn chứng từ nào cho điểm này?',
        'Số tiền đúng là bao nhiêu?',
        'Bạn có đang chọn một đơn vốn đã khớp không?'
      ]
    },
    post: {
      title: 'Viết email cho khách',
      guided: [
        'Gửi kế toán của trường. Câu đầu nêu việc cần xác nhận và hạn.',
        'Nêu số lượng thực nhận, số tiền, và cách xử lý phần giao bù.',
        'Chỉ đính kèm biên bản của chính khách này. Không nhắc đơn hay chiết khấu của khách khác.'
      ],
      sample: 'Tiêu đề: Nhờ cô xác nhận 460 quyển sổ A5 trước khi Giang Anh xuất hoá đơn hôm nay. Nội dung: Chào cô Hạnh, nhờ cô xác nhận giúp em trước 16:00 hôm nay số lượng 460 quyển sổ lò xo A5 để bên em xuất hoá đơn. Theo biên bản giao hàng ngày 30/11, trường nhận 460 quyển và trả lại 40 quyển bị ướt bìa. Hoá đơn hôm nay là 460 × 22.000đ = 10.120.000đ, chưa gồm thuế GTGT. Bên em xin lỗi về 40 quyển này; Kho hẹn giao bù ngày 3/12 và em sẽ xuất hoá đơn riêng 880.000đ khi trường ký nhận. Em gửi kèm biên bản giao hàng để cô đối chiếu.',
      self: [
        'Cô Hạnh đọc câu đầu có biết cần làm gì không?',
        'Số tiền có khớp số lượng trường đã nhận không?',
        'Tệp đính kèm có thông tin của khách khác không?'
      ]
    },
    plan: {
      title: 'Việc xử lý và chỉ số',
      guided: [
        'Xử lý theo thứ tự: sửa bản nháp sai, giữ đơn chưa giao, rồi chặn lỗi lặp lại.',
        'Chứng từ có chữ ký hai bên không được tự sửa cho khớp hoá đơn.',
        'Chỉ số tốt cho biết hoá đơn đúng hay sai, không chỉ cho biết xuất được bao nhiêu.'
      ],
      sample: 'Việc: sửa N01, N02, N04 rồi trình duyệt; giữ N05 tới khi khách ký nhận 2/12; khai báo quy đổi thùng/ram và chiết khấu hợp đồng trong phần mềm. Chỉ số: tỷ lệ hoá đơn khớp chứng từ ngay lần đầu và số hoá đơn phải điều chỉnh sau phát hành.',
      self: [
        'Việc nào giúp tháng sau không gặp lại lỗi thùng/ram?',
        'Việc nào đang sửa chứng từ cho khớp số?',
        'Chỉ số có đo độ đúng không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Vân',
      guided: [
        'Trả lời thẳng: phát hành được mấy hoá đơn, tổng tiền đúng, đơn nào giữ lại.',
        'Giải thích chênh giữa 39.100.000đ và số đúng bằng từng đơn.',
        'Trả lời anh Dũng bằng chứng từ và hậu quả, kèm cách giúp Kinh doanh.'
      ],
      sample: 'Hôm nay mình phát hành được 4 hoá đơn, tổng 22.950.000đ sau khi chị duyệt bản sửa: N01 2.720.000, N02 10.120.000, N03 2.700.000, N04 7.410.000. N05 Bảo Long 4.000.000đ giữ lại vì hàng hẹn giao 2/12. So với bản nháp 39.100.000đ, phần giảm 16.150.000đ gồm nhầm giá thùng cho ram 10.880.000, 40 quyển sổ trả lại 880.000, chiết khấu 390.000 và đơn chưa giao 4.000.000. Với anh Dũng: xuất cả 5 thì doanh thu tháng 11 và công nợ đều sai, Minh Khôi bị tính gấp 5 lần, sau đó vẫn phải điều chỉnh và xin lỗi khách. Em đề xuất khai báo quy đổi thùng/ram trong phần mềm và đối chiếu biên bản giao trước khi phát hành.',
      self: [
        'Tổng tiền của bạn có cộng từ số đã sửa không?',
        'Bạn đã nói rõ đơn nào giữ lại chưa?',
        'Câu trả lời cho anh Dũng có dựa vào chứng từ không?'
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
        'Nếu là kế toán của khách, bạn có nhận hoá đơn này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('antam')) notes.push('N03 An Tâm đã khớp: 60 cái × 45.000đ = 2.700.000đ, đúng bảng giá và biên bản giao hàng.');
    if (has('stock500')) notes.push('Hoá đơn lập theo số khách ký nhận (460), không theo số Kho xuất (500). 40 quyển ướt bìa đã trả lại.');
    if (has('later')) notes.push('Phát hành cả 5 hoá đơn làm sai doanh thu và công nợ. Bản nháp sửa được ngay, còn hoá đơn đã phát hành phải điều chỉnh hoặc thay thế.');
    if (has('small')) notes.push('Khoản nhỏ vẫn phải sửa: chiết khấu 390.000đ của Tín Nghĩa là cam kết trong hợp đồng.');
    if (!has('unit')) notes.push('Sai lệch lớn nhất là N01: 40 ram nhân với giá thùng 340.000đ. Hãy so đơn vị tính với bảng giá.');
    if (p.post.channel === 'group') notes.push('Không trao đổi hoá đơn của một khách trong nhóm chung. Gửi kế toán của trường.');
    if (p.post.channel === 'dung') notes.push('Số lượng và số tiền trên hoá đơn cần xác nhận bằng văn bản với kế toán của trường, không báo miệng.');
    if (p.post.channel === 'minhkhoi') notes.push('Minh Khôi không liên quan tới đơn của Hoa Mai. Gửi cô Hạnh, kế toán của trường.');
    if (p.post.quote === 'allprices') notes.push('Bảng chiết khấu và công nợ của khách khác là tài liệu nội bộ. Chỉ đính kèm biên bản giao hàng của Hoa Mai.');
    const text = `${p.post.title}\n${p.post.body}`;
    if (!/460/.test(text)) notes.push('Email chưa nêu số lượng trường đã ký nhận trên biên bản.');
    if (!/\d{1,3}(\.\d{3})+/.test(text)) notes.push('Email chưa có số tiền trên hoá đơn. Hãy nêu số lượng × đơn giá = thành tiền.');
    if (p.plan.channels.includes('issueall')) notes.push('Phát hành cả 5 là lập hoá đơn cho hàng chưa giao và cho số tiền đã biết là sai.');
    if (p.plan.channels.includes('editdoc')) notes.push('Không tự sửa biên bản có chữ ký hai bên. Sửa hoá đơn theo chứng từ, không sửa chứng từ theo hoá đơn.');
    if (p.plan.kpis.every(k => ['count', 'value'].includes(k))) notes.push('Số hoá đơn và tổng giá trị phát hành không cho biết hoá đơn có đúng không.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đối chiếu 5 hoá đơn văn phòng phẩm với biên bản giao hàng, bảng giá và hợp đồng; phát hiện nhầm đơn vị thùng/ram, giao thiếu, thiếu chiết khấu và hàng chưa giao, đưa giá trị phát hành từ 39,1 về 22,95 triệu đồng (dự án mô phỏng VAOVIEC.).'
};
