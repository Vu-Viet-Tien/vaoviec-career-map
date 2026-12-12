// Ngân hàng bài test năng lực (Phase 4, 12/12/2026). Nội dung do đội VAOVIEC. tự soạn, số liệu gắn công ty giả lập NOVA Commerce.
// Mỗi bộ: { id, type, title, mins, intro, table?, qs: [{ q, o: [phương án], a: chỉ số đáp án đúng trong o, e: lời giải }] }
// Dạng verbal dùng 3 phương án cố định Đúng / Sai / Không thể kết luận; các dạng khác được trộn thứ tự phương án khi làm.
const APTITUDE = (() => {
  const TFC = ["Đúng", "Sai", "Không thể kết luận"];
  const v = (q, a, e) => ({ q, o: TFC, a, e });
  const types = {
    numerical: { name: "Numerical", vi: "Tư duy số liệu", desc: "Đọc bảng số, tính tỷ lệ, tăng trưởng, chênh lệch.", fixed: false },
    verbal: { name: "Verbal", vi: "Đọc hiểu", desc: "Đọc đoạn văn, chọn Đúng / Sai / Không thể kết luận.", fixed: true },
    logical: { name: "Logical", vi: "Tư duy logic", desc: "Tìm quy luật dãy số, suy luận từ điều kiện.", fixed: false },
    sjt: { name: "Situational Judgment", vi: "Tình huống công việc", desc: "Chọn cách xử lý phù hợp nhất trong tình huống thực tế.", fixed: false }
  };
  const sets = [
    { id: "num-1", type: "numerical", title: "Doanh thu theo kênh quý 3", mins: 12,
      intro: "Bảng doanh thu (tỷ đồng) theo kênh bán của NOVA Commerce trong quý 3.",
      table: [["Kênh", "Tháng 7", "Tháng 8", "Tháng 9"], ["App", "12,0", "13,5", "15,0"], ["Website", "8,0", "7,6", "7,2"], ["Sàn TMĐT", "10,0", "11,0", "12,1"], ["Cửa hàng", "5,0", "5,0", "4,5"]],
      qs: [
        { q: "Tổng doanh thu tháng 9 là bao nhiêu tỷ đồng?", o: ["38,8", "37,1", "39,4", "36,5"], a: 0, e: "15,0 + 7,2 + 12,1 + 4,5 = 38,8." },
        { q: "Doanh thu App tháng 9 tăng bao nhiêu % so với tháng 8?", o: ["11,1%", "10,0%", "12,5%", "9,1%"], a: 0, e: "15,0 / 13,5 − 1 ≈ 0,111 = 11,1%." },
        { q: "Sàn TMĐT chiếm bao nhiêu % tổng doanh thu tháng 9?", o: ["31,2%", "29,6%", "32,6%", "28,4%"], a: 0, e: "12,1 / 38,8 ≈ 31,2%." },
        { q: "Doanh thu Website tháng 9 giảm bao nhiêu % so với tháng 7?", o: ["10%", "5%", "9%", "12%"], a: 0, e: "7,2 / 8,0 = 0,9, tức giảm 10%. Bẫy: so với tháng 8 thay vì tháng 7 (chỉ giảm 5,3%)." },
        { q: "Tổng doanh thu App cả quý 3 là bao nhiêu tỷ đồng?", o: ["40,5", "39,5", "41,0", "42,5"], a: 0, e: "12,0 + 13,5 + 15,0 = 40,5." },
        { q: "Kênh nào tăng trưởng mạnh nhất từ tháng 7 đến tháng 9?", o: ["App", "Sàn TMĐT", "Website", "Cửa hàng"], a: 0, e: "App +25% (12 → 15), Sàn +21% (10 → 12,1). Website và Cửa hàng giảm." },
        { q: "Nếu doanh thu App tháng 10 tăng thêm 10% so với tháng 9, con số sẽ là?", o: ["16,5", "16,0", "17,0", "15,5"], a: 0, e: "15,0 × 1,1 = 16,5." },
        { q: "Cửa hàng chiếm bao nhiêu % tổng doanh thu cả quý 3?", o: ["13,1%", "12,4%", "14,5%", "11,8%"], a: 0, e: "Cửa hàng: 14,5. Tổng quý: 35,0 + 37,1 + 38,8 = 110,9. 14,5 / 110,9 ≈ 13,1%." },
        { q: "Tháng 9, doanh thu App cao hơn Website bao nhiêu tỷ đồng?", o: ["7,8", "6,8", "7,4", "8,2"], a: 0, e: "15,0 − 7,2 = 7,8." },
        { q: "Mục tiêu quý 4 là tăng 8% so với tổng quý 3. Mục tiêu đó khoảng bao nhiêu tỷ đồng?", o: ["119,8", "117,4", "118,9", "121,2"], a: 0, e: "110,9 × 1,08 ≈ 119,8." }
      ] },
    { id: "num-2", type: "numerical", title: "Hiệu quả quảng cáo tháng 11", mins: 12,
      intro: "Chi phí và kết quả quảng cáo theo kênh của NOVA Commerce trong tháng 11. Chi phí và doanh thu tính bằng triệu đồng.",
      table: [["Kênh", "Chi phí", "Lượt nhấp", "Đơn hàng", "Doanh thu"], ["Facebook", "120", "40.000", "800", "400"], ["Google", "150", "30.000", "900", "540"], ["TikTok", "90", "45.000", "450", "180"], ["Email", "10", "5.000", "250", "125"]],
      qs: [
        { q: "Chi phí mỗi lượt nhấp (CPC) của Google là bao nhiêu?", o: ["5.000đ", "3.000đ", "4.000đ", "6.000đ"], a: 0, e: "150.000.000 / 30.000 = 5.000đ." },
        { q: "Tỷ lệ chuyển đổi (đơn / lượt nhấp) của Email là?", o: ["5%", "2%", "3%", "8%"], a: 0, e: "250 / 5.000 = 5%." },
        { q: "ROAS (doanh thu / chi phí) của TikTok là?", o: ["2,0", "1,5", "2,5", "3,0"], a: 0, e: "180 / 90 = 2,0." },
        { q: "Kênh nào có ROAS cao nhất?", o: ["Email", "Facebook", "Google", "TikTok"], a: 0, e: "Email 12,5; Google 3,6; Facebook 3,3; TikTok 2,0. Bẫy: chọn kênh có doanh thu lớn nhất." },
        { q: "Chi phí cho mỗi đơn hàng của Facebook là?", o: ["150.000đ", "120.000đ", "180.000đ", "200.000đ"], a: 0, e: "120.000.000 / 800 = 150.000đ." },
        { q: "Tổng chi phí quảng cáo tháng 11 là bao nhiêu triệu?", o: ["370", "360", "380", "390"], a: 0, e: "120 + 150 + 90 + 10 = 370." },
        { q: "Giá trị trung bình mỗi đơn từ Google là?", o: ["600.000đ", "500.000đ", "550.000đ", "650.000đ"], a: 0, e: "540.000.000 / 900 = 600.000đ." },
        { q: "Chuyển 30 triệu từ TikTok sang Google. Nếu chi phí mỗi đơn của Google giữ nguyên, Google có thêm bao nhiêu đơn?", o: ["180", "150", "200", "240"], a: 0, e: "Chi phí mỗi đơn Google = 150tr / 900 ≈ 166.667đ. 30tr / 166.667 = 180 đơn." },
        { q: "ROAS chung của cả bốn kênh xấp xỉ bao nhiêu?", o: ["3,4", "2,9", "3,1", "3,7"], a: 0, e: "Tổng doanh thu 1.245 / tổng chi phí 370 ≈ 3,4. Bẫy: lấy trung bình ROAS của bốn kênh." },
        { q: "Tỷ lệ chuyển đổi chung của cả bốn kênh là?", o: ["2%", "1,5%", "2,5%", "3%"], a: 0, e: "Tổng đơn 2.400 / tổng lượt nhấp 120.000 = 2%." }
      ] },
    { id: "num-3", type: "numerical", title: "Kho và giao hàng tháng 11", mins: 12,
      intro: "Số liệu vận hành của ba kho NOVA Commerce trong tháng 11. Chi phí giao tính bằng triệu đồng.",
      table: [["Kho", "Đơn", "Giao đúng hạn", "Hoàn hàng", "Chi phí giao"], ["Hà Nội", "20.000", "18.400", "600", "500"], ["Đà Nẵng", "6.000", "5.700", "120", "168"], ["TP.HCM", "30.000", "27.000", "1.200", "690"]],
      qs: [
        { q: "Tỷ lệ giao đúng hạn của kho Hà Nội là?", o: ["92%", "90%", "94%", "96%"], a: 0, e: "18.400 / 20.000 = 92%." },
        { q: "Kho nào có tỷ lệ giao đúng hạn cao nhất?", o: ["Đà Nẵng", "Hà Nội", "TP.HCM", "Ba kho bằng nhau"], a: 0, e: "Đà Nẵng 95%, Hà Nội 92%, TP.HCM 90%. Bẫy: chọn kho có nhiều đơn đúng hạn nhất." },
        { q: "Chi phí giao cho mỗi đơn ở kho TP.HCM là?", o: ["23.000đ", "21.000đ", "25.000đ", "28.000đ"], a: 0, e: "690.000.000 / 30.000 = 23.000đ." },
        { q: "Tỷ lệ hoàn hàng của kho TP.HCM là?", o: ["4%", "2%", "3%", "5%"], a: 0, e: "1.200 / 30.000 = 4%." },
        { q: "Tổng số đơn của ba kho là?", o: ["56.000", "54.000", "58.000", "60.000"], a: 0, e: "20.000 + 6.000 + 30.000 = 56.000." },
        { q: "Tỷ lệ giao đúng hạn của toàn hệ thống xấp xỉ?", o: ["91,3%", "90,5%", "92,0%", "92,6%"], a: 0, e: "51.100 / 56.000 ≈ 91,3%. Bẫy: lấy trung bình ba tỷ lệ (92,3%)." },
        { q: "Kho nào có chi phí giao mỗi đơn cao nhất?", o: ["Đà Nẵng", "Hà Nội", "TP.HCM", "Ba kho bằng nhau"], a: 0, e: "Hà Nội 25.000đ, Đà Nẵng 28.000đ, TP.HCM 23.000đ." },
        { q: "Nếu kho TP.HCM giảm tỷ lệ hoàn hàng xuống 3%, số đơn hoàn giảm bao nhiêu?", o: ["300", "200", "400", "600"], a: 0, e: "3% × 30.000 = 900. 1.200 − 900 = 300." },
        { q: "Kho Hà Nội chiếm khoảng bao nhiêu % tổng đơn?", o: ["35,7%", "33,3%", "37,5%", "40,0%"], a: 0, e: "20.000 / 56.000 ≈ 35,7%." },
        { q: "Toàn hệ thống có bao nhiêu đơn giao trễ hạn?", o: ["4.900", "4.300", "5.200", "5.600"], a: 0, e: "56.000 − 51.100 = 4.900." }
      ] },

    { id: "ver-1", type: "verbal", title: "Chính sách đổi trả và khách quay lại", mins: 10,
      intro: "Đoạn 1: Từ tháng 9, NOVA Commerce cho phép khách đổi trả trong 15 ngày thay vì 7 ngày như trước. Chính sách áp dụng cho mọi đơn mua trên app và website, trừ hàng giảm giá trên 50% và mỹ phẩm đã mở niêm phong. Phòng Chăm sóc khách hàng dự kiến số yêu cầu đổi trả sẽ tăng khoảng 20% trong quý đầu áp dụng. Để giảm tải, công ty bổ sung 6 nhân viên thời vụ cho tổng đài.\n\nĐoạn 2: Báo cáo nội bộ cho thấy 62% khách mua lần đầu trên app không quay lại trong 90 ngày. Nhóm khách nhận mã giảm giá trong 7 ngày đầu có tỷ lệ quay lại cao gấp đôi nhóm không nhận. Tuy vậy, báo cáo chưa tách riêng ảnh hưởng của mã giảm giá với ảnh hưởng của mùa mua sắm cuối năm.",
      qs: [
        v("Đoạn 1: Trước tháng 9, khách có 7 ngày để đổi trả.", 0, "Đoạn văn nói rõ \"thay vì 7 ngày như trước\"."),
        v("Đoạn 1: Mỹ phẩm đã mở niêm phong mua trên app không được đổi trả theo chính sách mới.", 0, "Đây là một trong hai trường hợp bị loại trừ."),
        v("Đoạn 1: Đơn mua trên sàn thương mại điện tử cũng được đổi trả trong 15 ngày.", 2, "Đoạn văn chỉ nhắc app và website, không nói gì về sàn. Không đủ thông tin."),
        v("Đoạn 1: Số yêu cầu đổi trả chắc chắn sẽ tăng 20%.", 1, "Đoạn văn nói \"dự kiến khoảng 20%\", không phải chắc chắn."),
        v("Đoạn 1: Công ty tuyển thêm nhân viên chính thức cho tổng đài.", 1, "Đoạn văn nói nhân viên thời vụ."),
        v("Đoạn 2: Hơn một nửa khách mua lần đầu trên app không quay lại trong 90 ngày.", 0, "62% là hơn một nửa."),
        v("Đoạn 2: Mã giảm giá là nguyên nhân khiến khách quay lại nhiều hơn.", 2, "Báo cáo chưa tách ảnh hưởng của mùa mua sắm, nên chưa kết luận được quan hệ nhân quả."),
        v("Đoạn 2: 38% khách mua lần đầu trên app có quay lại trong 90 ngày.", 0, "100% − 62% = 38%."),
        v("Đoạn 2: Nhóm không nhận mã có tỷ lệ quay lại cao hơn nhóm nhận mã.", 1, "Ngược lại: nhóm nhận mã cao gấp đôi."),
        v("Đoạn 2: Báo cáo đã loại trừ ảnh hưởng của mùa mua sắm cuối năm.", 1, "Đoạn văn nói báo cáo chưa tách riêng ảnh hưởng này.")
      ] },
    { id: "ver-2", type: "verbal", title: "Giao hàng 4 giờ và bảng điều khiển", mins: 10,
      intro: "Đoạn 1: Từ quý 1, NOVA Commerce chuyển 40% đơn nội thành TP.HCM sang một đối tác giao hàng mới. Đối tác mới cam kết giao trong 4 giờ, với phí cao hơn 12% so với đối tác cũ. Sau một tháng thử nghiệm, tỷ lệ khách đánh giá 5 sao cho khâu giao hàng tăng từ 71% lên 80%. Ban giám đốc sẽ quyết định có mở rộng hay không sau khi xem chi phí cả quý.\n\nĐoạn 2: Nhóm Dữ liệu đề xuất thay báo cáo doanh thu hằng tuần bằng một bảng điều khiển cập nhật mỗi ngày. Theo đề xuất, trưởng phòng kinh doanh có thể tự lọc số liệu theo kênh và khu vực. Chi phí triển khai ước tính 80 triệu đồng, chủ yếu cho bản quyền phần mềm. Phòng Tài chính chưa phê duyệt ngân sách này.",
      qs: [
        v("Đoạn 1: Đối tác mới thu phí cao hơn đối tác cũ.", 0, "Cao hơn 12%."),
        v("Đoạn 1: Toàn bộ đơn nội thành TP.HCM đã chuyển sang đối tác mới.", 1, "Chỉ 40%."),
        v("Đoạn 1: Tỷ lệ đánh giá 5 sao tăng 9 điểm phần trăm sau tháng thử nghiệm.", 0, "80% − 71% = 9 điểm phần trăm."),
        v("Đoạn 1: Ban giám đốc đã quyết định mở rộng hợp tác.", 1, "Ban giám đốc mới \"sẽ quyết định\" sau khi xem chi phí cả quý."),
        v("Đoạn 1: Trong tháng thử nghiệm, mọi đơn đều được giao trong 4 giờ.", 2, "Cam kết không có nghĩa là luôn đạt. Đoạn văn không có số liệu này."),
        v("Đoạn 2: Hiện báo cáo doanh thu được gửi hằng tuần.", 0, "Đề xuất là thay báo cáo doanh thu hằng tuần, tức hiện đang có báo cáo tuần."),
        v("Đoạn 2: Bảng điều khiển mới đã được triển khai.", 1, "Đây mới là đề xuất, ngân sách chưa được duyệt."),
        v("Đoạn 2: Phần lớn chi phí triển khai dành cho bản quyền phần mềm.", 0, "\"Chủ yếu cho bản quyền phần mềm\"."),
        v("Đoạn 2: Trưởng phòng kinh doanh muốn có bảng điều khiển mới.", 2, "Đề xuất đến từ nhóm Dữ liệu; không biết ý trưởng phòng kinh doanh."),
        v("Đoạn 2: Phòng Tài chính đã từ chối ngân sách 80 triệu.", 2, "\"Chưa phê duyệt\" khác với \"đã từ chối\". Bẫy thường gặp.")
      ] },
    { id: "ver-3", type: "verbal", title: "Tuyển thực tập sinh và làm việc linh hoạt", mins: 10,
      intro: "Đoạn 1: Chương trình Thực tập sinh NOVA năm nay nhận 30 bạn cho 5 phòng ban. Ứng viên làm bài test trực tuyến, sau đó những bạn đạt từ 70 điểm trở lên được mời phỏng vấn nhóm. Năm ngoái chương trình nhận 1.200 hồ sơ; năm nay số hồ sơ tăng 25%. Phòng Nhân sự cho biết không ưu tiên ngành học cụ thể nào.\n\nĐoạn 2: Khảo sát 400 nhân viên NOVA cho thấy 68% muốn làm việc từ xa ít nhất một ngày mỗi tuần. Trong nhóm nhân viên kho, tỷ lệ này chỉ là 15%, chủ yếu vì công việc cần có mặt tại chỗ. Công ty sẽ thử nghiệm chế độ làm việc linh hoạt cho khối văn phòng từ tháng 3.",
      qs: [
        v("Đoạn 1: Năm nay chương trình nhận 1.500 hồ sơ.", 0, "1.200 × 1,25 = 1.500."),
        v("Đoạn 1: Mỗi phòng ban nhận đúng 6 thực tập sinh.", 2, "30 bạn cho 5 phòng ban không có nghĩa là chia đều."),
        v("Đoạn 1: Ứng viên đạt 65 điểm bài test vẫn được mời phỏng vấn nhóm.", 1, "Ngưỡng là từ 70 điểm."),
        v("Đoạn 1: Sinh viên ngành Kinh tế được ưu tiên hơn ngành khác.", 1, "Phòng Nhân sự nói không ưu tiên ngành học cụ thể nào."),
        v("Đoạn 1: Phỏng vấn nhóm là vòng tuyển cuối cùng.", 2, "Đoạn văn không nói sau phỏng vấn nhóm còn vòng nào nữa hay không."),
        v("Đoạn 2: Đa số nhân viên được khảo sát muốn làm từ xa ít nhất một ngày mỗi tuần.", 0, "68% là đa số."),
        v("Đoạn 2: Nhân viên kho sẽ được làm việc linh hoạt từ tháng 3.", 2, "Thử nghiệm dành cho khối văn phòng; không nói gì về nhân viên kho."),
        v("Đoạn 2: Có 272 nhân viên được khảo sát muốn làm từ xa ít nhất một ngày mỗi tuần.", 0, "400 × 68% = 272."),
        v("Đoạn 2: Phần lớn nhân viên kho muốn làm từ xa.", 1, "Chỉ 15%."),
        v("Đoạn 2: Toàn bộ nhân viên NOVA đã tham gia khảo sát.", 2, "Không biết NOVA có bao nhiêu nhân viên.")
      ] },

    { id: "log-1", type: "logical", title: "Dãy số và suy luận 1", mins: 10, intro: "Tìm số tiếp theo hoặc kết luận chắc chắn đúng.",
      qs: [
        { q: "2, 6, 12, 20, 30, ?", o: ["42", "40", "44", "36"], a: 0, e: "n × (n + 1): 1×2, 2×3, … 6×7 = 42. Hoặc khoảng cách tăng 4, 6, 8, 10, 12." },
        { q: "3, 9, 27, 81, ?", o: ["243", "162", "324", "216"], a: 0, e: "Nhân 3 mỗi bước." },
        { q: "100, 95, 85, 70, ?", o: ["50", "55", "45", "60"], a: 0, e: "Trừ 5, 10, 15, rồi 20." },
        { q: "1, 1, 2, 3, 5, 8, ?", o: ["13", "11", "12", "14"], a: 0, e: "Mỗi số bằng tổng hai số liền trước." },
        { q: "4, 7, 13, 25, ?", o: ["49", "37", "46", "50"], a: 0, e: "Nhân 2 rồi trừ 1." },
        { q: "Mọi đơn trên 500.000đ được miễn phí giao. Đơn của Lan không được miễn phí giao. Điều nào chắc chắn đúng?", o: ["Đơn của Lan không trên 500.000đ", "Đơn của Lan dưới 300.000đ", "Lan không đặt trên app", "Đơn của Lan đã bị huỷ"], a: 0, e: "Nếu đơn trên 500.000đ thì phải được miễn phí. Không được miễn phí nên đơn không trên 500.000đ. Các phương án khác không suy ra được." },
        { q: "An cao hơn Bình. Chi thấp hơn Bình. Ai thấp nhất?", o: ["Chi", "An", "Bình", "Không xác định được"], a: 0, e: "An > Bình > Chi." },
        { q: "2, 3, 5, 7, 11, ?", o: ["13", "12", "15", "17"], a: 0, e: "Dãy số nguyên tố." },
        { q: "1, 4, 9, 16, 25, ?", o: ["36", "30", "35", "49"], a: 0, e: "Bình phương của 1, 2, 3, …, 6." },
        { q: "Kho A nhận hàng vào thứ Ba, thứ Năm và thứ Bảy. Hôm nay là thứ Năm và kho vừa nhận hàng. Lần nhận tiếp theo là?", o: ["Thứ Bảy", "Thứ Sáu", "Chủ nhật", "Thứ Ba tuần sau"], a: 0, e: "Sau thứ Năm, ngày nhận hàng gần nhất là thứ Bảy." }
      ] },
    { id: "log-2", type: "logical", title: "Dãy số và suy luận 2", mins: 10, intro: "Tìm số tiếp theo hoặc kết luận chắc chắn đúng.",
      qs: [
        { q: "5, 10, 20, 40, ?", o: ["80", "60", "70", "100"], a: 0, e: "Nhân 2 mỗi bước." },
        { q: "81, 27, 9, 3, ?", o: ["1", "0", "2", "1,5"], a: 0, e: "Chia 3 mỗi bước." },
        { q: "2, 5, 11, 23, ?", o: ["47", "45", "46", "35"], a: 0, e: "Nhân 2 rồi cộng 1." },
        { q: "10, 13, 19, 28, ?", o: ["40", "37", "38", "42"], a: 0, e: "Cộng 3, 6, 9, rồi 12." },
        { q: "1, 2, 6, 24, 120, ?", o: ["720", "240", "600", "840"], a: 0, e: "Nhân lần lượt 2, 3, 4, 5, rồi 6." },
        { q: "Nếu chiến dịch đạt KPI thì nhóm được thưởng. Nhóm không được thưởng. Điều nào chắc chắn đúng?", o: ["Chiến dịch không đạt KPI", "Chiến dịch bị huỷ giữa chừng", "Nhóm sẽ được thưởng quý sau", "KPI đặt quá cao"], a: 0, e: "Đạt KPI thì phải được thưởng; không được thưởng nên không đạt KPI." },
        { q: "Dũng đến trước Hà, Hà đến trước Minh, Quang đến trước Minh. Ai chắc chắn đến trước Minh?", o: ["Dũng, Hà và Quang", "Chỉ Dũng và Hà", "Chỉ Quang", "Không xác định được"], a: 0, e: "Dũng → Hà → Minh nên Dũng và Hà trước Minh; đề cũng cho Quang trước Minh." },
        { q: "64, 32, 16, 8, ?", o: ["4", "2", "6", "0"], a: 0, e: "Chia 2 mỗi bước." },
        { q: "3, 4, 7, 11, 18, ?", o: ["29", "25", "27", "30"], a: 0, e: "Mỗi số bằng tổng hai số liền trước: 11 + 18 = 29." },
        { q: "Mã đơn theo quy luật: A1, C3, E5, G7, ?", o: ["I9", "H8", "J10", "I8"], a: 0, e: "Chữ cái cách một (A, C, E, G, I) và số lẻ tăng dần." }
      ] },
    { id: "log-3", type: "logical", title: "Dãy số và suy luận 3", mins: 10, intro: "Tìm số tiếp theo hoặc kết luận chắc chắn đúng.",
      qs: [
        { q: "1, 3, 6, 10, 15, ?", o: ["21", "20", "18", "25"], a: 0, e: "Cộng 2, 3, 4, 5, rồi 6." },
        { q: "2, 4, 12, 48, ?", o: ["240", "96", "192", "144"], a: 0, e: "Nhân lần lượt 2, 3, 4, rồi 5." },
        { q: "50, 48, 44, 38, 30, ?", o: ["20", "22", "24", "18"], a: 0, e: "Trừ 2, 4, 6, 8, rồi 10." },
        { q: "1, 8, 27, 64, ?", o: ["125", "100", "81", "216"], a: 0, e: "Lập phương của 1, 2, 3, 4, 5." },
        { q: "6, 11, 21, 41, ?", o: ["81", "61", "71", "82"], a: 0, e: "Nhân 2 rồi trừ 1." },
        { q: "Mọi nhân viên kho đều được đào tạo an toàn. Một số người được đào tạo an toàn là tài xế. Điều nào chắc chắn đúng?", o: ["Không kết luận được nhân viên kho có phải tài xế hay không", "Có nhân viên kho là tài xế", "Mọi tài xế là nhân viên kho", "Không tài xế nào là nhân viên kho"], a: 0, e: "Hai nhóm cùng nằm trong nhóm \"được đào tạo\" nhưng không biết chúng có giao nhau hay không." },
        { q: "Thứ tự giao: Hoả tốc trước Nhanh, Nhanh trước Tiêu chuẩn; cùng loại thì đơn đặt trước giao trước. Có bốn đơn: Tiêu chuẩn 8h, Nhanh 9h, Hoả tốc 10h, Nhanh 7h. Đơn nào được giao thứ hai?", o: ["Nhanh đặt lúc 7h", "Nhanh đặt lúc 9h", "Tiêu chuẩn đặt lúc 8h", "Hoả tốc đặt lúc 10h"], a: 0, e: "Thứ tự: Hoả tốc 10h → Nhanh 7h → Nhanh 9h → Tiêu chuẩn 8h." },
        { q: "2, 6, 7, 21, 22, ?", o: ["66", "44", "23", "63"], a: 0, e: "Xen kẽ nhân 3 và cộng 1: 22 × 3 = 66." },
        { q: "Z, X, V, T, ?", o: ["R", "S", "Q", "U"], a: 0, e: "Lùi hai chữ cái mỗi bước." },
        { q: "Bốn bạn ngồi một hàng ngang. Mai ngồi ngoài cùng bên trái, Nam ngồi cạnh Mai, Lan không ngồi cạnh Nam. Hùng ngồi ở vị trí nào (tính từ trái)?", o: ["Thứ ba", "Thứ hai", "Thứ tư", "Không xác định được"], a: 0, e: "Mai 1, Nam 2. Lan không cạnh Nam nên không ngồi 3, vậy Lan ngồi 4 và Hùng ngồi 3." }
      ] },

    { id: "sjt-1", type: "sjt", title: "Tình huống trong tuần đầu thực tập", mins: 12, intro: "Bạn là thực tập sinh tại NOVA Commerce. Chọn cách xử lý phù hợp nhất.",
      qs: [
        { q: "Trưởng nhóm giao việc nhưng bạn chưa hiểu rõ kết quả cần nộp. Anh ấy đang rất bận.", o: ["Nhắn ngắn gọn 2–3 câu hỏi cụ thể và đề xuất cách hiểu của mình để anh xác nhận", "Tự làm theo cách mình hiểu, sai thì sửa sau", "Chờ đến cuộc họp tuần để hỏi", "Hỏi một bạn thực tập khác rồi làm theo"], a: 0, e: "Hỏi cụ thể và đưa sẵn cách hiểu giúp người bận trả lời nhanh, tránh làm sai cả buổi." },
        { q: "Bạn phát hiện số liệu trong báo cáo mình vừa gửi cho cả phòng bị sai một cột.", o: ["Báo ngay cho người nhận, gửi bản sửa và nói rõ chỗ thay đổi", "Lặng lẽ thay file trong thư mục chung", "Đợi xem có ai phát hiện không", "Xin lỗi dài trong nhóm chat chung"], a: 0, e: "Minh bạch và nhanh giúp người khác không dùng số sai; nói rõ chỗ sửa để họ khỏi đọc lại cả báo cáo." },
        { q: "Hai anh chị cùng giao việc gấp cho bạn với hạn trùng nhau.", o: ["Nói với cả hai về việc trùng hạn và nhờ trưởng nhóm sắp thứ tự ưu tiên", "Làm việc của người chức vụ cao hơn", "Làm cả hai, thức khuya để kịp", "Làm việc nào dễ trước"], a: 0, e: "Ưu tiên là quyết định của người quản lý; bạn chỉ cần nêu xung đột sớm kèm thông tin." },
        { q: "Trong cuộc họp, bạn có ý kiến khác với đề xuất của trưởng phòng.", o: ["Nêu ý kiến ngắn gọn, kèm số liệu hoặc ví dụ, và hỏi xem có nên thử không", "Im lặng vì mình chỉ là thực tập sinh", "Phản bác ngay rằng đề xuất sai", "Nói riêng với đồng nghiệp sau cuộc họp"], a: 0, e: "Góp ý có căn cứ, giọng điệu hỏi mở là cách được đánh giá cao ở môi trường làm việc." },
        { q: "Khách hàng gọi đến phàn nàn gay gắt về đơn giao trễ, trong khi việc này thuộc bộ phận khác.", o: ["Lắng nghe, ghi lại thông tin đơn, hẹn thời gian phản hồi và chuyển đúng bộ phận", "Nói đây không phải việc của mình", "Hứa hoàn tiền ngay để khách bớt giận", "Chuyển máy mà không giải thích"], a: 0, e: "Khách cần được nghe và biết bước tiếp theo; không hứa điều vượt quyền của bạn." },
        { q: "Bạn được giao một việc lặp lại mỗi ngày mất 2 tiếng và nghĩ có thể tự động hoá bằng Excel.", o: ["Làm thử bản nhỏ, so kết quả với cách cũ rồi đề xuất với trưởng nhóm", "Tự đổi cách làm luôn mà không báo", "Tiếp tục làm thủ công vì đó là quy trình", "Phàn nàn với đồng nghiệp rằng việc này vô ích"], a: 0, e: "Có bằng chứng thử nghiệm giúp đề xuất được chấp nhận, đồng thời không làm gián đoạn quy trình." },
        { q: "Đồng nghiệp nhờ bạn làm giúp phần việc của họ lần thứ ba trong tuần, khiến việc của bạn bị chậm.", o: ["Từ chối lịch sự, nói rõ việc mình đang ưu tiên và gợi ý lúc có thể hỗ trợ", "Đồng ý vì muốn được quý mến", "Báo ngay với trưởng phòng", "Làm qua loa để họ không nhờ nữa"], a: 0, e: "Nói rõ giới hạn và thời điểm có thể giúp giữ được quan hệ lẫn chất lượng công việc của bạn." },
        { q: "Bạn sắp trễ hạn nộp một phân tích vì dữ liệu từ phòng khác gửi muộn.", o: ["Báo trước với người nhận, nêu lý do, phần đã xong và thời gian mới dự kiến", "Nộp đúng hạn dù chưa đủ dữ liệu, không ghi chú", "Im lặng và nộp khi xong", "Đổ lỗi cho phòng kia trong email nhóm"], a: 0, e: "Báo sớm kèm phương án giúp người nhận chủ động điều chỉnh kế hoạch." },
        { q: "Bạn nhận được email chứa dữ liệu khách hàng gửi nhầm cho mình.", o: ["Báo người gửi, không chuyển tiếp, xoá theo hướng dẫn bảo mật của công ty", "Giữ lại vì có thể hữu ích", "Chuyển tiếp cho trưởng nhóm để họ xử lý", "Bỏ qua, coi như không thấy"], a: 0, e: "Dữ liệu cá nhân phải được xử lý đúng quy định; chuyển tiếp làm lộ thêm." },
        { q: "Cuối kỳ thực tập, bạn muốn xin nhận xét để cải thiện.", o: ["Hẹn 15 phút với người hướng dẫn, chuẩn bị 2–3 câu hỏi cụ thể về điểm mạnh và điểm cần cải thiện", "Đợi họ chủ động góp ý", "Hỏi trong nhóm chat chung", "Chỉ hỏi xem mình có được giữ lại không"], a: 0, e: "Câu hỏi cụ thể giúp nhận được góp ý dùng được ngay." }
      ] },
    { id: "sjt-2", type: "sjt", title: "Làm việc nhóm và dự án", mins: 12, intro: "Bạn tham gia một dự án liên phòng ban ở NOVA Commerce. Chọn cách xử lý phù hợp nhất.",
      qs: [
        { q: "Nhóm dự án 5 người họp lần đầu nhưng chưa ai nhận vai trò ghi chép và theo dõi tiến độ.", o: ["Đề xuất nhận vai trò đó trong tuần đầu và gửi biên bản sau buổi họp", "Chờ trưởng dự án phân công", "Tự ghi chép cho riêng mình", "Đề xuất bỏ phiếu sau"], a: 0, e: "Chủ động nhận việc rõ ràng, có thời hạn, giúp nhóm chạy ngay." },
        { q: "Một thành viên liên tục im lặng trong các buổi thảo luận.", o: ["Mời bạn ấy chia sẻ ý kiến về phần liên quan đến chuyên môn của bạn ấy", "Bỏ qua, ai muốn nói thì nói", "Nhắc trước cả nhóm rằng bạn ấy chưa đóng góp", "Báo trưởng dự án"], a: 0, e: "Câu hỏi đúng chuyên môn giúp người ít nói tham gia mà không bị áp lực." },
        { q: "Hai thành viên tranh luận gay gắt về phương án, cuộc họp sắp hết giờ.", o: ["Tóm tắt hai phương án, đề xuất tiêu chí so sánh và hẹn chốt bằng số liệu", "Bỏ phiếu ngay lập tức", "Ủng hộ người nói to hơn", "Dời toàn bộ sang tuần sau"], a: 0, e: "Đưa cuộc tranh luận về tiêu chí và dữ liệu giúp nhóm ra quyết định có căn cứ." },
        { q: "Bạn nhận ra phần việc của mình phụ thuộc vào kết quả của một thành viên đang chậm.", o: ["Trao đổi riêng để hiểu khó khăn và thống nhất mốc trung gian", "Tự làm luôn phần của bạn ấy", "Báo cáo ngay cho trưởng dự án", "Chờ đến hạn rồi tính"], a: 0, e: "Hiểu nguyên nhân và đặt mốc nhỏ thường giải quyết được trước khi phải leo thang." },
        { q: "Trưởng dự án đề nghị nhóm báo cáo số liệu đẹp hơn thực tế để kịp trình ban giám đốc.", o: ["Giải thích rủi ro, đề xuất trình bày số liệu thật kèm kế hoạch cải thiện", "Làm theo vì là chỉ đạo", "Rời khỏi dự án", "Đăng lên nhóm chat công ty"], a: 0, e: "Giữ trung thực nhưng đưa ra phương án giúp trưởng dự án vẫn có câu chuyện tốt để trình bày." },
        { q: "Nhóm cần một số liệu nhưng nguồn dữ liệu có hai con số khác nhau.", o: ["Kiểm tra định nghĩa của từng nguồn, ghi rõ nguồn và cách tính khi dùng", "Chọn số đẹp hơn", "Lấy trung bình hai số", "Bỏ số liệu đó ra khỏi báo cáo"], a: 0, e: "Hai số khác nhau thường do định nghĩa khác nhau; ghi nguồn giúp người đọc tin tưởng." },
        { q: "Bạn được khen trước nhóm vì một kết quả mà thực ra có công lớn của đồng đội.", o: ["Cảm ơn và nêu rõ đóng góp của đồng đội", "Nhận lời khen và im lặng", "Nói rằng mình không làm gì cả", "Nhắn riêng cho đồng đội sau"], a: 0, e: "Ghi nhận công bằng xây dựng niềm tin trong nhóm." },
        { q: "Dự án đổi hướng giữa chừng, phần bạn đã làm 3 ngày không còn dùng được.", o: ["Hỏi rõ lý do đổi hướng, giữ lại phần có thể tái sử dụng và cập nhật kế hoạch", "Phàn nàn rằng công sức bị phí", "Tiếp tục làm theo hướng cũ", "Đợi người khác giao việc mới"], a: 0, e: "Hiểu lý do và tận dụng phần cũ là phản ứng chuyên nghiệp với thay đổi." },
        { q: "Khách hàng nội bộ yêu cầu thêm tính năng khi dự án đã chốt phạm vi.", o: ["Ghi nhận, đánh giá ảnh hưởng tới thời hạn và đưa vào danh sách cho giai đoạn sau nếu cần", "Đồng ý ngay để giữ quan hệ", "Từ chối thẳng", "Âm thầm làm thêm ngoài giờ"], a: 0, e: "Quản lý phạm vi minh bạch giúp dự án không trễ mà khách vẫn được lắng nghe." },
        { q: "Sau dự án, nhóm tổ chức buổi rút kinh nghiệm.", o: ["Nêu một việc làm tốt và một việc nên làm khác, kèm ví dụ cụ thể", "Chỉ nói những điểm tốt", "Chỉ ra lỗi của từng người", "Không phát biểu"], a: 0, e: "Góp ý cân bằng, cụ thể giúp lần sau làm tốt hơn mà không làm ai mất mặt." }
      ] },
    { id: "sjt-3", type: "sjt", title: "Khách hàng và áp lực thời gian", mins: 12, intro: "Bạn làm ở bộ phận Kinh doanh – Vận hành của NOVA Commerce. Chọn cách xử lý phù hợp nhất.",
      qs: [
        { q: "Một nhà cung cấp báo giao hàng trễ 5 ngày, ảnh hưởng chương trình khuyến mãi tuần sau.", o: ["Báo ngay cho Marketing, cùng tìm nhà cung cấp dự phòng hoặc điều chỉnh sản phẩm khuyến mãi", "Đợi nhà cung cấp giao rồi tính", "Huỷ chương trình khuyến mãi", "Phạt nhà cung cấp theo hợp đồng và không báo ai"], a: 0, e: "Báo sớm cho bên bị ảnh hưởng và có phương án thay thế là ưu tiên." },
        { q: "Khách VIP yêu cầu giảm giá vượt mức bạn được phép duyệt.", o: ["Ghi nhận, giải thích quy trình và xin ý kiến người có thẩm quyền trong ngày", "Đồng ý luôn để giữ khách", "Từ chối thẳng", "Bảo khách tự liên hệ quản lý"], a: 0, e: "Không vượt quyền nhưng vẫn chủ động xử lý nhanh cho khách." },
        { q: "Hệ thống đặt hàng lỗi trong giờ cao điểm, khách liên tục gọi đến.", o: ["Báo đội kỹ thuật, thống nhất câu trả lời chung cho tổng đài và cập nhật khách theo mốc thời gian", "Bảo khách thử lại sau", "Tắt điện thoại tổng đài", "Tự sửa hệ thống"], a: 0, e: "Điều phối thông tin nhất quán giảm hỗn loạn khi có sự cố." },
        { q: "Bạn có 3 việc cùng hạn chiều nay và chỉ đủ thời gian làm tốt 2 việc.", o: ["Báo người giao việc thứ ba sớm, đề xuất hạn mới hoặc phạm vi nhỏ hơn", "Làm cả ba thật nhanh", "Bỏ một việc không nói ai", "Nhờ người khác làm mà không báo"], a: 0, e: "Thương lượng sớm tốt hơn nộp ba việc chất lượng kém." },
        { q: "Khách để lại đánh giá 1 sao kèm lời lẽ xúc phạm nhân viên giao hàng.", o: ["Trả lời lịch sự, xin thông tin đơn để kiểm tra, đồng thời báo bộ phận giao hàng", "Trả lời gay gắt để bảo vệ nhân viên", "Xoá đánh giá", "Bỏ qua"], a: 0, e: "Phản hồi công khai cần chuyên nghiệp; kiểm tra sự việc trước khi kết luận." },
        { q: "Số liệu tồn kho trên hệ thống khác số đếm thực tế.", o: ["Ghi nhận chênh lệch, kiểm tra lịch sử nhập xuất và báo trưởng kho", "Sửa hệ thống cho khớp số đếm", "Bỏ qua vì chênh ít", "Đếm lại cho đến khi khớp"], a: 0, e: "Tìm nguyên nhân chênh lệch quan trọng hơn ép số cho khớp." },
        { q: "Sếp yêu cầu một báo cáo trong 1 giờ, nhưng làm đầy đủ cần 3 giờ.", o: ["Hỏi sếp cần quyết định gì, rồi làm bản rút gọn đúng câu hỏi đó trong 1 giờ", "Làm đủ 3 giờ rồi nộp", "Nộp bản cũ", "Từ chối vì không kịp"], a: 0, e: "Hiểu mục đích giúp bạn làm đúng phần quan trọng trong thời gian ngắn." },
        { q: "Đồng nghiệp mới hỏi lại một quy trình bạn đã hướng dẫn hai lần.", o: ["Hướng dẫn lại và gửi kèm checklist ngắn để bạn ấy tự tra", "Bảo bạn ấy tự tìm hiểu", "Làm giúp luôn", "Phàn nàn với quản lý"], a: 0, e: "Tài liệu ngắn giúp người mới tự lập và tiết kiệm thời gian của cả hai." },
        { q: "Một chương trình khuyến mãi có dấu hiệu bị lợi dụng (một người tạo nhiều tài khoản).", o: ["Thu thập dấu hiệu, báo bộ phận phụ trách và đề xuất giới hạn tạm thời", "Tự khoá tất cả tài khoản nghi ngờ", "Bỏ qua vì doanh số vẫn tăng", "Thông báo công khai lên mạng xã hội"], a: 0, e: "Có bằng chứng và qua đúng kênh giúp xử lý nhanh mà không làm ảnh hưởng khách thật." },
        { q: "Kết thúc quý, chỉ tiêu của nhóm chỉ đạt 85%.", o: ["Phân tích nguyên nhân chính, đề xuất 2–3 việc cụ thể cho quý sau", "Chuẩn bị lý do để giải thích", "Đổ lỗi cho thị trường", "Đặt chỉ tiêu quý sau thấp hơn"], a: 0, e: "Nhìn thẳng vào nguyên nhân và có kế hoạch hành động là điều người quản lý muốn thấy." }
      ] }
  ];
  // Bài hướng dẫn ngắn cho từng dạng (đọc 5–8 phút).
  const guides = {
    numerical: { mins: 6, sections: [
      ["Đề thường hỏi gì", ["Tỷ lệ phần trăm và tỷ trọng (phần / tổng).", "Tăng trưởng (mới / cũ − 1).", "Chênh lệch tuyệt đối và tương đối.", "Tỷ lệ chuyển đổi, chi phí trên mỗi đơn, ROAS."]],
      ["Cách làm nhanh", ["Đọc câu hỏi trước, rồi mới nhìn bảng để biết cần cột nào.", "Ước lượng trước khi bấm máy: loại ngay phương án lệch xa.", "Để ý đơn vị: triệu, tỷ, nghìn; % và điểm phần trăm."]],
      ["Ví dụ", ["Doanh thu tăng từ 8 lên 10: tăng 25%, không phải 20%. Lấy chênh lệch 2 chia cho giá trị cũ 8.", "Tỷ lệ chung của nhiều nhóm = tổng tử / tổng mẫu, không phải trung bình các tỷ lệ."]],
      ["Bẫy thường gặp", ["Cộng hai lần giảm 5% thành giảm 10% (thực ra 9,75%).", "Chọn nhóm có giá trị lớn nhất khi câu hỏi hỏi về tỷ lệ.", "Nhầm \"tăng 9%\" với \"tăng 9 điểm phần trăm\"."]]
    ] },
    verbal: { mins: 5, sections: [
      ["Ba lựa chọn nghĩa là gì", ["Đúng: đoạn văn nói rõ hoặc suy ra trực tiếp được.", "Sai: đoạn văn nói điều ngược lại.", "Không thể kết luận: đoạn văn không đủ thông tin để khẳng định hay bác bỏ."]],
      ["Cách làm", ["Chỉ dùng thông tin trong đoạn văn, bỏ qua hiểu biết bên ngoài.", "Gạch chân từ chỉ mức độ: \"dự kiến\", \"khoảng\", \"chưa\", \"chủ yếu\", \"chỉ\".", "Với câu có quan hệ nguyên nhân, hỏi: đoạn văn có loại trừ nguyên nhân khác chưa?"]],
      ["Ví dụ", ["Đoạn văn: \"Phòng Tài chính chưa phê duyệt ngân sách.\" Câu: \"Phòng Tài chính đã từ chối ngân sách.\" → Không thể kết luận. \"Chưa duyệt\" khác \"từ chối\"."]],
      ["Bẫy thường gặp", ["Chọn Sai khi đúng ra là Không thể kết luận (đoạn văn chỉ im lặng, không phủ định).", "Biến \"dự kiến\" thành \"chắc chắn\".", "Suy diễn quan hệ nhân quả từ hai số liệu đi cùng nhau."]]
    ] },
    logical: { mins: 6, sections: [
      ["Các quy luật hay gặp", ["Cộng hoặc nhân một số cố định.", "Khoảng cách tăng dần (2, 4, 6…).", "Hai phép xen kẽ (× 3, + 1).", "Bình phương, lập phương, số nguyên tố, Fibonacci."]],
      ["Cách làm", ["Viết khoảng cách giữa các số liền nhau ra giấy.", "Không thấy quy luật cộng thì thử tỷ số.", "Câu suy luận: chỉ chọn điều CHẮC CHẮN đúng, không chọn điều \"có thể\"."]],
      ["Ví dụ", ["\"Nếu A thì B. Không B.\" → chắc chắn không A.", "\"Nếu A thì B. Có B.\" → chưa kết luận được A. Đây là bẫy phổ biến nhất."]],
      ["Bẫy thường gặp", ["Dừng ở quy luật đầu tiên trông có vẻ đúng mà không kiểm tra hết dãy.", "Nhầm \"một số\" thành \"tất cả\"."]]
    ] },
    sjt: { mins: 5, sections: [
      ["Đề đánh giá điều gì", ["Cách bạn ưu tiên, giao tiếp và giữ chuẩn mực khi làm việc.", "Không có đáp án \"thông minh\" nhất, chỉ có cách xử lý phù hợp nhất với vai trò của bạn."]],
      ["Nguyên tắc chọn", ["Chủ động nhưng không vượt quyền.", "Báo sớm khi có rủi ro, kèm phương án.", "Trung thực với số liệu và khách hàng.", "Xử lý tại gốc thay vì che lấp triệu chứng."]],
      ["Ví dụ", ["Hai người giao việc trùng hạn: nêu xung đột và nhờ người quản lý sắp ưu tiên, thay vì tự đoán hoặc thức trắng làm cả hai."]],
      ["Bẫy thường gặp", ["Chọn phương án làm hài lòng người khác ngay lập tức nhưng tạo rủi ro sau đó.", "Chọn phương án báo cấp trên ngay trong khi bạn có thể tự xử lý ở mức của mình."]]
    ] }
  };
  return { types, sets, guides };
})();
