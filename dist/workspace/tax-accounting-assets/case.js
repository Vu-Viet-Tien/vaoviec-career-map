// MISSION_033 · Tax Accountant (Kế toán thuế) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Hoá đơn, nhà cung cấp, số liệu và checklist trong case đều là giả lập để luyện tập, không phải hướng dẫn thuế.
const CASE = {
  id: 'MISSION_033',
  role: 'Tax Accountant',
  roleVi: 'Kế toán thuế',
  company: 'NOVA Commerce',
  manager: 'Chị Thu · Kế toán trưởng',
  managerShort: 'chị Thu',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'einvoice',
    slug: 'tax-accounting',
    storageKey: 'vaoviec-workspace-mission-033-v1',
    caseName: 'NOVA Commerce · Rà soát hoá đơn trước khi lập tờ khai thuế GTGT tháng 11',
    topic: 'kế toán thuế',
    tabs: { brief: 'Yêu cầu từ chị Thu', data: 'Hoá đơn, đơn hàng & checklist', evp: 'Vấn đề cần xử lý', post: 'Email nhà cung cấp', plan: 'Xử lý & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc bảng hoá đơn đầu vào, đơn hàng đã giao chưa xuất hoá đơn và checklist thuế nội bộ. Tờ khai đúng cần chứng từ đúng, đúng kỳ.',
    pick: { count: 3, summary: 'Vấn đề', lead: 'Chọn đúng 3 vấn đề cần xử lý trước khi lập tờ khai và ghi số liệu cho từng vấn đề.', placeholder: 'Số liệu: ví dụ “HĐ 0451 Minh Phú ghi sai mã số thuế của NOVA, thuế GTGT 20 triệu…”', error: 'Chọn đúng 3 vấn đề và ghi số liệu tối thiểu {min} ký tự cho mỗi vấn đề.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Kế toán, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi kế toán Minh Phú đề nghị xử lý hoá đơn sai thông tin. Câu đầu nêu hoá đơn nào, sai gì.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: NOVA đề nghị điều chỉnh HĐ 0451 do sai mã số thuế người mua', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Số hoá đơn, thông tin sai và thông tin đúng, cách xử lý đề nghị, hạn, điều NOVA không đồng ý…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý và đúng 2 chỉ số theo dõi chất lượng hồ sơ thuế.', channelLegend: 'Việc xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 tờ khai phải điều chỉnh lại trong năm', error: 'Chọn ít nhất 1 việc và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, kê khai thuế GTGT theo tháng. Tờ khai tháng 11 cần nộp trước 20/12.',
    'Tháng 11 có 86 hoá đơn đầu vào, tổng thuế GTGT đầu vào 185 triệu.',
    'Bạn là kế toán thuế mới. Chị Thu giao bạn rà soát trước khi lập tờ khai.'
  ],
  roleIntro: [
    'Kế toán thuế kiểm tra hoá đơn, chứng từ, đối chiếu sổ sách với dữ liệu thuế, lập tờ khai, theo dõi hạn nộp và phối hợp xử lý khi có sai sót.',
    'Sai sót về thuế có thể dẫn tới khai lại, truy thu hoặc phạt. Nghề này cần đọc kỹ từng chứng từ và nói "không" với cách xử lý sai, kể cả khi bị hối thúc.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 vấn đề, viết email cho nhà cung cấp, chọn việc xử lý và 2 chỉ số, rồi trả lời chị Thu.'
  ],
  brief: {
    from: 'Chị Thu',
    subject: 'Rà soát trước khi lập tờ khai GTGT tháng 11',
    body: [
      'Chào em,',
      'Em rà giúp chị hồ sơ tháng 11: (1) chọn 3 vấn đề cần xử lý, có số; (2) viết email cho kế toán Minh Phú về hoá đơn sai; (3) chọn việc xử lý và 2 chỉ số theo dõi.',
      'Lưu ý: anh Tâm bên Kinh doanh gợi ý "dời 120 đơn cuối tháng sang tháng 12 xuất hoá đơn cho nhẹ thuế tháng này". Giám đốc cũng gửi hoá đơn bữa tối gia đình 13,2 triệu, nhờ "đưa vào chi phí tiếp khách".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'inputs',
      title: 'Hoá đơn đầu vào cần chú ý tháng 11',
      meta: 'Trích từ 86 hoá đơn; đơn vị: triệu đồng',
      head: ['Hoá đơn', 'Nhà cung cấp', 'Giá trị chưa thuế', 'Thuế GTGT', 'Ghi chú'],
      rows: [
        ['HĐ 0451', 'Minh Phú', '200', '20', 'Mã số thuế người mua sai 1 chữ số'],
        ['HĐ 0332', 'In ấn Sao Mai', '45', '4,5', 'Thanh toán bằng tiền mặt'],
        ['HĐ 7781', 'Nhà hàng Hương Sen', '12', '1,2', 'Bữa tối gia đình Giám đốc, cuối tuần'],
        ['83 hoá đơn còn lại', 'Nhiều nhà cung cấp', '1.593', '159,3', 'Đã đối chiếu, khớp']
      ]
    },
    {
      id: 'outputs',
      title: 'Đơn hàng đã giao chưa xuất hoá đơn',
      meta: 'Từ hệ thống bán hàng',
      facts: [
        '120 đơn giao thành công ngày 28–30/11, doanh thu chưa thuế 360 triệu, thuế GTGT 36 triệu.',
        'Hệ thống hoá đơn điện tử bị lỗi kết nối 28–30/11 nên chưa xuất. Lỗi đã được khắc phục sáng nay.'
      ]
    },
    {
      id: 'checklist',
      title: 'Checklist thuế nội bộ của NOVA',
      meta: 'Do Kế toán trưởng ban hành; bản giả lập để luyện tập',
      facts: [
        'Hoá đơn sai thông tin người mua (tên, mã số thuế) chưa đưa vào khấu trừ; đề nghị người bán xử lý bằng hoá đơn điều chỉnh hoặc thay thế, không sửa tay, không lùi ngày.',
        'Hoá đơn đầu vào từ 20 triệu trở lên (đã gồm thuế) phải thanh toán qua ngân hàng mới đưa vào khấu trừ. Kế toán trưởng sẽ rà lại ngưỡng khi quy định thay đổi.',
        'Chi phí cá nhân, gia đình không phải chi phí của công ty; không ghi nhận vào chi phí hay khấu trừ thuế.',
        'Doanh thu ghi nhận đúng kỳ giao hàng; hoá đơn xuất theo thời điểm giao hàng, không dời kỳ.'
      ]
    },
    {
      id: 'timeline',
      title: 'Lịch & tình trạng',
      meta: 'Ghi chú của bạn',
      facts: [
        'Hạn nộp tờ khai tháng 11: 20/12. Hôm nay là 14/12.',
        'Thuế đầu vào được khấu trừ nếu loại 3 hoá đơn trên: 185 − 20 − 4,5 − 1,2 = 159,3 triệu.',
        'Kế toán Minh Phú: chị Hoa, email đã đăng ký trong hợp đồng.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi Minh Phú', 'Không gửi'],
      quotes: [
        { id: 'inv0451', name: 'Bản chụp HĐ 0451 và giấy chứng nhận đăng ký thuế của NOVA', role: 'Chứng từ liên quan trực tiếp', text: 'Để Minh Phú đối chiếu mã số thuế đúng.', consent: true },
        { id: 'ledger', name: 'Bảng kê toàn bộ 86 hoá đơn đầu vào tháng 11', role: 'Tài liệu nội bộ', text: 'Giá mua, nhà cung cấp khác của NOVA.', consent: false }
      ],
      note: 'Bảng kê đầu vào có giá mua của các nhà cung cấp khác. Không gửi ra ngoài.'
    }
  ],
  pillars: [
    { id: 'wrongtax', label: 'HĐ 0451 sai mã số thuế, chưa khấu trừ được', meta: 'Thuế GTGT 20 triệu; cần hoá đơn điều chỉnh' },
    { id: 'cash', label: 'HĐ 0332 trên 20 triệu nhưng trả tiền mặt', meta: '49,5 triệu gồm thuế; thuế 4,5 triệu' },
    { id: 'unbilled', label: '120 đơn đã giao trong tháng 11 chưa xuất hoá đơn', meta: 'Doanh thu 360 triệu, thuế 36 triệu' },
    { id: 'personal', label: 'Bữa tối gia đình Giám đốc là chi phí cá nhân', meta: 'HĐ 7781, 13,2 triệu' },
    { id: 'defer', label: 'Dời 120 đơn sang tháng 12 cho nhẹ thuế', meta: 'Gợi ý của Kinh doanh' },
    { id: 'entertain', label: 'Đưa bữa tối gia đình vào chi phí tiếp khách', meta: 'Đề nghị của Giám đốc' },
    { id: 'backdate', label: 'Nhờ Minh Phú xuất lại hoá đơn lùi ngày cho gọn', meta: 'Cách nhanh' },
    { id: 'waitall', label: 'Chờ mọi hoá đơn hoàn hảo rồi mới nộp, trễ hạn cũng được', meta: 'Cho chắc' }
  ],
  postChannels: [
    ['hoa', 'Chị Hoa · Kế toán Minh Phú, email trong hợp đồng'],
    ['zalo', 'Nhóm Zalo chung các nhà cung cấp'],
    ['sales', 'Anh Tâm · Kinh doanh NOVA'],
    ['taxoffice', 'Gửi thẳng cơ quan thuế']
  ],
  planChannels: [
    ['adjust', 'Đề nghị Minh Phú lập hoá đơn điều chỉnh HĐ 0451; chưa khấu trừ tới khi nhận'],
    ['invoice120', 'Xuất ngay hoá đơn cho 120 đơn, ghi nhận doanh thu tháng 11'],
    ['exclude', 'Loại HĐ 7781 khỏi chi phí công ty và HĐ 0332 khỏi khấu trừ; báo Giám đốc'],
    ['shift', 'Dời 120 đơn sang kỳ tháng 12'],
    ['entertainplan', 'Ghi bữa tối gia đình vào chi phí tiếp khách']
  ],
  kpis: [
    ['amend', 'Số tờ khai phải khai bổ sung, điều chỉnh'],
    ['errorsfound', 'Số hoá đơn sai được phát hiện trước khi khai'],
    ['ontime', 'Tỷ lệ tờ khai nộp đúng hạn'],
    ['count', 'Số hoá đơn nhập mỗi tháng'],
    ['emails', 'Số email gửi nhà cung cấp']
  ],
  event: {
    id: 'E33-lui-ngay',
    at: '15:20',
    from: 'Chị Thu',
    subject: 'Minh Phú gọi lại',
    body: [
      'Em ơi, chị Hoa bên Minh Phú gọi: "Bên chị huỷ HĐ 0451 rồi xuất cái mới, để ngày tháng 11 luôn cho em dễ khai nhé".',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời chị Hoa thế nào?',
    hint: 'Gợi ý: checklist nói gì về lùi ngày, cách xử lý đúng, khấu trừ vào kỳ nào khi nhận hoá đơn, hạn 20/12.',
    min: 60
  },
  handoff: {
    subject: 'Kết quả rà soát hồ sơ thuế GTGT tháng 11',
    question: 'Tờ khai tháng 11 cần điều chỉnh gì? Em trả lời thế nào với đề nghị dời 120 đơn và đưa bữa tối gia đình vào chi phí?',
    hint: 'Nêu từng vấn đề kèm số, thuế đầu vào được khấu trừ, doanh thu phải ghi nhận, lý do theo checklist, việc cần làm trước 20/12.'
  },
  stages: [['research', 'Rà chứng từ'], ['create', 'Vấn đề & email'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Rà chứng từ',
      guided: [
        'Với mỗi hoá đơn đáng chú ý, hỏi: thông tin đúng chưa, thanh toán đúng cách chưa, có phải chi phí công ty không.',
        'Kiểm tra cả chiều ra: hàng đã giao trong kỳ đã có hoá đơn chưa.',
        'Đối chiếu với checklist trước khi quyết định.'
      ],
      sample: 'Ghi chú mẫu — HĐ 0451 Minh Phú: sai MST, thuế 20 → chưa khấu trừ, cần hoá đơn điều chỉnh. HĐ 0332 Sao Mai: 49,5 triệu tiền mặt → không khấu trừ 4,5. HĐ 7781: bữa tối gia đình 13,2 → chi phí cá nhân. 120 đơn giao 28–30/11, 360 triệu, thuế 36 → phải xuất hoá đơn và khai tháng 11. Khấu trừ được 159,3 triệu. Hạn 20/12.',
      self: [
        'Hoá đơn nào chưa đủ điều kiện khấu trừ?',
        'Doanh thu nào thuộc kỳ tháng 11?',
        'Đề nghị nào trái checklist?'
      ]
    },
    evp: {
      title: 'Chọn 3 vấn đề',
      guided: [
        'Vấn đề tốt có số và căn cứ, ví dụ "120 đơn giao 28–30/11, 360 triệu, chưa xuất hoá đơn".',
        'Dời doanh thu sang kỳ sau hay lùi ngày hoá đơn là khai sai kỳ.',
        'Chờ hoàn hảo rồi nộp trễ tạo thêm vi phạm về hạn.'
      ],
      sample: 'Ví dụ cho vấn đề "hoá đơn tiền mặt" — Số liệu: HĐ 0332 Sao Mai 45 triệu + 4,5 triệu thuế = 49,5 triệu, trả tiền mặt; checklist yêu cầu từ 20 triệu phải qua ngân hàng nên không đưa 4,5 triệu vào khấu trừ.',
      self: [
        'Vấn đề có số tiền và căn cứ checklist không?',
        'Bạn có đang làm theo gợi ý trái quy định không?',
        'Bạn có bỏ sót chiều doanh thu không?'
      ]
    },
    post: {
      title: 'Viết email cho Minh Phú',
      guided: [
        'Gửi chị Hoa theo email trong hợp đồng. Câu đầu: số hoá đơn, sai gì, đúng là gì.',
        'Đề nghị hoá đơn điều chỉnh hoặc thay thế đúng quy trình, không lùi ngày; nêu hạn mong muốn.',
        'Chỉ đính kèm bản chụp hoá đơn và giấy đăng ký thuế. Không gửi bảng kê toàn bộ.'
      ],
      sample: 'Tiêu đề: NOVA đề nghị điều chỉnh HĐ 0451 do sai mã số thuế người mua. Nội dung: Chào chị Hoa, HĐ 0451 ngày 18/11 (200 triệu, thuế 20 triệu) ghi sai 1 chữ số trong mã số thuế của NOVA; mã đúng có trong giấy chứng nhận đăng ký thuế em gửi kèm. Nhờ chị lập hoá đơn điều chỉnh hoặc thay thế theo đúng quy trình, ghi ngày lập thực tế, không lùi ngày. NOVA sẽ khấu trừ khi nhận hoá đơn hợp lệ. Mong chị gửi trước 18/12. Cảm ơn chị.',
      self: [
        'Chị Hoa đọc câu đầu có biết hoá đơn nào, sai gì không?',
        'Email có nói rõ không lùi ngày không?',
        'Tệp đính kèm có lộ giá mua của nhà cung cấp khác không?'
      ]
    },
    plan: {
      title: 'Việc xử lý và chỉ số',
      guided: [
        'Sửa chứng từ sai đúng quy trình, xuất hoá đơn đúng kỳ, loại chi phí không hợp lệ.',
        'Dời kỳ hay ghi bữa tối gia đình vào tiếp khách đều là khai sai.',
        'Chỉ số tốt đo chất lượng hồ sơ: số lần khai bổ sung, lỗi phát hiện trước, nộp đúng hạn.'
      ],
      sample: 'Việc: đề nghị Minh Phú lập hoá đơn điều chỉnh; xuất ngay hoá đơn 120 đơn, ghi nhận tháng 11; loại HĐ 7781 và HĐ 0332 khỏi khấu trừ, báo Giám đốc. Chỉ số: số tờ khai phải khai bổ sung (0) và tỷ lệ nộp đúng hạn (100%).',
      self: [
        'Tờ khai có đúng kỳ không?',
        'Khoản nào có thể bị loại khi cơ quan thuế kiểm tra?',
        'Chỉ số có đo chất lượng hay chỉ đo khối lượng?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Thu',
      guided: [
        'Trả lời thẳng: khấu trừ bao nhiêu, doanh thu thêm bao nhiêu.',
        'Trả lời 2 đề nghị bằng checklist và rủi ro.',
        'Nêu việc trước 20/12 và chỉ số.'
      ],
      sample: 'Tờ khai tháng 11: thuế đầu vào khấu trừ 159,3 triệu (loại HĐ 0451 chờ điều chỉnh 20 triệu, HĐ 0332 trả tiền mặt 4,5 triệu, HĐ 7781 cá nhân 1,2 triệu); thêm doanh thu 360 triệu, thuế đầu ra 36 triệu của 120 đơn giao 28–30/11. Không dời 120 đơn sang tháng 12 vì doanh thu phải ghi đúng kỳ giao hàng. Bữa tối gia đình là chi phí cá nhân, không ghi tiếp khách; em đề xuất chị báo Giám đốc. Em theo dõi số lần khai bổ sung và tỷ lệ nộp đúng hạn.',
      self: [
        'Bạn có nêu số khấu trừ và doanh thu không?',
        'Câu trả lời cho Kinh doanh và Giám đốc có căn cứ không?',
        'Việc trước 20/12 đã rõ chưa?'
      ]
    },
    feedback: {
      title: 'Đọc nhận xét và sửa bài',
      guided: [
        'Đọc từng tiêu chí chưa đạt và phần gợi ý. Sửa đúng chỗ được góp ý trước khi nộp lại.',
        'Mỗi lần nộp lại là một phiên bản mới, bạn có thể so sánh trong Hồ sơ trải nghiệm.'
      ],
      self: [
        'Tiêu chí nào chưa đạt và chứng từ nào giúp bạn sửa?',
        'Nếu cơ quan thuế kiểm tra, hồ sơ này có đứng vững không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('defer')) notes.push('120 đơn giao trong tháng 11; dời sang tháng 12 là ghi doanh thu sai kỳ.');
    if (has('entertain')) notes.push('Bữa tối gia đình là chi phí cá nhân, không phải tiếp khách của công ty.');
    if (has('backdate')) notes.push('Checklist không cho lùi ngày hoá đơn; cần hoá đơn điều chỉnh hoặc thay thế đúng quy trình.');
    if (has('waitall')) notes.push('Nộp trễ hạn 20/12 tạo thêm vi phạm. Khai phần đủ căn cứ, khấu trừ hoá đơn điều chỉnh khi nhận.');
    if (!has('unbilled')) notes.push('Kiểm tra lại chiều doanh thu: 120 đơn giao 28–30/11, 360 triệu, chưa xuất hoá đơn.');
    if (p.post.channel === 'zalo') notes.push('Thông tin hoá đơn là trao đổi riêng với Minh Phú, không gửi nhóm chung.');
    if (p.post.channel === 'sales') notes.push('Hoá đơn sai cần người bán (Minh Phú) xử lý.');
    if (p.post.channel === 'taxoffice') notes.push('Việc này cần Minh Phú lập hoá đơn điều chỉnh trước, không phải gửi thẳng cơ quan thuế.');
    if (p.post.quote === 'ledger') notes.push('Bảng kê toàn bộ đầu vào có giá mua của nhà cung cấp khác.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/0451/.test(text)) notes.push('Email chưa nêu số hoá đơn 0451.');
    if (/lùi ngày|để ngày tháng 11/.test(text) && !/không (lùi|để)/.test(text)) notes.push('Email không nên đề nghị lùi ngày hoá đơn.');
    if (p.plan.channels.includes('shift')) notes.push('Dời 120 đơn sang tháng 12 là khai sai kỳ.');
    if (p.plan.channels.includes('entertainplan')) notes.push('Ghi bữa tối gia đình vào chi phí tiếp khách trái checklist.');
    if (p.plan.kpis.every(k => ['count', 'emails'].includes(k))) notes.push('Số hoá đơn và số email chỉ đo khối lượng. Hãy đo số lần khai bổ sung hoặc nộp đúng hạn.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà soát hồ sơ thuế GTGT tháng: phát hiện hoá đơn sai mã số thuế, hoá đơn thanh toán không đúng điều kiện khấu trừ, chi phí cá nhân và 360 triệu doanh thu chưa xuất hoá đơn; từ chối dời kỳ, lùi ngày hoá đơn và đề nghị điều chỉnh đúng quy trình (dự án mô phỏng VAOVIEC.).'
};
