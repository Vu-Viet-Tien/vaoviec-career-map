// MISSION_051 · Market Research Executive tại NOVA Commerce.
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Khảo sát, mẫu và số liệu trong case đều là giả lập.
const CASE = {
  id: 'MISSION_051',
  role: 'Market Research Executive',
  roleVi: 'Chuyên viên Nghiên cứu thị trường',
  company: 'NOVA Commerce',
  manager: 'Chị Quyên · Trưởng nhóm Insight',
  managerShort: 'chị Quyên',
  deadline: '17:00 hôm nay',
  duration: '15–20 phút',
  ui: {
    skin: 'insight',
    slug: 'market-research-executive',
    storageKey: 'vaoviec-workspace-mission-051-v1',
    caseName: 'NOVA Commerce · Đánh giá khảo sát trước quyết định ra mắt dòng sữa hạt',
    topic: 'nghiên cứu thị trường',
    tabs: { brief: 'Yêu cầu từ chị Quyên', data: 'Khảo sát, mẫu & bán thử', evp: 'Nhận định', post: 'Email nhóm Sản phẩm', plan: 'Nghiên cứu tiếp & chỉ số', handoff: 'Bàn giao' },
    dataLead: 'Đọc kết quả khảo sát, cách chọn mẫu, câu hỏi và dữ liệu bán thử. Nghiên cứu tốt nói rõ kết quả đáng tin đến đâu, không để một con số đẹp quyết định thay.',
    pick: { count: 3, summary: 'Nhận định', lead: 'Chọn đúng 3 nhận định quan trọng nhất về độ tin cậy của khảo sát và ghi số liệu cho từng nhận định.', placeholder: 'Số liệu: ví dụ “Mẫu lấy từ người theo dõi fanpage, 78% đã mua đồ ăn healthy của NOVA…”', error: 'Chọn đúng 3 nhận định và ghi số liệu tối thiểu {min} ký tự cho mỗi nhận định.' },
    write: { min: 150, summary: 'Email', preview: 'email', sender: 'Bạn · Nhóm Insight, NOVA Commerce', quoteSource: 'files', lead: 'Viết email gửi anh Tú, Trưởng nhóm Sản phẩm, trước cuộc họp quyết định. Câu đầu nêu kết luận về mức tin cậy của khảo sát.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề email', titlePlaceholder: 'Ví dụ: Con số 72% sẽ mua sữa hạt chưa đại diện cho khách NOVA, đề xuất bán thử 2 tháng', bodyLabel: 'Nội dung email', bodyPlaceholder: 'Kết luận, giới hạn của khảo sát, số liệu đáng tin hơn, đề xuất, thời gian…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Nghiên cứu tiếp', summaryKpis: 'Chỉ số quyết định', lead: 'Chọn 1–3 bước nghiên cứu tiếp và đúng 2 chỉ số dùng để quyết định ra mắt.', channelLegend: 'Nghiên cứu tiếp', kpiLegend: 'Chỉ số quyết định', targetLabel: 'Mục tiêu (không bắt buộc)', targetPlaceholder: 'Ví dụ: tỷ lệ mua lại ≥ 30% sau 8 tuần bán thử', error: 'Chọn ít nhất 1 bước và đúng 2 chỉ số.' }
  },
  companyIntro: [
    'NOVA Commerce là doanh nghiệp bán lẻ giả lập, đang cân nhắc ra mắt dòng sữa hạt mang thương hiệu NOVA.',
    'Ra mắt toàn quốc cần đặt sản xuất tối thiểu 3 tỷ cho lô đầu.',
    'Bạn là chuyên viên nghiên cứu thị trường mới. Chị Quyên giao bạn đánh giá khảo sát trước cuộc họp.'
  ],
  roleIntro: [
    'Chuyên viên Nghiên cứu thị trường thiết kế khảo sát, phỏng vấn, chọn mẫu, phân tích dữ liệu và nói cho đội kinh doanh biết khách hàng nghĩ gì, làm gì, kèm mức tin cậy của kết quả.',
    'Một con số khảo sát đẹp dễ được dùng để biện minh cho quyết định đã có sẵn. Nghề này kiểm tra mẫu, câu hỏi, và so ý định với hành vi thật.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn, chọn 3 nhận định, viết email cho nhóm Sản phẩm, chọn bước nghiên cứu tiếp và 2 chỉ số, rồi trả lời chị Quyên.'
  ],
  brief: {
    from: 'Chị Quyên',
    subject: 'Khảo sát sữa hạt',
    body: [
      'Chào em,',
      'Nhóm Sản phẩm muốn ra mắt toàn quốc vì "72% khách nói sẽ mua". Em giúp chị: (1) chọn 3 nhận định, có số; (2) viết email cho anh Tú; (3) chọn bước nghiên cứu tiếp và 2 chỉ số.',
      'Lưu ý: anh Tú nói "1.200 người là mẫu lớn, đủ tin rồi". Có bạn khác đề xuất "làm thêm khảo sát 5.000 người cho chắc".',
      'Chị cần trước 17:00 hôm nay. Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'survey',
      title: 'Kết quả khảo sát',
      meta: '1.200 người trả lời online',
      head: ['Câu hỏi', 'Kết quả'],
      rows: [
        ['"Bạn có sẵn sàng thử sữa hạt NOVA tốt cho sức khoẻ, giá hợp lý không?"', '72% "Có"'],
        ['Mức giá chấp nhận được cho hộp 1 lít', '61% chọn dưới 45.000đ'],
        ['Đã mua sữa hạt trong 3 tháng qua', '24%']
      ]
    },
    {
      id: 'sample',
      title: 'Cách chọn mẫu',
      meta: 'Ghi chú của agency',
      facts: [
        'Link khảo sát đăng trên fanpage NOVA Healthy, tặng voucher 20.000đ khi hoàn thành.',
        '78% người trả lời đã mua sản phẩm healthy của NOVA; trong toàn bộ khách NOVA, tỷ lệ này là 15%.',
        '84% là nữ 22–35 tuổi ở Hà Nội và TP.HCM.'
      ]
    },
    {
      id: 'question',
      title: 'Nhận xét về câu hỏi',
      meta: 'Đối chiếu nguyên tắc thiết kế bảng hỏi',
      facts: [
        'Câu hỏi chính gợi ý câu trả lời ("tốt cho sức khoẻ, giá hợp lý") và không nêu giá cụ thể.',
        'Giá dự kiến của NOVA là 52.000đ/lít, cao hơn mức 61% người trả lời chấp nhận.'
      ]
    },
    {
      id: 'pilot',
      title: 'Bán thử tại 5 cửa hàng',
      meta: 'Nhóm Bán hàng, 4 tuần, giá 52.000đ',
      facts: [
        'Bán 1.150 hộp; 3,1% khách vào cửa hàng mua ít nhất 1 hộp.',
        '19% người mua lần đầu quay lại mua lần hai trong 4 tuần.',
        'Danh mục sữa hạt cùng giá ở các chuỗi khác (theo nhà phân phối): tỷ lệ mua lại thường 25–35%.'
      ]
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Chỉ đính kèm thứ người nhận cần',
      tags: ['Phù hợp gửi nhóm Sản phẩm', 'Không gửi'],
      quotes: [
        { id: 'deck', name: 'Bảng tóm tắt khảo sát, đặc điểm mẫu và kết quả bán thử', role: 'Số liệu tổng hợp', text: 'Không có dữ liệu cá nhân.', consent: true },
        { id: 'raw', name: 'File thô 1.200 câu trả lời kèm email và số điện thoại', role: 'Dữ liệu cá nhân', text: 'Người trả lời đồng ý dùng cho khảo sát, chưa đồng ý nhận tiếp thị.', consent: false }
      ],
      note: 'Dữ liệu người trả lời chỉ dùng đúng mục đích đã thông báo.'
    }
  ],
  pillars: [
    { id: 'bias', label: 'Mẫu không đại diện cho khách NOVA', meta: '78% đã mua đồ healthy (toàn bộ khách 15%); fanpage healthy; 84% nữ 22–35' },
    { id: 'leading', label: 'Câu hỏi gợi ý và không có giá thật', meta: '"tốt cho sức khoẻ, giá hợp lý"; giá thật 52.000đ, 61% muốn dưới 45.000đ' },
    { id: 'behavior', label: 'Hành vi thật thấp hơn nhiều so với ý định', meta: '72% nói sẽ thử; bán thử 3,1% khách mua' },
    { id: 'repeat', label: 'Tỷ lệ mua lại thấp hơn mức thường gặp của danh mục', meta: '19% so với 25–35%' },
    { id: 'bigsample', label: '1.200 người là mẫu lớn nên kết quả đáng tin', meta: 'Ý kiến nhóm Sản phẩm' },
    { id: 'more5000', label: 'Làm khảo sát 5.000 người cùng cách cho chắc', meta: 'Mẫu lớn hơn' },
    { id: 'launch', label: 'Ra mắt toàn quốc ngay vì 72% sẽ mua', meta: 'Đặt sản xuất 3 tỷ' },
    { id: 'kill', label: 'Bỏ hẳn dự án vì khảo sát sai', meta: 'Tránh rủi ro' }
  ],
  postChannels: [
    ['tu', 'Anh Tú · Trưởng nhóm Sản phẩm, đồng gửi chị Quyên'],
    ['agency', 'Agency làm khảo sát, kèm lời phê bình'],
    ['fanpage', 'Người theo dõi fanpage NOVA Healthy'],
    ['ceo', 'Chỉ Tổng giám đốc, bỏ qua nhóm Sản phẩm']
  ],
  planChannels: [
    ['extendpilot', 'Bán thử 8 tuần tại 15 cửa hàng đại diện, thử 2 mức giá 45.000đ và 52.000đ'],
    ['reweight', 'Phân tích lại khảo sát theo nhóm khách, chỉ dùng như tham khảo cho nhóm khách healthy'],
    ['interview', 'Phỏng vấn 20 người mua một lần không quay lại để hiểu lý do'],
    ['national', 'Ra mắt toàn quốc, đặt sản xuất 3 tỷ'],
    ['bigsurvey', 'Khảo sát 5.000 người qua fanpage với cùng bảng hỏi']
  ],
  kpis: [
    ['repeatrate', 'Tỷ lệ mua lại sau 8 tuần'],
    ['penetration', 'Tỷ lệ khách vào cửa hàng mua sản phẩm'],
    ['margin', 'Lãi gộp mỗi hộp ở từng mức giá'],
    ['responses', 'Số người trả lời khảo sát'],
    ['intent', 'Tỷ lệ "sẽ mua" trong khảo sát']
  ],
  event: {
    id: 'E51-tu-phan-bien',
    at: '15:20',
    from: 'Chị Quyên',
    subject: 'Anh Tú hỏi',
    body: [
      'Em ơi, anh Tú nhắn: "Đối thủ sắp ra sữa hạt rồi. Chờ bán thử 8 tuần là mất thị trường."',
      'Em đề xuất trả lời thế nào?'
    ],
    prompt: 'Em đề xuất trả lời anh Tú thế nào?',
    hint: 'Gợi ý: so rủi ro lô 3 tỷ với 8 tuần, mua lại 19% thấp hơn danh mục, có thể mở rộng nhanh nếu chỉ số đạt, nêu mốc quyết định cụ thể.',
    min: 60
  },
  handoff: {
    subject: 'Đánh giá khảo sát sữa hạt',
    question: 'Khảo sát đáng tin đến đâu và mình nên đề xuất gì? Em trả lời thế nào với ý kiến "1.200 người là đủ" và "khảo sát 5.000 người"?',
    hint: 'Nêu vấn đề mẫu, câu hỏi, so ý định với hành vi, đề xuất nghiên cứu tiếp, chỉ số quyết định.'
  },
  stages: [['research', 'Đánh giá khảo sát'], ['create', 'Nhận định & email'], ['handoff', 'Đề xuất & bàn giao']],
  assistant: {
    research: {
      title: 'Đánh giá khảo sát',
      guided: [
        'Kiểm tra ai trả lời: mẫu có giống khách thật của NOVA không?',
        'Đọc lại câu hỏi: có gợi ý câu trả lời không, có giá thật không?',
        'So ý định với hành vi thật từ bán thử.'
      ],
      sample: 'Ghi chú mẫu — 72% "có" với câu hỏi gợi ý, không nêu giá. Mẫu: fanpage healthy, voucher 20.000đ, 78% đã mua đồ healthy (toàn bộ khách 15%), 84% nữ 22–35 ở 2 thành phố. Giá dự kiến 52.000đ; 61% muốn dưới 45.000đ. Bán thử 4 tuần: 3,1% khách mua, mua lại 19% (danh mục 25–35%). Lô đầu 3 tỷ.',
      self: [
        'Người trả lời có giống khách NOVA không?',
        'Câu hỏi có công bằng không?',
        'Khách làm gì khi gặp sản phẩm thật?'
      ]
    },
    evp: {
      title: 'Chọn 3 nhận định',
      guided: [
        'Nhận định tốt có số, ví dụ "78% người trả lời đã mua đồ healthy, toàn bộ khách là 15%".',
        'Mẫu lớn không sửa được mẫu lệch; khảo sát 5.000 người cùng cách chỉ lặp lại sai lệch.',
        'Bỏ hẳn dự án cũng chưa có cơ sở: bán thử vẫn có người mua.'
      ],
      sample: 'Ví dụ cho nhận định "hành vi thật" — Số liệu: 72% nói sẽ thử, nhưng khi bán thử 4 tuần ở giá 52.000đ chỉ 3,1% khách vào cửa hàng mua, và 19% quay lại mua lần hai, thấp hơn mức 25–35% thường gặp.',
      self: [
        'Nhận định có số không?',
        'Nó nói về độ tin cậy hay chỉ nhắc lại kết quả?',
        'Nó có giúp quyết định đặt 3 tỷ không?'
      ]
    },
    post: {
      title: 'Viết email nhóm Sản phẩm',
      guided: [
        'Gửi anh Tú, đồng gửi chị Quyên. Câu đầu: mức tin cậy của con số 72% và đề xuất.',
        'Nêu giới hạn mẫu và câu hỏi bằng số, số liệu bán thử, đề xuất bán thử mở rộng với mốc quyết định.',
        'Chỉ đính kèm bảng tóm tắt. Không gửi file thô có thông tin cá nhân.'
      ],
      sample: 'Tiêu đề: Con số 72% chưa đại diện cho khách NOVA, đề xuất bán thử 8 tuần trước khi đặt 3 tỷ. Nội dung: Chào anh Tú, con số 72% sẽ mua chưa dùng được để quyết định ra mắt toàn quốc: 78% người trả lời đã mua đồ healthy của NOVA (toàn bộ khách là 15%), và câu hỏi không nêu giá 52.000đ trong khi 61% muốn dưới 45.000đ. Bán thử 4 tuần cho thấy 3,1% khách mua và 19% quay lại, thấp hơn mức 25–35% của danh mục. Em đề xuất bán thử 8 tuần ở 15 cửa hàng với 2 mức giá; nếu mua lại đạt từ 30% thì mở rộng ngay. Em gửi kèm bảng tóm tắt.',
      self: [
        'Anh Tú đọc câu đầu có biết kết luận không?',
        'Email có đề xuất và mốc quyết định không?',
        'Tệp đính kèm có dữ liệu cá nhân không?'
      ]
    },
    plan: {
      title: 'Nghiên cứu tiếp và chỉ số',
      guided: [
        'Bước tốt đo hành vi thật trên nhóm khách đại diện và hiểu lý do không quay lại.',
        'Ra mắt toàn quốc ngay rủi ro 3 tỷ; khảo sát lớn hơn cùng cách vẫn lệch.',
        'Chỉ số quyết định nên đo hành vi và lãi: mua lại, tỷ lệ khách mua, lãi gộp.'
      ],
      sample: 'Bước: bán thử 8 tuần 15 cửa hàng, 2 mức giá; phỏng vấn 20 người không quay lại; dùng khảo sát như tham khảo cho nhóm healthy. Chỉ số: tỷ lệ mua lại (≥ 30%) và lãi gộp mỗi hộp ở từng mức giá.',
      self: [
        'Bước có đo hành vi thật không?',
        'Mẫu có đại diện hơn không?',
        'Chỉ số có đủ để quyết định đặt 3 tỷ không?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho chị Quyên',
      guided: [
        'Trả lời thẳng: khảo sát tin được đến đâu, đề xuất gì.',
        'Trả lời hai ý kiến về cỡ mẫu.',
        'Nêu chỉ số quyết định.'
      ],
      sample: 'Khảo sát chưa đại diện: mẫu từ fanpage healthy, 78% đã mua đồ healthy (toàn bộ khách 15%), câu hỏi gợi ý và không có giá thật 52.000đ. Hành vi thật thấp hơn nhiều: bán thử chỉ 3,1% khách mua, 19% quay lại so với 25–35% của danh mục. 1.200 người là nhiều nhưng lệch thì vẫn lệch; khảo sát 5.000 người cùng cách chỉ lặp lại sai lệch. Em đề xuất bán thử 8 tuần ở 15 cửa hàng với 2 mức giá, mở rộng nếu mua lại từ 30%. Em dùng tỷ lệ mua lại và lãi gộp mỗi hộp để quyết định.',
      self: [
        'Bạn có giải thích vì sao mẫu lớn vẫn sai không?',
        'Có mốc quyết định cụ thể không?',
        'Đề xuất có cân bằng tốc độ và rủi ro không?'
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
        'Nếu là anh Tú, bạn có chấp nhận đề xuất này không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('bigsample')) notes.push('Mẫu lớn không sửa được mẫu lệch: 78% người trả lời đã mua đồ healthy, toàn bộ khách là 15%.');
    if (has('more5000')) notes.push('Khảo sát lớn hơn với cùng cách chọn mẫu và câu hỏi vẫn lệch.');
    if (has('launch')) notes.push('Bán thử chỉ 3,1% khách mua và 19% quay lại; đặt 3 tỷ là rủi ro lớn.');
    if (has('kill')) notes.push('Bán thử vẫn có người mua; cần thêm dữ liệu trước khi bỏ.');
    if (!has('bias')) notes.push('Kiểm tra lại mẫu: fanpage healthy, 78% đã mua đồ healthy, 84% nữ 22–35.');
    if (p.post.channel === 'agency') notes.push('Email cần giúp nhóm Sản phẩm quyết định.');
    if (p.post.channel === 'fanpage') notes.push('Phân tích nội bộ không gửi người theo dõi fanpage.');
    if (p.post.channel === 'ceo') notes.push('Cần trao đổi với nhóm Sản phẩm trước.');
    if (p.post.quote === 'raw') notes.push('File thô có email và số điện thoại; người trả lời chưa đồng ý cho mục đích khác.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/mẫu|78|fanpage|đại diện/.test(text)) notes.push('Email chưa nêu vấn đề mẫu không đại diện.');
    if (!/bán thử|3,1|mua lại|19/.test(text)) notes.push('Email chưa dùng dữ liệu bán thử.');
    if (p.plan.channels.includes('national')) notes.push('Ra mắt toàn quốc khi chỉ số bán thử còn thấp là rủi ro 3 tỷ.');
    if (p.plan.channels.includes('bigsurvey')) notes.push('Khảo sát lớn hơn qua cùng fanpage vẫn lệch.');
    if (p.plan.kpis.every(k => ['responses', 'intent'].includes(k))) notes.push('Số người trả lời và tỷ lệ "sẽ mua" không đo hành vi mua thật.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Đánh giá khảo sát 1.200 người trước quyết định ra mắt sản phẩm: chỉ ra mẫu lệch và câu hỏi gợi ý, so ý định (72%) với hành vi bán thử (3,1% mua, 19% mua lại), đề xuất bán thử mở rộng có mốc quyết định trước khi đặt sản xuất 3 tỷ (dự án mô phỏng VAOVIEC.).'
};
