// Bổ sung cho cả 12 bài mô phỏng (góp ý của Nhi và Hà Anh trong sheet nghiên cứu đối thủ, 07/12). Nạp TRƯỚC mission-engine.js / app.js.
// 1) caseX.criteria(id)   Tiêu chí chấm xem được trước khi làm. Chỉ nói "cần thể hiện gì", không lộ đáp án (rubric đầy đủ vẫn ở server).
// 2) caseX.reflect        Career Fit Reflection: cảm nhận theo TỪNG VIỆC trong nhiệm vụ, không chỉ thích / không thích cả nghề.
// 4) caseX.minutes        Chọn hạn chót 15 / 25 / 40 phút cho chế độ Thử sức (sheet "tính năng", mục 13).
// 5) caseX.handoff        Phần bàn giao từ bước trước trong chuỗi nhiệm vụ liên phòng ban (mục 14).
// 3) caseX.pace           Chế độ Thử sức: đồng hồ hạn chót, tin nhắn chen ngang, hai đồng nghiệp trái ý. Không khoá bài, không tính vào điểm AI.
const caseX = (() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };

  // ---------- 1. Tiêu chí chấm ----------
  // Tên tiêu chí khớp rubric ở lib/review-simple.js và lib/review-core.js. Sửa cả hai nơi khi đổi rubric.
  const PICK = 'Mỗi lựa chọn cần dẫn được số liệu hoặc dữ kiện trong tài liệu.';
  const WRITE = 'Đúng người đọc, đúng sự thật, và cẩn thận với thông tin không nên gửi đi.';
  const PLAN = 'Việc làm nhắm đúng vấn đề chính; chỉ số đo kết quả thật, không chỉ đo hoạt động.';
  const ADVISE = 'Trả lời thẳng câu hỏi, chọn một hướng, nêu căn cứ và cách theo dõi.';
  const CRITERIA = {
    MISSION_001: [['Tin tuyển dụng bám JD', 'Ứng viên đọc tin phải hiểu đúng công việc và yêu cầu trong JD.'], ['Quyết định sàng lọc khớp CV và JD', 'Đối chiếu từng hồ sơ với yêu cầu bắt buộc, không chọn theo cảm tính.'], ['Lý do có căn cứ cụ thể', 'Mỗi quyết định dẫn được chi tiết trong CV hoặc JD.'], ['Khuyến nghị cho chị Mai', ADVISE]],
    MISSION_002: [['EVP có căn cứ và trung thực', PICK], ['Bài đăng cụ thể, trung thực, đúng lo ngại ứng viên', WRITE], ['Kênh và chỉ số đo hợp mục tiêu tuyển CSKH', PLAN], ['Khuyến nghị cho anh Quân', ADVISE]],
    MISSION_003: [['Chọn lead có căn cứ', PICK], ['Email cá nhân hoá, đúng chính sách, có bước tiếp theo', WRITE], ['Kế hoạch theo dõi và chỉ số hợp lý', PLAN], ['Khuyến nghị cho chị Lan', ADVISE]],
    MISSION_004: [['Chủ đề có căn cứ và dẫn tới bán hàng', PICK], ['Bài đăng hấp dẫn, đúng sự thật, hợp kênh', WRITE], ['Kênh và chỉ số hợp mục tiêu bán hàng', PLAN], ['Khuyến nghị cho chị Hằng', ADVISE]],
    MISSION_005: [['Phát hiện đúng và có số liệu chứng minh', PICK], ['Email báo cáo rõ ràng, trung thực, an toàn dữ liệu', WRITE], ['Bước tiếp theo và chỉ số đúng nguyên nhân', PLAN], ['Khuyến nghị cho anh Hùng', ADVISE]],
    MISSION_006: [['Chọn đúng khoản trọng yếu, giải thích đúng nguyên nhân', PICK], ['Bản ghi nhớ rõ ràng, có số, bảo mật', WRITE], ['Hành động và chỉ số nhắm vào khoản lặp lại', PLAN], ['Khuyến nghị cho chị Vân', ADVISE]],
    MISSION_007: [['Luận điểm đúng bản chất, có số liệu', PICK], ['Bản tin rõ ràng, trung thực, đúng quy trình', WRITE], ['Cơ sở định giá và chỉ số theo dõi hợp lý', PLAN], ['Khuyến nghị cho chị Thu', ADVISE]],
    MISSION_008: [['Căn cứ đúng và có số liệu', PICK], ['Email đề xuất rõ ràng, giữ bảo mật nhà cung cấp', WRITE], ['Việc cần làm và chỉ số đúng rủi ro', PLAN], ['Khuyến nghị cho chị Hằng', ADVISE]],
    MISSION_009: [['Nhận định đúng và có số liệu', PICK], ['Email đề xuất rõ ràng, trung thực, an toàn dữ liệu', WRITE], ['Điều chỉnh và chỉ số đúng hiệu quả thật', PLAN], ['Khuyến nghị cho anh Khoa', ADVISE]],
    MISSION_010: [['Phát hiện đúng lỗi nghiêm trọng, có số liệu', PICK], ['Tin nhắn báo cáo rõ ràng, an toàn dữ liệu', WRITE], ['Việc sửa và chỉ số đúng rủi ro', PLAN], ['Khuyến nghị cho chị Ngọc', ADVISE]],
    MISSION_011: [['Điểm rủi ro đúng và có số liệu', PICK], ['Tờ trình rõ ràng, độc lập, bảo mật', WRITE], ['Điều kiện và chỉ số giám sát đúng rủi ro', PLAN], ['Ý kiến cho anh Tuấn', ADVISE]],
    MISSION_012: [['Yêu cầu cốt lõi đúng và có căn cứ', PICK], ['User story và tiêu chí nghiệm thu kiểm thử được', 'Người khác đọc là kiểm thử được, gồm cả trường hợp bị từ chối.'], ['Phạm vi bản đầu và chỉ số đúng vấn đề', PLAN], ['Đề xuất cho chị Phương', ADVISE]],
    MISSION_013: [["Phát hiện đúng sai lệch, có số liệu đối chiếu", PICK], ["Email đề nghị sửa đúng bên, rõ số cần sửa, giữ bảo mật", WRITE], ["Việc cần làm hợp lệ và chỉ số đúng rủi ro", PLAN], ["Ý kiến cho chị Mai", ADVISE]],
    MISSION_014: [["Tìm đúng nguyên nhân chênh lệch, có chứng từ", PICK], ["Báo cáo kiểm kê rõ ràng, trung thực, bảo vệ dữ liệu cá nhân", WRITE], ["Việc xử lý đúng quy trình và chỉ số đúng độ chính xác tồn", PLAN], ["Ý kiến cho anh Quang", ADVISE]],
    MISSION_015: [["Ưu tiên đúng vấn đề, có số liệu và nguyên nhân gốc", PICK], ["Trả lời khách đúng sự thật, trong quyền hạn, bảo vệ dữ liệu", WRITE], ["Việc xử lý gốc và chỉ số đo khách được giải quyết thật", PLAN], ["Ý kiến cho chị Ngân", ADVISE]],
    MISSION_016: [["Nhận định đúng mục tiêu bán hàng, có số liệu", PICK], ["Bài đăng hấp dẫn, đúng sự thật, đúng quy định", WRITE], ["Lịch nội dung và chỉ số đo đơn hàng thật", PLAN], ["Khuyến nghị cho chị Trang", ADVISE]],
    MISSION_017: [["Phát hiện đúng lỗi lương, có số tiền chênh", PICK], ["Email trình duyệt rõ ràng, có căn cứ, giữ bảo mật lương", WRITE], ["Xử lý đúng quy chế và chỉ số đúng chất lượng kỳ lương", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_018: [["Nhận định đúng, so tổng chi phí và rủi ro có số liệu", PICK], ["Email xác nhận rõ ràng, đúng người, không lộ thông tin nội bộ", WRITE], ["Phương án khả thi và chỉ số đo kết quả giao hàng", PLAN], ["Đề xuất cho anh Phong", ADVISE]],
    MISSION_019: [["Phát hiện đúng nguồn lệch, có số liệu", PICK], ["Email báo số đúng, rõ ràng, bảo vệ dữ liệu khách", WRITE], ["Sửa đúng gốc lỗi và chỉ số đo độ tin cậy", PLAN], ["Ý kiến cho chị Linh", ADVISE]],
    MISSION_020: [["Giải thích đúng khoản chênh, có số và cách xử lý", PICK], ["Email trình duyệt rõ ràng, có chứng từ, bảo mật sao kê", WRITE], ["Xử lý đúng nguyên tắc và chỉ số chất lượng khoá sổ", PLAN], ["Ý kiến cho chị Thu", ADVISE]],
    MISSION_021: [["Nhận định dựa trên kết quả công việc, có số liệu", PICK], ["Email đề xuất rõ ràng, có căn cứ, bảo mật điểm cá nhân", WRITE], ["Chương trình đúng nhu cầu và chỉ số đo hiệu quả thật", PLAN], ["Đề xuất cho chị Ngọc", ADVISE]],
    MISSION_022: [["Nguyên nhân đúng, giải thích được click bị mất", PICK], ["Email cho nhóm Web rõ ràng, có thứ tự ưu tiên, an toàn", WRITE], ["Việc sửa đúng quy định và chỉ số đo phục hồi", PLAN], ["Ý kiến cho anh Khôi", ADVISE]],
    MISSION_023: [["Ưu tiên đúng khoản nợ rủi ro, có số liệu", PICK], ["Thư nhắc nợ đúng người, có hoá đơn, lịch sự, bảo mật", WRITE], ["Xử lý đúng quy chế và chỉ số đo công nợ", PLAN], ["Ý kiến cho chị Thu", ADVISE]],
    MISSION_024: [["Nhận định đúng chỉ số giá trị, có độ chắc chắn", PICK], ["Email kết luận rõ ràng, nêu rủi ro, bảo vệ dữ liệu", WRITE], ["Bước tiếp an toàn và chỉ số quyết định đúng", PLAN], ["Ý kiến cho chị Mai Anh", ADVISE]],
    MISSION_025: [["Nhận định đúng nhu cầu khách và khả năng giao, có số liệu", PICK], ["Email đề xuất rõ ràng, đúng người, không lộ thông tin nội bộ", WRITE], ["Phương án làm được, trong quyền hạn, chỉ số đúng", PLAN], ["Ý kiến cho anh Dũng", ADVISE]],
    MISSION_026: [["Nhận định có bằng chứng, tách đúng điều sai và điều thật", PICK], ["Email gửi phóng viên trung thực, có bằng chứng, không đe doạ", WRITE], ["Hành động đúng đạo đức nghề và chỉ số đo dư luận", PLAN], ["Ý kiến cho chị Hương", ADVISE]],
    MISSION_027: [["Nguyên nhân có số liệu, kiểm chứng bằng dữ liệu", PICK], ["Email đề xuất hợp tác, rõ việc, bảo mật thông tin", WRITE], ["Giải pháp đúng nguyên nhân và chỉ số theo dõi đúng", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_028: [["Phát hiện đúng vấn đề của từng đơn, có số liệu", PICK], ["Email tình trạng đơn rõ ràng, có hạn, đúng phân quyền", WRITE], ["Xử lý đúng quy định và chỉ số chất lượng", PLAN], ["Ý kiến cho chị Lan", ADVISE]],
    MISSION_029: [["Thông điệp đúng nhu cầu khách, có bằng chứng", PICK], ["Brief rõ khách, thông điệp, điều không nói, bảo mật", WRITE], ["Hoạt động chứng minh thông điệp và chỉ số đo bán hàng", PLAN], ["Ý kiến cho anh Minh", ADVISE]],
    MISSION_030: [["Nhận định cân doanh thu, biên và tồn kho, có số liệu", PICK], ["Email nhà cung cấp có căn cứ hợp đồng, giữ bí mật thương mại", WRITE], ["Kế hoạch vừa chỗ kho và chỉ số sức khoẻ ngành hàng", PLAN], ["Ý kiến cho chị Vân", ADVISE]],
    MISSION_031: [["Phát hiện đúng khoản sai, trùng, rủi ro, có số liệu", PICK], ["Email xác minh đúng kênh, rõ việc, bảo mật", WRITE], ["Xử lý đúng quy định và chỉ số chất lượng thanh toán", PLAN], ["Ý kiến cho chị Thu", ADVISE]],
    MISSION_032: [["Nhận định theo khán giả và kết quả thật, có số liệu", PICK], ["Email mời hợp tác đúng đầu mối, minh bạch, bảo mật", WRITE], ["Kế hoạch trong ngân sách, đúng quy định, đo bằng đơn hàng", PLAN], ["Ý kiến cho chị Trang", ADVISE]],
    MISSION_033: [["Phát hiện đúng vấn đề chứng từ và doanh thu, có số liệu", PICK], ["Email điều chỉnh hoá đơn đúng người, đúng quy trình", WRITE], ["Xử lý đúng kỳ, đúng checklist, chỉ số chất lượng", PLAN], ["Ý kiến cho chị Thu", ADVISE]],
    MISSION_034: [["Nhận định về phân khúc, quyền đồng ý, cách đo, có số liệu", PICK], ["Email đúng nhóm, cá nhân hoá, có cách huỷ nhận tin", WRITE], ["Kế hoạch trong ngân sách, có đối chứng, chỉ số tăng thêm", PLAN], ["Ý kiến cho chị Quyên", ADVISE]],
    MISSION_035: [["Ưu tiên lỗi theo tác động, có số liệu", PICK], ["Email đúng chủ dữ liệu, rõ việc cần làm, bảo vệ dữ liệu cá nhân", WRITE], ["Xử lý tận gốc và chỉ số chất lượng", PLAN], ["Ý kiến cho chị Linh", ADVISE]],
    MISSION_036: [["Nhận định về người nghe, kênh, tin đồn, có số liệu", PICK], ["Thông báo rõ, đúng chính sách, đúng kênh, bảo mật", WRITE], ["Kênh phù hợp và chỉ số đo hiểu đúng", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_037: [["Tính đúng lượng cần đặt, hạn đặt, có số liệu", PICK], ["Email đặt hàng rõ số lượng, lịch giao, bảo mật", WRITE], ["Kế hoạch chia đợt, dự phòng và chỉ số thiếu/thừa", PLAN], ["Ý kiến cho anh Phong", ADVISE]],
    MISSION_038: [["Dự báo theo xác suất và vấn đề dữ liệu, có số liệu", PICK], ["Email đội bán hàng rõ việc, hạn, định nghĩa, bảo mật", WRITE], ["Quy trình giữ dữ liệu sạch và chỉ số chính xác", PLAN], ["Ý kiến cho anh Dũng", ADVISE]],
    MISSION_039: [["Nhận định về vấn đề gốc, năng suất, nhu cầu người, có số liệu", PICK], ["Email trưởng bộ phận rõ đề xuất, bảo mật thông tin cá nhân", WRITE], ["Kế hoạch sửa nguyên nhân và chỉ số người ở lại", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_040: [["Phát hiện đúng điểm yếu kiểm soát, có số liệu", PICK], ["Email chủ quy trình rõ việc, bảo mật nghi vấn", WRITE], ["Kiểm soát theo rủi ro và chỉ số cân bằng", PLAN], ["Ý kiến cho anh Khải", ADVISE]],
    MISSION_041: [["Nhận định về lợi nhuận, cửa hàng, công nợ, có số liệu", PICK], ["Email khách hàng rõ đề xuất, hợp tác, bảo mật", WRITE], ["Kế hoạch hợp tác cùng có lợi và chỉ số tiền thật", PLAN], ["Ý kiến cho anh Dũng", ADVISE]],
    MISSION_042: [["Đánh giá mô hình đúng cách, có số liệu", PICK], ["Email Vận hành rõ thử nghiệm, bảo vệ dữ liệu khách", WRITE], ["Triển khai có đối chứng, công bằng, chỉ số lợi ích thật", PLAN], ["Ý kiến cho anh Hưng", ADVISE]],
    MISSION_043: [["Nhận định về phễu, rào cản, nhất quán, có số liệu", PICK], ["Email triển khai rõ việc, đúng người, bảo vệ dữ liệu", WRITE], ["Hoạt động trả lời rào cản trong ngân sách, chỉ số thương hiệu", PLAN], ["Ý kiến cho chị Hằng", ADVISE]],
    MISSION_044: [["Nhận định rủi ro dựa trên dòng tiền, có số liệu", PICK], ["Email kết luận rõ, có điều kiện, bảo mật thông tin", WRITE], ["Điều kiện giảm đúng rủi ro và chỉ số giám sát sớm", PLAN], ["Ý kiến cho chị Mai", ADVISE]],
    MISSION_045: [["Nhận định về mức sử dụng, đào tạo, giá trị, có số liệu", PICK], ["Email khách rõ hành động, gắn mục tiêu của khách, bảo mật", WRITE], ["Kế hoạch sửa nguyên nhân và chỉ số kết quả khách", PLAN], ["Ý kiến cho chị Uyên", ADVISE]],
    MISSION_046: [["Phát hiện dựa trên bằng chứng, đúng mức", PICK], ["Email Ban kiểm toán rõ đánh giá, ghi ý kiến bộ phận, bảo mật", WRITE], ["Khuyến nghị sửa nguyên nhân, có chỉ số khắc phục", PLAN], ["Ý kiến cho chị Diệp", ADVISE]],
    MISSION_047: [["Nhận định về chấm lệch, công bằng, cơ sở chấm, có số liệu", PICK], ["Email trưởng bộ phận rõ việc, chuẩn chung, bảo mật", WRITE], ["Cải tiến sửa nguyên nhân và chỉ số chất lượng đánh giá", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_048: [["Nhận định về điểm nghẽn, bằng chứng, chi phí, có số liệu", PICK], ["Email đề xuất thử nghiệm rõ giả thuyết và cách đo", WRITE], ["Thử nghiệm đúng điểm nghẽn và chỉ số người mua thật", PLAN], ["Ý kiến cho anh Minh", ADVISE]],
    MISSION_049: [["Nhận định về nguyên nhân, hạn giao, phương án, có số liệu", PICK], ["Email khách minh bạch, có phương án và việc cần quyết định", WRITE], ["Xử lý kịp hạn, đúng hợp đồng, ngăn lặp lại", PLAN], ["Ý kiến cho chị Hương", ADVISE]],
    MISSION_050: [["Nhận định về lỗi số liệu, phân bổ, tác động, có số liệu", PICK], ["Email kết luận rõ, trung lập, bảo mật dữ liệu", WRITE], ["Đề xuất sửa số và cách tính, chỉ số chất lượng giá thành", PLAN], ["Ý kiến cho chị Thu", ADVISE]],
    MISSION_051: [["Nhận định về mẫu, câu hỏi, hành vi thật, có số liệu", PICK], ["Email nêu mức tin cậy, đề xuất và mốc quyết định", WRITE], ["Nghiên cứu tiếp đo hành vi thật, chỉ số quyết định", PLAN], ["Ý kiến cho chị Quyên", ADVISE]],
    MISSION_052: [["Nhận định về bước chậm, nguyên nhân số sai, có số liệu", PICK], ["Email người dùng dễ hiểu, có mốc thời gian, bảo mật", WRITE], ["Cải tiến sửa nguyên nhân gốc, chỉ số đúng giờ và đúng số", PLAN], ["Ý kiến cho anh Hưng", ADVISE]],
    MISSION_053: [["Nhận định về vật tư thiếu, đủ, dư, có số liệu", PICK], ["Email Mua hàng rõ vật tư, số lượng, ngày cần", WRITE], ["Kế hoạch đặt đúng vật tư, sửa dữ liệu tồn, chỉ số", PLAN], ["Ý kiến cho anh Phong", ADVISE]],
    MISSION_054: [["Nhận định về đường găng, nguyên nhân, trách nhiệm, có số liệu", PICK], ["Email nhóm dự án rõ việc, người, hạn, mốc quyết định", WRITE], ["Phương án nhắm đường găng, trong dự phòng, chỉ số tiến độ", PLAN], ["Ý kiến cho chị Vân", ADVISE]],
    MISSION_055: [["Nhận định về sai phạm đã xác minh, có số liệu", PICK], ["Email Giám đốc kho rõ việc, đúng quy định, bảo vệ người kiến nghị", WRITE], ["Hành động sửa sai, đối thoại, chỉ số tuân thủ", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_056: [["Dấu hiệu bất thường có số liệu, đối chiếu hồ sơ", PICK], ["Email đề xuất đúng kênh, dùng ngôn ngữ dấu hiệu, giữ bí mật", WRITE], ["Xử lý đúng quy trình, chỉ số chất lượng rà soát", PLAN], ["Ý kiến cho chị Diệp", ADVISE]],
    MISSION_057: [["Thông điệp trả lời điều khách quan tâm, có bằng chứng", PICK], ["Nội dung rõ lợi ích, đúng giọng, không tuyên bố sai", WRITE], ["Thử nghiệm và duyệt trước khi đăng, chỉ số hành vi", PLAN], ["Ý kiến cho chị Trang", ADVISE]],
    MISSION_058: [["Nhận định về dữ liệu, khuyến mãi, sai số, có số liệu", PICK], ["Email S&OP rõ con số, giả định, hạn chốt", WRITE], ["Kế hoạch đặt hàng xử lý cả thiếu và dư, chỉ số dự báo", PLAN], ["Ý kiến cho anh Phong", ADVISE]],
    MISSION_059: [["Nhận định về vấn đề khách, lợi ích, giá có lãi, có số liệu", PICK], ["Email báo giá rõ đề xuất, lợi ích bằng số, bảo mật", WRITE], ["Đề xuất có lãi, có cam kết, chỉ số khách quan tâm", PLAN], ["Ý kiến cho anh Dũng", ADVISE]],
    MISSION_060: [["Phát hiện về yêu cầu và giới hạn hệ thống, có số liệu", PICK], ["Email chốt phạm vi rõ quyết định, có phương án", WRITE], ["Đặc tả kiểm thử được, chỉ số nghiệm thu", PLAN], ["Ý kiến cho chị Lan", ADVISE]],
    MISSION_061: [["Lỗi bảng lương có số người, số tiền", PICK], ["Email Kế toán trưởng rõ việc, hạn, bảo mật", WRITE], ["Sửa kịp hạn và sửa gốc lỗi, chỉ số", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_062: [["Nhận định từ phản hồi đã làm sạch, gắn tác động, có số liệu", PICK], ["Email họp ưu tiên rõ đề xuất, số liệu, điều chưa chắc", WRITE], ["Quy trình phản hồi bớt thiên lệch, chỉ số quy trình", PLAN], ["Ý kiến cho anh Khoa", ADVISE]],
    MISSION_063: [["Vấn đề dữ liệu, phân quyền có số liệu", PICK], ["Email Quản lý dự án rõ việc, hạn, bảo mật", WRITE], ["Sửa kịp hạn, chặn lỗi lặp lại, chỉ số", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_064: [["Phát hiện có số liệu và nguyên nhân", PICK], ["Email Giám đốc Vận hành rõ kết luận, đúng quy định dữ liệu", WRITE], ["Đề xuất nhắm đúng nguyên nhân, chỉ số", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_065: [["Phát hiện có số liệu về trưng bày và chi phí", PICK], ["Email Giám đốc Kinh doanh rõ việc duyệt, hạn", WRITE], ["Kế hoạch trả theo kết quả, trong ngân sách, chỉ số", PLAN], ["Ý kiến cho chị Trang", ADVISE]],
    MISSION_066: [["Phát hiện có chi phí mỗi đơn và giới hạn kênh", PICK], ["Email khách hàng rõ việc duyệt, lý do, bảo mật", WRITE], ["Phân bổ đúng ngân sách, chỉ số đo đơn hàng", PLAN], ["Ý kiến cho chị Mai", ADVISE]],
    MISSION_067: [["Thiếu hụt có số tiền, thời gian, rủi ro", PICK], ["Email Tổng giám đốc rõ việc ký, hạn, so sánh", WRITE], ["Phương án rẻ nhất, có dự phòng, chỉ số", PLAN], ["Ý kiến cho chị Vân", ADVISE]],
    MISSION_068: [["Phát hiện có số liệu, chứng từ, so với trọng yếu", PICK], ["Email khách hàng rõ việc, hạn, không lộ hồ sơ nội bộ", WRITE], ["Thủ tục đủ bằng chứng, chỉ số", PLAN], ["Ý kiến cho anh Minh", ADVISE]],
    MISSION_069: [["Phát hiện có số liệu và chỗ tắc", PICK], ["Email IT kho rõ việc, thời điểm, cách kiểm tra", WRITE], ["Xử lý đúng nguyên nhân, chỉ số", PLAN], ["Ý kiến cho anh Khôi", ADVISE]],
    MISSION_070: [["Rủi ro có số liệu, gắn với ngày chạy", PICK], ["Email nhà tài trợ rõ trạng thái, quyết định, hạn", WRITE], ["Phương án gỡ đường găng, chỉ số", PLAN], ["Ý kiến cho chị Vân", ADVISE]],
    MISSION_071: [["Phát hiện có số liệu và đối chiếu", PICK], ["Email chủ sở hữu rõ việc, hạn, không gửi dữ liệu cá nhân", WRITE], ["Chuẩn hoá có chủ sở hữu, quyền theo nhu cầu, chỉ số", PLAN], ["Ý kiến cho chị Linh", ADVISE]],
    MISSION_072: [["Phân loại yêu cầu có số liệu, ngày công", PICK], ["Email khách hàng rõ việc chốt, hạn, ảnh hưởng", WRITE], ["Phạm vi trong ngân sách, dữ liệu sạch, chỉ số", PLAN], ["Ý kiến cho anh Tùng", ADVISE]],
    MISSION_073: [["Phát hiện có số liệu và nguyên nhân", PICK], ["Email Giám đốc Vận hành rõ việc, hạn, giữ ẩn danh", WRITE], ["Hành động nhắm đúng nguyên nhân, chỉ số", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_074: [["Phát hiện có số liệu về cơ cấu", PICK], ["Email Tổng giám đốc rõ đề xuất, quyết định, hạn", WRITE], ["Thiết kế lại quyền duyệt, chuyển đổi, chỉ số", PLAN], ["Ý kiến cho chị Hạnh", ADVISE]],
    MISSION_075: [["Phát hiện có số liệu về giá trị và gian lận", PICK], ["Email Kế toán trưởng rõ việc, số tiền, căn cứ", WRITE], ["Điều chỉnh theo giá trị thật, chỉ số", PLAN], ["Ý kiến cho chị Trang", ADVISE]],
    MISSION_076: [["Phát hiện có số liệu so với hợp đồng", PICK], ["Email khách hàng rõ việc, lựa chọn, mốc lịch", WRITE], ["Hướng xử lý giữ phạm vi và lịch, chỉ số", PLAN], ["Ý kiến cho anh Việt", ADVISE]],
    MISSION_077: [["Phát hiện có chi phí mỗi đơn, an toàn, dữ liệu", PICK], ["Email đơn vị tổ chức rõ việc, hạn, an toàn", WRITE], ["Phân bổ theo hiệu quả, an toàn, chỉ số", PLAN], ["Ý kiến cho chị Trang", ADVISE]],
    MISSION_078: [["Phát hiện có số liệu về nhu cầu và rủi ro", PICK], ["Email khách hàng rõ việc, lựa chọn, phí và rủi ro", WRITE], ["Phương án phù hợp nhu cầu, chỉ số", PLAN], ["Ý kiến cho anh Hoàng", ADVISE]],
    MISSION_079: [["Phát hiện có số liệu so với chính sách", PICK], ["Email khách hàng rõ hồ sơ, hạn, không hứa", WRITE], ["Cấu trúc khớp nguồn trả nợ, chỉ số", PLAN], ["Ý kiến cho anh Thắng", ADVISE]],
    MISSION_080: [["Phát hiện có số liệu so với ngưỡng", PICK], ["Email Khối Nguồn vốn rõ việc, hạn, đúng phương pháp", WRITE], ["Hành động giảm rủi ro theo chính sách, chỉ số", PLAN], ["Ý kiến cho chị Hà", ADVISE]],
    MISSION_081: [["Phát hiện có số liệu sau con số tiêu đề", PICK], ["Email Giám đốc Đầu tư rõ khuyến nghị, lý do, tuân thủ", WRITE], ["Khuyến nghị có điều kiện, tuân thủ, chỉ số", PLAN], ["Ý kiến cho anh Long", ADVISE]],
    MISSION_082: [["Phát hiện có số liệu về định giá và rủi ro", PICK], ["Email khách hàng rõ việc, cơ sở, không cam kết", WRITE], ["Kế hoạch định giá có cơ sở, bảo mật, chỉ số", PLAN], ["Ý kiến cho chị Ngọc", ADVISE]],
    MISSION_083: [["Điểm cần sửa có số liệu và chứng từ", PICK], ["Email khách hàng rõ số lượng, số tiền, bảo mật", WRITE], ["Xử lý theo chứng từ và chỉ số chất lượng hoá đơn", PLAN], ["Ý kiến cho chị Vân", ADVISE]]
  };
  function criteria(id) {
    const list = CRITERIA[id];
    return list ? `<details class="cx-crit"><summary>Bài được chấm theo 4 tiêu chí nào?</summary>
      <ol>${list.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join('')}</ol>
      <p>Bốn tiêu chí có trọng số bằng nhau (25% mỗi tiêu chí), mỗi tiêu chí là “Đạt” hoặc “Cần bổ sung”. Bạn sửa và nộp lại bao nhiêu lần cũng được.</p></details>` : '';
  }

  // ---------- 2. Career Fit Reflection ----------
  // Lưu ở {storageKey}-interest: level (mức hứng thú), tasks { loại việc: 1 | 0 | -1 }, liked / disliked (suy ra từ tasks, hub.js dùng), note.
  const LEVELS = ['Rất hứng thú', 'Khá hứng thú', 'Muốn tìm hiểu thêm', 'Chưa phù hợp với mình'];
  const RATE = [[1, 'Thích'], [0, 'Bình thường'], [-1, 'Không thích']];
  const fitOf = key => read(key + '-interest', {}) ?? {};
  // Bản cũ chỉ có "liked": coi như đã chọn Thích cho các việc đó.
  const tasksOf = f => f.tasks ?? Object.fromEntries((f.liked ?? []).map(x => [x, 1]));
  // tasks: [[loại việc, nhãn việc cụ thể trong case]]
  // Flow 2 (12/12): sau khi có kết quả, mở trang Hành trình để xem Competency Update, Career Reflection / Skill Progress và Next Steps.
  function flow2Link(key) {
    const m = /mission-(\d{3})/.exec(key);
    return m ? `<p class="cx-flow2"><a href="/#/hanh-trinh?m=MISSION_${m[1]}">Xem hồ sơ năng lực được cập nhật và bước tiếp theo →</a></p>` : '';
  }
  function reflectHtml(key, tasks) {
    const f = fitOf(key), t = tasksOf(f);
    return `<section class="cx-fit" data-cx-fit="${esc(key)}" data-cx-tasks="${esc(JSON.stringify(tasks))}">
      <h3>Nhìn lại: bạn hợp với phần việc nào? <small>30 giây · bạn có thể không thích cả nghề nhưng rất thích một phần của nó</small></h3>
      <p class="cx-q">Bạn có muốn làm công việc tương tự thường xuyên không?</p>
      <div class="cx-opts" role="group" aria-label="Mức độ hứng thú">${LEVELS.map(l => `<button type="button" aria-pressed="${f.level === l}" data-cx="level" data-v="${esc(l)}">${esc(l)}</button>`).join('')}</div>
      <p class="cx-q">Từng phần việc bạn vừa làm:</p>
      <ul class="cx-tasks">${tasks.map(([id, label]) => `<li><span>${esc(label)}</span><span class="cx-opts" role="group" aria-label="${esc(label)}">${RATE.map(([v, l]) => `<button type="button" aria-pressed="${t[id] === v}" data-cx="task" data-id="${esc(id)}" data-v="${v}">${l}</button>`).join('')}</span></li>`).join('')}</ul>
      <div class="cx-two">${[['hard', 'Phần khó nhất với bạn'], ['next', 'Phần bạn muốn làm tiếp']].map(([k, l]) => `<label class="cx-q">${l}<select data-cx-pick="${k}"><option value="">Chọn một phần</option>${tasks.map(([id, label]) => `<option value="${esc(id)}"${f[k] === id ? ' selected' : ''}>${esc(label)}</option>`).join('')}</select></label>`).join('')}</div>
      <label class="cx-q" for="cx-note">Điều gì khiến bạn thấy như vậy? <small>(không bắt buộc, chỉ mình bạn xem)</small></label>
      <textarea id="cx-note" rows="2" maxlength="400" data-cx-note placeholder="Ví dụ: thích lần ra nguyên nhân từ số liệu, ngại phần viết email…">${esc(f.note ?? '')}</textarea>
      ${f.level || Object.keys(t).length ? '<p class="cx-ok">✓ Đã lưu. <a href="/#/ho-so">Xem nhóm việc bạn hợp trong Hồ sơ →</a></p>' : ''}
      ${flow2Link(key)}
    </section>${shareHtml()}`;
  }
  function saveFit(key, patch) {
    const next = { ...fitOf(key), ...patch, updatedAt: Date.now() };
    if (next.tasks) {
      next.liked = Object.keys(next.tasks).filter(k => next.tasks[k] === 1);
      next.disliked = Object.keys(next.tasks).filter(k => next.tasks[k] === -1);
    }
    if (!next.level) delete next.level;
    write(key + '-interest', next);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cx]'), box = b?.closest('[data-cx-fit]');
    if (!box) return;
    const key = box.dataset.cxFit, f = fitOf(key), { cx, v, id } = b.dataset;
    if (cx === 'level') {
      saveFit(key, { level: f.level === v ? '' : v });
      window.vvTrack?.('fit_rated', { mission_id: 'MISSION_' + key.match(/mission-(\d{3})/)?.[1] });
    } else {
      const tasks = { ...tasksOf(f) };
      if (tasks[id] === +v) delete tasks[id]; else tasks[id] = +v;
      saveFit(key, { tasks });
    }
    const holder = document.createElement('div');
    holder.innerHTML = reflectHtml(key, JSON.parse(box.dataset.cxTasks));
    const fresh = holder.firstElementChild;
    box.replaceWith(fresh);
    [...fresh.querySelectorAll('[data-cx]')].find(x => x.dataset.cx === cx && x.dataset.v === v && x.dataset.id === id)?.focus({ preventScroll: true });
  });
  document.addEventListener('change', e => {
    const k = e.target.dataset?.cxPick;
    if (k) saveFit(e.target.closest('[data-cx-fit]').dataset.cxFit, { [k]: e.target.value });
    if (e.target.matches?.('[data-cx-minutes]')) write(MIN_KEY, +e.target.value);
  });
  document.addEventListener('input', e => {
    if (e.target.matches?.('[data-cx-note]')) saveFit(e.target.closest('[data-cx-fit]').dataset.cxFit, { note: e.target.value });
  });

  // ---------- 3. Nhịp làm việc của chế độ Thử sức ----------
  // Tình huống dùng chung mọi nghề; case nào cần riêng thì khai báo CASE.interrupts cùng cấu trúc.
  // step: hiện khi người học tới chặng đó (1 chọn, 2 viết, 3 lập kế hoạch). Phương án: [nhãn, mức 1|0|-1, nhận xét].
  const interrupts = manager => [
    { id: 'file', step: 1, from: 'Minh · phòng bên cạnh', tag: 'Tin nhắn chen ngang', text: 'Bạn ơi, gửi mình toàn bộ file số liệu bạn đang xem với, 5 phút nữa mình họp rồi!', options: [
      ['Gửi luôn cả thư mục cho nhanh', -1, 'Nhanh nhưng rủi ro: bạn chưa biết Minh cần gì và file có phần nào không được chia sẻ.'],
      [`Hỏi Minh cần đúng số nào, báo sẽ hỏi ${manager} rồi gửi phần được phép`, 1, 'Vừa giúp được đồng nghiệp, vừa giữ dữ liệu và không rời việc chính quá lâu.'],
      ['Để đó, không trả lời', 0, 'Bạn giữ được tập trung, nhưng Minh không biết có nên chờ hay không. Một câu hẹn giờ là đủ.']] },
    { id: 'status', step: 2, from: manager[0].toUpperCase() + manager.slice(1), tag: 'Quản lý hỏi tiến độ', text: 'Bài tới đâu rồi em? Có kịp hạn không?', options: [
      ['“Dạ sắp xong rồi ạ.”', 0, 'Lịch sự nhưng quản lý vẫn chưa biết còn gì và khi nào có.'],
      ['Báo rõ phần đã xong, phần còn lại, và hẹn báo ngay nếu vướng', 1, 'Rõ việc đã xong, việc còn lại và cam kết báo sớm: đúng thứ quản lý cần.'],
      ['Chưa trả lời, làm xong hẳn rồi báo một thể', -1, 'Im lặng khi được hỏi tiến độ khiến quản lý phải tự đoán rủi ro trễ hạn.']] },
    { id: 'conflict', step: 3, from: 'Nhóm chat dự án', tag: 'Hai đồng nghiệp trái ý', text: 'Phong: “Bỏ hết căn cứ đi, sếp chỉ đọc 3 dòng thôi.” Thảo: “Không được, thiếu căn cứ là bị trả về đấy!” Cả hai chờ bạn quyết.', options: [
      ['Theo Phong, cắt hết căn cứ', -1, 'Ngắn gọn nhưng mất căn cứ, quản lý sẽ phải hỏi lại.'],
      ['Theo Thảo, đưa tất cả vào', 0, 'Đủ căn cứ nhưng người đọc khó thấy kết luận ngay.'],
      ['Mở đầu bằng kết luận 3 dòng, căn cứ chính để ngay dưới, rồi báo lại cả hai', 1, 'Giải quyết được lo ngại của cả hai và chốt bằng nhu cầu của người đọc.']] }
  ];
  const CLOCK = 'vaoviec-case-clock-', MIN_KEY = 'vaoviec-case-minutes';
  // Hạn chót chốt theo lượt chơi khi bắt đầu; đổi lựa chọn chỉ áp dụng cho lượt sau.
  const minutesHtml = () => { const m = read(MIN_KEY, 0) || 25; return `<label class="cx-min">Hạn chót cho chế độ Thử sức <select data-cx-minutes>${[[15, '15 phút, áp lực cao'], [25, '25 phút, như đề xuất'], [40, '40 phút, thong thả hơn']].map(([v, l]) => `<option value="${v}"${v === m ? ' selected' : ''}>${l}</option>`).join('')}</select></label>`; };

  // ---------- 5. Nhận bàn giao từ bước trước của chuỗi ----------
  // Thứ tự khớp PRACTICE.chain trong practice-data.js. Ghi chú bàn giao viết ở trang Bên trong doanh nghiệp.
  const CHAIN = [['MISSION_008', 'Mua hàng'], ['MISSION_004', 'Nội dung'], ['MISSION_010', 'Vận hành sàn'], ['MISSION_009', 'Quảng cáo'], ['MISSION_006', 'Tài chính']];
  function handoffHtml(id) {
    const i = CHAIN.findIndex(c => c[0] === id), prev = CHAIN[i - 1];
    if (!prev) return '';
    const sub = read(`vaoviec-workspace-mission-${prev[0].slice(-3)}-v1`, {})?.submission, note = read('vaoviec-user-practice', {})?.handoff?.[prev[0]];
    const rec = sub?.payload?.recommendation;
    return rec ? `<details class="cx-crit" open><summary>${esc(prev[1])} bàn giao cho bạn</summary>${note ? `<p class="cx-hand"><strong>Ghi chú bạn viết ở bước trước:</strong> ${esc(note)}</p>` : ''}<p class="cx-hand">${esc(rec.length > 500 ? rec.slice(0, 497) + '…' : rec)}</p><p>Đây là kết quả bạn làm ở bước trước của chuỗi. Số liệu hai case độc lập: dùng để hiểu bối cảnh, không trích vào bài này.</p></details>` : '';
  }
  const fmt = ms => { const s = Math.floor(ms / 1000); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  let P = null, st = null, card = null, waiting = 0, last = Date.now(), ticks = 0;
  // Trạng thái theo lượt chơi, chỉ lưu trên máy này: { id, used: ms đã làm (chỉ đếm khi trang đang mở), got: { tình huống: số phương án, -1 = bỏ qua } }
  function state() {
    const id = P.attempt();
    if (!id) return null;
    if (st?.id !== id) { st = read(CLOCK + P.id, {}); if (st.id !== id) st = { id, used: 0, got: {} }; }
    return st;
  }
  const persist = () => { if (st) write(CLOCK + P.id, st); };
  const limit = () => { const s = state(); if (s && !s.min) s.min = read(MIN_KEY, 0) || P.minutes; return (s?.min ?? P.minutes) * 60000; };
  const list = () => (typeof CASE !== 'undefined' && CASE.interrupts) || interrupts(P.manager);
  function chip() {
    let el = document.querySelector('.cx-clock');
    const s = P.active() && state();
    if (!s) { el?.remove(); return; }
    if (!el) {
      el = document.createElement('span');
      el.className = 'cx-clock';
      el.title = 'Chỉ đếm khi trang đang mở. Hết giờ vẫn làm tiếp và nộp được.';
      document.querySelector('.case-context-labels')?.append(el);
    }
    const left = limit() - s.used;
    el.textContent = left >= 0 ? `Còn ${fmt(left)}` : `Trễ hạn ${fmt(-left)}`;
    el.classList.toggle('soon', left >= 0 && left < 300000);
    el.classList.toggle('late', left < 0);
  }
  function hide() { clearTimeout(waiting); waiting = 0; card?.remove(); card = null; }
  function showCard(it) {
    card = document.createElement('section');
    card.className = 'cx-msg';
    card.setAttribute('role', 'status');
    card.innerHTML = `<header><span>${esc(it.tag)}</span><button type="button" data-cxm="-1" aria-label="Bỏ qua tin nhắn">×</button></header><strong>${esc(it.from)}</strong><p>${esc(it.text)}</p><div>${it.options.map((o, i) => `<button type="button" data-cxm="${i}">${esc(o[0])}</button>`).join('')}</div>`;
    card.addEventListener('click', e => {
      const b = e.target.closest('[data-cxm]');
      if (!b) return;
      state().got[it.id] = +b.dataset.cxm;
      persist(); hide();
      if (+b.dataset.cxm >= 0) window.vvToast?.('Đã trả lời. Nhận xét về cách xử lý có trong phần kết quả.', 'info', 2600);
    });
    document.body.append(card);
  }
  // Gọi khi người học sang chặng n. Tin nhắn tới sau vài giây, khi họ đang tập trung; mỗi chặng tối đa một tin.
  function step(n) {
    if (!P?.active() || card || waiting) return;
    const s = state(), it = s && list().find(x => x.step <= n && s.got[x.id] === undefined);
    if (it) waiting = setTimeout(() => { waiting = 0; if (P.active() && !card) showCard(it); }, 12000);
  }
  function tick() {
    const now = Date.now(), dt = Math.min(now - last, 2000);
    last = now;
    if (!P.active()) hide();
    const s = P.active() && state();
    if (s && !document.hidden) {
      const before = limit() - s.used, left = before - dt;
      s.used += dt;
      if (before >= 300000 && left < 300000) window.vvToast?.('Còn 5 phút tới hạn gửi.', 'info', 4000);
      if (before >= 0 && left < 0) window.vvToast?.('Đã quá hạn. Bạn vẫn làm tiếp và nộp được, bài sẽ ghi là trễ hạn.', 'error', 5000);
      if (++ticks % 5 === 0) persist();
    }
    chip();
  }
  // Ảnh chụp khi nộp bài, lưu kèm bài nộp. Gọi TRƯỚC khi gán submission.
  function snapshot() {
    const s = P?.active() && state();
    if (!s) return null;
    persist();
    return { used: s.used, limit: limit(), items: list().filter(x => s.got[x.id] !== undefined).map(x => {
      const o = x.options[s.got[x.id]];
      return { tag: x.tag, choice: o?.[0] ?? 'Bỏ qua tin nhắn', mark: o?.[1] ?? 0, note: o?.[2] ?? 'Bạn giữ được tập trung, nhưng người gửi không biết khi nào có câu trả lời.' };
    }) };
  }
  function paceHtml(p) {
    if (!p) return '';
    const late = p.used > p.limit;
    return `<section class="cx-pace"><h3>Nhịp làm việc <small>Chế độ Thử sức · không tính vào 4 tiêu chí</small></h3>
      <p><strong class="${late ? 'late' : 'ok'}">${late ? `Trễ hạn ${fmt(p.used - p.limit)}` : 'Đúng hạn'}</strong> · làm trong ${fmt(p.used)} / ${fmt(p.limit)}</p>
      ${p.items.length ? `<ul>${p.items.map(i => `<li class="m${i.mark}"><strong>${esc(i.tag)}</strong><span>Bạn chọn: ${esc(i.choice)}</span><span>${esc(i.note)}</span></li>`).join('')}</ul>` : ''}</section>`;
  }
  function init(opts) { P = { minutes: 25, ...opts }; last = Date.now(); chip(); setInterval(tick, 1000); addEventListener('pagehide', persist); }

  // Màn xem lại trước khi nộp (tab "chỗ tick đồng ý" mục 2): Sửa bài / Nộp bài để AI chấm.
  function confirmSubmit(version) {
    if (!window.vvConfirm) return Promise.resolve(true);
    return window.vvConfirm({
      title: version > 1 ? `Nộp phiên bản ${version} để AI chấm?` : 'Nộp bài để AI chấm?',
      message: 'Nội dung bài làm được gửi tới Gemini của Google để chấm theo tiêu chí của nhiệm vụ và lưu thành một phiên bản. Bài nộp không tự công khai; bạn vẫn sửa và nộp lại được.',
      confirmLabel: 'Nộp bài để AI chấm', cancelLabel: 'Sửa bài'
    });
  }
  // Công tắc "Chia sẻ hồ sơ với nhà tuyển dụng" dưới phản hồi bài mô phỏng, dùng chung trạng thái với Career Map (vaoviec-user-share).
  const SHARE_KEY = 'vaoviec-user-share';
  function shareHtml() {
    const on = !!read(SHARE_KEY)?.on;
    return `<div class="cx-share"><button type="button" role="switch" aria-checked="${on}" class="cx-switch" data-cx-share aria-labelledby="cx-share-l" aria-describedby="cx-share-d"><i aria-hidden="true"></i></button>
      <div><strong id="cx-share-l">Chia sẻ hồ sơ với nhà tuyển dụng</strong><p id="cx-share-d">Cho phép nhà tuyển dụng đối tác xem hồ sơ tuyển dụng của bạn để liên hệ về cơ hội phù hợp.</p>
      <small>Chỉ chia sẻ hồ sơ tuyển dụng đã lập; bài vừa làm và điểm AI không tự được gửi. <a href="/#/dieu-khoan?muc=chia-se">Họ thấy những gì?</a></small></div></div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cx-share]');
    if (!b) return;
    const on = b.getAttribute('aria-checked') !== 'true';
    write(SHARE_KEY, { on, at: Date.now() });
    document.querySelectorAll('[data-cx-share]').forEach(x => x.setAttribute('aria-checked', String(on)));
    window.vvToast?.(on ? 'Đã bật chia sẻ hồ sơ tuyển dụng với nhóm nhà tuyển dụng đối tác.' : 'Đã tắt chia sẻ. Đối tác không còn xem được hồ sơ của bạn trên VAOVIEC.', 'success', 4200);
  });
  // Phase 1 (12/12/2026): mời chia sẻ cách làm lên Cộng đồng. Trang soạn bài tự đọc điểm 4 tiêu chí của bản mới nhất; không gửi nội dung bài nộp.
  function communityHtml(id) {
    if (!/^MISSION_\d{3}$/.test(id ?? '')) return '';
    return `<div class="cx-community"><div><strong>Chia sẻ cách bạn làm lên Cộng đồng</strong><p>Kể hướng tiếp cận và điểm 4 tiêu chí để người khác học hỏi. Đừng dán nguyên bài nộp, để không lộ đáp án.</p></div><a class="cx-community-btn" href="/#/cong-dong/viet?m=${id}">Chia sẻ lên cộng đồng</a></div>
      <details class="cx-refs" data-cx-refs="${id}"><summary>Xem bài tham khảo của bạn khác (đạt từ 3/4 tiêu chí)</summary><div class="cx-refs-body" aria-live="polite"><p>Mở sau khi bạn đã nộp bài. Tên người viết luôn được ẩn.</p></div></details>`;
  }
  // Phase 2 (12/12/2026): bài tham khảo ẩn danh. Server chỉ trả bài khi tài khoản đã nộp nhiệm vụ này.
  document.addEventListener('click', async e => {
    const sum = e.target.closest('.cx-refs > summary'), box = sum?.parentElement;
    if (!box || box.open || box.dataset.loaded) return;
    const body = box.querySelector('.cx-refs-body');
    body.innerHTML = '<p>Đang tải…</p>';
    try {
      const r = await fetch('/api/community?refs=' + encodeURIComponent(box.dataset.cxRefs), { credentials: 'same-origin' });
      const out = await r.json().catch(() => ({}));
      if (!r.ok) { body.innerHTML = `<p>${esc(out.error || 'Chưa tải được bài tham khảo.')}</p>${r.status === 401 ? '<p><a href="/#/ho-so">Đăng nhập</a> để đồng bộ bài nộp và mở bài tham khảo.</p>' : ''}`; return; }
      box.dataset.loaded = '1';
      body.innerHTML = out.items?.length ? `<ol class="cx-refs-list">${out.items.map(p => `<li><p class="cx-refs-meta"><strong>${p.score?.pass ?? '?'}/4 tiêu chí Đạt</strong>${(p.score?.criteria ?? []).map(c => `<span class="${c.ok ? 'ok' : ''}">${c.ok ? '✓' : '○'} ${esc(c.title)}</span>`).join('')}</p><h4>${esc(p.title)}</h4><p class="cx-refs-text">${esc(p.body).replace(/\n/g, '<br>')}</p><a href="/#/cong-dong/bai/${encodeURIComponent(p.id)}">Xem và bình luận trên Cộng đồng →</a></li>`).join('')}</ol><p class="cx-refs-note">Đây là cách người khác tiếp cận, không phải đáp án duy nhất. Dùng để so sánh rồi tự sửa bài theo cách của bạn.</p>`
        : '<p>Chưa có bài tham khảo cho nhiệm vụ này. Khi đạt từ 3/4 tiêu chí, bạn có thể chia sẻ và cho phép dùng làm bài tham khảo.</p>';
    } catch { body.innerHTML = '<p>Không kết nối được. Thử lại sau.</p>'; }
  });
  return { community: communityHtml, minutes: minutesHtml, handoff: handoffHtml, criteria, reflect: reflectHtml, pace: { init, step, snapshot, html: paceHtml }, confirmSubmit, share: shareHtml };
})();
window.caseX = caseX;
