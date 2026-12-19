// MISSION_015 · Customer Service (Dịch vụ khách hàng) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khách hàng, đơn hàng, số liệu và mọi người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_015',
  role: 'Customer Service Executive',
  roleVi: 'Nhân viên Dịch vụ khách hàng',
  company: 'NOVA Commerce',
  manager: 'Chị Ngân · Trưởng nhóm Chăm sóc khách hàng',
  managerShort: 'chị Ngân',
  deadline: '15:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    desk: {
      domain: 'novacommerce.example', color: '#0f6b5c', appIcon: 'chat',
      app: { name: 'NOVA Helpdesk', host: 'helpdesk.novacommerce.example', dataPath: 'queues', flagPath: 'issues', flagTab: 'Helpdesk · Báo cáo vấn đề', section: 'Hàng đợi & tài liệu', search: 'Tìm ticket, mã đơn…' },
      flag: { title: 'Báo cáo vấn đề ưu tiên', prefix: 'VĐ', colItem: 'Vấn đề', colMeta: 'Ghi nhận', colAction: 'Ưu tiên', noteLabel: 'Ghi chú căn cứ (số ticket, mã đơn, chính sách)' },
      mails: [
        ['Phòng Hành chính', 'NOVA Commerce', 'Giao ban tuần dời sang 9:30', '08:02', ['Chào cả nhà,', 'Giao ban tuần này dời sang 9:30 thứ Hai tại phòng họp tầng 3. Mọi người sắp xếp giúp nhé.']],
        ['Bộ phận IT', 'NOVA Commerce', 'Bảo trì tổng đài 22:00 tối nay', 'Hôm qua', ['Tổng đài tạm ngừng 30 phút từ 22:00 để nâng cấp. Ticket trên Helpdesk vẫn nhận bình thường.']]
      ]
    },
    slug: 'customer-service',
    storageKey: 'vaoviec-workspace-mission-015-v1',
    caseName: 'NOVA Commerce · Xử lý hàng đợi khiếu nại sau đợt sale 12/12',
    topic: 'dịch vụ khách hàng',
    tabs: { brief: 'Yêu cầu từ chị Ngân', data: 'Hàng đợi & chính sách', evp: 'Vấn đề ưu tiên', post: 'Trả lời khách', plan: 'Xử lý gốc & theo dõi', handoff: 'Bàn giao' },
    dataLead: 'Đọc thống kê ticket, ghi chú từ các bộ phận, chính sách và ticket của chị Lan. Nhiều ticket giống nhau thường chung một nguyên nhân gốc.',
    pick: { count: 3, summary: 'Vấn đề', lead: 'Chọn đúng 3 nhóm vấn đề cần ưu tiên xử lý và ghi số liệu cho từng nhóm.', placeholder: 'Số liệu: ví dụ “45 ticket hoàn tiền, 31 quá hạn phản hồi 4 giờ; website hứa hoàn trong 3 ngày nhưng kế toán chạy theo lô…”', error: 'Chọn đúng 3 vấn đề và ghi số liệu tối thiểu {min} ký tự cho mỗi vấn đề.' },
    write: { min: 150, summary: 'Trả lời', preview: 'email', sender: 'Bạn · Chăm sóc khách hàng NOVA Commerce', quoteSource: 'files', lead: 'Viết email trả lời chị Lan. Xin lỗi đúng chỗ, nói rõ tiền đang ở đâu, ngày nhận đã xác nhận và NOVA bù đắp gì theo chính sách.', channelLegend: 'Gửi qua', titleLabel: 'Tiêu đề', titlePlaceholder: 'Ví dụ: Đơn #88123 — tiền hoàn sẽ về ví của chị trước 20/12', bodyLabel: 'Nội dung', bodyPlaceholder: 'Lời xin lỗi, lý do chậm, ngày nhận tiền đã xác nhận, phần bù đắp, cách liên hệ nếu chưa nhận…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn kênh gửi, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý gốc', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý tận gốc để ticket không lặp lại và đúng 2 chỉ số theo dõi chất lượng hỗ trợ.', channelLegend: 'Việc xử lý gốc', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: số khách phải liên hệ lại lần 2 giảm còn dưới 10% trong tuần tới', error: 'Chọn ít nhất 1 việc xử lý và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập, bán đồ gia dụng nhỏ qua website, app và sàn thương mại điện tử.',
    'Sau đợt sale 12/12, số ticket chăm sóc khách hàng tăng gấp ba. Nhóm CSKH 8 người đang có 180 ticket mở trong 48 giờ qua.',
    'Bạn là nhân viên CSKH mới. Hôm nay là 17/12. Chị Ngân giao bạn xem hàng đợi, tìm vấn đề cần ưu tiên và trả lời một khách đang rất bức xúc.'
  ],
  roleIntro: [
    'Nhân viên Dịch vụ khách hàng tiếp nhận yêu cầu, tra cứu thông tin, phối hợp bộ phận liên quan để xử lý, cập nhật trạng thái cho khách và tổng hợp vấn đề lặp lại.',
    'Làm tốt không chỉ là trả lời nhanh, mà là trả lời đúng sự thật, giữ lời hứa với khách và báo lên để sửa nguyên nhân gốc.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 vấn đề ưu tiên, viết email trả lời khách, chọn việc xử lý gốc và 2 chỉ số, rồi trả lời chị Ngân.'
  ],
  brief: {
    from: 'Chị Ngân',
    subject: 'Hàng đợi sau sale và ticket của chị Lan',
    body: [
      'Chào em,',
      'Sau sale 12/12 nhóm mình đang có 180 ticket mở. Em giúp chị: (1) chọn 3 nhóm vấn đề cần ưu tiên, có số liệu; (2) trả lời ticket của chị Lan (đơn #88123), chị ấy đã gọi 3 lần; (3) chọn việc xử lý tận gốc và 2 chỉ số theo dõi.',
      'Lưu ý: chị Lan đòi bồi thường 500.000đ và dọa đăng đánh giá 1 sao. Bạn Vy trong nhóm gợi ý "tặng luôn voucher 500k cho tất cả khách khiếu nại cho êm". Còn anh Đức thì muốn đóng ticket ngay sau khi trả lời để đạt chỉ tiêu.',
      'Chị cần trước 15:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'queue',
      title: 'Thống kê 180 ticket mở (48 giờ qua)',
      meta: 'Từ hệ thống ticket · cam kết phản hồi đầu trong 4 giờ',
      head: ['Nhóm vấn đề', 'Số ticket', 'Quá hạn phản hồi 4 giờ', 'Khách đã liên hệ từ 2 lần'],
      rows: [
        ['Giao hàng trễ', '72', '18', '25'],
        ['Chưa nhận tiền hoàn', '45', '31', '29'],
        ['Sai hàng, thiếu phụ kiện', '27', '6', '8'],
        ['Hỏi khuyến mãi, mã giảm giá', '22', '2', '1'],
        ['Đổi địa chỉ nhận hàng', '14', '1', '0']
      ]
    },
    {
      id: 'teams',
      title: 'Ghi chú từ các bộ phận',
      meta: 'Kế toán, Kho, Vận chuyển gửi nhóm CSKH',
      facts: [
        'Kế toán: tiền hoàn cho đơn huỷ thanh toán qua ví được chạy theo lô mỗi thứ Hai và thứ Năm. 38/45 ticket hoàn tiền là đơn huỷ trả qua ví.',
        'Kế toán: đơn #88123 nằm trong lô hoàn thứ Năm 19/12, tiền về ví khách trong 24 giờ sau đó.',
        'Vận chuyển: 60/72 đơn trễ thuộc tuyến Hà Nội – Hải Phòng của hãng Tốc Hành, hãng báo quá tải, trễ thêm khoảng 2 ngày.',
        'Kho: 19/27 ticket sai hàng là máy xay MX-15 thiếu cối xay khô. Lô 400 máy của nhà cung cấp đóng thiếu, 230 máy đã bán ra, 211 khách chưa liên hệ.'
      ]
    },
    {
      id: 'policy',
      title: 'Chính sách & quyền hạn CSKH',
      meta: 'Trích quy định nội bộ và cam kết trên website',
      facts: [
        'Website cam kết: "Hoàn tiền trong 3 ngày làm việc kể từ khi huỷ đơn."',
        'Khi NOVA không giữ cam kết, nhân viên CSKH được tặng voucher tối đa 100.000đ mỗi đơn; trên mức đó cần trưởng nhóm duyệt.',
        'Chỉ hứa ngày cụ thể khi đã có xác nhận của bộ phận xử lý.',
        'Ticket chỉ đóng khi khách đã nhận được kết quả (tiền, hàng) hoặc xác nhận đã ổn; đóng sớm làm khách phải mở ticket mới.',
        'Không công khai mã đơn, số điện thoại, địa chỉ của khách trên mạng xã hội.'
      ]
    },
    {
      id: 'ticket',
      title: 'Ticket của chị Lan · đơn #88123',
      meta: 'Mở 13/12 · đã gọi tổng đài 3 lần',
      facts: [
        'Đặt nồi chiên NC-5L giá 1.290.000đ, trả qua ví điện tử, huỷ đơn ngày 12/12 vì đặt trùng.',
        'Lần gọi 14/12 được hứa "2 ngày nữa có tiền". Lần gọi 16/12 được bảo "chờ thêm". Chưa ai báo ngày chính xác.',
        'Tin nhắn mới nhất: "6 ngày rồi chưa thấy tiền, mỗi lần gọi một câu. Đền tôi 500k không tôi đăng lên group review 1 sao."'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Email gửi khách hàng, chỉ đính kèm thông tin của chính khách',
      tags: ['Được phép gửi khách', 'Dữ liệu nội bộ, có thông tin khách khác'],
      quotes: [
        { id: 'receipt', name: 'Phiếu xác nhận hoàn tiền đơn #88123', role: 'Kế toán xác nhận lô 19/12', text: 'Số tiền 1.290.000đ, phương thức hoàn về ví, ngày chạy lô 19/12.', consent: true },
        { id: 'list', name: 'Ảnh chụp danh sách 45 đơn chờ hoàn tiền', role: 'Màn hình hệ thống kế toán', text: 'Tên, số điện thoại, số tiền của 45 khách đang chờ hoàn.', consent: false }
      ],
      note: 'Danh sách chờ hoàn có thông tin của khách khác. Không gửi cho chị Lan dù để chứng minh "không chỉ chị bị chậm".'
    }
  ],
  pillars: [
    { id: 'refund', label: 'Hoàn tiền chạy theo lô 2 lần/tuần nhưng website hứa 3 ngày làm việc', meta: '45 ticket, 31 quá hạn, 29 khách liên hệ lại' },
    { id: 'carrier', label: '60/72 đơn trễ thuộc tuyến Hải Phòng của một hãng vận chuyển đang quá tải', meta: 'Một nguyên nhân gốc cho phần lớn ticket giao trễ' },
    { id: 'missing', label: 'Lô máy xay MX-15 thiếu cối xay khô, 211 khách đã mua chưa liên hệ', meta: 'Ticket sẽ còn tăng' },
    { id: 'promise', label: 'Nhân viên hứa ngày nhận tiền khi chưa có xác nhận, mỗi lần nói một kiểu', meta: 'Ticket của chị Lan' },
    { id: 'promo', label: 'Hỏi khuyến mãi là nhóm cần ưu tiên vì khách đang muốn mua', meta: '22 ticket' },
    { id: 'voucher', label: 'Tặng voucher 500k cho mọi khách khiếu nại để giảm ticket', meta: 'Gợi ý của bạn Vy' },
    { id: 'staff', label: 'Nhóm CSKH làm chậm là nguyên nhân chính', meta: 'Tốc độ phản hồi' },
    { id: 'address', label: 'Đổi địa chỉ nhận hàng gây ra phần lớn giao trễ', meta: '14 ticket' }
  ],
  postChannels: [
    ['email', 'Email trả lời riêng chị Lan, qua ticket #88123'],
    ['public', 'Bình luận công khai trên fanpage, kèm mã đơn và số điện thoại của chị Lan'],
    ['template', 'Gửi một mẫu chung cho cả 45 khách chờ hoàn tiền'],
    ['acc', 'Chuyển nguyên ticket cho Kế toán tự trả lời khách']
  ],
  planChannels: [
    ['refund', 'Đề nghị Kế toán chạy hoàn tiền ví hằng ngày, hoặc sửa cam kết trên website cho khớp thực tế'],
    ['proactive', 'Chủ động nhắn 211 khách đã mua MX-15 cùng lô để gửi bù cối xay trước khi họ khiếu nại'],
    ['carrier', 'Báo ngày giao mới cho khách tuyến Hải Phòng và đề nghị Vận chuyển chuyển bớt đơn sang hãng khác'],
    ['voucher500', 'Tặng voucher 500k cho mọi khách đã khiếu nại'],
    ['closefast', 'Đóng ticket ngay sau phản hồi đầu để đạt chỉ tiêu 4 giờ']
  ],
  kpis: [
    ['repeat', 'Tỷ lệ khách phải liên hệ lại từ lần 2 cho cùng vấn đề'],
    ['csat', 'Điểm hài lòng của khách sau khi ticket được giải quyết'],
    ['frt', 'Tỷ lệ ticket được phản hồi đầu trong 4 giờ'],
    ['closed', 'Số ticket đóng mỗi ngày'],
    ['calls', 'Số cuộc gọi nhóm CSKH thực hiện mỗi ngày']
  ],
  event: {
    id: 'E15-review-1-sao',
    at: '14:10',
    from: 'Chị Ngân',
    subject: 'Chị Lan đăng đánh giá 1 sao',
    body: [
      'Em ơi, chị Lan vừa đăng bài trong một group review đồ gia dụng, kèm ảnh chụp đoạn chat với tổng đài, đã có 200 lượt tương tác. Nhiều người vào kể cũng chưa nhận được tiền hoàn.',
      'Bên Marketing muốn nhờ admin group xoá bài. Em đề xuất mình xử lý thế nào?'
    ],
    prompt: 'Em đề xuất xử lý bài đánh giá và các khách đang bình luận thế nào?',
    hint: 'Gợi ý: nhận lỗi ở đâu, trả lời công khai thế nào mà không lộ thông tin khách, chuyển trao đổi riêng ra sao, xoá bài có giải quyết được gì không.',
    min: 60
  },
  handoff: {
    subject: 'Ưu tiên hàng đợi sau sale và ticket #88123',
    question: 'Em ưu tiên xử lý nhóm vấn đề nào trước, vì sao? Có nên tặng voucher 500k như chị Lan đòi, hay cho tất cả khách như bạn Vy gợi ý không?',
    hint: 'Nêu thứ tự ưu tiên bằng số liệu, nguyên nhân gốc cần bộ phận nào sửa, mức bù đắp theo chính sách và lý do không đóng ticket sớm.'
  },
  stages: [['research', 'Đọc hàng đợi'], ['create', 'Ưu tiên & trả lời'], ['handoff', 'Xử lý gốc & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc hàng đợi và tìm nguyên nhân gốc',
      guided: [
        'Đừng chỉ nhìn số ticket. Cột "quá hạn" và "khách liên hệ lại" cho biết nhóm nào đang làm khách bực nhất.',
        'Ghép thống kê với ghi chú các bộ phận: nhiều ticket cùng nhóm thường có chung một nguyên nhân gốc.',
        'Ghi lại cả vấn đề sắp bùng phát: khách đã mua hàng lỗi nhưng chưa liên hệ.'
      ],
      sample: 'Ghi chú mẫu — Hoàn tiền: 45 ticket, 31 quá hạn, 29 liên hệ lại; 38 là ví, kế toán chạy lô thứ Hai, thứ Năm, website hứa 3 ngày làm việc. Giao trễ: 72, 60 thuộc tuyến Hải Phòng hãng Tốc Hành. Sai hàng: 19 MX-15 thiếu cối, lô 400, 230 đã bán, 211 khách chưa liên hệ. Chị Lan: 1.290.000đ, hoàn lô 19/12, được hứa sai 2 lần. Quyền: voucher tối đa 100k.',
      self: [
        'Nhóm nào có nhiều khách phải liên hệ lại nhất?',
        'Nguyên nhân gốc của từng nhóm nằm ở bộ phận nào?',
        'Nhóm nào sẽ còn tăng nếu không làm gì?'
      ]
    },
    evp: {
      title: 'Chọn 3 vấn đề ưu tiên',
      guided: [
        'Ưu tiên theo mức độ ảnh hưởng: số khách, mức bực bội (quá hạn, liên hệ lại) và khả năng lan rộng.',
        'Gắn mỗi vấn đề với nguyên nhân gốc có số liệu, không đổ lỗi chung chung cho nhóm CSKH.',
        'Hỏi khuyến mãi và đổi địa chỉ là việc thường ngày, ít ảnh hưởng.'
      ],
      sample: 'Ví dụ cho vấn đề "hoàn tiền" — Số liệu: 45 ticket, 31 quá hạn phản hồi 4 giờ, 29 khách liên hệ lại; website hứa hoàn trong 3 ngày làm việc nhưng Kế toán chạy lô ví 2 lần/tuần nên khách chờ tới 6 ngày.',
      self: [
        'Vấn đề này có số ticket, số quá hạn hoặc số liên hệ lại không?',
        'Bạn đã nêu nguyên nhân gốc chưa, hay chỉ mô tả triệu chứng?',
        'Có vấn đề nào chưa thành ticket nhưng sắp bùng phát không?'
      ]
    },
    post: {
      title: 'Viết email trả lời chị Lan',
      guided: [
        'Mở đầu bằng xin lỗi cụ thể: NOVA đã chậm so với cam kết 3 ngày và tổng đài đã hứa sai hai lần.',
        'Nói rõ tiền ở đâu và ngày đã được Kế toán xác nhận: lô 19/12, về ví trong 24 giờ.',
        'Bù đắp trong quyền hạn (voucher tối đa 100k). Không hứa 500k khi chưa được duyệt, không gửi danh sách khách khác.'
      ],
      sample: 'Tiêu đề: Đơn #88123 — 1.290.000đ sẽ về ví của chị trước hết ngày 20/12. Nội dung: Chào chị Lan, em xin lỗi vì NOVA đã chậm so với cam kết hoàn tiền trong 3 ngày làm việc và vì các lần gọi trước chị nhận thông tin không thống nhất. Em đã kiểm tra với Kế toán: khoản hoàn 1.290.000đ của chị nằm trong lô chạy ngày 19/12 và sẽ về ví chậm nhất trong 24 giờ sau đó. Để xin lỗi, NOVA gửi chị voucher 100.000đ. Em sẽ giữ ticket mở và nhắn lại chị khi tiền đã về. Em gửi kèm phiếu xác nhận hoàn tiền.',
      self: [
        'Chị Lan đọc xong có biết chính xác khi nào nhận tiền không?',
        'Ngày bạn hứa đã có bộ phận nào xác nhận chưa?',
        'Bù đắp có nằm trong quyền hạn của bạn không?'
      ]
    },
    plan: {
      title: 'Xử lý gốc và chỉ số theo dõi',
      guided: [
        'Trả lời từng ticket không làm giảm ticket mới. Việc tốt là sửa nguyên nhân gốc với đúng bộ phận, hoặc chủ động liên hệ khách trước khi họ khiếu nại.',
        'Voucher 500k cho mọi khách vượt quyền hạn và không sửa được gì. Đóng ticket sớm chỉ làm đẹp số liệu.',
        'Chỉ số tốt đo khách có được giải quyết thật không: liên hệ lại, hài lòng. Số ticket đóng hay số cuộc gọi có thể đạt mà khách vẫn bực.'
      ],
      sample: 'Việc xử lý gốc: đề nghị Kế toán chạy hoàn ví hằng ngày (hoặc sửa cam kết trên website); chủ động nhắn 211 khách MX-15 để gửi bù cối; báo ngày giao mới cho tuyến Hải Phòng. Chỉ số: tỷ lệ khách liên hệ lại lần 2 (mục tiêu dưới 10%) và điểm hài lòng sau khi giải quyết.',
      self: [
        'Việc nào làm giảm ticket mới trong tuần tới?',
        'Chỉ số nào có thể đẹp lên dù khách vẫn chưa nhận được tiền?',
        'Việc bạn chọn có nằm trong quyền hạn hoặc cần ai duyệt không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Ngân',
      guided: [
        'Nêu thứ tự ưu tiên kèm số liệu và nguyên nhân gốc.',
        'Trả lời về voucher bằng chính sách: mức trong quyền hạn, trường hợp nào cần chị duyệt.',
        'Nêu vì sao không đóng ticket ngay sau phản hồi đầu.'
      ],
      sample: 'Em ưu tiên hoàn tiền trước: 45 ticket, 31 quá hạn, 29 khách gọi lại, do website hứa 3 ngày nhưng Kế toán chạy lô 2 lần/tuần. Thứ hai là lô MX-15 thiếu cối: chủ động nhắn 211 khách trước khi ticket tăng. Thứ ba là 60 đơn trễ tuyến Hải Phòng: báo ngày giao mới. Với chị Lan, em đã báo ngày Kế toán xác nhận và tặng voucher 100k theo quyền hạn; 500k cho mọi khách vừa vượt quyền vừa không sửa được nguyên nhân. Em đề nghị không đóng ticket trước khi khách nhận tiền, vì đóng sớm chỉ khiến khách mở ticket mới.',
      self: [
        'Thứ tự ưu tiên của bạn có dựa trên số liệu không?',
        'Câu trả lời về voucher có dựa vào chính sách không?',
        'Bạn có nêu bộ phận nào cần sửa nguyên nhân gốc không?'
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
        'Nếu là chị Lan, bạn có thấy được tôn trọng khi đọc email này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('promo')) notes.push('Hỏi khuyến mãi có 22 ticket, chỉ 2 quá hạn và 1 khách liên hệ lại. Đây không phải nhóm cần ưu tiên.');
    if (has('voucher')) notes.push('Voucher 500k cho mọi khách vượt quyền hạn (tối đa 100k mỗi đơn) và không sửa được nguyên nhân gốc.');
    if (has('staff')) notes.push('Phần lớn ticket đến từ nguyên nhân ở bộ phận khác: lô hoàn tiền, hãng vận chuyển quá tải, lô hàng đóng thiếu.');
    if (has('address')) notes.push('60/72 đơn trễ thuộc tuyến Hải Phòng của hãng Tốc Hành, không phải do đổi địa chỉ.');
    if (!has('refund')) notes.push('Kiểm tra lại nhóm hoàn tiền: 31/45 quá hạn và 29 khách phải liên hệ lại, nhiều nhất hàng đợi.');
    if (p.post.channel === 'public') notes.push('Không công khai mã đơn và số điện thoại của khách trên mạng xã hội. Trả lời riêng qua ticket.');
    if (p.post.channel === 'template') notes.push('Mẫu chung không trả lời được câu hỏi riêng của chị Lan: tiền của chị khi nào về. Trả lời riêng ticket #88123.');
    if (p.post.channel === 'acc') notes.push('CSKH là người giữ liên lạc với khách. Hỏi Kế toán để có ngày xác nhận rồi tự trả lời chị Lan.');
    if (p.post.quote === 'list') notes.push('Danh sách chờ hoàn có tên và số điện thoại của 45 khách khác. Không gửi cho chị Lan.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/19\/12|20\/12|24 giờ|24h/.test(text)) notes.push('Email chưa nêu ngày nhận tiền đã được Kế toán xác nhận (lô 19/12, về ví trong 24 giờ).');
    if (/500/.test(text)) notes.push('Kiểm tra lại mức bù đắp: CSKH chỉ được tặng tối đa 100.000đ, mức 500k cần trưởng nhóm duyệt.');
    if (p.plan.channels.includes('voucher500')) notes.push('Voucher 500k cho mọi khách vượt quyền hạn và tốn kém mà không giảm được ticket mới.');
    if (p.plan.channels.includes('closefast')) notes.push('Đóng ticket trước khi khách nhận kết quả trái quy định và làm khách mở ticket mới.');
    if (p.plan.kpis.every(k => ['closed', 'calls', 'frt'].includes(k))) notes.push('Hai chỉ số bạn chọn đo tốc độ, khối lượng làm việc. Hãy theo dõi tỷ lệ khách liên hệ lại hoặc điểm hài lòng sau khi giải quyết.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Phân tích 180 ticket sau đợt sale theo mức quá hạn và tỷ lệ khách liên hệ lại, tìm 3 nguyên nhân gốc ở các bộ phận; viết email xin lỗi và cam kết đã xác nhận cho khách đang khiếu nại, đề xuất xử lý gốc kèm chỉ số chất lượng hỗ trợ (dự án mô phỏng VAOVIEC.).'
};
