// MISSION_017 · Compensation & Benefits (Lương thưởng và phúc lợi) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Nhân viên, mức lương, quy chế và số liệu trong case đều là giả lập để luyện nghề, không phải hướng dẫn tính lương theo luật.
const CASE = {
  id: 'MISSION_017',
  role: 'C&B Executive',
  roleVi: 'Chuyên viên Lương thưởng và phúc lợi',
  company: 'NOVA Commerce',
  manager: 'Chị Hạnh · Trưởng phòng Nhân sự',
  managerShort: 'chị Hạnh',
  deadline: '14:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'payroll',
    slug: 'c-b-specialist',
    storageKey: 'vaoviec-workspace-mission-017-v1',
    caseName: 'NOVA Commerce · Kiểm tra bảng lương tháng 12 trước khi chuyển khoản',
    topic: 'lương thưởng',
    tabs: { brief: 'Yêu cầu từ chị Hạnh', data: 'Bảng lương & chấm công', evp: 'Lỗi cần sửa', post: 'Email trình duyệt', plan: 'Xử lý & theo dõi', handoff: 'Bàn giao' },
    dataLead: 'Đọc bảng lương nháp, chấm công, quy chế lương và các tin nhắn. Đối chiếu từng dòng: số ngày công, hệ số làm thêm, khoản thưởng có quyết định chưa.',
    pick: { count: 3, summary: 'Lỗi', lead: 'Chọn đúng 3 lỗi cần sửa trước khi chuyển lương và ghi số tiền chênh cho từng lỗi.', placeholder: 'Số liệu: ví dụ “Hà nghỉ việc 10/12, chỉ có 8 công nhưng bảng tính 26 công, trả dư khoảng 5,54 triệu…”', error: 'Chọn đúng 3 lỗi và ghi số liệu tối thiểu {min} ký tự cho mỗi lỗi.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Phòng Nhân sự, NOVA Commerce', quoteSource: 'files', lead: 'Viết email trình chị Hạnh duyệt bảng lương đã sửa. Câu đầu nêu tổng đúng và có chuyển kịp hạn không.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Bảng lương CSKH tháng 12 đã sửa — 87,9 triệu, cần duyệt trước 14:00', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Tổng trước và sau khi sửa, từng dòng sửa và lý do, khoản chưa đủ căn cứ để chi…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Việc xử lý', summaryKpis: 'Chỉ số theo dõi', lead: 'Chọn 1–3 việc xử lý và đúng 2 chỉ số theo dõi chất lượng kỳ lương.', channelLegend: 'Việc xử lý', kpiLegend: 'Chỉ số theo dõi', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: 0 dòng phải truy thu sau khi chi lương từ tháng 1', error: 'Chọn ít nhất 1 việc xử lý và đúng 2 chỉ số theo dõi.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Lương tháng chuyển khoản vào ngày làm việc cuối cùng của tháng.',
    'Ngân hàng chỉ nhận lệnh chi lương trước 15:00 hôm nay. Chị Hạnh cần duyệt bảng lương trước 14:00 để Kế toán kịp lập lệnh.',
    'Bạn là chuyên viên C&B mới. Chị Hạnh giao bạn rà bảng lương nháp tháng 12 của phòng Chăm sóc khách hàng (8 người).'
  ],
  roleIntro: [
    'Chuyên viên Lương thưởng và phúc lợi đối chiếu công và nghỉ phép, lập bảng lương, thưởng và trình duyệt, phát phiếu lương, giải đáp thắc mắc và xử lý hồ sơ bảo hiểm, thuế liên quan.',
    'Sai một dòng lương ảnh hưởng trực tiếp tới thu nhập và niềm tin của nhân viên, còn trả dư thì rất khó thu lại. Mỗi khoản chi phải có căn cứ.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 lỗi, viết email trình duyệt, chọn việc xử lý và 2 chỉ số, rồi trả lời chị Hạnh.'
  ],
  brief: {
    from: 'Chị Hạnh',
    subject: 'Rà bảng lương CSKH tháng 12',
    body: [
      'Chào em,',
      'Bảng lương nháp tháng 12 của phòng CSKH đang là 98,4 triệu. Em giúp chị: (1) đối chiếu với chấm công và quy chế, chọn 3 lỗi cần sửa, có số tiền; (2) viết email trình chị duyệt bảng đã sửa; (3) chọn việc xử lý và 2 chỉ số theo dõi.',
      'Lưu ý: anh Dũng bên Kinh doanh vừa nhắn đề nghị cộng thêm 5 triệu thưởng cho bạn Minh "vì hỗ trợ khách lớn", nói Giám đốc đồng ý rồi. Kế toán thì muốn "chuyển theo bảng nháp cho kịp, sai đâu truy thu tháng sau".',
      'Chị cần trước 14:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'payroll',
      title: 'Bảng lương nháp tháng 12 · phòng CSKH',
      meta: 'Xuất từ file Excel · tổng thực chi 98,4 triệu đồng',
      head: ['Nhân viên', 'Lương cơ bản', 'Công tính lương', 'Làm thêm', 'Ghi chú'],
      rows: [
        ['CS01 · Lan', '9.000.000', '26', '10 giờ, hệ số 200%', ''],
        ['CS04 · Minh', '8.500.000', '26', '—', ''],
        ['CS05 · Tú', '7.800.000', '26', '12 giờ, hệ số 300%', ''],
        ['CS07 · Hà', '8.000.000', '26', '—', ''],
        ['CS09 · Khoa', '8.000.000', '26', '—', ''],
        ['3 nhân viên còn lại', '—', '26', '—', 'Khớp chấm công']
      ]
    },
    {
      id: 'attendance',
      title: 'Chấm công tháng 12 & thông tin nhân sự',
      meta: 'Từ máy chấm công và hệ thống nhân sự',
      facts: [
        'Lan: 26 công; làm thêm 10 giờ vào thứ Bảy 14/12 (ngày nghỉ hằng tuần).',
        'Tú: 26 công; làm thêm 12 giờ vào các tối thứ Ba, thứ Tư (ngày thường).',
        'Hà: nghỉ việc từ 10/12 theo quyết định đã ký, có 8 công trong tháng.',
        'Khoa: vào làm ngày 16/12, có 12 công trong tháng.',
        'Minh: 26 công. Lương cơ bản Minh 8,5 triệu, Lan 9 triệu theo hợp đồng của từng người.'
      ]
    },
    {
      id: 'policy',
      title: 'Quy chế lương & thưởng (trích)',
      meta: 'Quy chế nội bộ giả lập của NOVA',
      facts: [
        'Lương tháng = lương cơ bản × số công thực tế ÷ 26.',
        'Đơn giá giờ = lương cơ bản ÷ 26 ÷ 8. Làm thêm ngày thường 150%, ngày nghỉ hằng tuần 200%, ngày lễ 300%.',
        'Thưởng ngoài quy chế chỉ chi khi có quyết định khen thưởng được Giám đốc ký. Tin nhắn hay đồng ý miệng không phải căn cứ chi.',
        'Trả dư lương rất khó thu hồi và phải có sự đồng ý của người lao động; bảng lương phải đúng trước khi chi.',
        'Bảng lương là thông tin mật: mỗi nhân viên chỉ xem phiếu lương của mình.'
      ]
    },
    {
      id: 'calc',
      title: 'Ghi chú tính nhanh',
      meta: 'Kế toán lương để lại trong file',
      facts: [
        'Hà: 8.000.000 × 8 ÷ 26 ≈ 2.461.538đ; bảng nháp đang tính đủ 8.000.000đ.',
        'Khoa: 8.000.000 × 12 ÷ 26 ≈ 3.692.308đ; bảng nháp đang tính đủ 8.000.000đ.',
        'Tú: đơn giá giờ 7.800.000 ÷ 208 = 37.500đ. 12 giờ × 37.500đ × 150% = 675.000đ; bảng nháp tính 300% = 1.350.000đ.',
        'Lan: đơn giá giờ 9.000.000 ÷ 208 ≈ 43.269đ. 10 giờ × 200% ≈ 865.385đ; bảng nháp tính đúng hệ số 200%.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi người duyệt', 'Không gửi rộng'],
      quotes: [
        { id: 'diff', name: 'Bảng điều chỉnh 3 dòng lương kèm căn cứ', role: 'Gồm mã nhân viên, số cũ, số đúng, căn cứ chấm công và quy chế', text: 'Chỉ các dòng cần sửa và tổng trước, sau khi sửa.', consent: true },
        { id: 'full', name: 'Toàn bộ bảng lương CSKH kèm lương của 8 người', role: 'File lương mật', text: 'Lương, phụ cấp, số tài khoản của cả phòng.', consent: false }
      ],
      note: 'Toàn bộ bảng lương có lương và số tài khoản của từng người. Không gửi vào nhóm chat hay cho người không có quyền xem.'
    }
  ],
  pillars: [
    { id: 'resigned', label: 'Hà nghỉ việc từ 10/12 nhưng được tính đủ 26 công', meta: 'Trả dư khoảng 5,54 triệu' },
    { id: 'newhire', label: 'Khoa vào làm 16/12 nhưng được tính đủ 26 công', meta: 'Trả dư khoảng 4,31 triệu' },
    { id: 'ot', label: 'Làm thêm ngày thường của Tú bị tính hệ số 300% thay vì 150%', meta: 'Trả dư 675.000đ' },
    { id: 'bonus', label: 'Đề nghị thưởng 5 triệu cho Minh chưa có quyết định được ký', meta: 'Chưa đủ căn cứ chi' },
    { id: 'lanot', label: 'Làm thêm của Lan tính sai hệ số 200%', meta: 'Làm thêm thứ Bảy' },
    { id: 'minh', label: 'Lương Minh thấp hơn Lan là sai', meta: 'So sánh lương' },
    { id: 'total', label: 'Tổng quỹ lương cao hơn tháng trước nên chắc chắn sai', meta: 'So với tháng 11' },
    { id: 'round', label: 'Số lẻ chưa làm tròn là lỗi chính', meta: 'Trình bày' }
  ],
  postChannels: [
    ['hanh', 'Chị Hạnh · Trưởng phòng Nhân sự (người duyệt)'],
    ['acc', 'Kế toán (để chuyển lương luôn, chưa cần duyệt)'],
    ['team', 'Nhóm chat phòng CSKH'],
    ['dung', 'Anh Dũng · Kinh doanh']
  ],
  planChannels: [
    ['fix', 'Sửa 3 dòng theo công thực tế và hệ số làm thêm đúng, trình chị Hạnh duyệt lại trước 14:00'],
    ['sync', 'Đề nghị nối ngày vào làm, nghỉ việc từ hệ thống nhân sự sang file lương để không nhập tay'],
    ['bonus', 'Báo anh Dũng gửi quyết định thưởng đã ký; có quyết định thì chi ở kỳ bổ sung'],
    ['paynow', 'Chuyển lương theo bảng nháp cho kịp, truy thu phần dư tháng sau'],
    ['addbonus', 'Cộng thêm 5 triệu cho Minh theo tin nhắn của anh Dũng']
  ],
  kpis: [
    ['errors', 'Số dòng lương phải điều chỉnh hoặc truy thu sau khi chi'],
    ['ontime', 'Lương chuyển đúng hạn cho 100% nhân viên'],
    ['questions', 'Số thắc mắc về lương của nhân viên sau kỳ chi'],
    ['rows', 'Số dòng đã nhập vào file lương'],
    ['hours', 'Số giờ làm bảng lương']
  ],
  event: {
    id: 'E17-thuong-mieng',
    at: '13:20',
    from: 'Chị Hạnh',
    subject: 'Anh Dũng gọi về khoản thưởng',
    body: [
      'Em ơi, anh Dũng vừa gọi chị, nói Giám đốc đồng ý miệng khoản thưởng 5 triệu cho Minh từ sáng, nhờ mình cộng luôn vào kỳ này "kẻo bạn ấy buồn". Giám đốc đang đi công tác, tối mới xem email.',
      'Em đề xuất chị xử lý thế nào để vẫn chi lương kịp 15:00?'
    ],
    prompt: 'Em đề xuất xử lý khoản thưởng này thế nào?',
    hint: 'Gợi ý: chi lương chính có cần chờ khoản thưởng không, căn cứ nào đủ để chi, có cách nào để Minh không phải chờ quá lâu.',
    min: 60
  },
  handoff: {
    subject: 'Bảng lương CSKH tháng 12 đã rà soát',
    question: 'Bảng lương này chuyển được chưa? Em sửa những gì, tổng đúng là bao nhiêu, và xử lý đề nghị thưởng của anh Dũng thế nào?',
    hint: 'Nêu tổng trước và sau khi sửa, từng dòng sửa kèm căn cứ, khoản chưa đủ căn cứ, và lý do không chuyển theo bảng nháp rồi truy thu.'
  },
  stages: [['research', 'Đối chiếu bảng lương'], ['create', 'Lỗi & email trình duyệt'], ['handoff', 'Xử lý & bàn giao']],
  assistant: {
    research: {
      title: 'Đối chiếu bảng lương với chấm công',
      guided: [
        'So từng dòng: công tính lương trong bảng có bằng công thực tế trên chấm công không? Người vào làm, nghỉ việc giữa tháng là chỗ hay sai nhất.',
        'Kiểm tra hệ số làm thêm theo loại ngày: ngày thường, ngày nghỉ hằng tuần hay ngày lễ.',
        'Với mỗi khoản thưởng, hỏi: có quyết định được ký chưa?'
      ],
      sample: 'Ghi chú mẫu — Hà nghỉ 10/12, 8 công nhưng tính 26: dư 8.000.000 − 2.461.538 ≈ 5,54 triệu. Khoa vào 16/12, 12 công nhưng tính 26: dư ≈ 4,31 triệu. Tú làm thêm ngày thường tính 300%: dư 675.000đ. Lan thứ Bảy 200% đúng. Minh 8,5 triệu đúng hợp đồng. Thưởng 5 triệu Minh chưa có quyết định. Tổng dư ≈ 10,52 triệu → bảng đúng ≈ 87,9 triệu.',
      self: [
        'Ai có số công thực tế khác 26?',
        'Ai làm thêm vào ngày nào và hệ số nào đúng?',
        'Khoản nào chưa có giấy tờ làm căn cứ chi?'
      ]
    },
    evp: {
      title: 'Chọn 3 lỗi',
      guided: [
        'Lỗi tốt có số tiền chênh, ví dụ "Hà 8 công nhưng tính 26, dư khoảng 5,54 triệu".',
        'Kiểm tra lại trước khi kết luận: Lan làm thêm thứ Bảy nên 200% là đúng; Minh lương thấp hơn Lan là đúng hợp đồng.',
        'Tổng quỹ cao hơn tháng trước hay số lẻ chưa làm tròn không phải là lỗi tự thân.'
      ],
      sample: 'Ví dụ cho lỗi "làm thêm của Tú" — Số liệu: 12 giờ vào tối thứ Ba, thứ Tư là ngày thường, hệ số đúng 150% = 675.000đ; bảng nháp tính 300% = 1.350.000đ, dư 675.000đ.',
      self: [
        'Bạn đã tính số tiền chênh cho lỗi này chưa?',
        'Lỗi này có căn cứ từ chấm công hoặc quy chế không?',
        'Bạn có đang coi một dòng đúng là sai không?'
      ]
    },
    post: {
      title: 'Viết email trình duyệt',
      guided: [
        'Gửi người duyệt bảng lương. Câu đầu nêu tổng sau khi sửa và việc cần duyệt trước 14:00.',
        'Mỗi dòng sửa: nhân viên, số cũ, số đúng, căn cứ. Khoản thưởng chưa có quyết định thì nói rõ chưa đưa vào.',
        'Chỉ đính kèm bảng điều chỉnh. Không gửi toàn bộ bảng lương có lương và số tài khoản của cả phòng.'
      ],
      sample: 'Tiêu đề: Bảng lương CSKH tháng 12 đã sửa — 87,9 triệu, cần chị duyệt trước 14:00. Nội dung: Chào chị Hạnh, em đã đối chiếu bảng nháp 98,4 triệu với chấm công và quy chế, sửa 3 dòng, tổng còn khoảng 87,9 triệu (giảm 10,52 triệu): Hà nghỉ 10/12, 8 công, còn 2.461.538đ; Khoa vào 16/12, 12 công, còn 3.692.308đ; làm thêm của Tú là ngày thường, hệ số 150%, còn 675.000đ. Khoản thưởng 5 triệu cho Minh chưa có quyết định ký nên em chưa đưa vào. Em gửi kèm bảng điều chỉnh.',
      self: [
        'Chị Hạnh đọc câu đầu có biết tổng đúng và việc cần làm không?',
        'Mỗi dòng sửa có căn cứ không?',
        'Tệp đính kèm có lộ lương của người không liên quan không?'
      ]
    },
    plan: {
      title: 'Xử lý và chỉ số theo dõi',
      guided: [
        'Sửa trước khi chi: trả dư cho người đã nghỉ việc rất khó thu lại.',
        'Lỗi do nhập tay ngày vào làm, nghỉ việc sẽ lặp lại nếu không sửa quy trình.',
        'Chỉ số tốt đo chất lượng kỳ lương: số dòng phải sửa sau khi chi, số thắc mắc, chi đúng hạn. Không đo số dòng đã nhập hay số giờ làm.'
      ],
      sample: 'Việc xử lý: sửa 3 dòng và trình duyệt trước 14:00; đề nghị nối ngày vào, nghỉ việc từ hệ thống nhân sự sang file lương; báo anh Dũng gửi quyết định thưởng đã ký để chi ở kỳ bổ sung. Chỉ số: số dòng phải điều chỉnh sau khi chi (mục tiêu 0) và lương chuyển đúng hạn cho 100% nhân viên.',
      self: [
        'Nếu chuyển theo bảng nháp, bạn sẽ thu lại 5,54 triệu từ Hà bằng cách nào?',
        'Việc nào giúp tháng sau không sai lại?',
        'Chỉ số nào cho biết kỳ lương thật sự đúng?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Hạnh',
      guided: [
        'Trả lời thẳng: bảng nháp chưa chuyển được, bảng đã sửa thì chuyển được sau khi chị duyệt.',
        'Nêu tổng đúng và 3 dòng sửa.',
        'Xử lý khoản thưởng theo quy chế mà không làm trễ lương của cả phòng.'
      ],
      sample: 'Bảng nháp 98,4 triệu chưa chuyển được vì trả dư khoảng 10,52 triệu ở 3 dòng: Hà (nghỉ 10/12, dư 5,54 triệu), Khoa (vào 16/12, dư 4,31 triệu), Tú (làm thêm ngày thường tính 300%, dư 675.000đ). Bảng đã sửa khoảng 87,9 triệu, chị duyệt trước 14:00 là kịp lệnh chi 15:00. Khoản thưởng 5 triệu cho Minh em chưa đưa vào vì chưa có quyết định ký; khi Giám đốc ký, mình chi ở kỳ bổ sung, không cần làm trễ lương cả phòng.',
      self: [
        'Bạn có nêu tổng trước và sau khi sửa không?',
        'Cách xử lý khoản thưởng có dựa vào quy chế không?',
        'Lương của cả phòng có bị trễ vì khoản thưởng không?'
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
        'Nếu là chị Hạnh, bạn có ký duyệt bảng lương này ngay không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('lanot')) notes.push('Lan làm thêm thứ Bảy (ngày nghỉ hằng tuần) nên hệ số 200% là đúng.');
    if (has('minh')) notes.push('Lương cơ bản của Minh và Lan theo hợp đồng của từng người. Khác nhau không phải là lỗi.');
    if (has('total')) notes.push('Tổng cao hơn tháng trước chưa chứng minh được gì. Lỗi nằm ở từng dòng: công thực tế và hệ số làm thêm.');
    if (has('round')) notes.push('Làm tròn chỉ là trình bày. Các lỗi chính làm trả dư khoảng 10,52 triệu.');
    if (!has('resigned') || !has('newhire')) notes.push('Kiểm tra lại người nghỉ việc và người mới vào giữa tháng: Hà 8 công, Khoa 12 công nhưng đều được tính 26.');
    if (p.post.channel === 'acc') notes.push('Bảng lương phải được chị Hạnh duyệt trước khi Kế toán chi. Gửi người duyệt trước.');
    if (['team', 'dung'].includes(p.post.channel)) notes.push('Bảng lương là thông tin mật. Gửi người duyệt, không gửi nhóm chat hay người ngoài phòng Nhân sự.');
    if (p.post.quote === 'full') notes.push('Toàn bộ bảng lương có lương và số tài khoản của 8 người. Chỉ gửi bảng điều chỉnh 3 dòng.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/\d/.test(text)) notes.push('Email chưa có số liệu. Hãy nêu tổng trước, sau khi sửa và số tiền từng dòng.');
    if (p.plan.channels.includes('paynow')) notes.push('Chuyển theo bảng nháp rồi truy thu sau: Hà đã nghỉ việc, rất khó thu lại 5,54 triệu. Sửa trước khi chi.');
    if (p.plan.channels.includes('addbonus')) notes.push('Tin nhắn hay đồng ý miệng không phải căn cứ chi thưởng. Cần quyết định được Giám đốc ký.');
    if (p.plan.kpis.every(k => ['rows', 'hours'].includes(k))) notes.push('Hai chỉ số bạn chọn đo công sức làm bảng lương. Hãy theo dõi số dòng phải sửa sau khi chi hoặc chi đúng hạn.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Rà bảng lương tháng của 8 nhân viên với chấm công và quy chế, phát hiện trả dư khoảng 10,5 triệu do người nghỉ việc, người mới vào và hệ số làm thêm sai; trình duyệt bảng đã sửa và xử lý đề nghị thưởng chưa có quyết định (dự án mô phỏng VAOVIEC.).'
};
