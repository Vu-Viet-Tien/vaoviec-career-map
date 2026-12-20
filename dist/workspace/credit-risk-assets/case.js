// MISSION_044 · Credit Risk Analyst (Phân tích rủi ro tín dụng) tại NOVA Finance.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Doanh nghiệp vay, báo cáo tài chính và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_044',
  role: 'Credit Risk Analyst',
  roleVi: 'Chuyên viên Phân tích rủi ro tín dụng',
  company: 'NOVA Finance',
  manager: 'Chị Mai · Trưởng phòng Thẩm định tín dụng',
  managerShort: 'chị Mai',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'riskdesk',
    slug: 'credit-risk-analyst',
    storageKey: 'vaoviec-workspace-mission-044-v1',
    caseName: 'NOVA Finance · Thẩm định khoản vay 5 tỷ của Công ty Gỗ An Phát',
    topic: 'phân tích rủi ro tín dụng',
    tabs: { brief: 'Yêu cầu từ chị Mai', data: 'Báo cáo tài chính & hồ sơ vay', evp: 'Nhận định rủi ro', post: 'Email phòng Kinh doanh', plan: 'Điều kiện & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc báo cáo tài chính 2 năm, dòng tiền, khách hàng lớn và tài sản bảo đảm của An Phát. Thẩm định tốt nhìn khả năng trả nợ bằng dòng tiền, không chỉ nhìn doanh thu hay tài sản thế chấp.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định rủi ro quan trọng nhất và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Dòng tiền trả nợ 3,6 tỷ/năm, nghĩa vụ nợ sau vay 3,3 tỷ, hệ số chỉ 1,09…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Thẩm định tín dụng, NOVA Finance', quoteSource: 'files', lead: 'Viết email gửi anh Toàn, chuyên viên quan hệ khách hàng phụ trách An Phát. Câu đầu nêu kết luận thẩm định.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: An Phát: đề xuất duyệt 3 tỷ có điều kiện, chưa đủ cho 5 tỷ', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Kết luận, lý do bằng số, điều kiện, giấy tờ cần bổ sung, hạn…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Điều kiện cấp tín dụng', summaryKpis: 'Chỉ số giám sát', lead: 'Chọn 1–3 điều kiện cấp tín dụng và đúng 2 chỉ số giám sát sau giải ngân.', channelLegend: 'Điều kiện cấp tín dụng', kpiLegend: 'Chỉ số giám sát', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: hệ số trả nợ ≥ 1,3; công nợ phải thu ≤ 90 ngày', error: 'Chọn ít nhất 1 điều kiện và đúng 2 chỉ số giám sát.' }
  },
  companyIntro: [
    'NOVA Finance là công ty tài chính giả lập, cho doanh nghiệp vừa và nhỏ vay vốn lưu động.',
    'Công ty Gỗ An Phát (giả lập) sản xuất đồ gỗ xuất khẩu, xin vay 5 tỷ trong 3 năm để mua máy và nhập gỗ.',
    'Bạn là chuyên viên thẩm định tín dụng mới. Chị Mai giao bạn đánh giá hồ sơ trước khi trình hội đồng.'
  ],
  roleIntro: [
    'Chuyên viên Phân tích rủi ro tín dụng đọc báo cáo tài chính, đánh giá dòng tiền trả nợ, rủi ro tập trung, tài sản bảo đảm, rồi đề xuất mức vay và điều kiện để bảo vệ cả bên cho vay lẫn khách hàng.',
    'Doanh thu tăng hay tài sản thế chấp lớn chưa đủ: khoản vay được trả bằng dòng tiền. Nghề này nói rõ rủi ro bằng số và đề xuất điều kiện, không chỉ nói "duyệt" hay "từ chối".',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho phòng Kinh doanh, chọn điều kiện và 2 chỉ số, rồi trả lời chị Mai.'
  ],
  brief: {
    from: 'Chị Mai',
    subject: 'Thẩm định An Phát',
    body: [
      'Chào em,',
      'Em thẩm định giúp chị hồ sơ An Phát: (1) chọn 3 nhận định rủi ro, có số; (2) viết email cho anh Toàn bên Kinh doanh; (3) chọn điều kiện cấp tín dụng và 2 chỉ số giám sát.',
      'Lưu ý: anh Toàn muốn "duyệt đủ 5 tỷ vì doanh thu tăng 35% và có nhà xưởng thế chấp". Có bạn khác thì muốn "từ chối luôn cho an toàn".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'fs',
      title: 'Báo cáo tài chính An Phát',
      meta: 'Đơn vị: tỷ đồng',
      head: ['Chỉ tiêu', 'Năm trước', 'Năm nay'],
      rows: [
        ['Doanh thu', '40', '54 (+35%)'],
        ['Lợi nhuận trước lãi, thuế, khấu hao (EBITDA)', '4,4', '4,1'],
        ['Phải thu khách hàng', '6', '15 (khoảng 100 ngày doanh thu)'],
        ['Nợ vay hiện tại', '8', '12']
      ]
    },
    {
      id: 'debt',
      title: 'Khả năng trả nợ',
      meta: 'Tính của bạn',
      facts: [
        'Dòng tiền dùng trả nợ khoảng 3,6 tỷ/năm (EBITDA trừ thuế và chi bảo trì).',
        'Nghĩa vụ trả gốc và lãi hiện tại 2,9 tỷ/năm. Vay thêm 5 tỷ trong 3 năm: thêm khoảng 2,1 tỷ/năm → tổng 5,0 tỷ, hệ số trả nợ 0,72.',
        'Vay thêm 3 tỷ: thêm khoảng 1,25 tỷ/năm → tổng 4,15 tỷ, hệ số 0,87; nếu kèm thu hồi 6 tỷ phải thu để trả bớt nợ ngắn hạn, nghĩa vụ hiện tại giảm còn khoảng 1,9 tỷ → hệ số khoảng 1,15.',
        'Chính sách NOVA Finance (giả lập): hệ số trả nợ tối thiểu 1,2 cho khoản vay trung hạn, hoặc phải có điều kiện bổ sung được hội đồng chấp thuận.'
      ]
    },
    {
      id: 'customers',
      title: 'Khách hàng và thị trường',
      meta: 'Từ hồ sơ vay',
      facts: [
        '1 nhà nhập khẩu ở Mỹ chiếm 62% doanh thu; hợp đồng gia hạn hằng năm, hết hạn tháng 6.',
        'Khoản phải thu tăng chủ yếu do khách này kéo dài thời hạn thanh toán từ 45 lên 120 ngày.',
        'Giá gỗ nguyên liệu tăng 12% trong năm; biên lợi nhuận giảm.'
      ]
    },
    {
      id: 'collateral',
      title: 'Tài sản bảo đảm',
      meta: 'Báo cáo định giá',
      facts: [
        'Nhà xưởng định giá 9 tỷ, đang thế chấp cho khoản vay 12 tỷ tại ngân hàng khác (thứ tự ưu tiên 1).',
        'Máy móc mới định mua trị giá 4 tỷ, có thể thế chấp cho NOVA Finance.',
        'Chủ doanh nghiệp đồng ý bảo lãnh cá nhân.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi Kinh doanh', 'Không gửi'],
      quotes: [
        { id: 'memo', name: 'Bảng tóm tắt thẩm định: chỉ số, rủi ro, điều kiện đề xuất', role: 'Tài liệu nội bộ cho hồ sơ', text: 'Dùng để trao đổi với khách và trình hội đồng.', consent: true },
        { id: 'cic', name: 'Báo cáo lịch sử tín dụng cá nhân và tài khoản ngân hàng của chủ doanh nghiệp', role: 'Thông tin cá nhân nhạy cảm', text: 'Chỉ dùng trong hồ sơ thẩm định.', consent: false }
      ],
      note: 'Thông tin tín dụng cá nhân chỉ lưu trong hồ sơ thẩm định, không gửi qua email.'
    }
  ],
  pillars: [
    { id: 'dscr', label: 'Dòng tiền không đủ trả nợ nếu vay đủ 5 tỷ', meta: 'Hệ số trả nợ 0,72, dưới mức 1,2' },
    { id: 'concentration', label: 'Phụ thuộc một khách hàng lớn, hợp đồng hết hạn tháng 6', meta: '62% doanh thu' },
    { id: 'receivables', label: 'Doanh thu tăng nhưng tiền bị kẹt ở khoản phải thu', meta: 'Phải thu 6 → 15 tỷ; EBITDA 4,4 → 4,1 tỷ' },
    { id: 'collateral', label: 'Nhà xưởng đã thế chấp ưu tiên 1 cho ngân hàng khác', meta: 'Định giá 9 tỷ, đang bảo đảm khoản vay 12 tỷ' },
    { id: 'growth', label: 'Duyệt đủ 5 tỷ vì doanh thu tăng 35%', meta: 'Ý kiến phòng Kinh doanh' },
    { id: 'house', label: 'Có nhà xưởng thế chấp nên an toàn', meta: 'Tài sản lớn' },
    { id: 'reject', label: 'Từ chối luôn cho an toàn', meta: 'Không rủi ro' },
    { id: 'rate', label: 'Tăng lãi suất cao để bù rủi ro rồi duyệt đủ', meta: 'Lãi cao bù rủi ro' }
  ],
  postChannels: [
    ['toan', 'Anh Toàn · Quan hệ khách hàng phụ trách An Phát, đồng gửi chị Mai'],
    ['client', 'Gửi thẳng chủ doanh nghiệp An Phát'],
    ['allsales', 'Nhóm chat toàn phòng Kinh doanh'],
    ['otherbank', 'Ngân hàng đang nhận thế chấp nhà xưởng']
  ],
  planChannels: [
    ['amount', 'Duyệt 3 tỷ cho máy móc, thế chấp chính máy móc và bảo lãnh của chủ doanh nghiệp'],
    ['covenant', 'Điều kiện: thu hồi 6 tỷ phải thu để trả bớt nợ ngắn hạn trước giải ngân; giữ hệ số trả nợ ≥ 1,2; báo cáo tài chính hằng quý'],
    ['contract', 'Bổ sung hợp đồng gia hạn với khách hàng Mỹ trước tháng 6, hoặc giải ngân đợt 2 sau khi gia hạn'],
    ['full5', 'Duyệt đủ 5 tỷ, thế chấp nhà xưởng'],
    ['highrate', 'Duyệt đủ 5 tỷ với lãi suất cao hơn 4%']
  ],
  kpis: [
    ['dscr', 'Hệ số trả nợ hằng quý'],
    ['dso', 'Số ngày thu tiền khách hàng (phải thu)'],
    ['top1', 'Tỷ trọng doanh thu từ khách hàng lớn nhất'],
    ['revenue', 'Tăng trưởng doanh thu'],
    ['visits', 'Số lần gặp khách hàng']
  ],
  event: {
    id: 'E44-toan-ep',
    at: '15:15',
    from: 'Chị Mai',
    subject: 'Anh Toàn hỏi',
    body: [
      'Em ơi, anh Toàn nhắn: "Khách cần tiền gấp tuần này. Em điều chỉnh dòng tiền lên một chút cho hệ số qua 1,2 được không, bên anh chịu trách nhiệm."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Toàn thế nào?',
    hint: 'Gợi ý: không chỉnh số liệu, giải thích vì sao, đưa phương án hợp lệ giúp khách nhanh hơn (giải ngân theo đợt, điều kiện), báo chị Mai.',
    min: 60
  },
  handoff: {
    subject: 'Ý kiến thẩm định khoản vay An Phát',
    question: 'Em đề xuất duyệt hay không, bao nhiêu, điều kiện gì? Em trả lời thế nào với ý kiến "duyệt đủ 5 tỷ" và "từ chối luôn"?',
    hint: 'Nêu hệ số trả nợ, rủi ro tập trung, phải thu, tài sản bảo đảm, mức vay và điều kiện, chỉ số giám sát.'
  },
  stages: [['research', 'Đọc hồ sơ'], ['create', 'Nhận định & email'], ['handoff', 'Điều kiện & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc hồ sơ',
      guided: [
        'Tính khả năng trả nợ: dòng tiền chia nghĩa vụ trả gốc và lãi.',
        'Xem doanh thu tăng có đi kèm tiền về không: phải thu, EBITDA.',
        'Kiểm tra rủi ro tập trung và tài sản bảo đảm thật sự còn bao nhiêu.'
      ],
      sample: 'Ghi chú mẫu — Doanh thu 40 → 54 tỷ (+35%) nhưng EBITDA 4,4 → 4,1; phải thu 6 → 15 tỷ (~100 ngày). Dòng tiền trả nợ ~3,6 tỷ/năm; nghĩa vụ hiện 2,9. Vay 5 tỷ: tổng 5,0, hệ số 0,72. Vay 3 tỷ + thu hồi 6 tỷ phải thu trả bớt nợ: hệ số ~1,15. Khách Mỹ 62%, hết hợp đồng tháng 6, kéo dài thanh toán 45 → 120 ngày. Nhà xưởng 9 tỷ đã thế chấp ưu tiên 1 khoản 12 tỷ. Máy mới 4 tỷ thế chấp được; có bảo lãnh cá nhân.',
      self: [
        'Dòng tiền có đủ trả nợ không?',
        'Doanh thu tăng có biến thành tiền không?',
        'Nếu khách lớn nhất ngừng mua thì sao?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "hệ số trả nợ 0,72 nếu vay 5 tỷ".',
        'Doanh thu tăng không trả nợ được nếu tiền kẹt ở phải thu.',
        'Nhà xưởng đã thế chấp ưu tiên 1; lãi suất cao làm khả năng trả nợ còn kém hơn.'
      ],
      sample: 'Ví dụ cho nhận định "phụ thuộc khách hàng" — Số liệu: một nhà nhập khẩu Mỹ chiếm 62% doanh thu, hợp đồng hết hạn tháng 6 và đã kéo dài thanh toán từ 45 lên 120 ngày; mất khách này thì dòng tiền không đủ trả nợ hiện tại.',
      self: [
        'Nhận định có số không?',
        'Nó ảnh hưởng tới khả năng trả nợ thế nào?',
        'Bạn có xét cả cách giảm rủi ro không?'
      ]
    },
    post: {
      title: 'Viết email phòng Kinh doanh',
      guided: [
        'Gửi anh Toàn, đồng gửi chị Mai. Câu đầu: kết luận thẩm định.',
        'Nêu lý do bằng số, điều kiện, giấy tờ cần bổ sung, hạn.',
        'Chỉ đính kèm bảng tóm tắt thẩm định. Không gửi thông tin tín dụng cá nhân.'
      ],
      sample: 'Tiêu đề: An Phát: đề xuất duyệt 3 tỷ có điều kiện, chưa đủ cho 5 tỷ. Nội dung: Chào anh Toàn, em đề xuất trình hội đồng duyệt 3 tỷ cho máy móc, chưa đủ cơ sở cho 5 tỷ. Vay 5 tỷ thì dòng tiền khoảng 3,6 tỷ/năm chỉ trả được 72% nghĩa vụ. Điều kiện: thế chấp máy mới và bảo lãnh của chủ doanh nghiệp; An Phát thu hồi 6 tỷ phải thu để trả bớt nợ ngắn hạn trước giải ngân; bổ sung hợp đồng gia hạn với khách Mỹ (62% doanh thu) trước tháng 6. Anh giúp em lấy 2 giấy tờ này trước thứ Sáu để kịp hội đồng tuần sau nhé. Em gửi kèm bảng tóm tắt thẩm định.',
      self: [
        'Anh Toàn đọc câu đầu có biết kết luận không?',
        'Có lý do bằng số không?',
        'Tệp đính kèm có thông tin cá nhân không?'
      ]
    },
    plan: {
      title: 'Điều kiện và chỉ số',
      guided: [
        'Điều kiện tốt làm giảm đúng rủi ro: mức vay phù hợp dòng tiền, tài sản bảo đảm thật, thu hồi phải thu, hợp đồng khách lớn.',
        'Duyệt đủ 5 tỷ, kể cả với lãi cao hơn, làm hệ số trả nợ còn thấp hơn.',
        'Chỉ số giám sát nên đo khả năng trả nợ và rủi ro sớm: hệ số trả nợ, số ngày thu tiền, tỷ trọng khách lớn nhất.'
      ],
      sample: 'Điều kiện: duyệt 3 tỷ, thế chấp máy + bảo lãnh; thu hồi 6 tỷ phải thu trước giải ngân, giữ hệ số ≥ 1,2, báo cáo quý; giải ngân đợt 2 sau khi gia hạn hợp đồng khách Mỹ. Chỉ số: hệ số trả nợ hằng quý (≥ 1,2) và số ngày thu tiền (≤ 90 ngày).',
      self: [
        'Mỗi điều kiện giảm rủi ro nào?',
        'Khách có thực hiện được không?',
        'Chỉ số có báo động sớm không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Mai',
      guided: [
        'Trả lời thẳng: duyệt bao nhiêu, điều kiện gì.',
        'Trả lời "duyệt đủ 5 tỷ" và "từ chối luôn" bằng số liệu.',
        'Nêu chỉ số giám sát.'
      ],
      sample: 'Em đề xuất duyệt 3 tỷ có điều kiện thay vì 5 tỷ. Vay 5 tỷ thì hệ số trả nợ 0,72, dưới mức 1,2; doanh thu tăng 35% nhưng EBITDA giảm còn 4,1 tỷ và 15 tỷ đang kẹt ở phải thu. Nhà xưởng đã thế chấp ưu tiên 1 cho khoản 12 tỷ nên không bảo đảm thêm được. Không từ chối luôn vì máy mới (4 tỷ) là tài sản bảo đảm tốt, có bảo lãnh cá nhân, và nếu thu hồi 6 tỷ phải thu thì hệ số lên khoảng 1,15, gần mức chính sách. Em cần hợp đồng gia hạn với khách Mỹ (62%) trước giải ngân đợt 2. Em giám sát hệ số trả nợ và số ngày thu tiền hằng quý.',
      self: [
        'Bạn có nêu hệ số trả nợ không?',
        'Câu trả lời cho cả hai ý kiến có số liệu không?',
        'Hội đồng có biết cần điều kiện gì để duyệt không?'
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
        'Nếu là hội đồng tín dụng, bạn có đủ thông tin để quyết định không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('growth')) notes.push('Doanh thu tăng 35% nhưng EBITDA giảm còn 4,1 tỷ và phải thu tăng lên 15 tỷ; khoản vay được trả bằng dòng tiền.');
    if (has('house')) notes.push('Nhà xưởng 9 tỷ đã thế chấp ưu tiên 1 cho khoản vay 12 tỷ tại ngân hàng khác.');
    if (has('reject')) notes.push('Có phương án giảm rủi ro: vay ít hơn, thế chấp máy mới, bảo lãnh, điều kiện thu hồi phải thu.');
    if (has('rate')) notes.push('Lãi suất cao hơn làm nghĩa vụ trả nợ tăng, hệ số trả nợ còn thấp hơn 0,72.');
    if (!has('dscr')) notes.push('Kiểm tra lại khả năng trả nợ: vay 5 tỷ thì hệ số chỉ 0,72.');
    if (p.post.channel === 'client') notes.push('Kết quả thẩm định trao đổi qua chuyên viên quan hệ khách hàng trước khi hội đồng quyết định.');
    if (p.post.channel === 'allsales') notes.push('Hồ sơ khách hàng không gửi nhóm chung.');
    if (p.post.channel === 'otherbank') notes.push('Thông tin thẩm định không gửi tổ chức khác.');
    if (p.post.quote === 'cic') notes.push('Thông tin tín dụng cá nhân chỉ lưu trong hồ sơ thẩm định.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/điều kiện/.test(text)) notes.push('Email chưa nêu điều kiện cấp tín dụng.');
    if (!/0,72|72%|hệ số|trả nợ|dòng tiền/.test(text)) notes.push('Email chưa nêu khả năng trả nợ bằng số.');
    if (p.plan.channels.includes('full5')) notes.push('Duyệt đủ 5 tỷ: hệ số trả nợ 0,72, và nhà xưởng đã thế chấp cho bên khác.');
    if (p.plan.channels.includes('highrate')) notes.push('Lãi cao hơn làm khả năng trả nợ kém hơn.');
    if (p.plan.kpis.every(k => ['revenue', 'visits'].includes(k))) notes.push('Tăng trưởng doanh thu và số lần gặp khách không báo trước rủi ro không trả được nợ.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Thẩm định khoản vay 5 tỷ của doanh nghiệp xuất khẩu: tính hệ số trả nợ (0,72), phát hiện rủi ro tập trung khách hàng 62% và tiền kẹt ở phải thu, đề xuất mức vay 3 tỷ kèm điều kiện và chỉ số giám sát (dự án mô phỏng VAOVIEC.).'
};
