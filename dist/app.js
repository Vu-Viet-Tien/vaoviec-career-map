// hook: tình huống của bài trong tối đa 50 ký tự, hiện ở tab Chưa thử của trang Workspace.
const missions = {
  MISSION_001: {
    company: "NOVA Commerce",
    caseName: "Tuyển nhân viên CSKH ca chiều",
    hook: "Tuyển CSKH ca chiều, mời ai phỏng vấn?",
    description: "Hỗ trợ tuyển nhân viên Chăm sóc khách hàng. Đọc JD, đăng tin, sàng lọc CV và đề xuất ứng viên phỏng vấn.",
    duration: "10–15 phút",
    deliverable: "Tối đa 3 ứng viên đề xuất phỏng vấn, mỗi người kèm lý do, lịch làm đã xác nhận và một câu hỏi phỏng vấn.",
    url: "/workspace/talent-acquisition",
    // Trùng khóa lưu tiến độ trong workspace/talent-acquisition-assets/app.js.
    storageKey: "vaoviec-workspace-mission-001-v1"
  },
  MISSION_002: {
    company: "NOVA Commerce",
    caseName: "Truyền thông tuyển CSKH",
    hook: "Đăng tuyển 3 tuần chỉ có 11 hồ sơ",
    description: "Tin tuyển CSKH đăng 3 tuần chỉ có 11 hồ sơ. Đọc dữ liệu nhân viên và ứng viên, chọn 3 trụ cột EVP, viết bài đăng tuyển dụng, chọn kênh và chỉ số đo.",
    duration: "15–20 phút",
    deliverable: "3 trụ cột EVP có bằng chứng, 1 bài đăng tuyển dụng, kế hoạch kênh kèm 2 chỉ số và khuyến nghị cho trưởng nhóm.",
    url: "/workspace/employer-branding",
    // Trùng khóa lưu tiến độ trong workspace/employer-branding-assets/app.js.
    storageKey: "vaoviec-workspace-mission-002-v1"
  },
  MISSION_003: {
    company: "NOVA Commerce",
    caseName: "Quà Tết doanh nghiệp",
    hook: "8 khách tiềm năng, chọn 3 để chào quà Tết",
    description: "Mùa quà Tết doanh nghiệp: sàng lọc 8 khách hàng tiềm năng, chọn 3 lead ưu tiên, viết email tiếp cận và lên kế hoạch theo dõi để ký 2 đơn trước 20/12.",
    duration: "15–20 phút",
    deliverable: "3 lead ưu tiên kèm lý do, 1 email tiếp cận cá nhân hoá, kế hoạch theo dõi kèm 2 chỉ số và khuyến nghị cho trưởng nhóm.",
    url: "/workspace/business-development",
    // Trùng CASE.ui.storageKey trong workspace/business-development-assets/case.js.
    storageKey: "vaoviec-workspace-mission-003-v1"
  },
  MISSION_004: {
    company: "NOVA Commerce",
    caseName: "Ra mắt nồi chiên AirFry 5L",
    hook: "Cần bán 300 nồi chiên trong tháng 12",
    description: "Ra mắt nồi chiên AirFry 5L: đọc dữ liệu từ khoá và câu hỏi của khách, chọn 3 chủ đề nội dung, viết bài đăng đầu tiên và chọn kênh phân phối để bán 300 nồi trong tháng 12.",
    duration: "15–20 phút",
    deliverable: "3 chủ đề nội dung có căn cứ, 1 bài đăng đúng thông tin sản phẩm, kế hoạch kênh kèm 2 chỉ số và khuyến nghị cho trưởng nhóm.",
    url: "/workspace/content-marketing",
    // Trùng CASE.ui.storageKey trong workspace/content-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-004-v1"
  },
  MISSION_005: {
    company: "NOVA Commerce",
    caseName: "Doanh thu tuần 45 giảm 18%",
    hook: "Doanh thu tuần 45 giảm 18%, vì sao?",
    description: "Doanh thu tuần 45 giảm 18%: đọc dữ liệu theo kênh, phễu mua hàng và nhật ký hệ thống, chọn 3 phát hiện có bằng chứng, viết email báo cáo và đề xuất chỉ số theo dõi.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu chứng minh, 1 email báo cáo ngắn, các bước tiếp theo kèm 2 chỉ số theo dõi và khuyến nghị cho trưởng phòng.",
    url: "/workspace/data-analyst",
    // Trùng CASE.ui.storageKey trong workspace/data-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-005-v1"
  },
  MISSION_006: {
    company: "NOVA Commerce",
    caseName: "Chênh lệch ngân sách tháng 10",
    hook: "Tháng 10 lỗ 20 triệu thay vì lãi 350 triệu",
    description: "Tháng 10 lỗ 20 triệu thay vì lãi 350 triệu: đọc báo cáo chênh lệch và ghi chú các phòng, chọn 3 khoản quan trọng nhất, viết bản ghi nhớ và đề xuất hành động bảo vệ lợi nhuận quý IV.",
    duration: "15–20 phút",
    deliverable: "3 khoản chênh lệch kèm nguyên nhân và tính lặp lại, 1 bản ghi nhớ cho Giám đốc Tài chính, hành động đề xuất kèm 2 chỉ số và ước tính tác động.",
    url: "/workspace/fpa-analyst",
    // Trùng CASE.ui.storageKey trong workspace/fpa-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-006-v1"
  },
  MISSION_007: {
    company: "Chứng khoán An Phát",
    caseName: "Cập nhật KQKD quý 3 cổ phiếu GDV",
    hook: "Lãi quý 3 tăng 87%, có thật sự tốt?",
    description: "Cổ phiếu GDV báo lãi quý 3 tăng 87%: đọc báo cáo tài chính và thuyết minh, tách khoản lãi bất thường, so sánh định giá với ngành, viết bản tin cập nhật và đưa ra khuyến nghị có căn cứ.",
    duration: "15–20 phút",
    deliverable: "3 luận điểm có số liệu, 1 bản tin cập nhật gửi trưởng phòng duyệt, cơ sở định giá kèm 2 chỉ số theo dõi và khuyến nghị Mua / Nắm giữ / Bán.",
    url: "/workspace/equity-research",
    // Trùng CASE.ui.storageKey trong workspace/equity-research-assets/case.js.
    storageKey: "vaoviec-workspace-mission-007-v1",
    // Người rà soát chuyên môn (feedback 19/11). linkedin để trống thì ẩn liên kết.
    reviewer: {
      name: "Vũ Thị Thùy Linh, CFA",
      title: "Founder trung tâm đào tạo IDA Coaching Center",
      updated: "11/2026",
      photo: "/reviewers/vu-thi-thuy-linh.jpg?v=2",
      linkedin: "https://www.linkedin.com/in/linh-vu-thi-thuy-219110b0/"
    }
  },
  MISSION_008: {
    company: "NOVA Commerce",
    caseName: "Chọn nhà cung cấp nồi chiên cho mùa Tết",
    hook: "Cần 1.200 nồi chiên về kho trước 10/01",
    description: "Cần 1.200 nồi chiên về kho trước 10/01: so sánh 3 báo giá theo tổng chi phí, yêu cầu bắt buộc và lịch sử giao hàng, viết email đề xuất nhà cung cấp và chốt điều kiện trước khi đặt hàng.",
    duration: "15–20 phút",
    deliverable: "3 căn cứ có số liệu, 1 email đề xuất nhà cung cấp gửi trưởng phòng, việc cần làm trước khi đặt hàng kèm 2 chỉ số theo dõi.",
    url: "/workspace/procurement",
    // Trùng CASE.ui.storageKey trong workspace/procurement-assets/case.js.
    storageKey: "vaoviec-workspace-mission-008-v1"
  },
  MISSION_009: {
    company: "NOVA Commerce",
    caseName: "Phân bổ 300 triệu quảng cáo tháng 12",
    hook: "Agency muốn dồn thêm 100 triệu vào Meta",
    description: "Agency muốn dồn thêm 100 triệu vào Meta vì ROAS 4,5: đối chiếu số nền tảng tự báo với đơn thật, tìm nhóm quảng cáo đang lỗ, viết email đề xuất và chia ngân sách tháng 12.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email đề xuất phân bổ ngân sách, các điều chỉnh kèm 2 chỉ số đo hiệu quả thật.",
    url: "/workspace/performance-marketing",
    // Trùng CASE.ui.storageKey trong workspace/performance-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-009-v1",
    // Người rà soát chuyên môn (26/12).
    reviewer: {
      name: "Ngô Trọng Hiếu",
      title: "CMO tại Zenius Education",
      updated: "12/2026",
      photo: "/reviewers/ngo-trong-hieu.jpg"
    }
  },
  MISSION_010: {
    company: "NOVA Commerce",
    caseName: "Kiểm tra gian hàng trước flash sale 12/12",
    hook: "Còn vài giờ trước khi sàn khoá flash sale",
    description: "Còn vài giờ trước khi sàn khoá đăng ký flash sale: kiểm tra giá, tồn kho và trang sản phẩm của 6 SKU, tìm lỗi gây thiệt hại lớn nhất, báo cáo và sửa kịp trước 18:00.",
    duration: "15–20 phút",
    deliverable: "3 lỗi nghiêm trọng kèm số liệu, 1 tin nhắn báo cáo cho trưởng nhóm, việc sửa ưu tiên kèm 2 chỉ số theo dõi ngày sale.",
    url: "/workspace/ecommerce-operations",
    // Trùng CASE.ui.storageKey trong workspace/ecommerce-operations-assets/case.js.
    storageKey: "vaoviec-workspace-mission-010-v1"
  },
  MISSION_011: {
    company: "Ngân hàng An Tâm",
    caseName: "Thẩm định khoản vay 5 tỷ của Bao Bì Xanh Việt",
    hook: "Doanh nghiệp bao bì xin vay 5 tỷ",
    description: "Doanh nghiệp bao bì xin vay 5 tỷ vốn lưu động, chi nhánh muốn duyệt nhanh: đọc báo cáo tài chính, công nợ và tài sản đảm bảo, viết tờ trình và đề xuất hạn mức kèm điều kiện.",
    duration: "15–20 phút",
    deliverable: "3 điểm rủi ro có số liệu, 1 tờ trình tóm tắt gửi trưởng phòng, điều kiện kèm theo và 2 chỉ số giám sát khoản vay.",
    url: "/workspace/credit-analyst",
    // Trùng CASE.ui.storageKey trong workspace/credit-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-011-v1"
  },
  MISSION_012: {
    company: "NOVA Commerce",
    caseName: "Yêu cầu cho tính năng đổi trả trên app",
    hook: "Tổng đài quá tải vì khách gọi đổi trả",
    description: "Tổng đài quá tải vì khách gọi để đổi trả: đọc số liệu, quy trình và phỏng vấn, chọn yêu cầu cốt lõi, viết user story kèm tiêu chí nghiệm thu và chọn phạm vi cho 2 sprint.",
    duration: "15–20 phút",
    deliverable: "3 yêu cầu cốt lõi có căn cứ, 1 user story kèm tiêu chí nghiệm thu, phạm vi bản đầu kèm 2 chỉ số đo thành công.",
    url: "/workspace/business-analyst",
    // Trùng CASE.ui.storageKey trong workspace/business-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-012-v1"
  },
  MISSION_013: {
    company: "NOVA Commerce",
    caseName: "Kiểm tra bộ chứng từ lô hàng nhập",
    hook: "Lô máy xay sắp cập cảng Hải Phòng",
    description: "Tàu chở lô máy xay và ấm siêu tốc sắp cập Hải Phòng: đối chiếu đơn hàng, invoice, packing list, vận đơn và C/O, tìm sai lệch, đề nghị bên phát hành sửa và giữ tiến độ thông quan.",
    duration: "15–20 phút",
    deliverable: "3 sai lệch có số liệu đối chiếu, 1 email đề nghị sửa chứng từ, việc cần làm kèm 2 chỉ số theo dõi lô hàng.",
    url: "/workspace/import-export-documentation",
    // Trùng CASE.ui.storageKey trong workspace/import-export-documentation-assets/case.js.
    storageKey: "vaoviec-workspace-mission-013-v1"
  },
  MISSION_014: {
    company: "NOVA Commerce",
    caseName: "Đối chiếu kiểm kê cuối tháng",
    hook: "Kiểm kê chỉ lệch 7 cái, sửa luôn trên hệ thống?",
    description: "Kiểm kê khu A tổng chỉ lệch 7 cái, trưởng ca muốn chỉnh hệ thống theo số đếm: đối chiếu từng mã với phiếu nhập xuất, tìm nguyên nhân thật, báo cáo và xử lý trước flash sale.",
    duration: "15–20 phút",
    deliverable: "3 nguyên nhân chênh lệch có số liệu, 1 báo cáo kiểm kê gửi trưởng kho, việc xử lý kèm 2 chỉ số độ chính xác tồn kho.",
    url: "/workspace/warehouse-inventory",
    // Trùng CASE.ui.storageKey trong workspace/warehouse-inventory-assets/case.js.
    storageKey: "vaoviec-workspace-mission-014-v1"
  },
  MISSION_015: {
    company: "NOVA Commerce",
    caseName: "Xử lý hàng đợi khiếu nại sau sale 12/12",
    hook: "180 yêu cầu chờ sau sale, xử lý nhóm nào trước?",
    description: "180 ticket mở sau đợt sale và một khách dọa đánh giá 1 sao: tìm nhóm vấn đề cần ưu tiên và nguyên nhân gốc, trả lời khách đúng sự thật trong quyền hạn, đề xuất xử lý để ticket không lặp lại.",
    duration: "15–20 phút",
    deliverable: "3 vấn đề ưu tiên có số liệu, 1 email trả lời khách, việc xử lý gốc kèm 2 chỉ số chất lượng hỗ trợ.",
    url: "/workspace/customer-service",
    // Trùng CASE.ui.storageKey trong workspace/customer-service-assets/case.js.
    storageKey: "vaoviec-workspace-mission-015-v1"
  },
  MISSION_016: {
    company: "NOVA Commerce",
    caseName: "Nội dung mạng xã hội bán nồi chiên dịp Tết",
    hook: "Minigame đông người xem nhưng ít đơn",
    description: "Minigame tiếp cận cao nhưng ít đơn, khách hỏi mãi một câu chưa ai trả lời: đọc số liệu 4 tuần theo click và đơn hàng, viết bài đăng đúng sự thật, lên lịch nội dung 2 tuần trước Tết.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 bài đăng mạng xã hội, lịch nội dung kèm 2 chỉ số đo bán hàng.",
    url: "/workspace/social-media",
    // Trùng CASE.ui.storageKey trong workspace/social-media-assets/case.js.
    storageKey: "vaoviec-workspace-mission-016-v1"
  },
  MISSION_017: {
    company: "NOVA Commerce",
    caseName: "Kiểm tra bảng lương tháng 12 trước khi chi",
    hook: "Phải chi 98,4 triệu tiền lương trước 15 giờ",
    description: "Bảng lương nháp 98,4 triệu phải chuyển trước 15:00, Kinh doanh xin cộng thưởng miệng: đối chiếu từng dòng với chấm công và quy chế, sửa lỗi, trình duyệt và xử lý khoản thưởng đúng căn cứ.",
    duration: "15–20 phút",
    deliverable: "3 lỗi có số tiền chênh, 1 email trình duyệt bảng lương đã sửa, việc xử lý kèm 2 chỉ số chất lượng kỳ lương.",
    url: "/workspace/compensation-benefits",
    // Trùng CASE.ui.storageKey trong workspace/compensation-benefits-assets/case.js.
    storageKey: "vaoviec-workspace-mission-017-v1"
  },
  MISSION_018: {
    company: "NOVA Commerce",
    caseName: "Chọn nhà vận chuyển cho 1.200 đơn miền Trung",
    hook: "Bên vận chuyển rẻ nhất lại đắt nhất",
    description: "Bên rẻ nhất về cước lại đắt nhất khi tính hoàn hàng và vỡ hỏng: so 3 nhà vận chuyển, chia 1.200 đơn theo năng lực và hàng dễ vỡ, viết email xác nhận đặt xe để kịp hạn 23/12.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email xác nhận đặt xe, phương án chia đơn kèm 2 chỉ số theo dõi.",
    url: "/workspace/logistics-coordination",
    // Trùng CASE.ui.storageKey trong workspace/logistics-coordination-assets/case.js.
    storageKey: "vaoviec-workspace-mission-018-v1"
  },
  MISSION_019: {
    company: "NOVA Commerce",
    caseName: "Kiểm tra con số “doanh thu tăng 18%”",
    hook: "Dashboard báo tăng 18%, số này có đúng?",
    description: "Dashboard báo doanh thu tuần tăng 18% ngay trước họp ban giám đốc: tìm lỗi bộ lọc đơn hủy và dữ liệu nạp trùng, đối chiếu Kế toán, báo số đúng và đề xuất sửa gốc lỗi.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email báo cáo số đã kiểm tra, việc sửa kèm 2 chỉ số độ tin cậy của báo cáo.",
    url: "/workspace/bi-analyst",
    // Trùng CASE.ui.storageKey trong workspace/bi-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-019-v1",
    // Người rà soát chuyên môn (26/12).
    reviewer: {
      name: "Hiếu Nguyễn",
      title: "Business Intelligence Analyst tại BIDV",
      updated: "12/2026",
      photo: "/reviewers/hieu-nguyen.jpg",
      linkedin: "https://www.linkedin.com/in/hi%E1%BA%BFuxnguy%E1%BB%85n"
    }
  },
  MISSION_020: {
    company: "NOVA Commerce",
    caseName: "Đối chiếu tiền gửi ngân hàng trước khi khoá sổ",
    hook: "Sổ lệch sao kê 85 triệu",
    description: "Sổ lệch sao kê 85 triệu và có người gợi ý ghi cho khớp: tìm khoản chưa ghi, nhập sai và lệch thời điểm, đề xuất bút toán có chứng từ để khoá sổ đúng hạn.",
    duration: "15–20 phút",
    deliverable: "3 khoản chênh có số tiền và cách xử lý, 1 email trình duyệt bảng đối chiếu, việc xử lý kèm 2 chỉ số chất lượng khoá sổ.",
    url: "/workspace/general-accountant",
    // Trùng CASE.ui.storageKey trong workspace/general-accountant-assets/case.js.
    storageKey: "vaoviec-workspace-mission-020-v1"
  },
  MISSION_021: {
    company: "NOVA Commerce",
    caseName: "Chọn chương trình đào tạo cho 40 nhân viên CSKH mới",
    hook: "Lớp học được 4,8 điểm nhưng việc không tốt hơn",
    description: "Workshop được học viên chấm 4,8 điểm nhưng điểm chất lượng gần như không đổi: so 3 chương trình thí điểm theo kết quả công việc, chọn chương trình trong ngân sách 60 triệu và cách đo hiệu quả.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email đề xuất chương trình, thành phần chương trình kèm 2 chỉ số đo kết quả công việc.",
    url: "/workspace/learning-development",
    // Trùng CASE.ui.storageKey trong workspace/learning-development-assets/case.js.
    storageKey: "vaoviec-workspace-mission-021-v1"
  },
  MISSION_022: {
    company: "NOVA Commerce",
    caseName: "Lượt truy cập tự nhiên giảm 31% sau khi đổi web",
    hook: "Lượt vào từ tìm kiếm giảm 5.600 mỗi tuần",
    description: "Click từ tìm kiếm giảm 5.600 mỗi tuần, agency chào bán backlink: chia số liệu theo nhóm trang, tìm 3 lỗi kỹ thuật khi chuyển web, nhờ nhóm Web sửa theo thứ tự ưu tiên.",
    duration: "15–20 phút",
    deliverable: "3 nguyên nhân có số liệu, 1 email yêu cầu sửa cho nhóm Web, việc sửa kèm 2 chỉ số theo dõi phục hồi.",
    url: "/workspace/seo",
    // Trùng CASE.ui.storageKey trong workspace/seo-assets/case.js.
    storageKey: "vaoviec-workspace-mission-022-v1"
  },
  MISSION_023: {
    company: "NOVA Commerce",
    caseName: "Rà công nợ đại lý trước mùa hàng Tết",
    hook: "330 triệu nợ quá hạn, có nên giao thêm hàng?",
    description: "330 triệu nợ quá hạn và Kinh doanh muốn giao ngay đơn Tết cho khách đang vượt hạn mức: rà tuổi nợ, tìm nguyên nhân từng khoản, viết thư nhắc nợ đúng mực và đề xuất xử lý theo quy chế.",
    duration: "15–20 phút",
    deliverable: "3 khoản cần xử lý có số liệu, 1 email đối chiếu và nhắc nợ, việc xử lý kèm 2 chỉ số chất lượng công nợ.",
    url: "/workspace/accounts-receivable",
    // Trùng CASE.ui.storageKey trong workspace/accounts-receivable-assets/case.js.
    storageKey: "vaoviec-workspace-mission-023-v1"
  },
  MISSION_024: {
    company: "NOVA Commerce",
    caseName: "Có nên mở tính năng “Mua lại nhanh”?",
    hook: "Nút mới được bấm 96.000 lần, có nên mở rộng?",
    description: "Nút mới được bấm 96.000 lần và Kỹ thuật muốn mở cho tất cả: đọc thử nghiệm A/B theo doanh thu mỗi người dùng và khoảng tin cậy, phát hiện lỗi Android, đề xuất mở rộng theo từng bước.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email kết luận thử nghiệm, bước tiếp theo kèm 2 chỉ số quyết định.",
    url: "/workspace/product-analyst",
    // Trùng CASE.ui.storageKey trong workspace/product-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-024-v1"
  },
  MISSION_025: {
    company: "NOVA Commerce",
    caseName: "Đề xuất 300 phần quà Tết cho khách doanh nghiệp",
    hook: "Khách có 450 triệu, nên chào gói nào?",
    description: "Khách có ngân sách 450 triệu và đồng nghiệp khuyên chào gói đắt nhất, giảm 15% để chốt: đọc nhu cầu và khảo sát nhân viên của khách, chọn gói phù hợp, báo giá và lịch giao làm được.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email đề xuất gửi khách, phương án giao hàng và chiết khấu kèm 2 chỉ số theo dõi.",
    url: "/workspace/sales",
    // Trùng CASE.ui.storageKey trong workspace/sales-assets/case.js.
    storageKey: "vaoviec-workspace-mission-025-v1"
  },
  MISSION_026: {
    company: "NOVA Commerce",
    caseName: "Bài báo “nồi chiên NOVA bốc khói” lan trên mạng",
    hook: "Báo đăng clip nồi chiên bốc khói",
    description: "Báo đăng clip nồi chiên bốc khói và có người muốn doạ kiện, trả tiền gỡ bài: kiểm chứng clip bằng hình ảnh, tách điều sai với phản ánh thật, viết email cho phóng viên và kế hoạch minh bạch.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có bằng chứng, 1 email gửi phóng viên, hành động xử lý kèm 2 chỉ số theo dõi dư luận.",
    url: "/workspace/public-relations",
    // Trùng CASE.ui.storageKey trong workspace/public-relations-assets/case.js.
    storageKey: "vaoviec-workspace-mission-026-v1"
  },
  MISSION_027: {
    company: "NOVA Commerce",
    caseName: "Nhân viên kho nghỉ việc nhiều gấp 3 lần công ty",
    hook: "Kho nghỉ việc 18% trong một quý",
    description: "Kho nghỉ việc 18% trong quý và quản lý muốn tăng lương 10% cho tất cả: đọc phỏng vấn nghỉ việc, lịch ca, chấm công, tìm nguyên nhân thật và đề xuất giải pháp đúng chỗ.",
    duration: "15–20 phút",
    deliverable: "3 nguyên nhân có số liệu, 1 email đề xuất gửi quản lý kho, giải pháp kèm 2 chỉ số theo dõi.",
    url: "/workspace/hr-generalist",
    // Trùng CASE.ui.storageKey trong workspace/hr-generalist-assets/case.js.
    storageKey: "vaoviec-workspace-mission-027-v1",
    // Người rà soát chuyên môn (26/12).
    reviewer: {
      name: "Phạm Thị Trang",
      title: "Phòng Hành chính - Tổng hợp, Trung tâm Kỹ thuật, Cục Tần số vô tuyến điện",
      updated: "12/2026",
      photo: "/reviewers/pham-thi-trang.jpg"
    }
  },
  MISSION_028: {
    company: "NOVA Commerce",
    caseName: "Kiểm tra 6 đơn đại lý trước giờ chốt xuất kho",
    hook: "Có nên xuất hết đơn cho kịp chỉ tiêu?",
    description: "Kinh doanh muốn xuất hết cho kịp chỉ tiêu: đối chiếu từng đơn với bảng giá, PO ký, hạn mức công nợ và tồn kho, chuyển Kho đơn đủ điều kiện, nêu rõ việc cần bổ sung.",
    duration: "15–20 phút",
    deliverable: "3 vấn đề có số liệu, 1 email tình trạng đơn gửi Kinh doanh, việc xử lý kèm 2 chỉ số chất lượng xử lý đơn.",
    url: "/workspace/sales-admin",
    // Trùng CASE.ui.storageKey trong workspace/sales-admin-assets/case.js.
    storageKey: "vaoviec-workspace-mission-028-v1"
  },
  MISSION_029: {
    company: "NOVA Commerce",
    caseName: "Định vị máy hút bụi cầm tay V2 trước ngày ra mắt",
    hook: "Giám đốc muốn quảng cáo \"pin lâu nhất\"",
    description: "Giám đốc muốn quảng cáo \"pin lâu nhất, êm nhất\": đọc khảo sát 400 khách, so thông số với V1 và đối thủ, chọn thông điệp đúng và chứng minh được, viết brief cho agency.",
    duration: "15–20 phút",
    deliverable: "3 thông điệp có số liệu, 1 brief sáng tạo gửi agency, hoạt động ra mắt kèm 2 chỉ số đo.",
    url: "/workspace/product-marketing",
    // Trùng CASE.ui.storageKey trong workspace/product-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-029-v1"
  },
  MISSION_030: {
    company: "NOVA Commerce",
    caseName: "Sắp xếp ngành hàng gia dụng bếp trước Tết",
    hook: "Kho chỉ còn 15% chỗ trống",
    description: "Kho chỉ còn 15% chỗ trống và nhà cung cấp chào ưu đãi 5% nếu nhận thêm 3.000 bộ nồi bán chậm: đọc doanh thu, biên, số ngày tồn, dùng điều khoản trả hàng và dồn chỗ cho sản phẩm chủ lực.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email gửi nhà cung cấp, kế hoạch ngành hàng kèm 2 chỉ số theo dõi.",
    url: "/workspace/category-management",
    // Trùng CASE.ui.storageKey trong workspace/category-management-assets/case.js.
    storageKey: "vaoviec-workspace-mission-030-v1"
  },
  MISSION_031: {
    company: "NOVA Commerce",
    caseName: "Duyệt đợt thanh toán nhà cung cấp cuối tuần",
    hook: "Có email xin đổi số tài khoản nhận tiền",
    description: "Mua hàng giục trả hết 1.055 triệu và có email đề nghị đổi số tài khoản: đối chiếu 3 chứng từ, phát hiện hàng thiếu, hoá đơn trùng, xác minh qua kênh trong hợp đồng trước khi chuyển tiền.",
    duration: "15–20 phút",
    deliverable: "3 khoản cần xử lý có số liệu, 1 email xác minh với nhà cung cấp, việc xử lý kèm 2 chỉ số chất lượng thanh toán.",
    url: "/workspace/accounts-payable",
    // Trùng CASE.ui.storageKey trong workspace/accounts-payable-assets/case.js.
    storageKey: "vaoviec-workspace-mission-031-v1"
  },
  MISSION_032: {
    company: "NOVA Commerce",
    caseName: "Chọn người có ảnh hưởng cho chiến dịch nồi chiên dịp Tết",
    hook: "Có nên chọn tài khoản 1,2 triệu người theo dõi?",
    description: "Có người muốn chọn tài khoản 1,2 triệu người theo dõi và để họ nói \"tự mua\": so khán giả, tương tác thật, chi phí mỗi đơn của 4 ứng viên, chọn người phù hợp và gửi lời mời minh bạch.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email mời hợp tác, kế hoạch kèm 2 chỉ số đo bán hàng.",
    url: "/workspace/influencer-marketing",
    // Trùng CASE.ui.storageKey trong workspace/influencer-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-032-v1"
  },
  MISSION_033: {
    company: "NOVA Commerce",
    caseName: "Rà soát hoá đơn trước khi lập tờ khai thuế GTGT tháng 11",
    hook: "Có người muốn dời 120 đơn sang tháng sau",
    description: "Kinh doanh muốn dời 120 đơn sang tháng sau, Giám đốc muốn đưa bữa tối gia đình vào chi phí: rà hoá đơn sai thông tin, thanh toán tiền mặt, doanh thu chưa xuất hoá đơn và xử lý đúng quy trình.",
    duration: "15–20 phút",
    deliverable: "3 vấn đề có số liệu, 1 email đề nghị nhà cung cấp điều chỉnh hoá đơn, việc xử lý kèm 2 chỉ số chất lượng hồ sơ thuế.",
    url: "/workspace/tax-accounting",
    // Trùng CASE.ui.storageKey trong workspace/tax-accounting-assets/case.js.
    storageKey: "vaoviec-workspace-mission-033-v1"
  },
  MISSION_034: {
    company: "NOVA Commerce",
    caseName: "Chiến dịch kéo khách quay lại trước Tết",
    hook: "Gửi mã 30% cho cả 120.000 thành viên?",
    description: "Có người muốn gửi mã 30% cho cả 120.000 thành viên, kể cả người đã huỷ nhận tin: đọc phân khúc, tình trạng đồng ý, kết quả thử nghiệm, chọn đúng nhóm và đo phần tăng thêm thật.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email gửi khách, kế hoạch kèm 2 chỉ số đo phần tăng thêm.",
    url: "/workspace/crm-marketing",
    // Trùng CASE.ui.storageKey trong workspace/crm-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-034-v1"
  },
  MISSION_035: {
    company: "NOVA Commerce",
    caseName: "Kiểm tra dữ liệu sản phẩm trước đợt đồng bộ giá Tết",
    hook: "Có nên xoá tự động bản ghi trùng?",
    description: "Kỹ thuật muốn xoá tự động bản ghi trùng, có người muốn tắt quy tắc giá cho báo cáo đẹp: đọc kết quả kiểm tra 8.400 sản phẩm, ưu tiên lỗi theo tác động và để đúng chủ dữ liệu sửa.",
    duration: "15–20 phút",
    deliverable: "3 lỗi ưu tiên có số liệu, 1 email gửi chủ dữ liệu, việc xử lý kèm 2 chỉ số chất lượng dữ liệu.",
    url: "/workspace/data-quality",
    // Trùng CASE.ui.storageKey trong workspace/data-quality-assets/case.js.
    storageKey: "vaoviec-workspace-mission-035-v1"
  },
  MISSION_036: {
    company: "NOVA Commerce",
    caseName: "Thông báo lịch ca kho mùa Tết giữa lúc có tin đồn",
    hook: "Tin đồn \"cắt thưởng\" đang lan",
    description: "Tin đồn \"cắt thưởng, bắt tăng ca\" đang lan, có người muốn gửi một email toàn công ty là xong: đọc khảo sát kênh nhận tin, chính sách đã duyệt, chuẩn bị trưởng ca và thông báo đúng người.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 thông báo cho nhân viên kho, kênh và hoạt động kèm 2 chỉ số đo mức hiểu đúng.",
    url: "/workspace/internal-communications",
    // Trùng CASE.ui.storageKey trong workspace/internal-communications-assets/case.js.
    storageKey: "vaoviec-workspace-mission-036-v1"
  },
  MISSION_037: {
    company: "NOVA Commerce",
    caseName: "Kế hoạch cung ứng nồi chiên NC-5L cho mùa Tết",
    hook: "Đặt 15.000 máy một lần có ổn không?",
    description: "Kinh doanh muốn đặt 15.000 máy một lần, có người muốn chuyển hết sang hàng không: tính lượng thiếu, hạn đặt, chia đợt giao vừa chỗ kho và không dư hàng sau Tết.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có phép tính, 1 email đặt hàng nhà cung cấp, kế hoạch kèm 2 chỉ số theo dõi.",
    url: "/workspace/supply-planning",
    // Trùng CASE.ui.storageKey trong workspace/supply-planning-assets/case.js.
    storageKey: "vaoviec-workspace-mission-037-v1"
  },
  MISSION_038: {
    company: "NOVA Commerce",
    caseName: "Làm sạch pipeline và dự báo doanh số quý 1",
    hook: "Báo cả 18 tỷ pipeline cho Ban Giám đốc?",
    description: "Có người muốn báo cả 18 tỷ pipeline cho Ban Giám đốc: tính dự báo theo tỷ lệ chốt, phát hiện cơ hội cũ, giai đoạn sai định nghĩa và hoa hồng tính sai quy chế.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email giao việc cho đội bán hàng, việc cải thiện quy trình kèm 2 chỉ số.",
    url: "/workspace/sales-operations",
    // Trùng CASE.ui.storageKey trong workspace/sales-operations-assets/case.js.
    storageKey: "vaoviec-workspace-mission-038-v1"
  },
  MISSION_039: {
    company: "NOVA Commerce",
    caseName: "Kế hoạch nhân sự cho đội Chăm sóc khách hàng năm tới",
    hook: "Tuyển ngay 30 người vì đơn tăng 40%?",
    description: "Trưởng bộ phận muốn tuyển ngay 30 người không đào tạo vì đơn tăng 40%: đọc năng suất, nghỉ việc 42%, dự án tự tra cứu đơn, và đề xuất kế hoạch người theo giai đoạn.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email gửi trưởng bộ phận, kế hoạch nhân sự kèm 2 chỉ số theo dõi.",
    url: "/workspace/hr-business-partner",
    // Trùng CASE.ui.storageKey trong workspace/hr-business-partner-assets/case.js.
    storageKey: "vaoviec-workspace-mission-039-v1"
  },
  MISSION_040: {
    company: "NOVA Commerce",
    caseName: "Rà soát kiểm soát trong quy trình hoàn tiền cho khách",
    hook: "Kế toán trưởng duyệt tất cả phiếu hoàn?",
    description: "Có người muốn Kế toán trưởng duyệt tất cả phiếu hoàn, chủ quy trình muốn giữ nguyên: đọc 5.400 phiếu hoàn và bảng phân quyền, tìm điểm yếu và đặt kiểm soát đúng chỗ rủi ro.",
    duration: "15–20 phút",
    deliverable: "3 điểm yếu kiểm soát có số liệu, 1 email gửi chủ quy trình, kiểm soát đề xuất kèm 2 chỉ số.",
    url: "/workspace/internal-control",
    // Trùng CASE.ui.storageKey trong workspace/internal-control-assets/case.js.
    storageKey: "vaoviec-workspace-mission-040-v1"
  },
  MISSION_041: {
    company: "NOVA Commerce",
    caseName: "Đàm phán hợp đồng năm mới với chuỗi điện máy Sao Việt",
    hook: "Khách lớn nhất đòi thêm 8% chiết khấu",
    description: "Khách lớn nhất đòi thêm 8% chiết khấu, hạn thanh toán 60 ngày và phí trưng bày: tính tác động lên lợi nhuận, dùng doanh số theo cửa hàng và đề xuất nhượng bộ có điều kiện.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email đề xuất gửi khách hàng, kế hoạch hợp tác kèm 2 chỉ số.",
    url: "/workspace/key-account",
    // Trùng CASE.ui.storageKey trong workspace/key-account-assets/case.js.
    storageKey: "vaoviec-workspace-mission-041-v1"
  },
  MISSION_042: {
    company: "NOVA Commerce",
    caseName: "Đưa mô hình dự đoán đơn bị \"bom\" vào sử dụng",
    hook: "Mô hình \"chính xác 99%\" có đáng tin?",
    description: "Có người muốn dùng ngay mô hình \"chính xác 99%\", bắt trả trước và chặn COD 3 tỉnh: kiểm tra rò rỉ dữ liệu, so với mốc đơn giản, tính lợi ích ròng và đề xuất thử nghiệm.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email đề xuất thử nghiệm cho đội Vận hành, việc triển khai kèm 2 chỉ số.",
    url: "/workspace/data-scientist",
    // Trùng CASE.ui.storageKey trong workspace/data-scientist-assets/case.js.
    storageKey: "vaoviec-workspace-mission-042-v1"
  },
  MISSION_043: {
    company: "NOVA Commerce",
    caseName: "Kế hoạch thương hiệu đồ gia dụng NOVA năm tới",
    hook: "Mời ca sĩ 2 tỷ hay đổi logo?",
    description: "Giám đốc muốn mời ca sĩ 2 tỷ, có người muốn đổi logo: đọc phễu thương hiệu, liên tưởng của khách, bằng chứng sản phẩm và điểm chạm tại cửa hàng để chọn hoạt động trong 800 triệu.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email triển khai nhận diện tại cửa hàng, kế hoạch kèm 2 chỉ số sức khoẻ thương hiệu.",
    url: "/workspace/brand-marketing",
    // Trùng CASE.ui.storageKey trong workspace/brand-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-043-v1"
  },
  MISSION_044: {
    company: "NOVA Finance",
    caseName: "Thẩm định khoản vay 5 tỷ của Công ty Gỗ An Phát",
    hook: "Doanh thu tăng 35%, có nên cho vay đủ 5 tỷ?",
    description: "Kinh doanh muốn duyệt đủ 5 tỷ vì doanh thu tăng 35%, có người muốn từ chối luôn: đọc báo cáo tài chính, dòng tiền, khách hàng lớn và tài sản bảo đảm để đề xuất mức vay và điều kiện.",
    duration: "15–20 phút",
    deliverable: "3 nhận định rủi ro có số liệu, 1 email kết luận thẩm định gửi phòng Kinh doanh, điều kiện cấp tín dụng kèm 2 chỉ số giám sát.",
    url: "/workspace/credit-risk",
    // Trùng CASE.ui.storageKey trong workspace/credit-risk-assets/case.js.
    storageKey: "vaoviec-workspace-mission-044-v1"
  },
  MISSION_045: {
    company: "NOVA Software",
    caseName: "Giữ chân khách hàng chuỗi nhà thuốc Minh Tâm sắp hết hợp đồng",
    hook: "Khách 360 triệu mỗi năm đang tính rời đi",
    description: "Khách 360 triệu/năm cân nhắc chuyển phần mềm, Kinh doanh muốn giảm 30%: đọc dữ liệu sử dụng 25 nhà thuốc, yêu cầu hỗ trợ và phản hồi để tìm nguyên nhân và chứng minh giá trị.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email kế hoạch gửi khách, việc trong 60 ngày kèm 2 chỉ số.",
    url: "/workspace/customer-success",
    // Trùng CASE.ui.storageKey trong workspace/customer-success-assets/case.js.
    storageKey: "vaoviec-workspace-mission-045-v1"
  },
  MISSION_046: {
    company: "NOVA Commerce",
    caseName: "Kiểm toán quy trình mua hàng và chọn nhà cung cấp",
    hook: "Phòng Mua hàng muốn bỏ một phát hiện",
    description: "Phòng Mua hàng muốn bỏ một phát hiện, có người muốn ghi \"gian lận\" cho mạnh: đọc mẫu 60 đơn, dữ liệu nhà cung cấp và nguyên tắc kiểm toán để viết phát hiện đúng mức bằng chứng.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có bằng chứng, 1 email tóm tắt gửi Ban kiểm toán, khuyến nghị kèm 2 chỉ số theo dõi khắc phục.",
    url: "/workspace/internal-audit",
    // Trùng CASE.ui.storageKey trong workspace/internal-audit-assets/case.js.
    storageKey: "vaoviec-workspace-mission-046-v1"
  },
  MISSION_047: {
    company: "NOVA Commerce",
    caseName: "Rà soát kết quả đánh giá hiệu suất cuối năm trước khi chốt thưởng",
    hook: "Bộ phận chưa đạt mục tiêu chấm 71% Xuất sắc",
    description: "Một bộ phận chấm 71% Xuất sắc dù chưa đạt mục tiêu, bộ phận vượt mục tiêu lại mất người giỏi: đọc phân bố điểm, mục tiêu và khảo sát để hiệu chỉnh công bằng trong ngân sách.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email mời trưởng bộ phận họp hiệu chỉnh, cải tiến kèm 2 chỉ số.",
    url: "/workspace/performance-management",
    // Trùng CASE.ui.storageKey trong workspace/performance-management-assets/case.js.
    storageKey: "vaoviec-workspace-mission-047-v1"
  },
  MISSION_048: {
    company: "NOVA Commerce",
    caseName: "Tăng số người mua lần đầu trên ứng dụng NOVA",
    hook: "Cần thêm 1.000 người mua lần đầu mỗi tháng",
    description: "Cần thêm 1.000 người mua lần đầu mỗi tháng, có người muốn gấp đôi quảng cáo hoặc tặng mã 100.000đ: đọc phễu, thử nghiệm trên web và chi phí kênh để chọn cách hiệu quả.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email đề xuất thử nghiệm cho đội Sản phẩm, thử nghiệm ưu tiên kèm 2 chỉ số.",
    url: "/workspace/growth-marketing",
    // Trùng CASE.ui.storageKey trong workspace/growth-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-048-v1"
  },
  MISSION_049: {
    company: "NOVA Logistics",
    caseName: "Lô hàng xuất khẩu của khách bị rớt tàu sát ngày giao",
    hook: "Lô gốm đi Rotterdam rớt tàu",
    description: "Lô gốm đi Rotterdam rớt tàu vì lỗi chứng từ, có người muốn đổ cho hãng tàu hoặc chuyển máy bay: đọc lịch tàu, hợp đồng và chi phí để chọn phương án và báo khách.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email báo khách kèm phương án, việc cần làm kèm 2 chỉ số.",
    url: "/workspace/freight-forwarding",
    // Trùng CASE.ui.storageKey trong workspace/freight-forwarding-assets/case.js.
    storageKey: "vaoviec-workspace-mission-049-v1",
    // Người rà soát chuyên môn (26/12).
    reviewer: {
      name: "Trịnh Phú Thăng",
      title: "AFR Customer Service Specialist tại DHL Global Forwarding",
      updated: "12/2026",
      photo: "/reviewers/trinh-phu-thang.jpg",
      linkedin: "https://www.linkedin.com/in/phuthang2202"
    }
  },
  MISSION_050: {
    company: "NOVA Home",
    caseName: "Tính lại giá thành trước quyết định ngừng sản xuất dòng ghế G2",
    hook: "Báo cáo nói ghế G2 đang lỗ",
    description: "Báo cáo cho thấy ghế G2 lỗ và Ban giám đốc sắp ngừng sản xuất: kiểm tra bảng giá thành, cách chia chi phí chung theo giờ công hay giờ máy, và tính lợi nhuận mất đi nếu ngừng.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email gửi Giám đốc sản xuất, đề xuất kèm 2 chỉ số.",
    url: "/workspace/cost-accounting",
    // Trùng CASE.ui.storageKey trong workspace/cost-accounting-assets/case.js.
    storageKey: "vaoviec-workspace-mission-050-v1"
  },
  MISSION_051: {
    company: "NOVA Commerce",
    caseName: "Đánh giá khảo sát trước quyết định ra mắt dòng sữa hạt",
    hook: "72% khách nói sẽ mua, có thật không?",
    description: "Nhóm Sản phẩm muốn ra mắt toàn quốc vì \"72% khách nói sẽ mua\": kiểm tra mẫu, câu hỏi và dữ liệu bán thử để nói rõ khảo sát tin được đến đâu.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email gửi nhóm Sản phẩm, bước nghiên cứu tiếp kèm 2 chỉ số quyết định.",
    url: "/workspace/market-research",
    // Trùng CASE.ui.storageKey trong workspace/market-research-assets/case.js.
    storageKey: "vaoviec-workspace-mission-051-v1"
  },
  MISSION_052: {
    company: "NOVA Commerce",
    caseName: "Báo cáo doanh thu buổi sáng liên tục trễ và sai số",
    hook: "Báo cáo 8 giờ trễ 7 trên 20 ngày",
    description: "Báo cáo cho cuộc họp 8:00 trễ 7/20 ngày và có ngày sai 38%, có người muốn tăng gấp 4 máy chủ: đọc nhật ký chạy, sự cố và chi phí để sửa đúng nguyên nhân.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email gửi người dùng báo cáo, cải tiến kèm 2 chỉ số.",
    url: "/workspace/data-engineer",
    // Trùng CASE.ui.storageKey trong workspace/data-engineer-assets/case.js.
    storageKey: "vaoviec-workspace-mission-052-v1"
  },
  MISSION_053: {
    company: "NOVA Home",
    caseName: "Thiếu vật tư cho đơn hàng xuất khẩu 6.000 ghế",
    hook: "Đơn 6.000 ghế bắt đầu sản xuất từ 1/2",
    description: "Đơn 6.000 ghế bắt đầu sản xuất 1/2, có người muốn đặt dư 30% mọi vật tư, có người tin số hệ thống: tính thiếu từng vật tư với tồn thực tế và thời gian giao của nhà cung cấp.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email đặt hàng gửi Mua hàng, kế hoạch kèm 2 chỉ số.",
    url: "/workspace/material-planning",
    // Trùng CASE.ui.storageKey trong workspace/material-planning-assets/case.js.
    storageKey: "vaoviec-workspace-mission-053-v1"
  },
  MISSION_054: {
    company: "NOVA Commerce",
    caseName: "Dự án khai trương cửa hàng mới đang chậm 2 tuần",
    hook: "Marketing muốn giữ ngày 15/3 bằng mọi giá",
    description: "Marketing muốn giữ ngày 15/3 bằng mọi giá, có người muốn tăng ca mọi nhóm: đọc tiến độ, đường găng, biên bản họp và chi phí để tập trung vào việc đang giữ ngày khai trương.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email cập nhật cho nhóm dự án, phương án kèm 2 chỉ số.",
    url: "/workspace/project-coordination",
    // Trùng CASE.ui.storageKey trong workspace/project-coordination-assets/case.js.
    storageKey: "vaoviec-workspace-mission-054-v1"
  },
  MISSION_055: {
    company: "NOVA Commerce",
    caseName: "Kho Bình Dương: khiếu nại tăng ca và nguy cơ ngừng việc tập thể",
    hook: "Công đoàn gửi kiến nghị 95 chữ ký",
    description: "Công đoàn gửi kiến nghị 95 chữ ký, Giám đốc kho muốn tìm người cầm đầu: đối chiếu chấm công với nội quy, tính tiền trả thiếu và tìm cách giữ giao hàng mùa cao điểm.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email gửi Giám đốc kho, hành động kèm 2 chỉ số.",
    url: "/workspace/employee-relations",
    // Trùng CASE.ui.storageKey trong workspace/employee-relations-assets/case.js.
    storageKey: "vaoviec-workspace-mission-055-v1"
  },
  MISSION_056: {
    company: "NOVA Bank",
    caseName: "Cảnh báo giao dịch bất thường của một công ty thương mại",
    hook: "Chi nhánh muốn đóng cảnh báo vì khách lớn",
    description: "Chi nhánh muốn đóng cảnh báo vì khách lớn, có người muốn gọi hỏi thẳng khách: đọc giao dịch 60 ngày, hồ sơ khách và quy trình để đánh giá dấu hiệu và đề xuất đúng quy định.",
    duration: "15–20 phút",
    deliverable: "3 dấu hiệu có số liệu, 1 email đề xuất trong bộ phận Tuân thủ, việc xử lý kèm 2 chỉ số.",
    url: "/workspace/aml-compliance",
    // Trùng CASE.ui.storageKey trong workspace/aml-compliance-assets/case.js.
    storageKey: "vaoviec-workspace-mission-056-v1"
  },
  MISSION_057: {
    company: "NOVA Commerce",
    caseName: "Viết lại trang sản phẩm máy lọc không khí NOVA Air",
    hook: "\"Diệt 100% virus\" có được ghi không?",
    description: "Trang có tỷ lệ thêm giỏ thấp, Kinh doanh muốn ghi \"Diệt 100% virus, số 1 Việt Nam\": dùng câu hỏi, đánh giá của khách và kết quả kiểm định để viết nội dung đúng và thuyết phục.",
    duration: "15–20 phút",
    deliverable: "3 thông điệp có bằng chứng, 1 phần đầu trang mới, việc tiếp theo kèm 2 chỉ số.",
    url: "/workspace/copywriting",
    // Trùng CASE.ui.storageKey trong workspace/copywriting-assets/case.js.
    storageKey: "vaoviec-workspace-mission-057-v1"
  },
  MISSION_058: {
    company: "NOVA Commerce",
    caseName: "Dự báo nhu cầu nồi chiên không dầu cho Tết",
    hook: "Đặt 9.000 hay 20.000 sản phẩm?",
    description: "Kinh doanh muốn đặt 9.000 + 10%, Marketing muốn đặt 20.000: làm sạch số bán năm ngoái, tách khuyến mãi, tính khoảng sai số và phương án bổ sung trước hạn đặt hàng.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email gửi họp S&OP, kế hoạch đặt hàng kèm 2 chỉ số.",
    url: "/workspace/demand-planning",
    // Trùng CASE.ui.storageKey trong workspace/demand-planning-assets/case.js.
    storageKey: "vaoviec-workspace-mission-058-v1"
  },
  MISSION_059: {
    company: "NOVA Logistics",
    caseName: "Chào giá vận chuyển nội địa cho chuỗi mỹ phẩm Hoa Sen",
    hook: "Khách so giá với hai đối thủ",
    description: "Khách so giá với 2 đối thủ, có người muốn chào thấp hơn 15%: đọc vấn đề hàng vỡ, giao chậm của khách, chi phí của NOVA để chào giá dựa trên lợi ích thật.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email báo giá gửi khách, nội dung đề xuất kèm 2 chỉ số cam kết.",
    url: "/workspace/logistics-sales",
    // Trùng CASE.ui.storageKey trong workspace/logistics-sales-assets/case.js.
    storageKey: "vaoviec-workspace-mission-059-v1"
  },
  MISSION_060: {
    company: "NOVA Software",
    caseName: "Phân tích yêu cầu tính năng hoàn tiền tự động cho ứng dụng bán lẻ",
    hook: "Khách muốn hoàn tiền tự động trong 24 giờ",
    description: "Khách hàng muốn hoàn tiền tự động trong 24 giờ, đội lập trình muốn làm ngay, Sales đã hứa tức thì: tách luồng theo phương thức thanh toán, làm rõ mốc thời gian, chống hoàn trùng.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email chốt phạm vi với khách hàng, nội dung đặc tả kèm 2 chỉ số nghiệm thu.",
    url: "/workspace/system-analyst",
    // Trùng CASE.ui.storageKey trong workspace/system-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-060-v1"
  },
  MISSION_061: {
    company: "NOVA Commerce",
    caseName: "Đối soát bảng lương tháng 12 trước ngày chi",
    hook: "Người đã nghỉ vẫn có tên trong bảng lương",
    description: "Bảng lương nháp có người đã nghỉ vẫn được trả, người tăng lương bị thiếu; có người muốn chi trước trừ sau: đối soát, tính ảnh hưởng và sửa kịp hạn.",
    duration: "15–20 phút",
    deliverable: "3 lỗi có số liệu, 1 email gửi Kế toán trưởng, việc sửa lỗi kèm 2 chỉ số.",
    url: "/workspace/hr-operations",
    // Trùng CASE.ui.storageKey trong workspace/hr-operations-assets/case.js.
    storageKey: "vaoviec-workspace-mission-061-v1"
  },
  MISSION_062: {
    company: "NOVA Software",
    caseName: "Tổng hợp 1.240 phản hồi khách hàng để chọn ưu tiên quý",
    hook: "Nhiều yêu cầu cùng lúc, làm việc nào trước?",
    description: "Có người muốn xếp theo lượt bình chọn, Kinh doanh muốn làm hết yêu cầu khách lớn: gộp phản hồi trùng, gắn với doanh thu và gia hạn, so công sức với năng lực quý.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email gửi buổi họp ưu tiên, việc cải tiến quy trình kèm 2 chỉ số.",
    url: "/workspace/product-operations",
    // Trùng CASE.ui.storageKey trong workspace/product-operations-assets/case.js.
    storageKey: "vaoviec-workspace-mission-062-v1"
  },
  MISSION_063: {
    company: "NOVA Commerce",
    caseName: "Kiểm tra dữ liệu trước khi chạy hệ thống nhân sự mới",
    hook: "Hệ thống mới thừa 61 hồ sơ",
    description: "Hệ thống mới có 61 hồ sơ thừa, 112 người thiếu quản lý và trưởng bộ phận xem được lương cả công ty; có người muốn chạy trước sửa sau.",
    duration: "15–20 phút",
    deliverable: "3 vấn đề có số liệu, 1 email gửi Quản lý dự án, việc sửa kèm 2 chỉ số.",
    url: "/workspace/hris",
    // Trùng CASE.ui.storageKey trong workspace/hris-assets/case.js.
    storageKey: "vaoviec-workspace-mission-063-v1"
  },
  MISSION_064: {
    company: "NOVA Commerce",
    caseName: "Vì sao nhân viên nghỉ việc nhiều?",
    hook: "Vì sao 20% nhân viên nghỉ việc?",
    description: "Tỷ lệ nghỉ việc 20%, có người muốn tăng lương cả công ty và lọc ứng viên có con nhỏ: chia số liệu theo bộ phận, tìm nguyên nhân, tính chi phí.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi Giám đốc Vận hành, đề xuất kèm 2 chỉ số.",
    url: "/workspace/people-analytics",
    // Trùng CASE.ui.storageKey trong workspace/people-analytics-assets/case.js.
    storageKey: "vaoviec-workspace-mission-064-v1"
  },
  MISSION_065: {
    company: "NOVA Foods",
    caseName: "Chương trình trưng bày Tết tại tạp hoá",
    hook: "Chỉ 62% cửa hàng trưng bày đạt chuẩn",
    description: "Chỉ 62% cửa hàng trưng bày đạt chuẩn nhưng tất cả đều được trả tiền; Kinh doanh muốn nhân đôi và trả trước: đánh giá và đề xuất kế hoạch Tết.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi Giám đốc Kinh doanh, kế hoạch kèm 2 chỉ số.",
    url: "/workspace/trade-marketing",
    // Trùng CASE.ui.storageKey trong workspace/trade-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-065-v1"
  },
  MISSION_066: {
    company: "NOVA Media",
    caseName: "Phân bổ 500 triệu quảng cáo mùa khói bụi",
    hook: "Chọn KOL lớn hay giữ banner?",
    description: "Khách hàng thích KOL lớn, có người muốn giữ banner vì nhiều người thấy: so chi phí mỗi đơn, tính trần của từng kênh và đề xuất phân bổ.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi khách hàng, phân bổ kèm 2 chỉ số.",
    url: "/workspace/media-planning",
    // Trùng CASE.ui.storageKey trong workspace/media-planning-assets/case.js.
    storageKey: "vaoviec-workspace-mission-066-v1"
  },
  MISSION_067: {
    company: "NOVA Commerce",
    caseName: "Dòng tiền thiếu hụt mùa Tết",
    hook: "Số dư âm 3 tuần vì trả hàng và thưởng Tết",
    description: "Số dư âm 3 tuần vì trả hàng và thưởng Tết; có người muốn rút sổ tiết kiệm hoặc bắt nhà cung cấp chờ: đo thiếu hụt, so chi phí, chọn phương án.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi Tổng giám đốc, phương án kèm 2 chỉ số.",
    url: "/workspace/treasury",
    // Trùng CASE.ui.storageKey trong workspace/treasury-assets/case.js.
    storageKey: "vaoviec-workspace-mission-067-v1"
  },
  MISSION_068: {
    company: "NOVA Audit",
    caseName: "Kiểm toán phải thu và doanh thu cuối năm",
    hook: "5,4 tỷ doanh thu bị ghi sớm",
    description: "5,4 tỷ doanh thu ghi sớm, 9 khách không trả lời thư; khách hàng xin bỏ qua vì cần vay ngân hàng: đo trọng yếu, tìm đủ bằng chứng, giữ độc lập.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi Kế toán trưởng khách hàng, thủ tục tiếp theo kèm 2 chỉ số.",
    url: "/workspace/external-audit",
    // Trùng CASE.ui.storageKey trong workspace/external-audit-assets/case.js.
    storageKey: "vaoviec-workspace-mission-068-v1"
  },
  MISSION_069: {
    company: "NOVA Commerce",
    caseName: "Đơn giao trễ tăng gấp đôi trong tuần",
    hook: "15% đơn giao trễ, có cần thêm shipper?",
    description: "15% đơn giao trễ; Phó tổng muốn thuê thêm 20 shipper và phạt trưởng kho: chia số liệu theo kho, tìm chỗ tắc và xử lý đúng nguyên nhân.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi Trưởng nhóm IT kho, việc xử lý kèm 2 chỉ số.",
    url: "/workspace/business-operations",
    // Trùng CASE.ui.storageKey trong workspace/business-operations-assets/case.js.
    storageKey: "vaoviec-workspace-mission-069-v1"
  },
  MISSION_070: {
    company: "NOVA Software",
    caseName: "Dự án app bán hàng cho 120 cửa hàng có kịp ngày chạy?",
    hook: "Thanh toán trễ 8 ngày, app có kịp ngày chạy?",
    description: "Tích hợp thanh toán trễ 8 ngày, đào tạo chưa có lịch, thiếu người tuần kiểm thử; có người muốn báo xanh và bỏ kiểm thử: rà rủi ro, đưa phương án.",
    duration: "15–20 phút",
    deliverable: "3 rủi ro có số liệu, 1 email báo cáo nhà tài trợ dự án, phương án kèm 2 chỉ số.",
    url: "/workspace/it-project-coordinator",
    // Trùng CASE.ui.storageKey trong workspace/it-project-coordinator-assets/case.js.
    storageKey: "vaoviec-workspace-mission-070-v1"
  },
  MISSION_071: {
    company: "NOVA Commerce",
    caseName: "Ba phòng, ba con số doanh thu",
    hook: "Ba phòng báo ba con số doanh thu",
    description: "Tài chính 412 tỷ, Marketing 438 tỷ, Kinh doanh 455 tỷ; có người muốn dùng số lớn nhất hoặc mua phần mềm 2 tỷ: đối chiếu, thống nhất định nghĩa, cấp quyền đúng.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi chủ sở hữu số liệu, việc chuẩn hoá kèm 2 chỉ số.",
    url: "/workspace/data-governance",
    // Trùng CASE.ui.storageKey trong workspace/data-governance-assets/case.js.
    storageKey: "vaoviec-workspace-mission-071-v1"
  },
  MISSION_072: {
    company: "NOVA Software",
    caseName: "Khách hàng muốn 37 tuỳ chỉnh cho phân hệ mua hàng và kho",
    hook: "37 tuỳ chỉnh tốn gấp 3 ngân sách",
    description: "Khách muốn ERP giống hệt cách làm cũ, 37 tuỳ chỉnh tốn gấp 3 ngân sách; có người muốn chuyển nguyên dữ liệu cũ: phân loại, chốt phạm vi, làm sạch dữ liệu.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi khách hàng, phạm vi kèm 2 chỉ số.",
    url: "/workspace/erp-consulting",
    // Trùng CASE.ui.storageKey trong workspace/erp-consulting-assets/case.js.
    storageKey: "vaoviec-workspace-mission-072-v1"
  },
  MISSION_073: {
    company: "NOVA Commerce",
    caseName: "Kết quả khảo sát gắn kết và đề xuất team building 800 triệu",
    hook: "Gắn kết 62% nhưng cửa hàng chỉ 54%",
    description: "Gắn kết chung 62% nhưng cửa hàng chỉ 54%; Tổng giám đốc muốn team building 800 triệu, quản lý muốn xem ý kiến gốc: tìm nguyên nhân và giữ ẩn danh.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi Giám đốc Vận hành, hành động kèm 2 chỉ số.",
    url: "/workspace/employee-experience",
    // Trùng CASE.ui.storageKey trong workspace/employee-experience-assets/case.js.
    storageKey: "vaoviec-workspace-mission-073-v1"
  },
  MISSION_074: {
    company: "NOVA Commerce",
    caseName: "Phòng Kinh doanh online duyệt báo giá quá chậm",
    hook: "Báo giá qua 4 cấp duyệt, 22% khách huỷ",
    description: "Báo giá qua 4 cấp duyệt, 22% khách huỷ vì chờ; Tổng giám đốc muốn cắt 20 người, có người muốn thêm cấp: tìm nguyên nhân do cơ cấu và thiết kế lại.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi Tổng giám đốc, thiết kế lại kèm 2 chỉ số.",
    url: "/workspace/organizational-development",
    // Trùng CASE.ui.storageKey trong workspace/organizational-development-assets/case.js.
    storageKey: "vaoviec-workspace-mission-074-v1"
  },
  MISSION_075: {
    company: "NOVA Commerce",
    caseName: "Hoa hồng tiếp thị liên kết tháng 3 trước ngày trả",
    hook: "Một đối tác có 38% đơn huỷ",
    description: "1.400 đơn, 210 triệu hoa hồng; một đối tác có 38% đơn huỷ, trang mã giảm giá chen vào đơn có sẵn; có người muốn tăng 12% cho tất cả: rà soát và điều chỉnh.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi Kế toán trưởng, điều chỉnh kèm 2 chỉ số.",
    url: "/workspace/affiliate-marketing",
    // Trùng CASE.ui.storageKey trong workspace/affiliate-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-075-v1"
  },
  MISSION_076: {
    company: "NOVA Media",
    caseName: "Khách hàng sửa lần thứ 4 và xin thêm 6 video tặng kèm",
    hook: "Khách sửa lần thứ 4 và xin thêm 6 video",
    description: "Đã dùng 140% giờ công, 4/2 vòng sửa; khách xin thêm 6 video tặng kèm, có người muốn làm thêm giờ không báo khách: giữ phạm vi và quan hệ.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi khách hàng, hướng xử lý kèm 2 chỉ số.",
    url: "/workspace/agency-account",
    // Trùng CASE.ui.storageKey trong workspace/agency-account-assets/case.js.
    storageKey: "vaoviec-workspace-mission-076-v1"
  },
  MISSION_077: {
    company: "NOVA Foods",
    caseName: "Kế hoạch dùng thử sản phẩm mùa Tết 400 triệu",
    hook: "Lễ hội đông nhưng ra đơn đắt gần 10 lần",
    description: "Lễ hội đông người nhưng ra đơn đắt gần 10 lần, mùa trước có sự cố; Kinh doanh muốn nhắn tin cho 4.200 số chưa đồng ý: phân bổ lại và chuẩn bị đúng.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi đơn vị tổ chức, phân bổ kèm 2 chỉ số.",
    url: "/workspace/event-activation",
    // Trùng CASE.ui.storageKey trong workspace/event-activation-assets/case.js.
    storageKey: "vaoviec-workspace-mission-077-v1"
  },
  MISSION_078: {
    company: "NOVA Bank",
    caseName: "Khoản tiết kiệm 1,2 tỷ đáo hạn của khách hàng đã nghỉ hưu",
    hook: "Khách 62 tuổi cần tiền chữa bệnh",
    description: "Khách 62 tuổi cần tiền chữa bệnh, khẩu vị rủi ro thấp; chi nhánh thiếu chỉ tiêu bảo hiểm, có người muốn hứa lợi nhuận: tư vấn đúng nhu cầu.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi khách hàng, phương án kèm 2 chỉ số.",
    url: "/workspace/retail-banking",
    // Trùng CASE.ui.storageKey trong workspace/retail-banking-assets/case.js.
    storageKey: "vaoviec-workspace-mission-078-v1"
  },
  MISSION_079: {
    company: "NOVA Bank",
    caseName: "Doanh nghiệp gỗ xin tăng hạn mức từ 20 lên 35 tỷ",
    hook: "Khách 8 năm xin tăng hạn mức gấp",
    description: "Khách 8 năm xin tăng hạn mức gấp cho đơn xuất khẩu 60 tỷ; tài sản đảm bảo chỉ đủ 21 tỷ: tìm cấu trúc vay theo L/C và không hứa thay Hội đồng.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi khách hàng, cấu trúc đề xuất kèm 2 chỉ số.",
    url: "/workspace/corporate-rm",
    // Trùng CASE.ui.storageKey trong workspace/corporate-rm-assets/case.js.
    storageKey: "vaoviec-workspace-mission-079-v1"
  },
  MISSION_080: {
    company: "NOVA Bank",
    caseName: "Danh mục trái phiếu sát hạn mức rủi ro",
    hook: "VaR đã dùng 90% hạn mức",
    description: "VaR dùng 90% hạn mức, mô hình bị vượt 7 lần, lỗ kịch bản sốc vượt ngưỡng; có người muốn nới hạn mức và đổi cách tính cho số đẹp: báo đúng và đề xuất hành động.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi Giám đốc Khối Nguồn vốn, hành động kèm 2 chỉ số.",
    url: "/workspace/market-risk",
    // Trùng CASE.ui.storageKey trong workspace/market-risk-assets/case.js.
    storageKey: "vaoviec-workspace-mission-080-v1"
  },
  MISSION_081: {
    company: "NOVA Capital",
    caseName: "Doanh nghiệp bán lẻ \"tăng trưởng 30%\" có đáng mua?",
    hook: "Doanh thu tăng 30% nhưng cửa hàng cũ giảm",
    description: "Doanh thu tăng 30% nhưng cửa hàng cũ giảm, dòng tiền âm; có tin đồn và tin nhắn nội bộ: phân tích, định giá và tuân thủ quy định.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi Giám đốc Đầu tư, khuyến nghị kèm 2 chỉ số.",
    url: "/workspace/investment-analyst",
    // Trùng CASE.ui.storageKey trong workspace/investment-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-081-v1"
  },
  MISSION_082: {
    company: "NOVA Securities",
    caseName: "Định giá thương vụ bán 40% cổ phần Dược Bình An",
    hook: "Khách muốn được định giá 1.500 tỷ",
    description: "Khách muốn 1.500 tỷ dựa trên lợi nhuận có khoản một lần và hệ số cao nhất; mới 5/12 quỹ ký bảo mật: đưa khoảng giá có cơ sở và giữ quy trình.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu, 1 email gửi khách hàng, kế hoạch thương vụ kèm 2 chỉ số.",
    url: "/workspace/investment-banking",
    // Trùng CASE.ui.storageKey trong workspace/investment-banking-assets/case.js.
    storageKey: "vaoviec-workspace-mission-082-v1"
  },
  MISSION_083: {
    company: "Công ty TNHH Thương mại và Dịch vụ Giang Anh",
    caseName: "Rà 5 hoá đơn văn phòng phẩm trước khi phát hành",
    hook: "5 hoá đơn nháp, tờ nào được phát hành?",
    description: "5 hoá đơn nháp tổng 39,1 triệu và Kinh doanh giục xuất hết trong ngày: đối chiếu biên bản giao hàng, bảng giá, hợp đồng để biết hoá đơn nào phát hành được và số tiền đúng.",
    duration: "15–20 phút",
    deliverable: "3 điểm cần sửa có số liệu, 1 email xác nhận với khách hàng, việc xử lý kèm 2 chỉ số chất lượng hoá đơn.",
    url: "/workspace/sales-accounting",
    // Trùng CASE.ui.storageKey trong workspace/sales-accounting-assets/case.js.
    storageKey: "vaoviec-workspace-mission-083-v1"
  }
};

