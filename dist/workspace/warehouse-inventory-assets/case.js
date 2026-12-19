// MISSION_014 · Warehouse & Inventory Operations (Vận hành kho và tồn kho) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Kho, mã hàng, số liệu và mọi người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_014',
  role: 'Warehouse & Inventory Executive',
  roleVi: 'Nhân viên Vận hành kho và tồn kho',
  company: 'NOVA Commerce',
  manager: 'Anh Quang · Trưởng kho Bắc Ninh',
  managerShort: 'anh Quang',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'warehouse',
    slug: 'warehouse-inventory-operations',
    storageKey: 'vaoviec-workspace-mission-014-v1',
    caseName: 'NOVA Commerce · Đối chiếu kiểm kê cuối tháng ở kho Bắc Ninh',
    topic: 'vận hành kho',
    tabs: { brief: 'Yêu cầu từ anh Quang', data: 'Kiểm kê & chứng từ kho', evp: 'Nguyên nhân chênh lệch', post: 'Báo cáo kiểm kê', plan: 'Xử lý & theo dõi', handoff: 'Bàn giao' },
    dataLead: 'Đọc bảng kiểm kê, phiếu nhập xuất, sơ đồ kệ và ghi chú ca. Tổng chênh lệch nhỏ chưa chắc là kho ổn: xem từng mã.',
    pick: { count: 3, summary: 'Nguyên nhân', lead: 'Chọn đúng 3 nguyên nhân chênh lệch quan trọng nhất và ghi số liệu chứng minh cho từng nguyên nhân.', placeholder: 'Số liệu: ví dụ “Nồi chiên NC-5L hệ thống 420, đếm 380, có phiếu xuất 40 chiếc ngày 30/11 chưa ghi nhận…”', error: 'Chọn đúng 3 nguyên nhân và ghi số liệu tối thiểu {min} ký tự cho mỗi nguyên nhân.' },
    write: { min: 150, summary: 'Báo cáo', preview: 'email', sender: 'Bạn · Kho Bắc Ninh, NOVA Commerce', quoteSource: 'files', lead: 'Viết báo cáo kiểm kê. Câu đầu nêu kho thực sự lệch bao nhiêu, sau đó là từng nguyên nhân và đề xuất xử lý.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề', titlePlaceholder: 'Ví dụ: Kiểm kê 30/11 — 127 chiếc lệch, 15 ấm chưa rõ nguyên nhân', bodyLabel: 'Nội dung báo cáo', bodyPlaceholder: 'Chênh lệch từng mã, nguyên nhân có chứng từ, phần chưa rõ cần tìm hiểu, đề xuất điều chỉnh…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý chênh lệch và đúng 2 chỉ số để theo dõi độ chính xác tồn kho.', channelLegend: 'Việc xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: phiếu nhập, xuất ghi nhận trong ngày; độ chính xác tồn ≥ 98% ở lần đếm tuần sau', error: 'Chọn ít nhất 1 việc xử lý và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, bán đồ gia dụng nhỏ qua website, app và sàn thương mại điện tử. Kho Bắc Ninh giao hàng cho toàn miền Bắc.',
    'Số tồn trên hệ thống kho được đồng bộ lên website và sàn mỗi 15 phút. Tồn sai thì khách đặt được hàng không có thật, hoặc hàng có thật mà không bán được.',
    'Bạn là nhân viên kho mới. Ca kiểm kê cuối tháng vừa đếm xong 6 mã hàng ở khu A, anh Quang giao bạn đối chiếu và báo cáo.'
  ],
  roleIntro: [
    'Nhân viên Vận hành kho và tồn kho theo dõi hàng nhập, xuất, tồn để số trên hệ thống khớp với hàng thật trên kệ.',
    'Công việc hằng ngày gồm ghi nhận phiếu nhập xuất, kiểm tra chứng từ, kiểm kê định kỳ, tìm nguyên nhân chênh lệch và đề xuất điều chỉnh có căn cứ.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nguyên nhân chênh lệch, viết báo cáo kiểm kê, chọn việc xử lý và 2 chỉ số, rồi trả lời anh Quang.'
  ],
  brief: {
    from: 'Anh Quang',
    subject: 'Đối chiếu kiểm kê khu A ngày 30/11',
    body: [
      'Chào em,',
      'Ca kiểm kê vừa đếm xong 6 mã ở khu A. Anh Hải trưởng ca bảo "tổng chỉ lệch 7 cái, chỉnh hệ thống theo số đếm là xong".',
      'Em giúp anh: (1) tìm 3 nguyên nhân chênh lệch quan trọng nhất, có số liệu; (2) viết báo cáo kiểm kê; (3) chọn việc xử lý và 2 chỉ số theo dõi.',
      'Lưu ý: bên Vận hành sàn đang chuẩn bị flash sale tối nay, họ lấy số tồn trực tiếp từ hệ thống kho. Có bạn trong ca còn nói "chắc ca đêm lấy ấm", nhưng chưa ai kiểm tra gì.',
      'Anh cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'count',
      title: 'Bảng kiểm kê khu A ngày 30/11',
      meta: 'Đếm lúc 22:00–23:30 · hệ thống chốt số lúc 22:00',
      head: ['Mã hàng', 'Tồn hệ thống', 'Đếm thực tế', 'Chênh lệch', 'Giá vốn/chiếc'],
      rows: [
        ['NC-5L Nồi chiên 5L', '420', '380', '−40', '790.000đ'],
        ['MX-15 Máy xay 1,5L', '600', '648', '+48', '230.000đ'],
        ['AST-17 Ấm siêu tốc', '310', '295', '−15', '180.000đ'],
        ['QD-01 Quạt để bàn', '150', '150', '0', '320.000đ'],
        ['BL-02 Bàn là khô', '90', '102', '+12', '150.000đ'],
        ['BL-03 Bàn là hơi nước', '75', '63', '−12', '210.000đ'],
        ['Tổng', '1.645', '1.638', '−7', '']
      ]
    },
    {
      id: 'docs',
      title: 'Phiếu nhập, xuất trong 3 ngày cuối tháng',
      meta: 'Từ sổ giao nhận ở cửa kho, so với trạng thái trên hệ thống',
      head: ['Phiếu', 'Nội dung', 'Ngày hàng đi / đến', 'Trạng thái trên hệ thống'],
      rows: [
        ['PX-3011', 'Xuất 40 NC-5L cho đơn doanh nghiệp B2B-882', '30/11, 17:40, xe đã rời kho', 'Chưa xác nhận xuất'],
        ['PN-2911', 'Nhập lại 48 MX-15 hàng hoàn từ sàn (4 thùng × 12)', '29/11, đã lên kệ A-07', 'Chưa ghi nhận nhập'],
        ['PX-2811', 'Xuất 25 AST-17 cho đơn lẻ', '28/11', 'Đã ghi nhận'],
        ['PN-2711', 'Nhập 60 QD-01 từ nhà cung cấp', '27/11', 'Đã ghi nhận']
      ]
    },
    {
      id: 'layout',
      title: 'Sơ đồ kệ & ghi chú ca kiểm kê',
      meta: 'Ghi chú của người đếm và trưởng ca',
      facts: [
        'BL-02 và BL-03 xếp chung kệ A-12, hộp cùng kích thước và cùng màu, nhãn vị trí kệ bị bong từ tuần trước.',
        'Người đếm khu A-12 ghi: "đếm theo hộp, không mở xem mã từng hộp".',
        'Không có phiếu nào giải thích chênh lệch 15 ấm AST-17.',
        'Camera khu đóng gói ca đêm 28–29/11 chưa được xem lại.',
        'Anh Hải (trưởng ca): "Tổng chỉ lệch 7 cái, nhỏ thôi, chỉnh hệ thống theo số đếm cho nhanh."'
      ],
      not: ['Chưa có bằng chứng nào cho thấy nhân viên cụ thể lấy hàng.', 'Chưa kiểm tra lại mã từng hộp ở kệ A-12.']
    },
    {
      id: 'policy',
      title: 'Quy định kho & tình hình bán hàng',
      meta: 'Quy trình kiểm kê, email Vận hành sàn',
      facts: [
        'Quy trình kiểm kê: chỉ điều chỉnh tồn khi đã có nguyên nhân hoặc biên bản; chênh lệch không rõ nguyên nhân trên 2 triệu đồng phải báo Trưởng kho và Kế toán để điều tra.',
        'Phiếu nhập, xuất phải xác nhận trên hệ thống trong ngày hàng thực đi hoặc đến.',
        'Dữ liệu cá nhân, hình ảnh camera chỉ chia sẻ cho người có thẩm quyền điều tra, không đưa vào nhóm chat chung.',
        'Email Vận hành sàn (30/11, 16:00): "Flash sale 20:00 ngày 01/12 mở bán tối đa 400 nồi chiên NC-5L theo số tồn hệ thống."'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép đính kèm', 'Chưa được phép chia sẻ'],
      quotes: [
        { id: 'sheet', name: 'Bảng đối chiếu kiểm kê khu A (6 mã, kèm phiếu)', role: 'Bảng tính nội bộ của kho', text: 'Tồn hệ thống, số đếm, chênh lệch, phiếu liên quan và nguyên nhân đề xuất từng mã.', consent: true },
        { id: 'cam', name: 'Ảnh chụp màn hình camera ca đêm có mặt 3 nhân viên', role: 'Trích camera, chưa có kết luận điều tra', text: 'Ảnh khu đóng gói đêm 28/11, thấy rõ mặt và tên trên áo của 3 nhân viên.', consent: false }
      ],
      note: 'Hình ảnh camera có mặt nhân viên là dữ liệu cá nhân, chưa có kết luận nên không gửi kèm báo cáo hay suy diễn ai có lỗi.'
    }
  ],
  pillars: [
    { id: 'outbound', label: 'Phiếu xuất 40 nồi chiên đã rời kho nhưng chưa xác nhận trên hệ thống', meta: 'NC-5L: hệ thống 420, thực tế 380' },
    { id: 'return', label: 'Phiếu nhập 48 máy xay hàng hoàn đã lên kệ nhưng chưa ghi nhận', meta: 'MX-15: hệ thống 600, thực tế 648' },
    { id: 'mislabel', label: 'BL-02 và BL-03 đếm nhầm mã do chung kệ, mất nhãn', meta: '+12 và −12 bù trừ nhau' },
    { id: 'unknown', label: '15 ấm AST-17 thiếu chưa có chứng từ giải thích', meta: 'Khoảng 2,7 triệu đồng, cần điều tra' },
    { id: 'small', label: 'Tổng chỉ lệch 7 cái nên kho gần như chính xác', meta: 'Theo anh Hải' },
    { id: 'theft', label: 'Ca đêm lấy 15 ấm', meta: 'Theo lời một bạn trong ca' },
    { id: 'fan', label: 'Quạt QD-01 bị thất thoát', meta: 'Khu A' },
    { id: 'count', label: 'Cả ca kiểm kê đếm sai, cần đếm lại toàn bộ kho', meta: 'Chất lượng kiểm kê' }
  ],
  postChannels: [
    ['quang', 'Anh Quang · Trưởng kho Bắc Ninh'],
    ['group', 'Nhóm chat toàn bộ nhân viên kho'],
    ['ecom', 'Đội Vận hành sàn (để họ tự chỉnh số bán)'],
    ['hai', 'Anh Hải · Trưởng ca (để anh ấy chỉnh hệ thống luôn)']
  ],
  planChannels: [
    ['post', 'Xác nhận phiếu xuất 40 nồi chiên và phiếu nhập 48 máy xay trên hệ thống ngay hôm nay'],
    ['relabel', 'Đếm lại theo mã từng hộp ở kệ A-12, dán lại nhãn và tách kệ BL-02, BL-03'],
    ['investigate', 'Báo Kế toán, rà camera và phiếu đóng gói để tìm nguyên nhân 15 ấm thiếu trước khi kết luận'],
    ['adjustall', 'Điều chỉnh toàn bộ tồn theo số đếm ngay, không cần ghi nguyên nhân'],
    ['blame', 'Trừ lương nhân viên ca đêm số tiền 15 ấm']
  ],
  kpis: [
    ['accuracy', 'Độ chính xác tồn kho theo mã (số mã khớp / tổng mã) ở lần đếm tuần sau'],
    ['oversell', 'Số đơn bị huỷ vì hệ thống báo còn hàng nhưng kho đã hết'],
    ['lag', 'Số phiếu nhập, xuất chưa xác nhận quá 24 giờ'],
    ['hours', 'Số giờ làm kiểm kê'],
    ['staff', 'Số nhân viên tham gia kiểm kê']
  ],
  event: {
    id: 'E14-flash-sale',
    at: '15:40',
    from: 'Anh Quang',
    subject: 'Vận hành sàn hỏi số nồi chiên',
    body: [
      'Em ơi, bên Vận hành sàn vừa hỏi: website đang hiện 420 nồi chiên NC-5L, họ định mở flash sale 400 chiếc tối mai theo số này.',
      'Anh Hải bảo "cứ để họ bán, thiếu thì huỷ đơn sau". Em xem nên trả lời họ thế nào.'
    ],
    prompt: 'Em trả lời bên Vận hành sàn và điều chỉnh kế hoạch thế nào?',
    hint: 'Gợi ý: số nồi chiên thật là bao nhiêu, nếu bán theo 420 thì chuyện gì xảy ra, việc nào phải làm trước 20:00 ngày mai.',
    min: 60
  },
  handoff: {
    subject: 'Kết quả đối chiếu kiểm kê khu A',
    question: 'Kho thực sự lệch bao nhiêu? Em xử lý từng chênh lệch thế nào, và có nên chỉnh hệ thống theo số đếm ngay như anh Hải đề xuất không?',
    hint: 'Nêu tổng chênh lệch thật theo từng mã, phần đã có nguyên nhân, phần chưa rõ, việc phải làm trước flash sale, và lý do không chỉnh hết theo số đếm.'
  },
  stages: [['research', 'Đối chiếu kiểm kê'], ['create', 'Nguyên nhân & báo cáo'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Đối chiếu kiểm kê và chứng từ',
      guided: [
        'Đừng dừng ở dòng tổng: −7 là kết quả của nhiều chênh lệch cộng trừ nhau. Cộng độ lớn từng dòng để thấy kho lệch thật bao nhiêu chiếc.',
        'Với mỗi mã lệch, tìm phiếu nhập xuất chưa ghi nhận cùng số lượng. Khớp đúng số thì đó là lỗi ghi nhận, không phải mất hàng.',
        'Hai mã chênh ngược dấu cùng số lượng, xếp chung kệ: nghĩ tới đếm nhầm mã trước khi nghĩ tới mất hàng.'
      ],
      sample: 'Ghi chú mẫu — NC-5L −40 = PX-3011 xuất 40 chưa xác nhận (hệ thống báo dư 40, flash sale 400 theo số 420). MX-15 +48 = PN-2911 nhập 48 hàng hoàn chưa ghi nhận. BL-02 +12, BL-03 −12, chung kệ A-12, mất nhãn, đếm theo hộp. AST-17 −15 không có phiếu, ~2,7 triệu, quá ngưỡng 2 triệu. QD-01 khớp. Tổng độ lệch 40+48+15+12+12 = 127 chiếc.',
      self: [
        'Mã nào có phiếu giải thích đúng số lượng chênh?',
        'Mã nào chênh mà chưa có chứng từ nào giải thích?',
        'Nếu bán theo số tồn hệ thống hiện tại thì mã nào gây hậu quả ngay?'
      ]
    },
    evp: {
      title: 'Chọn 3 nguyên nhân',
      guided: [
        'Nguyên nhân tốt có chứng từ hoặc dữ kiện chứng minh, ví dụ "PX-3011 xuất 40 nồi chiên ngày 30/11, chưa xác nhận".',
        'Chưa có bằng chứng thì không kết luận ai lấy hàng. Ghi là "chưa rõ nguyên nhân, cần điều tra".',
        'Một mã khớp (QD-01) không phải là vấn đề.'
      ],
      sample: 'Ví dụ cho nguyên nhân "phiếu xuất chưa xác nhận" — Số liệu: NC-5L hệ thống 420, đếm 380; PX-3011 xuất 40 chiếc lúc 17:40 ngày 30/11, xe đã rời kho, hệ thống chưa trừ. Website đang bán theo 420.',
      self: [
        'Nguyên nhân này có số phiếu hoặc dữ kiện nào chứng minh?',
        'Bạn có đang kết luận khi chưa có bằng chứng không?',
        'Nguyên nhân nào gây thiệt hại lớn nhất nếu không xử lý hôm nay?'
      ]
    },
    post: {
      title: 'Viết báo cáo kiểm kê',
      guided: [
        'Câu đầu nêu con số thật: tổng −7 nhưng tổng độ lệch là 127 chiếc trên 5 mã, trong đó 15 ấm chưa rõ nguyên nhân.',
        'Mỗi mã một dòng: chênh lệch, nguyên nhân có chứng từ, đề xuất xử lý.',
        'Báo cáo gửi người có thẩm quyền quyết định điều chỉnh. Không đính kèm ảnh camera có mặt nhân viên khi chưa có kết luận.'
      ],
      sample: 'Tiêu đề: Kiểm kê khu A 30/11 — 127 chiếc lệch, 15 ấm chưa rõ nguyên nhân. Nội dung: Chào anh Quang, tổng chênh −7 nhưng thực tế lệch 127 chiếc trên 5 mã. NC-5L −40: PX-3011 đã xuất, chưa xác nhận, cần xác nhận trước flash sale vì website đang hiện 420. MX-15 +48: PN-2911 hàng hoàn chưa ghi nhận. BL-02 +12 / BL-03 −12: đếm nhầm mã do chung kệ A-12, mất nhãn, cần đếm lại theo mã. AST-17 −15 (~2,7 triệu): chưa có chứng từ, quá ngưỡng 2 triệu, đề nghị báo Kế toán và rà camera. QD-01 khớp. Em gửi kèm bảng đối chiếu.',
      self: [
        'Anh Quang đọc câu đầu có biết kho lệch thật bao nhiêu không?',
        'Phần nào đã có nguyên nhân, phần nào chưa, có tách rõ không?',
        'Tệp đính kèm có dữ liệu cá nhân của nhân viên không?'
      ]
    },
    plan: {
      title: 'Xử lý và chỉ số theo dõi',
      guided: [
        'Việc gấp nhất là việc ảnh hưởng bán hàng ngay: xác nhận phiếu xuất nồi chiên trước flash sale.',
        'Điều chỉnh tồn theo số đếm mà không ghi nguyên nhân sẽ xoá dấu vết của lỗi quy trình và của 15 ấm thiếu.',
        'Chỉ số tốt đo độ chính xác tồn và hậu quả cho khách hàng, không đo số giờ hay số người kiểm kê.'
      ],
      sample: 'Việc xử lý: xác nhận PX-3011 và PN-2911 hôm nay; đếm lại theo mã ở A-12, dán lại nhãn; báo Kế toán và rà camera, phiếu đóng gói cho 15 ấm. Chỉ số: độ chính xác tồn theo mã ở lần đếm tuần sau (mục tiêu ≥ 98%) và số phiếu chưa xác nhận quá 24 giờ.',
      self: [
        'Việc nào phải xong trước 20:00 ngày mai?',
        'Chỉ số nào cho biết lỗi quên xác nhận phiếu không lặp lại?',
        'Bạn xử lý 15 ấm thiếu có đúng quy trình chưa?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Quang',
      guided: [
        'Trả lời thẳng: kho lệch thật 127 chiếc, không phải 7.',
        'Nêu việc xử lý từng nhóm: lỗi ghi nhận, đếm nhầm mã, phần chưa rõ.',
        'Trả lời anh Hải: không chỉnh hết theo số đếm vì sẽ mất dấu nguyên nhân và trái quy trình.'
      ],
      sample: 'Kho lệch thật 127 chiếc trên 5 mã, dòng tổng −7 chỉ vì các chênh lệch bù trừ nhau. 88 chiếc là lỗi chưa xác nhận phiếu (40 nồi chiên xuất, 48 máy xay hàng hoàn), 24 chiếc là đếm nhầm BL-02/BL-03, còn 15 ấm (~2,7 triệu) chưa rõ nguyên nhân. Em đề nghị xác nhận PX-3011 ngay để website còn 380 nồi chiên trước flash sale, đếm lại kệ A-12, và báo Kế toán điều tra 15 ấm. Không chỉnh hết theo số đếm như anh Hải đề xuất vì quy trình yêu cầu có nguyên nhân, và làm vậy sẽ che lỗi quên xác nhận phiếu.',
      self: [
        'Bạn đã tách phần có nguyên nhân và phần chưa rõ chưa?',
        'Bạn có nhắc việc phải làm trước flash sale không?',
        'Lý do không chỉnh hết theo số đếm có dựa vào quy trình không?'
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
        'Nếu là anh Quang, bạn có duyệt điều chỉnh tồn theo báo cáo này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('small')) notes.push('Tổng −7 là do các chênh lệch bù trừ nhau. Cộng độ lớn từng dòng thì kho lệch 127 chiếc trên 5 mã.');
    if (has('theft')) notes.push('Chưa có bằng chứng ai lấy 15 ấm. Ghi là "chưa rõ nguyên nhân" và đề nghị điều tra theo quy trình.');
    if (has('fan')) notes.push('QD-01 khớp 150/150, không có thất thoát.');
    if (has('count')) notes.push('Phần lớn chênh lệch đã có phiếu giải thích. Chỉ cần đếm lại theo mã ở kệ A-12, không cần đếm lại toàn bộ kho.');
    if (!has('outbound')) notes.push('Kiểm tra lại NC-5L: phiếu PX-3011 xuất 40 chiếc chưa xác nhận, website đang bán theo 420 trong khi kho chỉ còn 380.');
    if (['group', 'ecom', 'hai'].includes(p.post.channel)) notes.push('Báo cáo kiểm kê và đề xuất điều chỉnh gửi anh Quang, người có thẩm quyền duyệt. Không gửi nhóm chat chung hay nhờ người khác tự chỉnh.');
    if (p.post.quote === 'cam') notes.push('Ảnh camera có mặt và tên nhân viên là dữ liệu cá nhân, chưa có kết luận. Không đính kèm vào báo cáo.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/\d/.test(text)) notes.push('Báo cáo chưa có số liệu. Hãy nêu chênh lệch từng mã và số phiếu liên quan.');
    if (p.plan.channels.includes('adjustall')) notes.push('Chỉnh toàn bộ tồn theo số đếm mà không ghi nguyên nhân là trái quy trình kiểm kê và che mất lỗi quên xác nhận phiếu.');
    if (p.plan.channels.includes('blame')) notes.push('Trừ lương khi chưa có kết luận điều tra là không có căn cứ. Báo Kế toán và điều tra trước.');
    if (!p.plan.channels.includes('post')) notes.push('Bạn chưa xác nhận phiếu xuất 40 nồi chiên. Flash sale tối mai sẽ bán theo số tồn sai.');
    if (p.plan.kpis.every(k => ['hours', 'staff'].includes(k))) notes.push('Hai chỉ số bạn chọn đo công sức kiểm kê. Hãy theo dõi độ chính xác tồn hoặc số phiếu chưa xác nhận quá 24 giờ.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đối chiếu kết quả kiểm kê 6 mã hàng với phiếu nhập xuất, tách lỗi ghi nhận, đếm nhầm mã và chênh lệch chưa rõ nguyên nhân (127 chiếc dù dòng tổng chỉ −7); viết báo cáo và đề xuất xử lý trước đợt flash sale (dự án mô phỏng VAOVIEC.).'
};
