// MISSION_021 · Learning & Development (Đào tạo và phát triển) tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Chương trình, chi phí, điểm số và mọi người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_021',
  role: 'L&D Executive',
  roleVi: 'Chuyên viên Đào tạo và phát triển',
  company: 'NOVA Commerce',
  manager: 'Chị Ngọc · Trưởng nhóm Đào tạo',
  managerShort: 'chị Ngọc',
  deadline: '16:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'course',
    slug: 'learning-development-specialist',
    storageKey: 'vaoviec-workspace-mission-021-v1',
    caseName: 'NOVA Commerce · Chọn chương trình đào tạo cho 40 nhân viên CSKH mới',
    topic: 'đào tạo',
    tabs: { brief: 'Yêu cầu từ chị Ngọc', data: 'Kết quả thí điểm & lỗi', evp: 'Nhận định', post: 'Email đề xuất', plan: 'Chương trình & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả thí điểm 3 chương trình, lỗi chấm chất lượng tháng 11, nguồn lực và ngân sách. Học viên thích chưa chắc là học viên làm tốt hơn.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất cho quyết định và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Kèm cặp tại chỗ tăng điểm QA 71 → 83, cao nhất trong 3 chương trình…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Đào tạo, NOVA Commerce', quoteSource: 'files', lead: 'Viết email đề xuất chương trình đào tạo. Câu đầu nêu chương trình chọn và chi phí.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Đề xuất đào tạo 40 CSKH mới: kèm cặp + bài học chính sách, 26 triệu', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Chương trình, căn cứ từ thí điểm, chi phí, nguồn lực cần, cách đo kết quả…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Thành phần chương trình', summaryKpis: 'Chỉ số đo', lead: 'Chọn 1–3 thành phần cho chương trình và đúng 2 chỉ số đo hiệu quả đào tạo.', channelLegend: 'Thành phần chương trình', kpiLegend: 'Chỉ số đo', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: điểm QA sau 30 ngày ≥ 80, đạt chuẩn trong 3 tuần', error: 'Chọn ít nhất 1 thành phần và đúng 2 chỉ số đo.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ trực tuyến giả lập. Phòng Chăm sóc khách hàng (CSKH) tuyển 40 nhân viên mới, đi làm từ 2/1 để kịp mùa Tết.',
    'Ngân sách đào tạo cho đợt này là 60 triệu đồng. Quý 3, nhóm Đào tạo đã thí điểm 3 chương trình, mỗi chương trình 12 người.',
    'Bạn là chuyên viên đào tạo mới. Chị Ngọc giao bạn chọn chương trình cho 40 người.'
  ],
  roleIntro: [
    'Chuyên viên Đào tạo và phát triển xác định nhu cầu đào tạo, thiết kế hoặc chọn chương trình, tổ chức lớp và đo hiệu quả bằng thay đổi trong công việc.',
    'Một khoá học được khen chưa chắc giúp người học làm tốt hơn. Nghề này đo thành công bằng kết quả công việc sau đào tạo.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email đề xuất, chọn thành phần chương trình và 2 chỉ số, rồi trả lời chị Ngọc.'
  ],
  brief: {
    from: 'Chị Ngọc',
    subject: 'Chọn chương trình đào tạo CSKH mới',
    body: [
      'Chào em,',
      'Mình cần chọn chương trình đào tạo cho 40 bạn CSKH vào làm 2/1, ngân sách 60 triệu. Em giúp chị: (1) đọc kết quả thí điểm và chọn 3 nhận định, có số; (2) viết email đề xuất; (3) chọn thành phần chương trình và 2 chỉ số đo.',
      'Lưu ý: anh Sơn, Giám đốc CSKH, thích workshop của đối tác vì "năm ngoái học viên khen lắm, chấm 4,8 điểm". Có bạn còn đề xuất thêm khoá kỹ năng lãnh đạo cho nhân viên mới.',
      'Chị cần trước 16:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'pilot',
      title: 'Kết quả thí điểm quý 3 (mỗi chương trình 12 người)',
      meta: 'Điểm QA: chấm chất lượng cuộc gọi, thang 100 · chi phí quy cho 40 người',
      head: ['Chương trình', 'Chi phí 40 người', 'Hài lòng', 'Điểm QA trước → sau 30 ngày', 'Thời gian đạt chuẩn'],
      rows: [
        ['A · Workshop giao tiếp của đối tác, 2 ngày', '45 triệu', '4,8/5', '72 → 73', '5 tuần'],
        ['B · Kèm cặp tại chỗ + bài học ngắn về chính sách', '18 triệu', '4,1/5', '71 → 83', '3 tuần'],
        ['C · E-learning chung mua sẵn', '12 triệu', '3,6/5', '72 → 75', '5 tuần (hoàn thành 38%)']
      ]
    },
    {
      id: 'errors',
      title: 'Lỗi bị trừ điểm QA tháng 11',
      meta: '400 phiếu chấm có lỗi, nhân viên dưới 3 tháng',
      facts: [
        '58% lỗi: trả lời sai chính sách đổi trả, hoàn tiền.',
        '22% lỗi: giọng điệu, cách xin lỗi khách.',
        '20% lỗi: thao tác sai trên hệ thống ticket.',
        'Workshop A chủ yếu dạy kỹ năng giao tiếp chung, không có nội dung chính sách của NOVA.'
      ]
    },
    {
      id: 'resources',
      title: 'Nguồn lực & ràng buộc',
      meta: 'Từ phòng CSKH',
      facts: [
        'Có 8 nhân viên CSKH lâu năm có thể kèm cặp, mỗi người tối đa 5 người mới, mỗi tuần mất khoảng 4 giờ.',
        'Để kèm cặp, chỉ tiêu ticket của người kèm cần giảm khoảng 20% trong 3 tuần đầu.',
        'Chi phí thành phần B cho 40 người: kèm cặp 10 triệu (phụ cấp người kèm) + bài học ngắn 8 triệu.',
        'Buổi luyện giọng điệu nửa ngày do trưởng nhóm CSKH dạy, dùng ghi âm cuộc gọi thật đã ẩn thông tin khách: khoảng 8 triệu.'
      ]
    },
    {
      id: 'feedback',
      title: 'Nhận xét của học viên thí điểm',
      meta: 'Trích phiếu khảo sát',
      facts: [
        'Workshop A: "Vui, giảng viên cuốn hút" — nhưng "về làm vẫn không biết chính sách hoàn tiền ra sao".',
        'Kèm cặp B: "Lúc đầu áp lực vì nghe cuộc gọi thật", "Được sửa ngay chỗ sai nên nhớ lâu".',
        'E-learning C: "Dài, không đúng việc mình làm", nhiều người bỏ giữa chừng.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Được phép gửi', 'Không gửi rộng'],
      quotes: [
        { id: 'summary', name: 'Tóm tắt kết quả thí điểm 3 chương trình', role: 'Số tổng hợp theo chương trình, không có tên người', text: 'Chi phí, hài lòng, điểm QA, thời gian đạt chuẩn.', consent: true },
        { id: 'scores', name: 'Bảng điểm QA từng học viên thí điểm kèm họ tên', role: 'Dữ liệu đánh giá cá nhân', text: '36 người, điểm từng phiếu chấm.', consent: false }
      ],
      note: 'Bảng điểm từng người là dữ liệu đánh giá cá nhân. Không gửi cho người không quản lý trực tiếp các bạn đó.'
    }
  ],
  pillars: [
    { id: 'qa', label: 'Kèm cặp B tăng điểm QA nhiều nhất và đạt chuẩn nhanh nhất', meta: '71 → 83, đạt chuẩn 3 tuần so với 5 tuần' },
    { id: 'policy', label: 'Lỗi lớn nhất của người mới là sai chính sách, workshop A không dạy phần này', meta: '58% lỗi QA' },
    { id: 'satisfaction', label: 'Điểm hài lòng cao không đi cùng kết quả công việc', meta: 'A 4,8/5 nhưng QA chỉ 72 → 73' },
    { id: 'capacity', label: '8 người kèm × 5 đủ cho 40 người mới nếu giảm chỉ tiêu ticket', meta: 'Cần CSKH đồng ý giảm 20% trong 3 tuần' },
    { id: 'chooseA', label: 'Chọn workshop A vì học viên chấm 4,8 điểm', meta: 'Ý kiến anh Sơn' },
    { id: 'cheapC', label: 'Chọn e-learning C vì rẻ nhất', meta: '12 triệu' },
    { id: 'leader', label: 'Nhân viên mới cần kỹ năng lãnh đạo ngay từ đầu', meta: 'Đề xuất thêm' },
    { id: 'longer', label: 'Khoá học càng dài thì càng hiệu quả', meta: 'Thời lượng' }
  ],
  postChannels: [
    ['ngoc', 'Chị Ngọc · Trưởng nhóm Đào tạo (người duyệt ngân sách)'],
    ['vendor', 'Đối tác workshop A, đề nghị giảm giá'],
    ['newhires', 'Nhóm chat 40 nhân viên mới'],
    ['all', 'Toàn phòng CSKH, kèm bảng điểm thí điểm']
  ],
  planChannels: [
    ['shadow', 'Kèm cặp tại chỗ 1 kèm 5 trong 3 tuần đầu, giảm 20% chỉ tiêu ticket của người kèm'],
    ['micro', '6 bài học 10 phút về chính sách đổi trả, hoàn tiền, có bài kiểm tra tình huống'],
    ['tone', 'Buổi luyện giọng điệu nửa ngày dựa trên ghi âm cuộc gọi thật đã ẩn thông tin khách'],
    ['workshop', 'Workshop giao tiếp 2 ngày của đối tác, 45 triệu'],
    ['leadership', 'Thêm khoá kỹ năng lãnh đạo 2 ngày cho nhân viên mới']
  ],
  kpis: [
    ['qa', 'Điểm QA trung bình sau 30 ngày'],
    ['ramp', 'Thời gian đạt chuẩn làm việc độc lập'],
    ['policyerr', 'Tỷ lệ lỗi sai chính sách trong phiếu chấm'],
    ['csat', 'Điểm hài lòng của học viên sau khoá'],
    ['hours', 'Tổng số giờ học']
  ],
  event: {
    id: 'E21-rut-nguoi-kem',
    at: '14:40',
    from: 'Chị Ngọc',
    subject: 'CSKH muốn rút 3 người kèm',
    body: [
      'Em ơi, anh Sơn báo có thể phải rút 3 trong 8 người kèm cặp để trực đợt sale Tết từ 8/1.',
      'Như vậy chỉ còn 5 người kèm cho 40 bạn mới. Em đề xuất xử lý thế nào?'
    ],
    prompt: 'Em đề xuất xử lý thế nào?',
    hint: 'Gợi ý: 5 người kèm đủ cho bao nhiêu bạn, chia đợt hay ưu tiên ai, phần nào bài học ngắn thay được, cần anh Sơn quyết định gì.',
    min: 60
  },
  handoff: {
    subject: 'Đề xuất chương trình đào tạo 40 CSKH mới',
    question: 'Mình nên chọn chương trình nào, vì sao? Em trả lời thế nào với anh Sơn về workshop được chấm 4,8 điểm?',
    hint: 'Nêu chương trình và chi phí, căn cứ điểm QA và lỗi chính sách, nguồn lực cần từ CSKH, chỉ số đo.'
  },
  stages: [['research', 'Đọc kết quả thí điểm'], ['create', 'Nhận định & email'], ['handoff', 'Chương trình & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc kết quả thí điểm',
      guided: [
        'Đào tạo tốt làm thay đổi kết quả công việc. Nhìn điểm QA và thời gian đạt chuẩn trước điểm hài lòng.',
        'Đối chiếu với lỗi thật của người mới: chương trình nào dạy đúng chỗ đang sai?',
        'Kiểm tra nguồn lực: có đủ người kèm, đủ ngân sách không?'
      ],
      sample: 'Ghi chú mẫu — A: 45 triệu, hài lòng 4,8, QA 72→73, 5 tuần. B: 18 triệu, 4,1, QA 71→83, 3 tuần. C: 12 triệu, 3,6, 72→75, hoàn thành 38%. Lỗi: 58% chính sách, 22% giọng điệu, 20% hệ thống. 8 người kèm × 5 = 40, cần giảm 20% chỉ tiêu. B + luyện giọng điệu = 26 triệu, trong ngân sách 60.',
      self: [
        'Chương trình nào làm điểm QA tăng nhiều nhất?',
        'Lỗi phổ biến nhất của người mới là gì?',
        'Có đủ người kèm cho 40 người không?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số và gắn với kết quả công việc, ví dụ "B tăng QA 71 → 83".',
        'Điểm hài lòng 4,8 không đi cùng điểm QA, nên chưa phải căn cứ chọn.',
        'Rẻ nhất cũng chưa phải tốt nhất: e-learning C chỉ 38% hoàn thành.'
      ],
      sample: 'Ví dụ cho nhận định "lỗi chính sách" — Số liệu: 58% trong 400 phiếu QA có lỗi là sai chính sách đổi trả, hoàn tiền; workshop A không có nội dung chính sách của NOVA, nên QA chỉ tăng 72 → 73.',
      self: [
        'Nhận định có con số không?',
        'Nó nói về kết quả công việc hay cảm nhận của học viên?',
        'Bạn có đang chọn theo giá hay theo lời khen không?'
      ]
    },
    post: {
      title: 'Viết email đề xuất',
      guided: [
        'Gửi người duyệt ngân sách. Câu đầu: chương trình chọn, chi phí.',
        'Căn cứ bằng điểm QA, thời gian đạt chuẩn và lỗi chính sách; nêu nguồn lực cần từ CSKH.',
        'Chỉ đính kèm tóm tắt kết quả. Không gửi bảng điểm từng người.'
      ],
      sample: 'Tiêu đề: Đề xuất đào tạo 40 CSKH mới: kèm cặp + bài học chính sách + luyện giọng điệu, 26 triệu. Nội dung: Chào chị Ngọc, em đề xuất chương trình B (kèm cặp tại chỗ + 6 bài học ngắn về chính sách, 18 triệu) và buổi luyện giọng điệu nửa ngày (8 triệu), tổng 26/60 triệu. Thí điểm: B tăng QA 71 → 83, đạt chuẩn 3 tuần; workshop A được chấm 4,8 nhưng QA chỉ 72 → 73. 58% lỗi của người mới là sai chính sách, đúng phần B dạy. Cần CSKH đồng ý giảm 20% chỉ tiêu cho 8 người kèm trong 3 tuần. Em đo bằng điểm QA sau 30 ngày và thời gian đạt chuẩn. Em gửi kèm tóm tắt thí điểm.',
      self: [
        'Câu đầu có nêu chương trình và chi phí không?',
        'Căn cứ có phải kết quả công việc không?',
        'Tệp đính kèm có lộ điểm của từng người không?'
      ]
    },
    plan: {
      title: 'Chương trình và chỉ số',
      guided: [
        'Chọn thành phần đánh đúng lỗi thật: chính sách (58%), giọng điệu (22%).',
        'Workshop 45 triệu không dạy chính sách; khoá lãnh đạo không phải nhu cầu của người mới.',
        'Chỉ số tốt đo thay đổi trong công việc: điểm QA, thời gian đạt chuẩn, lỗi chính sách. Không đo bằng hài lòng hay số giờ học.'
      ],
      sample: 'Thành phần: kèm cặp 1 kèm 5 trong 3 tuần; 6 bài học ngắn về chính sách; luyện giọng điệu nửa ngày. Chỉ số: điểm QA sau 30 ngày (≥ 80) và tỷ lệ lỗi chính sách.',
      self: [
        'Thành phần nào xử lý 58% lỗi chính sách?',
        'Tổng chi phí có trong 60 triệu không?',
        'Chỉ số có đo được người học làm tốt hơn không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Ngọc',
      guided: [
        'Trả lời thẳng: chọn chương trình nào, chi phí bao nhiêu.',
        'Trả lời anh Sơn bằng điểm QA, tôn trọng việc học viên thích workshop.',
        'Nêu việc cần CSKH hỗ trợ và chỉ số đo.'
      ],
      sample: 'Em đề xuất kèm cặp tại chỗ + bài học ngắn về chính sách + luyện giọng điệu, tổng 26 triệu. Workshop A được học viên thích (4,8) nhưng QA gần như không đổi (72 → 73) vì không dạy chính sách, trong khi 58% lỗi của người mới là sai chính sách. B tăng QA 71 → 83 và rút thời gian đạt chuẩn từ 5 xuống 3 tuần. Cần anh Sơn giảm 20% chỉ tiêu cho 8 người kèm trong 3 tuần. Em đo bằng điểm QA sau 30 ngày và tỷ lệ lỗi chính sách.',
      self: [
        'Bạn có trả lời anh Sơn bằng số liệu không?',
        'Chị Ngọc có biết cần xin CSKH điều gì không?',
        'Chỉ số có đo được trong 30 ngày không?'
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
        'Nếu là anh Sơn, bạn có bị thuyết phục bởi email này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('chooseA')) notes.push('Workshop A được chấm 4,8 nhưng điểm QA chỉ 72 → 73. Hài lòng cao chưa phải kết quả công việc.');
    if (has('cheapC')) notes.push('E-learning C rẻ nhất nhưng chỉ 38% hoàn thành và QA tăng 3 điểm.');
    if (has('leader')) notes.push('Không có dữ liệu cho thấy người mới cần kỹ năng lãnh đạo. 58% lỗi là sai chính sách.');
    if (has('longer')) notes.push('Không có số liệu cho thấy khoá dài hơn hiệu quả hơn. B ngắn, đúng việc và tăng QA nhiều nhất.');
    if (!has('qa') && !has('policy')) notes.push('Kiểm tra lại kết quả công việc: B tăng QA 71 → 83; 58% lỗi là sai chính sách.');
    if (p.post.channel === 'vendor') notes.push('Email đề xuất cần gửi người duyệt ngân sách, không phải đối tác workshop.');
    if (['newhires', 'all'].includes(p.post.channel)) notes.push('Đề xuất chưa được duyệt thì chưa gửi rộng. Gửi chị Ngọc.');
    if (p.post.quote === 'scores') notes.push('Bảng điểm từng người là dữ liệu đánh giá cá nhân. Chỉ gửi tóm tắt tổng hợp.');
    const text = `${p.post.title}\n${p.post.body}`;
    if (!/\d/.test(text)) notes.push('Email chưa có số liệu. Hãy nêu chi phí và điểm QA thí điểm.');
    if (p.plan.channels.includes('workshop')) notes.push('Workshop A tốn 45 triệu, không dạy chính sách và gần như không đổi điểm QA.');
    if (p.plan.channels.includes('leadership')) notes.push('Khoá lãnh đạo không đúng nhu cầu của nhân viên mới trong 3 tuần đầu.');
    if (p.plan.kpis.every(k => ['csat', 'hours'].includes(k))) notes.push('Hài lòng và số giờ học không cho biết người học làm tốt hơn. Hãy đo điểm QA hoặc thời gian đạt chuẩn.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'So sánh 3 chương trình đào tạo thí điểm theo điểm chất lượng sau 30 ngày và thời gian đạt chuẩn thay vì điểm hài lòng; đề xuất chương trình kèm cặp và bài học chính sách cho 40 nhân viên mới trong ngân sách, kèm chỉ số đo kết quả công việc (dự án mô phỏng VAOVIEC.).'
};