// Đọc tiến độ Workspace đã lưu trên trình duyệt (mỗi Workspace tự ghi updatedAt và progress khi lưu).
const readJSON = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const scoreOf = sub => {
  const r = sub?.ai?.status === "done" ? sub.ai.review : null;
  if (!r) return null;
  return {
    pass: r.criteria.filter(c => c.status === "Đạt").length,
    total: r.criteria.length,
    effort: r.effort_level ?? "",
    summary: r.overall_summary ?? "",
    priority: r.priority_action ?? "",
    criteria: r.criteria.map(c => ({ id: c.id, ok: c.status === "Đạt", title: r.criteria_titles?.[c.id] ?? c.id })),
    // Gợi ý ngắn cho thẻ Workspace: phần "Gợi ý" của tiêu chí chưa đạt đầu tiên.
    tip: r.criteria.find(c => c.status !== "Đạt")?.improvement ?? ""
  };
};
const versionOf = (sub, i, extra = {}) => ({
  id: String(sub.id ?? i), version: sub.version ?? i + 1, at: sub.at ?? sub.submittedAt ?? 0,
  score: scoreOf(sub), pending: sub.ai?.status === "pending", failed: sub.ai?.status === "error", ...extra,
  sub // bài nộp gốc: dùng để so sánh phiên bản và xem chi tiết (hub-extras.js)
});
function missionInfo(mission) {
  const state = readJSON(mission.storageKey);
  const subs = state ? [...(state.history ?? []), ...(state.submission ? [state.submission] : [])] : [];
  // Talent Acquisition cất các lượt cũ (khi bấm "Chơi lại case") ở khoá -portfolio.
  const pastRuns = (readJSON(mission.storageKey + "-portfolio") ?? []).map(run => run.versions ? run : { id: run.id, archivedAt: run.id, versions: [run] });
  const pastVersions = pastRuns.reduce((n, run) => n + run.versions.length, 0);
  const past = pastRuns.flatMap((run, r) => run.versions.map((sub, i) => versionOf(sub, i, { past: true, run: pastRuns.length - r, mode: run.mode ?? "" })));
  const started = !!(state && (state.introSeen || state.posts?.length || Object.keys(state.people ?? {}).length));
  // Đã nộp ở lượt trước rồi bấm "Chơi lại case" mà chưa làm gì ở lượt mới: vẫn là bài đã nộp, không phải nghề chưa thử.
  const status = state?.submission ? "submitted" : started ? "progress" : pastVersions ? "submitted" : "new";
  const versions = subs.map((sub, i) => versionOf(sub, i));
  const lastSubmittedAt = Math.max(0, ...versions.map(v => v.at), ...past.map(v => v.at));
  return {
    status,
    mode: state?.mode ?? "",
    updatedAt: state?.updatedAt ?? state?.submission?.at ?? state?.submission?.submittedAt ?? 0,
    progress: state?.progress ?? null,
    versions,
    pastVersions,
    past,
    everSubmitted: versions.length + pastVersions > 0,
    lastSubmittedAt,
    latest: scoreOf(state?.submission),
    interest: readJSON(mission.storageKey + "-interest")?.level ?? ""
  };
}
const missionProgress = mission => missionInfo(mission).status;

