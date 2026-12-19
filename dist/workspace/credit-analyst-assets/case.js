// MISSION_011 · Credit Analyst tại Ngân hàng An Tâm (giả lập).
// Nội dung case dùng chung cho web (/workspace/mission-engine.js) và server (lib/review-simple.js, lib/assistant-core.js).
// Ngân hàng, doanh nghiệp, số liệu và mọi người trong case đều là giả lập.
const CASE = {
  id: 'MISSION_011',
  role: 'Credit Analyst',
  roleVi: 'Chuyên viên Phân tích Tín dụng',
  company: 'Ngân hàng An Tâm',
  manager: 'Anh Tuấn · Trưởng phòng Thẩm định tín dụng',
  managerShort: 'anh Tuấn',
  deadline: '15:00 thứ Năm',
  duration: '15–20 phút',
  ui: {
    skin: 'credit',
    slug: 'credit-analyst',
    storageKey: 'vaoviec-workspace-mission-011-v1',
    caseName: 'Ngân hàng An Tâm · Thẩm định khoản vay 5 tỷ của Bao Bì Xanh Việt',
    topic: 'phân tích tín dụng',
    tabs: { brief: 'Yêu cầu từ anh Tuấn', data: 'Hồ sơ khách hàng', evp: 'Điểm rủi ro chính', post: 'Tờ trình tóm tắt', plan: 'Điều kiện & giám sát', handoff: 'Bàn giao' },
    dataLead: 'Đọc báo cáo tài chính, chi tiết công nợ, ghi chép thăm doanh nghiệp và chính sách tín dụng. Câu hỏi chính: công ty có trả được nợ không, bằng tiền từ đâu?',
    pick: { count: 3, summary: 'Điểm rủi ro', lead: 'Chọn đúng 3 điểm quan trọng nhất cho quyết định cho vay và ghi số liệu làm căn cứ cho từng điểm.', placeholder: 'Số liệu: ví dụ “Phải thu tăng từ 8,5 lên 19,6 tỷ trong khi doanh thu 9 tháng giảm…”', error: 'Chọn đúng 3 điểm và ghi số liệu tối thiểu {min} ký tự cho mỗi điểm.' },
    write: { min: 150, summary: 'Tờ trình', preview: 'email', sender: 'Bạn · Phòng Thẩm định tín dụng, Ngân hàng An Tâm', quoteSource: 'files', lead: 'Viết tờ trình tóm tắt gửi người duyệt. Ý kiến đề xuất ở câu đầu, sau đó là căn cứ và rủi ro chính.', channelLegend: 'Gửi cho', titleLabel: 'Tiêu đề tờ trình', titlePlaceholder: 'Ví dụ: Bao Bì Xanh Việt — đề xuất chưa duyệt 5 tỷ, xem xét 2 tỷ có điều kiện', bodyLabel: 'Nội dung tờ trình', bodyPlaceholder: 'Đề xuất, nguồn trả nợ, 2–3 chỉ số then chốt, rủi ro chính, điều kiện kèm theo…', quoteLabel: 'Đính kèm (không bắt buộc)', error: 'Chọn người nhận, viết tiêu đề và nội dung tối thiểu {min} ký tự.' },
    plan: { maxChannels: 3, kpiCount: 2, summaryChannels: 'Điều kiện', summaryKpis: 'Chỉ số giám sát', lead: 'Chọn 1–3 điều kiện kèm theo đề xuất và đúng 2 chỉ số để giám sát khoản vay.', channelLegend: 'Điều kiện', kpiLegend: 'Chỉ số giám sát', targetLabel: 'Ngưỡng cảnh báo (không bắt buộc)', targetPlaceholder: 'Ví dụ: số ngày thu tiền khách hàng vượt 120 ngày thì tạm dừng giải ngân', error: 'Chọn ít nhất 1 điều kiện và đúng 2 chỉ số giám sát.' }
  },
  companyIntro: [
    'Ngân hàng An Tâm là ngân hàng thương mại giả lập. Phòng Thẩm định tín dụng đánh giá hồ sơ vay do các chi nhánh gửi lên trước khi trình duyệt.',
    'Công ty TNHH Bao Bì Xanh Việt (giả lập) sản xuất bao bì nhựa, xin vay 5 tỷ đồng vốn lưu động trong 12 tháng để mua hạt nhựa cho một đơn xuất khẩu sang Nhật.',
    'Bạn là chuyên viên Phân tích tín dụng mới. Anh Tuấn cần tờ trình tóm tắt và ý kiến của bạn trước 15:00 thứ Năm.'
  ],
  roleIntro: [
    'Chuyên viên Phân tích tín dụng đánh giá khả năng trả nợ của khách hàng từ số liệu tài chính và thông tin thực tế, để ngân hàng quyết định cho vay bao nhiêu và với điều kiện gì.',
    'Công việc hằng ngày gồm đọc báo cáo tài chính, tính các chỉ số như số ngày thu tiền, nợ vay so với lợi nhuận, kiểm tra tài sản đảm bảo, đi thăm doanh nghiệp, viết tờ trình và theo dõi khoản vay sau khi giải ngân.',
    'Trong nhiệm vụ này, bạn đọc 5 nguồn hồ sơ, chọn 3 điểm rủi ro, viết tờ trình, chọn điều kiện và 2 chỉ số giám sát, rồi trả lời anh Tuấn.'
  ],
  brief: {
    from: 'Anh Tuấn',
    subject: 'Thẩm định hồ sơ vay Bao Bì Xanh Việt',
    body: [
      'Chào em,',
      'Chi nhánh Hà Đông gửi hồ sơ: Bao Bì Xanh Việt xin vay 5 tỷ vốn lưu động 12 tháng, mục đích mua hạt nhựa cho đơn xuất khẩu Nhật trị giá 3,2 triệu USD.',
      'Em giúp anh: (1) chọn 3 điểm quan trọng nhất cho quyết định, có số liệu; (2) viết tờ trình tóm tắt; (3) đề xuất điều kiện kèm theo và 2 chỉ số giám sát.',
      'Lưu ý: chi nhánh muốn duyệt trong tuần vì giám đốc công ty quen Phó giám đốc chi nhánh. Chi nhánh cũng nhấn mạnh "doanh thu năm 2024 tăng 29%, chưa từng có nợ xấu". Em đánh giá độc lập giúp anh.',
      'Cảm ơn em!'
    ]
  },
  sources: [
    {
      id: 'fin',
      title: 'Số liệu tài chính tóm tắt',
      meta: 'Tỷ đồng · năm 2023, 2024 đã kiểm toán; 9 tháng do công ty tự lập',
      head: ['Chỉ tiêu', '2023', '2024', '9T/2024', '9T/2025'],
      rows: [
        ['Doanh thu', '48,0', '62,0', '46,0', '41,0'],
        ['Lợi nhuận sau thuế', '1,9', '3,1', '2,4', '1,0'],
        ['EBITDA (lợi nhuận trước lãi vay, thuế, khấu hao)', '5,2', '7,0', '5,2', '4,1'],
        ['Phải thu khách hàng (cuối kỳ)', '8,5', '15,8', '', '19,6'],
        ['Hàng tồn kho (cuối kỳ)', '6,0', '7,2', '', '9,5'],
        ['Nợ vay ngân hàng (cuối kỳ)', '12,0', '14,0', '', '18,0'],
        ['Vốn chủ sở hữu (cuối kỳ)', '15,0', '18,0', '', '19,0']
      ]
    },
    {
      id: 'aging',
      title: 'Chi tiết phải thu khách hàng tại 30/9/2025',
      meta: 'Tỷ đồng · do công ty cung cấp',
      head: ['Khách hàng', 'Số dư', 'Trong hạn', 'Quá hạn 1–90 ngày', 'Quá hạn trên 90 ngày'],
      rows: [
        ['Công ty Thực phẩm Đại Lộc', '7,8', '1,2', '1,5', '5,1'],
        ['12 khách hàng còn lại', '11,8', '9,9', '1,5', '0,4'],
        ['Tổng', '19,6', '11,1', '3,0', '5,5']
      ]
    },
    {
      id: 'calc',
      title: 'Chỉ số đã tính sẵn',
      meta: 'Bảng tính của phòng Thẩm định · 12 tháng gần nhất = 2024 − 9T/2024 + 9T/2025',
      head: ['Chỉ số', '2023', '2024', '12 tháng gần nhất'],
      rows: [
        ['Doanh thu 12 tháng', '48,0', '62,0', '57,0'],
        ['EBITDA 12 tháng', '5,2', '7,0', '5,9'],
        ['Số ngày thu tiền khách hàng', '65 ngày', '93 ngày', '126 ngày'],
        ['Nợ vay / EBITDA', '2,3 lần', '2,0 lần', '3,1 lần'],
        ['Nợ vay / EBITDA nếu vay thêm 5 tỷ', '', '', '3,9 lần'],
        ['Nợ vay / EBITDA nếu vay thêm 2 tỷ', '', '', '3,4 lần']
      ]
    },
    {
      id: 'visit',
      title: 'Ghi chép thăm doanh nghiệp & chính sách',
      meta: 'Từ chuyên viên chi nhánh, CIC và chính sách tín dụng của ngân hàng',
      facts: [
        'Đơn xuất khẩu Nhật 3,2 triệu USD: công ty mới có thư bày tỏ ý định mua (LOI), chưa có hợp đồng ký, chưa có thư tín dụng (L/C).',
        'Tài sản đảm bảo đề xuất: nhà xưởng định giá 9 tỷ. Kiểm tra đăng ký giao dịch bảo đảm: nhà xưởng đang thế chấp tại ngân hàng khác cho khoản vay 8 tỷ.',
        'Giám đốc cho biết Đại Lộc "khó khăn tạm thời, sẽ trả trong quý 4" nhưng chưa có văn bản cam kết hay lịch trả nợ.',
        'CIC (Trung tâm Thông tin tín dụng): công ty chưa có nợ xấu; có một lần trả lãi trễ 12 ngày vào tháng 7/2025.',
        'Chính sách tín dụng: Nợ vay / EBITDA tối đa 3,5 lần. Khách hàng có phải thu quá hạn trên 90 ngày vượt 20% tổng phải thu phải có biện pháp kiểm soát dòng tiền.',
        'Chính sách: thẩm định độc lập với chi nhánh; quan hệ cá nhân không phải căn cứ tín dụng.'
      ],
      not: ['Chưa có hợp đồng xuất khẩu đã ký.', 'Chưa có báo cáo tài chính 9 tháng được kiểm toán hay soát xét.']
    },
    {
      id: 'files',
      title: 'Tệp có thể đính kèm',
      meta: 'Quy định bảo mật: thông tin khách hàng chỉ dùng nội bộ ngân hàng',
      tags: ['Được phép gửi nội bộ', 'Thông tin cá nhân / bảo mật'],
      quotes: [
        { id: 'analysis', name: 'Bảng phân tích tài chính và chỉ số tín dụng', role: 'Bảng tính nội bộ phòng Thẩm định', text: 'Số liệu tài chính, chỉ số đã tính, chi tiết công nợ và đối chiếu chính sách.', consent: true },
        { id: 'personal', name: 'CCCD và sao kê tài khoản cá nhân của giám đốc', role: 'Hồ sơ cá nhân trong bộ hồ sơ vay', text: 'Bản sao căn cước và sao kê 12 tháng của giám đốc công ty.', consent: false }
      ],
      note: 'Hồ sơ cá nhân chỉ lưu trong hệ thống hồ sơ tín dụng, không gửi kèm qua email hay cho người ngoài phòng ban liên quan.'
    }
  ],
  pillars: [
    { id: 'receivables', label: 'Tiền bị kẹt ở công nợ: số ngày thu tiền tăng từ 65 lên 126 ngày', meta: 'Phải thu tăng nhanh hơn doanh thu' },
    { id: 'concentration', label: 'Một khách hàng nợ quá hạn lớn: Đại Lộc 5,1 tỷ quá 90 ngày', meta: 'Rủi ro tập trung' },
    { id: 'leverage', label: 'Vay thêm 5 tỷ làm Nợ vay / EBITDA vượt ngưỡng 3,5 lần', meta: 'Theo chính sách tín dụng' },
    { id: 'collateral', label: 'Tài sản đảm bảo đã thế chấp ở ngân hàng khác', meta: 'Nhà xưởng 9 tỷ' },
    { id: 'growth', label: 'Doanh thu 2024 tăng 29% chứng tỏ công ty đang khoẻ', meta: 'Theo chi nhánh' },
    { id: 'export', label: 'Đơn xuất khẩu 3,2 triệu USD đảm bảo nguồn trả nợ', meta: 'Mục đích vay' },
    { id: 'cic', label: 'Chưa từng có nợ xấu nên rủi ro thấp', meta: 'Theo CIC' },
    { id: 'relation', label: 'Giám đốc quen lãnh đạo chi nhánh nên đáng tin cậy', meta: 'Quan hệ khách hàng' }
  ],
  postChannels: [
    ['tuan', 'Anh Tuấn · Trưởng phòng Thẩm định tín dụng'],
    ['branch', 'Phó giám đốc chi nhánh Hà Đông (người quen khách hàng)'],
    ['client', 'Giám đốc Công ty Bao Bì Xanh Việt (khách hàng)'],
    ['broker', 'Người môi giới giới thiệu khoản vay (bên ngoài)']
  ],
  planChannels: [
    ['reduce', 'Giảm hạn mức xuống khoảng 2 tỷ, giải ngân theo từng hợp đồng xuất khẩu đã ký'],
    ['collect', 'Yêu cầu lịch trả nợ có văn bản của Đại Lộc trước khi giải ngân'],
    ['account', 'Yêu cầu tiền bán hàng xuất khẩu về tài khoản tại Ngân hàng An Tâm'],
    ['docs', 'Bổ sung báo cáo tài chính được soát xét và tài sản đảm bảo chưa thế chấp'],
    ['approve5', 'Duyệt đủ 5 tỷ trong tuần như chi nhánh đề nghị']
  ],
  kpis: [
    ['dso', 'Số ngày thu tiền khách hàng'],
    ['leverage', 'Nợ vay / EBITDA'],
    ['overdue', 'Phải thu quá hạn trên 90 ngày'],
    ['visits', 'Số lần chi nhánh gặp khách hàng'],
    ['staff', 'Số nhân viên của công ty']
  ],
  handoff: {
    subject: 'Ý kiến thẩm định khoản vay Bao Bì Xanh Việt',
    question: 'Em đề xuất duyệt, duyệt có điều kiện hay chưa duyệt khoản vay 5 tỷ? Căn cứ chính là gì, và em trả lời chi nhánh thế nào?',
    hint: 'Nêu ý kiến, 2–3 chỉ số làm căn cứ, nguồn trả nợ, và điều kiện nếu có.'
  },
  stages: [['research', 'Đọc hồ sơ'], ['create', 'Rủi ro & tờ trình'], ['handoff', 'Điều kiện & bàn giao']],
  assistant: {
    research: {
      title: 'Đọc hồ sơ tín dụng',
      guided: [
        'Câu hỏi đầu tiên của người cho vay: công ty trả nợ bằng tiền từ đâu? Lợi nhuận trên giấy chưa phải tiền mặt nếu khách hàng chưa trả.',
        'So 9 tháng năm nay với 9 tháng năm ngoái, không so 9 tháng với cả năm.',
        'Kiểm tra từng lời hứa trong hồ sơ: đơn xuất khẩu có hợp đồng chưa? Tài sản đảm bảo có đang bị thế chấp không?'
      ],
      sample: 'Ghi chú mẫu — Doanh thu 9T giảm từ 46 xuống 41 tỷ; lãi 9T còn 1,0 tỷ. Phải thu 19,6 tỷ, số ngày thu tiền 65 → 126 ngày; Đại Lộc nợ quá hạn trên 90 ngày 5,1 tỷ. Nợ vay/EBITDA 3,1 lần, vay thêm 5 tỷ thành 3,9 (ngưỡng 3,5). Nhà xưởng đã thế chấp nơi khác. Đơn Nhật mới là LOI.',
      self: [
        'Doanh thu năm nay đang tăng hay giảm khi so cùng kỳ?',
        'Tiền của công ty đang nằm ở đâu?',
        'Lời hứa nào trong hồ sơ chưa có giấy tờ?'
      ]
    },
    evp: {
      title: 'Chọn 3 điểm rủi ro',
      guided: [
        'Điểm tốt có số liệu và gắn với khả năng trả nợ, ví dụ "Nợ vay/EBITDA 3,9 lần nếu vay thêm 5 tỷ, vượt ngưỡng 3,5".',
        'Cẩn thận với số liệu cũ đẹp: tăng 29% là năm 2024, còn 9 tháng 2025 doanh thu đang giảm.',
        '"Chưa có nợ xấu" là thông tin tốt nhưng không đo được khả năng trả khoản vay mới. Quan hệ cá nhân không phải căn cứ.'
      ],
      sample: 'Ví dụ cho điểm "Tiền bị kẹt ở công nợ" — Số liệu: phải thu tăng từ 8,5 tỷ (2023) lên 19,6 tỷ (9/2025) trong khi doanh thu 12 tháng chỉ 57 tỷ; số ngày thu tiền tăng từ 65 lên 126 ngày, nên công ty thiếu tiền mặt dù vẫn báo lãi.',
      self: [
        'Điểm này ảnh hưởng tới nguồn trả nợ thế nào?',
        'Số liệu bạn dùng là của năm nào, có còn đúng hiện tại không?',
        'Có giấy tờ nào chứng minh điều chi nhánh nói không?'
      ]
    },
    post: {
      title: 'Viết tờ trình tóm tắt',
      guided: [
        'Câu đầu là ý kiến: duyệt, duyệt có điều kiện, hay chưa duyệt.',
        'Đưa 2–3 chỉ số then chốt, nêu nguồn trả nợ và điều chưa được xác minh.',
        'Tờ trình gửi người duyệt trong phòng Thẩm định. Không gửi cho khách hàng hay môi giới, không đính kèm giấy tờ cá nhân.'
      ],
      sample: 'Tiêu đề: Bao Bì Xanh Việt — chưa đủ cơ sở duyệt 5 tỷ, đề xuất xem xét 2 tỷ có điều kiện. Nội dung: Kính gửi anh Tuấn, em đề xuất chưa duyệt 5 tỷ. (1) Doanh thu 9T/2025 giảm 11% so cùng kỳ (41 so với 46 tỷ), số ngày thu tiền tăng từ 65 lên 126 ngày; Đại Lộc nợ quá hạn trên 90 ngày 5,1 tỷ. (2) Vay thêm 5 tỷ làm Nợ vay/EBITDA lên 3,9 lần, vượt ngưỡng 3,5; với 2 tỷ là 3,4 lần. (3) Nhà xưởng đã thế chấp nơi khác, đơn Nhật mới là LOI. Có thể xem xét hạn mức 2 tỷ, giải ngân theo hợp đồng xuất khẩu đã ký và tiền hàng về tài khoản tại An Tâm. Em gửi kèm bảng phân tích.',
      self: [
        'Người duyệt đọc câu đầu có biết ý kiến của bạn không?',
        'Bạn đã nêu điều gì chưa được xác minh chưa?',
        'Tệp đính kèm có chứa giấy tờ cá nhân không?'
      ]
    },
    plan: {
      title: 'Điều kiện và giám sát',
      guided: [
        'Điều kiện tốt xử lý đúng rủi ro: giải ngân theo hợp đồng thật, kiểm soát dòng tiền về tài khoản, làm rõ khoản nợ của Đại Lộc.',
        'Duyệt nhanh vì quan hệ là bỏ qua thẩm định.',
        'Chỉ số giám sát nên đo khả năng trả nợ (số ngày thu tiền, nợ quá hạn, Nợ vay/EBITDA), không đo số lần gặp khách.'
      ],
      sample: 'Điều kiện: giảm hạn mức khoảng 2 tỷ và giải ngân theo hợp đồng đã ký; yêu cầu lịch trả nợ có văn bản của Đại Lộc; tiền bán hàng xuất khẩu về tài khoản tại An Tâm. Chỉ số: số ngày thu tiền (cảnh báo trên 120 ngày) và Nợ vay/EBITDA (không vượt 3,5).',
      self: [
        'Điều kiện nào giúp ngân hàng biết tiền thật sự về để trả nợ?',
        'Nếu duyệt đủ 5 tỷ, chỉ số nào vi phạm chính sách?',
        'Chỉ số nào báo sớm nhất công ty gặp khó?'
      ]
    },
    handoff: {
      title: 'Bàn giao cho anh Tuấn',
      guided: [
        'Trả lời rõ ý kiến và căn cứ bằng số.',
        'Trả lời hai ý của chi nhánh: "doanh thu 2024 tăng 29%" và "chưa có nợ xấu".',
        'Nêu điều kiện để ý kiến của bạn có thể thay đổi (ví dụ có hợp đồng ký, Đại Lộc trả nợ).'
      ],
      sample: 'Em đề xuất chưa duyệt 5 tỷ, có thể xem xét 2 tỷ có điều kiện. Tăng 29% là năm 2024; 9 tháng năm nay doanh thu giảm 11% và số ngày thu tiền lên 126 ngày. Chưa có nợ xấu nhưng đã trễ lãi 12 ngày tháng 7. Vay 5 tỷ thì Nợ vay/EBITDA 3,9 lần, vượt 3,5; tài sản đảm bảo đã thế chấp nơi khác. Nếu công ty có hợp đồng xuất khẩu ký kết và Đại Lộc có lịch trả nợ, em sẽ đánh giá lại.',
      self: [
        'Bạn có trả lời bằng số liệu hiện tại, không phải số năm ngoái không?',
        'Ý kiến của bạn có giữ được khi chi nhánh muốn duyệt nhanh không?',
        'Điều gì khiến bạn thay đổi đề xuất?'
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
        'Nếu là anh Tuấn, bạn có trình tờ trình này lên hội đồng được không?'
      ]
    }
  },
  report(p) {
    const notes = [];
    const has = id => p.pillars.some(x => x.id === id);
    if (has('growth')) notes.push('Tăng 29% là năm 2024. So cùng kỳ, doanh thu 9 tháng 2025 giảm 11% (41 so với 46 tỷ) và lãi chỉ còn 1,0 tỷ.');
    if (has('export')) notes.push('Đơn xuất khẩu mới là thư bày tỏ ý định (LOI), chưa có hợp đồng hay L/C, nên chưa phải nguồn trả nợ chắc chắn.');
    if (has('cic')) notes.push('Chưa có nợ xấu là tín hiệu tốt nhưng công ty đã trễ lãi 12 ngày tháng 7/2025, và lịch sử không đo được khả năng trả khoản vay mới.');
    if (has('relation')) notes.push('Quan hệ cá nhân không phải căn cứ tín dụng theo chính sách. Thẩm định phải độc lập với chi nhánh.');
    if (!has('leverage')) notes.push('Kiểm tra lại chính sách: vay thêm 5 tỷ làm Nợ vay/EBITDA lên 3,9 lần, vượt ngưỡng 3,5.');
    if (['client', 'broker', 'branch'].includes(p.post.channel)) notes.push('Tờ trình thẩm định gửi anh Tuấn, người duyệt. Không gửi cho khách hàng, môi giới hay người có quan hệ với khách.');
    if (p.post.quote === 'personal') notes.push('CCCD và sao kê cá nhân của giám đốc là thông tin bảo mật, không đính kèm tờ trình qua email.');
    const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
    if (!/\d/.test(text)) notes.push('Tờ trình chưa có số liệu. Hãy nêu 2–3 chỉ số then chốt.');
    if (p.plan.channels.includes('approve5')) notes.push('Duyệt đủ 5 tỷ trái chính sách Nợ vay/EBITDA tối đa 3,5 lần và chưa có tài sản đảm bảo thật.');
    if (p.plan.kpis.every(k => ['visits', 'staff'].includes(k))) notes.push('Hai chỉ số bạn chọn không đo khả năng trả nợ. Hãy giám sát số ngày thu tiền, nợ quá hạn hoặc Nợ vay/EBITDA.');
    return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
  },
  cvLine: 'Thẩm định hồ sơ vay vốn lưu động 5 tỷ của doanh nghiệp sản xuất: phân tích báo cáo tài chính, công nợ và tài sản đảm bảo, đối chiếu chính sách tín dụng, viết tờ trình đề xuất hạn mức kèm điều kiện giải ngân (dự án mô phỏng VAOVIEC.).'
};