// Nút chính của nhiệm vụ theo tiến độ, dùng chung cho Chi tiết nghề và Trang chủ.
function missionActions(mission, role) {
  const url = workspacePath(mission, role);
  const status = missionProgress(mission);
  if (status === "submitted") return { status, label: "Xem kết quả", url: url + "#result", secondary: { label: "Mở lại Workspace", url } };
  if (status === "progress") return { status, label: "Tiếp tục trải nghiệm", url };
  return { status, label: "Trải nghiệm thử", url };
}

const { branches, roles } = careerData;
const industries = new Map(branches.map(branch => [branch.industry_id, branch.industry_group]));
const rolesById = new Map(roles.map(role => [role.role_id, role]));
// Danh mục 19/11: tên lĩnh vực đầy đủ hiện ở gốc cây; tab dùng nhãn ngắn để 6 lĩnh vực vừa một hàng.
const industryTabs = Object.fromEntries(Object.entries(INDUSTRY_TONES).map(([id, t]) => [id, t.label]));
// Nhãn loại nguồn: JD Việt Nam hay khung nghề (Dev_Guide: khung nghề không phải điều kiện tuyển dụng Việt Nam).
const basisNote = {
  professional_framework: "Nội dung tổng hợp từ khung nghề chuyên môn, chưa phải JD doanh nghiệp Việt Nam.",
  employer_listing: "Nội dung tổng hợp từ danh mục tuyển dụng của doanh nghiệp, chưa phải JD chi tiết."
};

const home = document.querySelector("#home");
const explore = document.querySelector("#explore");
const tabs = document.querySelector("#tabs");
const tree = document.querySelector("#tree");
const search = document.querySelector("#search");
const detail = document.querySelector("#detail");

// "Dành cho bạn" (refactor Khám phá 12/12) là lựa chọn đầu tiên trên hàng lĩnh vực: cùng mind map, dữ liệu lấy từ Career Matching.
const FOR_YOU = "YOU";
const firstIndustry = industries.keys().next().value;
let industry = null; // chọn ở lần đầu mở bản đồ: "Dành cho bạn" nếu đã có kết quả đối chiếu
const youMore = {};
// Bộ lọc "Có thể trải nghiệm" (feedback 17/11): chỉ hiện nghề đã có mô phỏng, gom theo lĩnh vực.
let playableOnly = false;
// Nâng cấp 19/11: lọc nghề đã lưu, lọc theo kỹ năng, so sánh nghề.
let savedOnly = false;
const skillInput = document.querySelector("#skill-filter");
const favRoles = () => window.vv?.fav("role");
const isSaved = role => !!favRoles()?.has(role.role_slug);
const matchesSkill = (role, q) => !normalize(q) || [...role.required_skills, ...role.common_tools].some(s => normalize(s).includes(normalize(q)));
const COMPARE_KEY = "vaoviec-compare";
const readCompare = () => { try { return JSON.parse(localStorage.getItem(COMPARE_KEY)) ?? []; } catch { return []; } };
const writeCompare = list => { try { localStorage.setItem(COMPARE_KEY, JSON.stringify(list)); } catch {} };
const isPlayable = role => role.simulation_status === "available" && !!missions[role.mission_id];
let selected = null;
let focusRole = false;

const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

const normalize = value => String(value ?? "").toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/\s+/g, " ").trim();
const careerMapPath = "#/career-map";
const rolePath = role => "#/roles/" + role.role_slug;
const workspacePath = (mission, role) => mission.url + (role ? "?from=" + encodeURIComponent(role.role_slug) : "");
const defaultMission = Object.values(missions)[0];

const words = value => normalize(value).split(/[^a-z0-9&]+/).filter(Boolean);

// Từ khóa ngắn (TA, DA, BA, C&B…) chỉ khớp nguyên từ, tránh "ta" khớp nhầm "tài", "tạo".
// Từ khóa dài khớp khi mọi từ trong câu tìm là phần đầu của một từ trong tên, tên tiếng Việt, từ khóa, nhánh hoặc lĩnh vực.
function matchesRole(role, query) {
  const queryWords = words(query);
  if (!queryWords.length) return true;
  if (queryWords.length === 1 && queryWords[0].length <= 3) {
    const short = queryWords[0];
    return role.search_aliases.some(alias => normalize(alias) === short) ||
      [role.role_name, role.role_name_vi, ...role.search_aliases].some(value => words(value).includes(short));
  }
  const haystack = [role.role_name, role.role_name_vi, role.industry_group, role.function, ...role.search_aliases].flatMap(words);
  return queryWords.every(word => haystack.some(token => token.startsWith(word)));
}

const roleChip = (role, pct) => `
            <a class="role${pct != null ? " has-pct" : ""}${role === selected ? " selected" : ""}${isPlayable(role) ? " playable" : ""}${window.mapX?.isPick(role) ? " compass-pick" : ""}${window.flows?.tierClass(role) ?? ""}" href="${escape(rolePath(role))}"
              data-role="${escape(role.role_id)}"${role === selected ? ' aria-current="true"' : ""}>
              ${escape(role.role_name)}${isSaved(role) ? '<span class="role-saved" title="Đã lưu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-3.5L7 20z"/></svg><span class="sr-only"> (đã lưu)</span></span>' : ""}${isPlayable(role) ? '<span class="role-play" title="Có thể trải nghiệm"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2.6v6.8L9.4 6Z"/></svg><span class="sr-only"> (có thể trải nghiệm)</span></span>' : ""}${pct != null ? `<span class="role-pct" title="Khớp hồ sơ"><span class="sr-only">, khớp hồ sơ </span>${pct}%</span>` : ""}
            </a>`;
function treeMarkup(industryId, matches) {
  const groups = branches.filter(branch => branch.industry_id === industryId)
    .map(branch => ({ branch, roles: matches.filter(role => role.function_id === branch.function_id) }))
    .filter(group => group.roles.length);
  return `
    <div class="tree">
      <div class="root">${escape(industries.get(industryId))}</div>
      <div class="groups">${groups.map(group => `
        <div class="group">
          <div class="branch">${escape(group.branch.function)}</div>
          <div class="roles">${group.roles.map(r => roleChip(r)).join("")}</div>
        </div>`).join("")}</div>
    </div>`;
}

function renderTree() {
  const query = search.value.trim();
  const skill = skillInput?.value.trim() ?? "";
  renderFilter();
  const extra = !!window.mapX?.active();
  document.querySelector(".map .toolbar strong").textContent = industry === FOR_YOU ? "Nghề được đề xuất cho bạn" : "Các vị trí trong ngành";
  document.querySelector(".map")?.classList.toggle("is-you", industry === FOR_YOU);
  if (industry === FOR_YOU) return renderYouTree(query, skill, extra);
  const youSlot = document.querySelector("#you-tools");
  if (youSlot) youSlot.hidden = true;
  if (!normalize(query) && !playableOnly && !savedOnly && !normalize(skill) && !extra) {
    tree.innerHTML = treeMarkup(industry, roles.filter(role => role.industry_id === industry));
    drawTreeLinks();
    return;
  }

  // Có từ khóa hoặc đang lọc: tìm trên toàn bộ danh mục, gom kết quả theo lĩnh vực.
  const matches = roles.filter(role => matchesRole(role, query) && (!playableOnly || isPlayable(role)) && (!savedOnly || isSaved(role)) && matchesSkill(role, skill) && (window.mapX?.pass(role) ?? true));
  const found = [...industries.keys()].filter(id => matches.some(role => role.industry_id === id));
  const what = [savedOnly ? "đã lưu" : "", playableOnly ? "có thể trải nghiệm" : "", normalize(skill) ? `cần kỹ năng “${escape(skill)}”` : "", extra ? escape(window.mapX.label()) : ""].filter(Boolean).join(", ");
  if (savedOnly && !roles.some(isSaved)) {
    tree.innerHTML = '<p class="vv-empty" role="status"><strong>Bạn chưa lưu nghề nào.</strong><span>Mở một nghề rồi bấm “Lưu nghề” để thêm vào danh sách này.</span><button class="text-link reset" type="button">Xem tất cả nghề</button></p>';
    drawTreeLinks();
    return;
  }
  tree.innerHTML = matches.length ? `
    <p class="search-summary" role="status">${normalize(query) ? "Tìm thấy " : ""}${matches.length} vị trí${what ? " " + what : ""} trong ${found.length} lĩnh vực.
      <button class="text-link reset" type="button">${playableOnly || savedOnly || normalize(skill) || extra ? "Bỏ bộ lọc" : "Xóa tìm kiếm"}</button></p>
    <div class="trees">${found.map(id => treeMarkup(id, matches.filter(role => role.industry_id === id))).join("")}</div>` :
    (playableOnly ? `<p class="vv-empty" role="status"><strong>Không có nghề có thể trải nghiệm nào khớp từ khoá.</strong><span>Bỏ bộ lọc để tìm trong toàn bộ ${roles.length} nghề.</span><button class="text-link reset" type="button">Xem tất cả nghề</button></p>` : '') ||
    '<p class="vv-empty" role="status"><strong>Không tìm thấy vị trí phù hợp.</strong><span>Thử từ khoá ngắn hơn, ví dụ "tuyển dụng", "data" hoặc "marketing".</span><button class="text-link reset" type="button">Xóa tìm kiếm</button></p>';
  drawTreeLinks();
}

// ---------- Dành cho bạn: mind map cá nhân hoá ----------
// Gốc "Hồ sơ của bạn" → ba nhánh Best-fit / Adjacent / Stretch → mỗi nhánh 3 nghề (tab "SỬA CV + MAP" 13/12):
// chọn theo thứ tự xếp hạng (hồ sơ + sở thích), ưu tiên nghề khác lĩnh vực/nhánh nghề đã chọn để có lựa chọn đáng cân nhắc.
const YOU_PER_TIER = 3;
function youEmpty(status) {
  const box = {
    unconfirmed: ["Bạn còn một bước nữa", "Trả lời 5 câu sở thích để VAOVIEC. hoàn tất bản đồ nghề dành cho bạn.", "#/career-matching?buoc=interest", "Tiếp tục tạo bản đồ"],
    input: ["Bạn đã nhập một phần hồ sơ", "Thông tin đã nhập vẫn được giữ. Hoàn tất hồ sơ để xem những nghề phù hợp.", "#/career-matching?buoc=info", "Tiếp tục tạo bản đồ"]
  }[status] ?? ["Nghề nghiệp nào phù hợp với bạn?", "Bạn có thể tải CV hoặc tự điền thông tin.", "#/career-matching?buoc=info", "Tạo bản đồ nghề của tôi"];
  return `<div class="you-empty" role="region" aria-labelledby="you-empty-h">
    <span class="you-empty-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c.9-3.6 3.7-5.6 7-5.6s6.1 2 7 5.6"/><path d="m18.5 3 .7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z"/></svg></span>
    <h2 id="you-empty-h">${box[0]}</h2><p>${box[1]}</p>
    <div class="you-empty-actions"><a class="primary" href="${box[2]}">${box[3]}</a></div>
    <button type="button" class="text-link you-empty-alt" data-goto-industry="${escape(firstIndustry)}">Khám phá các lĩnh vực</button>
  </div>`;
}
function youBasis(r) {
  const items = r.a.items?.length ?? 0;
  const q = r.bg.q ?? {};
  return [r.a.major ? `ngành ${escape(r.a.major)}` : "", items ? `${items} trải nghiệm` : "", r.ev.done.length ? `${r.ev.done.length} mô phỏng đã làm` : "", (q.act?.length || q.style?.length || r.bg.likes?.length || r.bg.work?.length) ? "5 câu sở thích" : ""].filter(Boolean);
}
let youBasisOpen = false;
function youMeta(r) {
  const basis = youBasis(r);
  return `<div class="you-meta"><button type="button" class="you-basis-btn" data-you-basis aria-expanded="${youBasisOpen}" aria-controls="you-basis">Đề xuất từ hồ sơ và sở thích của bạn<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg></button>
    <p id="you-basis"${youBasisOpen ? "" : " hidden"}>Căn cứ: ${basis.length ? basis.join(", ") : "hồ sơ bạn đã xác nhận"}. Cập nhật ${new Date(r.at || Date.now()).toLocaleDateString("vi-VN")}. Mỗi nhánh hiện ${YOU_PER_TIER} nghề tiêu biểu, khác hướng nhau để bạn có lựa chọn đáng cân nhắc.</p></div>`;
}
const youTools = () => `<details class="you-update"><summary>Cập nhật thông tin</summary><div role="menu"><a role="menuitem" href="#/career-matching?buoc=info">Sửa hồ sơ, CV và trải nghiệm</a><a role="menuitem" href="#/career-matching?buoc=interest">Sửa sở thích và mục tiêu</a></div></details>`;
const tierShort = { best: "Gần với hồ sơ hiện tại", adjacent: "Tận dụng năng lực chuyển đổi", stretch: "Hướng tới nếu phát triển thêm" };
function youTreeMarkup(groups) {
  return `<div class="tree tree-you">
    <div class="root">Hồ sơ của bạn</div>
    <div class="groups">${groups.map(({ t, list }) => `
      <div class="group">
        <div class="branch tier-${t}"><strong>${escape(tierLabel(t))}</strong><small>${escape(tierShort[t])}</small></div>
        <div class="roles">${list.map(x => roleChip(x.role, x.profile)).join("")}</div>
      </div>`).join("")}</div>
  </div>`;
}
// Chọn nghề tiêu biểu: theo thứ tự xếp hạng, ưu tiên nghề khác lĩnh vực và nhánh nghề với những nghề đã chọn.
function pickDiverse(list, n, used) {
  const out = [];
  for (const pass of [x => !used.ind.has(x.role.industry_id) && !used.fn.has(x.role.function_id), x => !used.fn.has(x.role.function_id), () => true])
    for (const x of list) { if (out.length >= n) break; if (!out.includes(x) && pass(x)) { out.push(x); used.ind.add(x.role.industry_id); used.fn.add(x.role.function_id); } }
  return out;
}
function renderYouTree(query, skill, extra) {
  const st = profileStatus();
  const slot = document.querySelector("#you-tools");
  if (slot) { slot.hidden = st !== "ready"; slot.innerHTML = st === "ready" ? youTools() : ""; }
  if (st !== "ready") { tree.innerHTML = youEmpty(st); return; }
  const r = window.flows.forYou();
  const recs = r.list.filter(x => x.tier);
  const filtering = !!(normalize(query) || playableOnly || savedOnly || normalize(skill) || extra);
  const keep = x => matchesRole(x.role, query) && (!playableOnly || isPlayable(x.role)) && (!savedOnly || isSaved(x.role)) && matchesSkill(x.role, skill) && (window.mapX?.pass(x.role) ?? true);
  const shown = recs.filter(keep);
  const used = { ind: new Set(), fn: new Set() };
  const groups = window.flows.TIERS.map(([t]) => {
    const all = shown.filter(x => x.tier === t);
    return { t, all: all.length, list: filtering ? all : pickDiverse(all, YOU_PER_TIER, used) };
  }).filter(g => g.all);
  // Tìm thấy nghề ngoài danh sách đề xuất: cho chuyển sang lĩnh vực tương ứng.
  const outside = normalize(query) ? roles.filter(role => matchesRole(role, query) && !recs.some(x => x.role === role)) : [];
  const outInds = [...new Set(outside.map(role => role.industry_id))];
  const outNote = outside.length ? `<p class="you-outside">${outside.length} nghề khác khớp “${escape(query)}” nằm ngoài danh sách đề xuất: ${outInds.map(id => `<button type="button" class="text-link" data-goto-industry="${escape(id)}">${escape(industryTabs[id])}</button>`).join(" · ")}</p>` : "";
  const what = [savedOnly ? "đã lưu" : "", playableOnly ? "có thể trải nghiệm" : "", normalize(skill) ? `cần kỹ năng “${escape(skill)}”` : "", extra ? escape(window.mapX.label()) : ""].filter(Boolean).join(", ");
  const summary = filtering ? `<p class="search-summary" role="status">${shown.length} nghề được đề xuất${normalize(query) ? ` khớp “${escape(query)}”` : ""}${what ? " " + what : ""}. <button class="text-link reset" type="button">${normalize(query) && !what ? "Xóa tìm kiếm" : "Bỏ bộ lọc"}</button></p>` : "";
  const body = !recs.length
    ? `<p class="vv-empty" role="status"><strong>Chưa có nghề nào đủ điều kiện để đề xuất.</strong><span>Bổ sung trải nghiệm vào hồ sơ hoặc làm một mô phỏng để có thêm minh chứng.</span><a class="text-link" href="#/career-matching?buoc=info">Bổ sung trải nghiệm</a></p>`
    : groups.length ? youTreeMarkup(groups) : '<p class="vv-empty" role="status"><strong>Không có nghề được đề xuất nào khớp bộ lọc.</strong><button class="text-link reset" type="button">Bỏ bộ lọc</button></p>';
  const more = `<p class="you-more"><button type="button" class="text-link" data-goto-industry="${escape(firstIndustry)}">Khám phá thêm nghề →</button></p>`;
  tree.innerHTML = youMeta(r) + summary + outNote + body + more + (window.flows.shareToggle?.(true) ?? "") + (window.flows.rulesHtml?.().replace("<details class=\"cm-rules\" open>", "<details class=\"cm-rules you-rules\">") ?? "");
  drawTreeLinks();
}

// Đường nối cây nghề (feedback 14/11): đo vị trí thật của từng ô rồi vẽ đường cong SVG đồng nhất,
// thay cho nét CSS cũ (bị thừa nét và không đều giữa các cấp).
function curvePath(x1, y1, x2, y2) {
  const mx = x1 + (x2 - x1) / 2;
  return `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
}
function drawTreeLinks() {
  for (const treeEl of tree.querySelectorAll(".tree")) {
    treeEl.querySelector(":scope > .tree-links")?.remove();
    const box = treeEl.getBoundingClientRect();
    if (!box.width) continue;
    const at = (el, side) => {
      const r = el.getBoundingClientRect();
      return { x: (side === "right" ? r.right : side === "left" ? r.left : r.left + r.width / 2) - box.left, y: r.top + r.height / 2 - box.top, top: r.top - box.top, bottom: r.bottom - box.top, left: r.left - box.left };
    };
    const paths = [];
    const root = treeEl.querySelector(".root");
    const rootPt = at(root, "right");
    const stacked = innerWidth <= 500;
    for (const group of treeEl.querySelectorAll(".group")) {
      const branch = group.querySelector(".branch");
      const b = at(branch, "left");
      if (!stacked) paths.push([curvePath(rootPt.x, rootPt.y, b.x, b.y), false]);
      const bRight = at(branch, "right");
      for (const role of group.querySelectorAll(".role")) {
        const r = at(role, "left");
        const on = role.classList.contains("selected");
        // Màn hẹp: vị trí nằm dưới nhóm, nối bằng nét gấp khúc bo tròn từ cạnh trái nhóm.
        const d = r.x > bRight.x + 4 ? curvePath(bRight.x, bRight.y, r.x, r.y)
          : `M${b.x + 12} ${b.bottom}V${r.y - 8}Q${b.x + 12} ${r.y} ${b.x + 20} ${r.y}H${r.x}`;
        paths.push([d, on]);
      }
    }
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "tree-links");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", box.width);
    svg.setAttribute("height", box.height);
    svg.innerHTML = paths.sort((a, b) => a[1] - b[1]).map(([d, on]) => `<path d="${d}"${on ? ' class="on"' : ""}/>`).join("");
    treeEl.prepend(svg);
  }
}
new ResizeObserver(() => requestAnimationFrame(drawTreeLinks)).observe(tree);
document.fonts?.ready.then(drawTreeLinks);

function renderHomeContinue() {
  const slot = document.querySelector("#home-continue");
  // Feedback 16/11: hiện nhiệm vụ làm GẦN NHẤT — ưu tiên đang làm dở (mới nhất trước), rồi tới bài đã nộp gần nhất.
  const sim = getSimulationProgress(), active = sim.progress, done = sim.submitted;
  const top = active[0] ?? done[0];
  slot.hidden = !top;
  if (!top) return;
  const action = missionActions(missions[top.role.mission_id], top.role);
  const count = active.length + done.length;
  slot.innerHTML = `<span class="hc-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 7v5l3.2 2M21 12a9 9 0 1 1-2.6-6.3M21 3v4h-4"/></svg></span>
    <span class="hc-text"><span>${top.info.status === "submitted" ? "Vừa xong" : "Đang làm dở"}</span> <strong>${escape(top.role.role_name)}</strong></span>
    ${count > 1 ? `<a class="home-continue-all" href="#/trai-nghiem?trang-thai=da-bat-dau" aria-label="Xem ${count} bài bạn đã bắt đầu: ${active.length} đang làm, ${done.length} đã nộp">Cả ${count} bài</a>` : ""}
    <a class="hc-go" href="${escape(action.url)}">${action.label.replace(" trải nghiệm", "")}</a>`;
}

// ---------- Refactor Khám phá 12/12: hai cấp thông tin nghề ----------
// Cấp 1 · Career Preview: khung bên phải bản đồ, chỉ thông tin rút gọn.
// Cấp 2 · Career Details: cửa sổ nổi trên bản đồ (openDetails), dùng chung cho mọi nghề và mọi cách xem bản đồ.
const fitOf = role => window.flows?.fitOf(role) ?? null;
const profileStatus = () => window.flows?.status() ?? "none";
const tierLabel = t => window.flows?.tierName(t) ?? t;
const tierDesc = { best: "Nghề tương thích cao với hồ sơ hiện tại", adjacent: "Nghề có thể tận dụng năng lực chuyển đổi", stretch: "Nghề có thể hướng tới nếu phát triển thêm năng lực" };
const profileCta = () => ({
  unconfirmed: ['Bạn còn bước trả lời 5 câu sở thích.', "#/career-matching?buoc=interest", "Hoàn tất bản đồ nghề"],
  input: ['Bạn đã nhập một phần hồ sơ.', "#/career-matching?buoc=info", "Hoàn tất hồ sơ để đối chiếu"]
})[profileStatus()] ?? ["Muốn biết nghề này hợp với bạn tới đâu?", "#/career-matching", "Tạo hồ sơ để đối chiếu năng lực"];
function fitBadges(x, vi = false) {
  if (!x) return "";
  return `${x.tier ? `<span class="fit-tier fit-${x.tier}">${escape(tierLabel(x.tier))}</span>` : '<span class="fit-tier fit-out">Ngoài danh sách nghề được đề xuất</span>'}
    <span class="fit-meter" title="Profile Match: mức đáp ứng năng lực cốt lõi và ngành học">${vi ? "Khớp hồ sơ" : "Profile Match"} <b>${x.profile}%</b></span>${x.interest != null ? `<span class="fit-meter" title="Interest Match: mức gần với sở thích và mục tiêu bạn chọn">${vi ? "Khớp sở thích" : "Interest Match"} <b>${x.interest}%</b></span>` : ""}`;
}
function previewFit(role) {
  const x = fitOf(role);
  if (!x) {
    const [text, url, label] = profileCta();
    return `<p class="pv-fit-cta">${text} <a href="${url}">${label}</a></p>`;
  }
  const have = x.skills.filter(s => s.status !== "gap"), gap = x.skills.filter(s => s.status === "gap");
  const why = x.tier ? window.flows.reason?.(x) : "";
  return `${why ? `<div class="pv-why"><h3>Vì sao gợi ý cho bạn</h3><p>${escape(why)}</p></div>` : ""}
    <div class="pv-fit"><div class="pv-fit-row">${fitBadges(x, true)}</div>
    ${have.length || gap.length ? `<div class="pv-sk">${have.length ? `<p><span>Kỹ năng liên quan</span>${have.slice(0, 3).map(k => `<b class="ok">✓ ${escape(k.skill)}</b>`).join("")}</p>` : ""}${gap.length ? `<p><span>Cần bổ sung</span><b class="gap">${escape(gap[0].skill)}</b></p>` : ""}</div>` : ""}</div>`;
}
const reviewedLine = mission => mission.reviewer ? `<span class="pv-reviewed"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.2"/><path d="M6.4 10.2l2.4 2.4 4.8-5"/></svg>Đã rà soát chuyên môn</span>` : "";
function renderDetail() {
  if (!selected) {
    detail.innerHTML = industry === FOR_YOU && profileStatus() !== "ready" ? "" : "<h2>Chọn một vị trí</h2><p>Bấm vào một nghề trên bản đồ để xem nhanh thông tin công việc.</p>";
    detail.hidden = !detail.innerHTML;
    return;
  }
  detail.hidden = false;
  const role = selected;
  window.vv?.recent.add({ type: "role", id: role.role_slug, title: role.role_name, sub: role.role_name_vi, url: "/" + rolePath(role) });
  const mission = role.simulation_status === "available" ? missions[role.mission_id] : null;
  const saved = isSaved(role), comparing = readCompare().includes(role.role_slug);
  const x = fitOf(role);
  const tags = role.required_skills.slice(0, 5);
  const status = mission ? missionProgress(mission) : "new";
  const note = { progress: "Bạn đang làm dở nhiệm vụ này.", submitted: "Bạn đã nộp bài nhiệm vụ này." }[status];
  detail.innerHTML = `
    <nav class="vv-crumbs" aria-label="Breadcrumb"><a href="#/career-map">Khám phá</a><span aria-hidden="true">/</span><a href="#/career-map" data-crumb-industry="${escape(role.industry_id)}">${escape(industryTabs[role.industry_id] ?? role.industry_group)}</a><span aria-hidden="true">/</span><span>${escape(role.function)}</span></nav>
    <div class="badges"><span class="badge${mission ? "" : " off"}">${mission ? "Có thể trải nghiệm" : "Chưa có mô phỏng"}</span>${role.publication_status === "framework_or_listing_review" ? '<span class="badge review">Chờ rà soát chuyên môn</span>' : ""}</div>
    <h2>${escape(role.role_name)}</h2>
    <p class="role-subtitle">${escape(role.role_name_vi)}</p>
    <p class="pv-field">${escape(role.industry_group)} · ${escape(role.function)}</p>
    ${x ? previewFit(role) + `<p class="pv-desc">${escape(role.role_description)}</p>` : `<p class="pv-desc">${escape(role.role_description)}</p>${previewFit(role)}`}
    ${tags.length && !x ? `<h3>Kỹ năng trọng tâm</h3><div class="skill-tags">${tags.map(s => { const ok = x?.skills.find(k => k.skill === s && k.status !== "gap"); return `<button type="button" class="skill-tag${ok ? " matched" : ""}" data-skill="${escape(s)}" title="Lọc các nghề cần kỹ năng này">${ok ? '<span aria-hidden="true">✓ </span>' : ""}${escape(s)}</button>`; }).join("")}</div>` : ""}
    ${mission ? `<h3>Trải nghiệm công việc</h3><div class="pv-mission">
      <strong>${escape(mission.caseName)}</strong>
      <span class="pv-mission-meta">${escape(mission.company)} · ${escape(mission.duration)}</span>
      ${reviewedLine(mission)}
      <p>${escape(mission.description)}</p>
      ${note ? `<p class="mission-status">${note}</p>` : ""}
    </div>` : ""}
    <div class="pv-actions">
      <button type="button" class="primary" data-open-details="${escape(role.role_slug)}">Xem chi tiết công việc</button>
      <div class="role-actions">
        <button type="button" class="role-act${saved ? " on" : ""}" data-save-role="${escape(role.role_slug)}" aria-pressed="${saved}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-3.5L7 20z"/></svg>${saved ? "Đã lưu" : "Lưu nghề"}</button>
        <button type="button" class="role-act${comparing ? " on" : ""}" data-compare-role="${escape(role.role_slug)}" aria-pressed="${comparing}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4v16M16 4v16M4 8h4M16 16h4"/></svg>${comparing ? "Đang so sánh" : "So sánh"}</button>
      </div>
    </div>`;
}

// Cấp 2 · Career Details Modal. Không đổi đường dẫn khi mở để giữ nguyên trạng thái bản đồ;
// #/roles/<slug>?chi-tiet (liên kết chia sẻ, đường dẫn Career Details cũ) mở thẳng cửa sổ này.
let cdDialog = null, cdOpener = null;
const cdIcon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
function detailsHtml(role) {
  const r = window.flows?.forYou(), x = fitOf(role);
  const mission = role.simulation_status === "available" ? missions[role.mission_id] : null;
  const saved = isSaved(role);
  const related = role.related_role_ids.map(id => rolesById.get(id)).filter(Boolean);
  const sources = role.sources ?? [];
  const host = url => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; } };
  const list = items => `<ul class="crd-list">${items.map(i => `<li>${escape(i)}</li>`).join("")}</ul>`;
  const sec = (n, title, body) => `<section class="crd-sec" aria-labelledby="crd-s${n}"><h3 id="crd-s${n}"><span>${n}</span>${title}</h3>${body}</section>`;
  const [ctaText, ctaUrl, ctaLabel] = profileCta();
  const needProfile = `<div class="crd-cta"><p>${ctaText} Bạn vẫn đọc được toàn bộ thông tin nghề bên dưới.</p><a class="primary" href="${ctaUrl}">${ctaLabel}</a></div>`;

  // 01 · Personalized Insights
  let insights;
  if (!x) insights = sec("01", "Công việc này phù hợp với bạn như thế nào?", needProfile);
  else {
    const have = x.skills.filter(s => s.status !== "gap"), gap = x.skills.filter(s => s.status === "gap");
    const caution = [
      ...gap.slice(0, 3).map(s => `Chưa có đủ minh chứng cho <strong>${escape(s.skill)}</strong>.`),
      x.mf === 0 ? "Ngành học của bạn không nằm trong nhóm ngành thường tuyển cho nghề này (chỉ để tham khảo, nhiều nơi nhận trái ngành)." : "",
      x.interest != null && x.interest < 40 ? `Interest Match ${x.interest}%: nghề này chưa gần với sở thích bạn đã chọn.` : ""
    ].filter(Boolean);
    const explain = `<p class="ref-note">Profile Match ${x.profile}% đo mức đáp ứng năng lực cốt lõi và ngành học${x.interest != null ? `; Interest Match ${x.interest}% đo mức gần với sở thích và mục tiêu bạn chọn` : ""}. Hai chỉ số tách riêng, không phải xác suất thành công trong nghề hay xác suất trúng tuyển.</p>`;
    insights = x.tier
      ? sec("01", "Vì sao nghề này được đề xuất cho bạn?", `<p class="crd-tierline"><span class="fit-tier fit-${x.tier}">${escape(tierLabel(x.tier))}</span> ${escape(tierDesc[x.tier] ?? "")}.</p>
          <ul class="crd-list">${window.flows.whyList(x, r).map(t => `<li>${t}</li>`).join("")}</ul>
          ${caution.length ? `<h4>Điểm cần lưu ý</h4><ul class="crd-list crd-warn">${caution.map(t => `<li>${t}</li>`).join("")}</ul>` : ""}${explain}`)
      : sec("01", "Công việc này phù hợp với bạn như thế nào?", `<p class="crd-tierline"><span class="fit-tier fit-out">Ngoài danh sách nghề được đề xuất</span></p>
          <div class="crd-two"><div><h4>Điểm tương thích</h4>${have.length ? `<ul class="crd-list">${have.slice(0, 5).map(s => `<li><strong>${escape(s.skill)}</strong> · ${escape(window.flows.statusLabel[s.status])}</li>`).join("")}</ul>` : '<p class="cm-none">Chưa thấy năng lực nào của nghề trong hồ sơ.</p>'}</div>
          <div><h4>Chưa đáp ứng hoặc chưa đủ minh chứng</h4>${caution.length ? `<ul class="crd-list crd-warn">${caution.map(t => `<li>${t}</li>`).join("")}</ul>` : '<p class="cm-none">Không có điểm đáng lưu ý.</p>'}</div></div>${explain}`);
  }

  // 02 · Job Brief
  const brief = sec("02", "Job Brief", `<p>${escape(role.role_description)}</p>
    <div class="crd-two">${role.daily_tasks.length ? `<div><h4>Nhiệm vụ chính</h4>${list(role.daily_tasks)}</div>` : ""}${role.common_tools.length ? `<div><h4>Công cụ thường dùng</h4>${list(role.common_tools)}</div>` : ""}</div>
    ${role.typical_outputs.length ? `<h4>Ví dụ sản phẩm đầu ra</h4>${list(role.typical_outputs)}` : ""}`);

  // 03 · Competency Matching
  const comp = sec("03", "Competency Matching", x
    ? `<p>Đối chiếu năng lực cần có của công việc với hồ sơ của bạn.</p>${window.flows.competencyHtml(x)}
       <p class="ref-note">“Suy luận từ hồ sơ” là năng lực đọc ra từ CV và thông tin bạn kể; “Đã kiểm chứng qua mô phỏng” là năng lực bạn đã thể hiện trong bài làm. Hoàn thành một mô phỏng chưa có nghĩa là đã thành thạo kỹ năng, và CV không nhắc tới một kỹ năng không có nghĩa là bạn thiếu kỹ năng đó.</p>`
    : `<p>Năng lực thường cần cho công việc này:</p><div class="skill-tags">${role.required_skills.map(s => `<span class="skill-tag static">${escape(s)}</span>`).join("")}</div>${needProfile}`);

  // 04 · Career Opportunities
  const titles = (role.reference_titles ?? []).filter(t => t !== role.role_name);
  const opp = sec("04", "Career Opportunities", `
    ${titles.length || role.search_aliases.length ? `<h4>Chức danh và từ khoá tìm việc</h4><div class="chips ref-titles">${[...new Map([role.role_name, ...titles, ...role.search_aliases.filter(a => a.length > 3)].map(t => [normalize(t), t])).values()].slice(1, 11).map(t => `<span>${escape(t)}</span>`).join("")}</div>` : ""}
    ${role.experience_note ? `<h4>Yêu cầu kinh nghiệm tham khảo</h4><p class="ref-note">${escape(role.experience_note)}</p>` : ""}
    <h4>Lĩnh vực làm việc</h4><p>${escape(role.industry_group)} · ${escape(role.function)}</p>
    ${window.mapX?.marketHtml(role) ?? ""}
    ${related.length ? `<h4>Lộ trình và nghề liên quan</h4><div class="crd-related">${related.map(y => `<button type="button" class="text-link" data-crd-role="${escape(y.role_slug)}">${escape(y.role_name)}</button>`).join("")}</div>` : ""}`);

  // 05 · Try this career
  let tryIt;
  if (mission) {
    const status = missionProgress(mission);
    const parts = mission.deliverable.replace(/\.$/, "").split(/,\s+(?=\d|[a-zà-ỹ])/i);
    const focus = [...new Set(Object.values(typeof SKILL_MAP !== "undefined" ? SKILL_MAP[role.mission_id] ?? {} : {}))];
    const rv = mission.reviewer;
    tryIt = sec("05", "Try this career", `<div class="crd-mission">
      <h4>Nhiệm vụ tại ${escape(mission.company)}</h4>
      <p class="crd-case"><strong>${escape(mission.caseName)}</strong></p>
      ${rv ? `<div class="reviewed"><span class="reviewed-ok"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.2"/><path d="M6.4 10.2l2.4 2.4 4.8-5"/></svg>Đã rà soát chuyên môn</span>
        <button type="button" class="reviewed-toggle" aria-expanded="false" aria-controls="crd-reviewer">Xem chi tiết<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg></button></div>
        <div class="reviewer-card" id="crd-reviewer" hidden><div class="reviewer-who"><span class="reviewer-avatar" aria-hidden="true">${rv.photo ? `<img src="${escape(rv.photo)}" alt="" width="44" height="44">` : ""}</span>
          <div><small>Người rà soát</small><strong>${escape(rv.name)}</strong><span>${escape(rv.title)}</span></div></div>
          <div class="reviewer-meta"><span>Cập nhật: ${escape(rv.updated)}</span>${rv.linkedin ? `<a href="${escape(rv.linkedin)}" target="_blank" rel="noopener noreferrer">Hồ sơ LinkedIn</a>` : ""}</div></div>` : ""}
      <p>${escape(mission.description)}</p>
      <dl class="mission-facts"><dt>Thời lượng</dt><dd>${escape(mission.duration)}</dd></dl>
      <h4>Sản phẩm cần nộp</h4>${list(parts)}
      ${focus.length ? `<h4>Năng lực được thực hành</h4><div class="skill-tags">${focus.map(s => `<span class="skill-tag static">${escape(s)}</span>`).join("")}</div>` : ""}
      ${status !== "new" ? `<p class="mission-status">${status === "submitted" ? "Bạn đã nộp bài nhiệm vụ này." : "Bạn đang làm dở nhiệm vụ này."}</p>
        <button type="button" class="restart-link" data-restart="${escape(workspacePath(mission, role))}" data-name="${escape(role.role_name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4.5h4.5"/></svg>Làm lại từ đầu</button>` : ""}
    </div>`);
  } else tryIt = sec("05", "Try this career", `<p>Nghề này chưa có mô phỏng. Bạn vẫn có thể bắt đầu từ kỹ năng cần học và lộ trình nghề.</p>
    <div class="crd-next"><button type="button" class="role-act" data-crd-jump="03">Xem kỹ năng cần học</button><button type="button" class="role-act" data-crd-jump="04">Xem lộ trình</button></div>${window.mapX?.voteHtml(role) ?? ""}`);

  // G · Nguồn tham khảo
  const refs = `<details class="role-sources crd-sources"><summary>Nguồn tham khảo${sources.length ? ` (${sources.length})` : ""}</summary>
    ${basisNote[role.content_basis] ? `<p class="ref-note">${basisNote[role.content_basis]}</p>` : ""}
    ${sources.length ? `<ul>${sources.map(s => `<li><a href="${escape(s.url)}" target="_blank" rel="noopener noreferrer">${escape(s.org || host(s.url))}</a>${s.title ? ` · ${escape(s.title)}` : ""}${s.type ? ` <small>(${escape(s.type)})</small>` : ""}</li>`).join("")}</ul>` : "<p>Chưa có nguồn riêng cho nghề này.</p>"}
    <p class="ref-note">Thông tin nghề nghiệp mang tính tổng hợp. Mỗi doanh nghiệp có yêu cầu riêng và có thể thay đổi theo thời gian.</p></details>`;

  const action = mission ? missionActions(mission, role) : null;
  const go = action ? (action.status === "new" ? { url: "#/trai-nghiem/" + role.role_slug, label: "Trải nghiệm công việc" } : action) : null;
  return `<div class="crd-shell">
    <header class="crd-head">
      <div class="crd-title">
        <p class="crd-field">${escape(industryTabs[role.industry_id] ?? role.industry_group)} · ${escape(role.function)}</p>
        <h2 id="crd-title">${escape(role.role_name)}</h2>
        <p class="role-subtitle">${escape(role.role_name_vi)}</p>
        <div class="crd-badges"><span class="badge${mission ? "" : " off"}">${mission ? "Có thể trải nghiệm" : "Chưa có mô phỏng"}</span>${fitBadges(x)}</div>
      </div>
      <div class="crd-tools">
        <button type="button" class="role-act${saved ? " on" : ""}" data-crd-save="${escape(role.role_slug)}" aria-pressed="${saved}">${cdIcon('<path d="M7 4h10v16l-5-3.5L7 20z"/>')}${saved ? "Đã lưu" : "Lưu nghề"}</button>
        <button type="button" class="role-act" data-vv="share" data-title="${escape(role.role_name)} · VAOVIEC." data-url="${escape("/" + rolePath(role) + "?chi-tiet")}">${cdIcon('<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4"/>')}Chia sẻ</button>
        <button type="button" class="vv-icon-btn crd-x" data-crd-close aria-label="Đóng chi tiết công việc">${cdIcon('<path d="M6 6l12 12M18 6 6 18"/>')}</button>
      </div>
    </header>
    <div class="crd-body" tabindex="-1">${insights}${brief}${comp}${opp}${tryIt}${refs}</div>
    ${go ? `<footer class="crd-foot"><span>${escape(mission.caseName)} · ${escape(mission.duration)}</span><a class="primary" href="${escape(go.url)}">${escape(go.label)} →</a></footer>`
      : `<footer class="crd-foot"><span>Chưa có mô phỏng cho nghề này</span><span class="crd-foot-acts"><button type="button" class="role-act" data-crd-jump="04">Xem lộ trình</button><button type="button" class="primary" data-crd-jump="03">Xem kỹ năng cần học</button></span></footer>`}
  </div>`;
}
function openDetails(role, opener) {
  if (!role) return;
  if (!cdDialog) {
    cdDialog = document.createElement("dialog");
    cdDialog.className = "crd-modal";
    cdDialog.setAttribute("aria-labelledby", "crd-title");
    document.body.append(cdDialog);
    cdDialog.addEventListener("cancel", e => { e.preventDefault(); closeDetails(); });
    // Bấm ra ngoài khung (vùng nền của dialog) để đóng.
    cdDialog.addEventListener("click", e => {
      if (e.target === cdDialog) return closeDetails();
      if (e.target.closest("[data-crd-close]")) return closeDetails();
      const rel = e.target.closest("[data-crd-role]");
      if (rel) { fillDetails(roles.find(y => y.role_slug === rel.dataset.crdRole)); return; }
      const save = e.target.closest("[data-crd-save]");
      if (save && window.vv) {
        const on = vv.fav("role").toggle(save.dataset.crdSave);
        window.vvToast?.(on ? "Đã lưu nghề. Xem lại bằng bộ lọc “Đã lưu”." : "Đã bỏ lưu nghề.", "success", 2600);
        save.classList.toggle("on", on); save.setAttribute("aria-pressed", on); save.lastChild.textContent = on ? "Đã lưu" : "Lưu nghề";
        renderTree(); renderDetail();
        return;
      }
      const toggle = e.target.closest(".reviewed-toggle");
      if (toggle) {
        const card = cdDialog.querySelector("#" + toggle.getAttribute("aria-controls")), open = toggle.getAttribute("aria-expanded") !== "true";
        toggle.setAttribute("aria-expanded", open); toggle.firstChild.textContent = open ? "Thu gọn" : "Xem chi tiết"; card.hidden = !open;
        return;
      }
      const jump = e.target.closest("[data-crd-jump]");
      if (jump) { const h = cdDialog.querySelector("#crd-s" + jump.dataset.crdJump); h?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); h?.setAttribute("tabindex", "-1"); h?.focus({ preventScroll: true }); return; }
      if (e.target.closest("[data-mx-major]")) { closeDetails(); openFilterPanel(true); }
    });
  }
  cdOpener = opener ?? document.activeElement;
  fillDetails(role);
  if (!cdDialog.open) cdDialog.showModal();
  document.documentElement.classList.add("crd-lock");
  cdDialog.querySelector(".crd-x")?.focus();
}
function fillDetails(role) {
  if (!role) return;
  cdDialog.dataset.role = role.role_slug;
  cdDialog.innerHTML = detailsHtml(role);
  cdDialog.querySelector(".crd-body").scrollTop = 0;
  if (!(role.simulation_status === "available" && missions[role.mission_id])) window.mapX?.loadCount(role.role_slug);
}
function closeDetails(restoreFocus = true) {
  if (!cdDialog?.open) return;
  cdDialog.close();
  document.documentElement.classList.remove("crd-lock");
  if (restoreFocus && cdOpener?.isConnected) cdOpener.focus({ preventScroll: true });
  else if (restoreFocus) detail.querySelector("[data-open-details]")?.focus({ preventScroll: true });
}
// Đi sang trang khác (bấm CTA, liên kết bài luyện...) thì đóng cửa sổ, không trả focus.
addEventListener("hashchange", () => closeDetails(false));

// Trang Workspace và Hồ sơ trải nghiệm (feedback 16–17/11), dựng bởi hub.js.
const DEFAULT_DESC = document.querySelector('meta[name="description"]')?.content ?? "";
function setDescription(text) {
  const m = document.querySelector('meta[name="description"]');
  if (m) m.content = text || DEFAULT_DESC;
}
const pages = {
  "#/workspace": { key: "workspace", el: "#hub", title: "Workspace", desc: "83 mô phỏng công việc, có chế độ Làm quen và Thử sức, chấm AI theo 4 tiêu chí.", draw: () => renderHub() },
  "#/ho-so": { key: "profile", el: "#profile", title: "Hồ sơ trải nghiệm", desc: "Hồ sơ trải nghiệm: bài làm, kỹ năng đã thể hiện và minh chứng thực hành của bạn.", draw: () => { renderProfile(); } },
  // Đề xuất của Nhi và Hà Anh (07/12): apply.js, company-map.js.
  "#/ung-tuyen": { key: "apply", el: "#apply", title: "Ứng tuyển", desc: "Đối chiếu JD, CV từ bài làm, luyện vòng tuyển dụng và theo dõi đơn ứng tuyển.", draw: () => applyPage.render() },
  // Tab "tính năng" trong sheet (11/12): practice.js. Các trang này nhận tham số, ví dụ #/luyen-tap?tab=ngan.
  "#/luyen-tap": { key: "practice", el: "#practice", title: "Luyện tập", desc: "Luyện tập mỗi ngày: bài ngắn, giao tiếp với AI, phỏng vấn theo JD, câu chuyện STAR, nhật ký nghề.", draw: () => practice.render() },
  "#/doanh-nghiep": { key: "explore", el: "#company", title: "Bên trong doanh nghiệp", desc: "Bên trong doanh nghiệp: theo một việc đi qua các bộ phận của NOVA Commerce.", draw: () => companyMap.render() },
  // Flow 1 · Career Matching và Flow 2 · Career Simulation (12/12): matching.js. Trang con: #/career-matching/<slug>, #/trai-nghiem/<slug>.
  "#/career-matching": { key: "explore", el: "#matching", title: "Tạo hồ sơ nền tảng", desc: "Tải CV hoặc kể vài trải nghiệm để VAOVIEC. đề xuất nghề phù hợp trên Bản đồ nghề nghiệp, chia thành Best-fit, Adjacent và Stretch.", draw: () => flows.render() },
  "#/trai-nghiem": { key: "explore", el: "#journey", title: "Trải nghiệm công việc", draw: () => flows.render() },
  "#/hanh-trinh": { key: "profile", el: "#journey", title: "Hành trình nghề nghiệp", draw: () => flows.render() },
  // Điều khoản và Chính sách bảo mật (12/12): legal.js. #/dieu-khoan?muc=<mục> cuộn tới mục.
  "#/dieu-khoan": { key: null, el: "#legal", title: "Điều khoản và Chính sách bảo mật", desc: "Điều khoản sử dụng và Chính sách bảo mật của VAOVIEC.", draw: () => legalPage.render() },
  // Cộng đồng (Phase 1, 12/12/2026): community.js. Trang con #/cong-dong/bai/<id>, #/cong-dong/viet; kiểm duyệt #/admin/kiem-duyet (server kiểm ADMIN_EMAILS).
  // Phase 3: thống kê, mục tiêu và lịch sử hoạt động (progress.js).
  "#/thong-ke": { key: "profile", el: "#stats", title: "Thống kê và mục tiêu", desc: "Chuỗi ngày luyện tập, mục tiêu có hạn chót, tỷ lệ tiêu chí đạt theo thời gian và lịch sử hoạt động của bạn.", draw: () => vvProgress.render() },
  // Phase 6–7: bảng giá (sau cờ FEATURE_PRICING), mentor, góp ý (support.js).
  "#/bang-gia": { key: null, el: "#support", title: "Bảng giá", desc: "VAOVIEC. đang miễn phí trong giai đoạn thử nghiệm. Bảng giá và hạn mức AI theo tuần.", draw: () => supportPage.render() },
  "#/mentor": { key: "community", el: "#support", title: "Kết nối mentor", desc: "Gửi câu hỏi cụ thể để được kết nối với người đang làm nghề: trò chuyện 30 phút, góp ý CV hoặc bài mô phỏng.", draw: () => supportPage.render() },
  "#/gop-y": { key: null, el: "#support", title: "Góp ý", desc: "Báo lỗi, góp ý nội dung hoặc đề xuất tính năng cho VAOVIEC.", draw: () => supportPage.render() },
  // Phase 5: hướng dẫn, chấm CV theo nghề, CV mẫu (guide.js).
  "#/huong-dan": { key: "apply", el: "#guide", title: "Hướng dẫn", desc: "Bài hướng dẫn chọn nghề, viết CV, phỏng vấn và những ngày đầu đi làm; chấm CV theo nghề ngay trên trình duyệt và CV mẫu có chú thích.", draw: () => guidePage.render() },
  "#/cong-dong": { key: "community", el: "#community", title: "Cộng đồng", desc: "Cộng đồng VAOVIEC.: chia sẻ bài làm mô phỏng, hỏi đáp về nghề, kinh nghiệm ứng tuyển và hành trình vào nghề.", draw: () => community.render() },
  "#/admin": { key: null, el: "#community", title: "Kiểm duyệt cộng đồng", draw: () => community.render() },
  // Trung tâm thông báo (19/11), vẽ bởi ux.js.
  "#/thong-bao": { key: null, el: "#notifs", title: "Thông báo", draw: () => window.vv?.renderNotifPage() }
};
let lastRoute = null;
function render() {
  let route = location.hash;
  // Link "#/career-map?playable" mở sẵn bộ lọc Có thể trải nghiệm.
  if (route === careerMapPath + "?playable") {
    playableOnly = true;
    search.value = "";
    history.replaceState(null, "", careerMapPath);
    route = careerMapPath;
  }
  // "#/career-map?for-you" (trang chủ, menu tài khoản): chưa có hồ sơ thì vào quy trình tạo hồ sơ, xong quay về "Dành cho bạn".
  if (route === careerMapPath + "?for-you") {
    const st = profileStatus();
    if (st === "none") { location.replace("#/career-matching"); return; }
    if (st !== "ready") { location.replace(st === "input" ? "#/career-matching?buoc=info" : "#/career-matching?buoc=interest"); return; }
    industry = FOR_YOU; search.value = "";
    history.replaceState(null, "", careerMapPath);
    route = careerMapPath;
  }
  // "#/career-map?linh-vuc[=ID]": bỏ qua tạo hồ sơ, xem bản đồ theo lĩnh vực.
  if (route.startsWith(careerMapPath + "?linh-vuc")) {
    const qp = new URLSearchParams(route.split("?")[1]), id = qp.get("linh-vuc");
    industry = industries.has(id) ? id : firstIndustry;
    // "&trai-nghiem": bật sẵn bộ lọc Có thể trải nghiệm (bước "nộp một bài mô phỏng" của Hoàn thiện hồ sơ).
    if (qp.has("trai-nghiem")) { playableOnly = true; openFilterPanel(true); }
    history.replaceState(null, "", careerMapPath);
    route = careerMapPath;
  }
  // "#/roles/<slug>?chi-tiet": mở thẳng cửa sổ Career Details (liên kết chia sẻ, đường dẫn Career Details cũ).
  let openAfter = false;
  if (route.startsWith("#/roles/") && route.includes("?")) {
    openAfter = /[?&]chi-tiet\b/.test(route);
    route = route.split("?")[0];
    history.replaceState(null, "", route);
  }
  const page = pages[route.split("?")[0].split("/").slice(0, 2).join("/")];
  const showMap = !page && (route === careerMapPath || route === "#/explore" || route.startsWith("#/roles/"));
  home.hidden = showMap || !!page;
  document.querySelectorAll(".home-only").forEach(el => { el.hidden = showMap || !!page; });
  explore.hidden = !showMap;
  // Phase 0: view không active vừa hidden vừa inert, để trình đọc màn hình và công cụ đọc trang không nhặt nhầm.
  for (const p of Object.values(pages)) { const el = document.querySelector(p.el), off = p.el !== page?.el; el.hidden = off; el.inert = off; }
  home.inert = home.hidden; explore.inert = explore.hidden;
  queueMicrotask(() => renderCompareTray());

  selected = showMap ? roles.find(role => rolePath(role) === route) ?? null : null;
  renderSiteHeader({ active: showMap ? "explore" : page?.key ?? null, exploreUrl: careerMapPath });
  document.title = page ? `${page.title} · VAOVIEC.` : selected ? `${selected.role_name} · Career Map · VAOVIEC.` : showMap ? `Career Map ${roles.length} nghề · VAOVIEC.` : "VAOVIEC. · Khám phá nghề qua trải nghiệm";
  setDescription(page?.desc ?? (selected ? `${selected.role_name} (${selected.role_name_vi}): công việc hằng ngày, kỹ năng, công cụ và lộ trình. ${selected.role_description ?? ""}`.slice(0, 160) : showMap ? `Bản đồ ${roles.length} nghề trong 6 lĩnh vực: Nhân sự, Marketing, Tài chính, Kinh doanh & Vận hành, Chuỗi cung ứng, Dữ liệu.` : null));
  const moved = lastRoute !== route;
  lastRoute = route;
  if (page) {
    page.draw();
    // Quay lại giữa các tab của Workspace thì giữ chỗ đang xem.
    if (moved && !(page.key === "workspace" && history.state?.dk)) scrollTo(0, 0);
    return;
  }
  if (!showMap) {
    renderHomeContinue();
    window.vvProgress?.paintHome();
    return;
  }
  // Lần đầu mở bản đồ: ưu tiên "Dành cho bạn" khi đã có kết quả đối chiếu.
  if (!industry) industry = FOR_YOU; // Chốt 13/12: Khám phá mặc định chọn "Dành cho bạn".
  if (selected && selected.industry_id !== industry && !(industry === FOR_YOU && window.flows?.tierOf(selected))) {
    industry = selected.industry_id;
    search.value = "";
  }

  tabs.innerHTML = `<button type="button" data-industry="${FOR_YOU}" aria-pressed="${industry === FOR_YOU}" class="tab-you${industry === FOR_YOU ? " active" : ""}" title="Nghề được đề xuất từ hồ sơ của bạn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4z"/><path d="m18.5 15 .8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z"/></svg>Dành cho bạn</button>` + [...industries].map(([id, name]) => `
    <button type="button" data-industry="${escape(id)}" aria-pressed="${id === industry}"
      class="${id === industry ? "active" : ""}" title="${escape(name)}">${escape(industryTabs[id] ?? name)}</button>`).join("");
  // Điện thoại: tab cuộn ngang, giữ tab đang chọn trong tầm nhìn.
  const activeTab = tabs.querySelector(".active");
  if (activeTab && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = activeTab.offsetLeft - (tabs.clientWidth - activeTab.offsetWidth) / 2;
  renderTree();
  renderDetail();
  if (openAfter && selected) openDetails(selected, detail.querySelector("[data-open-details]"));

  if (focusRole && selected) {
    if (innerWidth <= 960) detail.focus();
    else (tree.querySelector(".selected") ?? detail).focus({ preventScroll: true });
  }
  focusRole = false;
}

tabs.addEventListener("click", event => {
  const tab = event.target.closest("[data-industry]");
  if (!tab) return;
  industry = tab.dataset.industry;
  search.value = "";
  playableOnly = false;
  if (location.hash !== careerMapPath) history.pushState(null, "", careerMapPath);
  render();
  tabs.querySelector(".active").focus();
});

tree.addEventListener("click", event => {
  if (!event.target.closest(".reset")) return;
  search.value = "";
  playableOnly = false;
  savedOnly = false;
  if (skillInput) skillInput.value = "";
  window.mapX?.reset();
  renderTree();
  search.focus();
});

explore.addEventListener("click", event => {
  const link = event.target.closest("[data-role]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  focusRole = true;
  if (location.hash === link.hash) render();
});

function renderFilter() {
  const btn = document.querySelector("#playable-filter");
  if (!btn) return;
  btn.setAttribute("aria-pressed", String(playableOnly));
  btn.querySelector("b").textContent = roles.filter(isPlayable).length;
  const sb = document.querySelector("#saved-filter");
  if (sb) { sb.setAttribute("aria-pressed", String(savedOnly)); sb.querySelector("b").textContent = roles.filter(isSaved).length; }
  tabs.classList.toggle("dimmed", playableOnly || savedOnly || !!normalize(skillInput?.value) || !!window.mapX?.active());
  const nf = [playableOnly, !!normalize(skillInput?.value), ...(window.mapX?.activeList?.() ?? [!!window.mapX?.active()])].filter(Boolean).length;
  const fb = document.querySelector("#filter-toggle b");
  if (fb) { fb.hidden = !nf; fb.textContent = nf; }
  window.mapX?.fillFilters();
  window.flows?.paintMap();
}
// Đã xem gần đây + số nghề đã khám phá (lịch sử lưu ở ux.js).
function renderRecentRoles() {
  const box = document.querySelector("#map-recent");
  if (!box || !window.vv) return;
  const seen = vv.recent.list("role").map(r => ({ r, role: roles.find(x => x.role_slug === r.id) })).filter(x => x.role);
  box.hidden = !seen.length;
  if (!seen.length) return;
  box.innerHTML = `<span class="map-recent-title">Đã xem gần đây</span>
    <div class="map-recent-list">${seen.slice(0, 4).map(({ role }) => `<a href="${escape(rolePath(role))}" data-role="${escape(role.role_id)}"${role === selected ? ' aria-current="true"' : ""}>${escape(role.role_name)}</a>`).join("")}</div>
    <span class="map-recent-meta">Đã khám phá <b>${seen.length}</b>/${roles.length} nghề</span>
    <button type="button" class="text-link map-recent-clear" data-clear-recent-roles>Xoá lịch sử</button>`;
}
// So sánh nghề: tối đa 3, khay cố định ở cuối màn hình, mở bảng so sánh trong hộp thoại.
function renderCompareTray() {
  const tray = document.querySelector("#compare-tray");
  if (!tray) return;
  const list = readCompare().map(slug => roles.find(r => r.role_slug === slug)).filter(Boolean);
  tray.hidden = !list.length || explore.hidden;
  if (tray.hidden) return;
  tray.innerHTML = `<span class="ct-title">So sánh nghề <small>${list.length}/3</small></span>
    <div class="ct-list">${list.map(r => `<span class="ct-chip">${escape(r.role_name)}<button type="button" data-compare-role="${escape(r.role_slug)}" aria-label="Bỏ ${escape(r.role_name)} khỏi so sánh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>`).join("")}</div>
    <button type="button" class="text-link" data-compare-clear>Xoá hết</button>
    <button type="button" class="ct-go" data-compare-open ${list.length < 2 ? "disabled" : ""}>${list.length < 2 ? "Chọn thêm 1 nghề" : "So sánh ngay"}</button>`;
}
function openCompare() {
  const list = readCompare().map(slug => roles.find(r => r.role_slug === slug)).filter(Boolean);
  if (list.length < 2) return;
  const cell = items => items.length ? `<ul>${items.map(x => `<li>${escape(x)}</li>`).join("")}</ul>` : '<span class="ct-none">—</span>';
  const rows = [
    ["Lĩnh vực", r => escape(industries.get(r.industry_id)) + "<br><small>" + escape(r.function) + "</small>"],
    ["Mô tả", r => escape(r.role_description)],
    ["Mô phỏng", r => isPlayable(r) ? `<a class="text-link" href="${escape(workspacePath(missions[r.mission_id], r))}">Có · ${escape(missions[r.mission_id].duration)} →</a>` : '<span class="ct-none">Chưa có</span>'],
    ["Công việc hằng ngày", r => cell(r.daily_tasks)],
    ["Kỹ năng cần có", r => r.required_skills.map(s => `<span class="skill-tag static">${escape(s)}</span>`).join(" ")],
    ["Công cụ thường dùng", r => cell(r.common_tools)],
    ["Ví dụ đầu ra", r => cell(r.typical_outputs)],
    ["Trải nghiệm của bạn", r => practice.roleNote(r)],
    ["Chức danh tham khảo", r => (r.reference_titles ?? []).map(escape).join(", ") || '<span class="ct-none">—</span>']
  ];
  const sets = list.map(r => new Set(r.required_skills.map(normalize)));
  const common = list[0].required_skills.filter(s => sets.every(set => set.has(normalize(s))));
  const dlg = document.createElement("dialog");
  dlg.className = "vv-dialog vv-compare";
  dlg.innerHTML = `<div class="vv-dialog-body"><header class="vv-dialog-head"><h2>So sánh ${list.length} nghề</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng"><svg class="vv-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>
    <div class="ct-scroll"><table class="ct-table"><thead><tr><th scope="col"><span class="sr-only">Tiêu chí</span></th>${list.map(r => `<th scope="col"><a href="${escape(rolePath(r))}" data-x>${escape(r.role_name)}</a><small>${escape(r.role_name_vi)}</small></th>`).join("")}</tr></thead>
    <tbody>${rows.map(([label, fn]) => `<tr><th scope="row">${label}</th>${list.map(r => `<td>${fn(r)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <footer class="vv-dialog-foot"><span class="vv-hint">${common.length ? `Kỹ năng chung: ${common.map(escape).join(", ")}` : "Các nghề này không trùng kỹ năng nào trong dữ liệu."}</span><button type="button" class="vv-btn vv-btn-primary" data-x>Đóng</button></footer></div>`;
  document.body.append(dlg);
  const close = () => { dlg.close(); dlg.remove(); };
  dlg.addEventListener("click", e => { if (e.target.closest("[data-x]")) close(); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.showModal();
}
document.querySelector("#saved-filter")?.addEventListener("click", () => { savedOnly = !savedOnly; renderTree(); });
skillInput?.addEventListener("input", renderTree);
const skillOptions = document.querySelector("#skill-options");
if (skillOptions) skillOptions.innerHTML = [...new Set(roles.flatMap(r => r.required_skills))].sort((a, b) => a.localeCompare(b, "vi")).map(s => `<option value="${escape(s)}">`).join("");
explore.addEventListener("click", event => {
  const save = event.target.closest("[data-save-role]");
  if (save && window.vv) {
    const on = vv.fav("role").toggle(save.dataset.saveRole);
    window.vvToast?.(on ? "Đã lưu nghề. Xem lại bằng bộ lọc “Đã lưu”." : "Đã bỏ lưu nghề.", "success", 2600);
    renderTree(); renderDetail();
    detail.querySelector("[data-save-role]")?.focus();
    return;
  }
  const cmp = event.target.closest("[data-compare-role]");
  if (cmp) {
    const slug = cmp.dataset.compareRole, list = readCompare();
    if (list.includes(slug)) writeCompare(list.filter(x => x !== slug));
    else if (list.length >= 3) { window.vvToast?.("Chỉ so sánh tối đa 3 nghề. Bỏ bớt một nghề trong khay so sánh.", "info"); return; }
    else writeCompare([...list, slug]);
    renderDetail(); renderCompareTray();
    detail.querySelector("[data-compare-role]")?.focus();
    return;
  }
  const sk = event.target.closest("[data-skill]");
  if (sk && skillInput) { skillInput.value = sk.dataset.skill; search.value = ""; renderTree(); skillInput.scrollIntoView({ block: "nearest" }); return; }
  const open = event.target.closest("[data-open-details]");
  if (open) { openDetails(roles.find(r => r.role_slug === open.dataset.openDetails), open); return; }
  const goto = event.target.closest("[data-goto-industry]");
  if (goto) { industry = goto.dataset.gotoIndustry; if (location.hash !== careerMapPath) history.pushState(null, "", careerMapPath); render(); tabs.querySelector(".active")?.focus(); return; }
  const basisBtn = event.target.closest("[data-you-basis]");
  if (basisBtn) { youBasisOpen = !youBasisOpen; basisBtn.setAttribute("aria-expanded", String(youBasisOpen)); document.querySelector("#you-basis").hidden = !youBasisOpen; return; }
  const crumb = event.target.closest("[data-crumb-industry]");
  if (crumb) industry = crumb.dataset.crumbIndustry;
  if (event.target.closest("[data-clear-recent-roles]")) { vv.recent.clear("role"); renderRecentRoles(); window.vvToast?.("Đã xoá lịch sử nghề đã xem.", "success", 2200); }
});
document.querySelector("#compare-tray")?.addEventListener("click", event => {
  const cmp = event.target.closest("[data-compare-role]");
  if (cmp) { writeCompare(readCompare().filter(x => x !== cmp.dataset.compareRole)); renderCompareTray(); if (selected) renderDetail(); return; }
  if (event.target.closest("[data-compare-clear]")) { writeCompare([]); renderCompareTray(); if (selected) renderDetail(); return; }
  if (event.target.closest("[data-compare-open]")) openCompare();
});
// Nút "Lọc" gom các bộ lọc phụ (tab "SỬA CV + MAP" 13/12).
function openFilterPanel(open) {
  const panel = document.querySelector("#filter-panel"), btn = document.querySelector("#filter-toggle");
  if (!panel || !btn) return;
  panel.hidden = !open; btn.setAttribute("aria-expanded", String(open));
}
document.querySelector("#filter-toggle")?.addEventListener("click", () => {
  const open = document.querySelector("#filter-panel").hidden;
  openFilterPanel(open);
  if (open) document.querySelector("#skill-filter")?.focus();
});
document.querySelector("#playable-filter")?.addEventListener("click", () => {
  playableOnly = !playableOnly;
  renderTree();
});

search.addEventListener("input", renderTree);
window.addEventListener("hashchange", render);
render();

// Mục "Cách VAOVIEC hoạt động" (how.css): từng ô hiện dần khi cuộn tới, một lần mỗi lượt xem.
(() => {
  const sec = document.querySelector("#how.hw");
  if (!sec || !window.IntersectionObserver) return;
  sec.classList.add("hw-anim");
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }, { threshold: .2 });
  sec.querySelectorAll(".hw-tile").forEach(t => io.observe(t));
})();

// Feedback 19/11: "Đã rà soát chuyên môn · Xem chi tiết" mở/thu thẻ người rà soát.
detail.addEventListener("click", event => {
  const toggle = event.target.closest(".reviewed-toggle");
  if (!toggle) return;
  const card = detail.querySelector("#" + toggle.getAttribute("aria-controls"));
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", open);
  toggle.firstChild.textContent = open ? "Thu gọn" : "Xem chi tiết";
  card.hidden = !open;
});
