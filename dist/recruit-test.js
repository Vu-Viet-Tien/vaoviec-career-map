// Bài test ngắn (vòng 1 của Luyện tuyển dụng, đề xuất của Nhi). Hai đề tương đương để làm lại vòng yếu.
// Bản nháp 07/12, chờ nhóm duyệt. Đây là câu luyện tập tự soạn, không phải đề của doanh nghiệp nào.
// Mỗi câu: [nhóm, câu hỏi, [phương án], số thứ tự đáp án đúng (từ 0), giải thích]
const RECRUIT_TEST = {
  minutes: 12,
  groups: { logic: "Tư duy logic", num: "Đọc số liệu", sjt: "Tình huống công sở" },
  sets: {
    A: [
      ["logic", "Mọi đơn hoả tốc đều được đóng gói trước 10:00. Đơn X được đóng gói lúc 14:00. Kết luận nào chắc chắn đúng?", ["Đơn X bị trễ", "Đơn X không phải đơn hoả tốc", "Mọi đơn đóng gói trước 10:00 đều là hoả tốc", "Không kết luận được gì"], 1, "Nếu X là hoả tốc thì phải xong trước 10:00. X xong lúc 14:00 nên X không phải hoả tốc."],
      ["logic", "Số tiếp theo của dãy 3, 6, 11, 18, 27 là?", ["36", "37", "38", "40"], 2, "Khoảng cách tăng dần 3, 5, 7, 9, nên tiếp theo là 27 + 11 = 38."],
      ["logic", "Năm người thuyết trình lần lượt: An trước Bình, Chi ngay sau Bình, Dũng cuối cùng, Giang đầu tiên. Ai thứ ba?", ["Bình", "An", "Chi", "Không đủ dữ kiện"], 0, "Giang đầu, Dũng cuối. Ba chỗ giữa là An, Bình, Chi, nên Bình thứ ba."],
      ["num", "Doanh thu tháng 9 là 400 triệu, tháng 10 là 460 triệu. Tháng 10 tăng bao nhiêu phần trăm?", ["13%", "60%", "8,7%", "15%"], 3, "(460 − 400) / 400 = 15%. Luôn chia cho kỳ gốc."],
      ["num", "Kênh A chi 20 triệu được 100 đơn, kênh B chi 45 triệu được 250 đơn, kênh C chi 12 triệu được 50 đơn. Kênh nào có chi phí mỗi đơn thấp nhất?", ["Kênh A", "Kênh B", "Kênh C", "Kênh A và B bằng nhau"], 1, "A 200.000đ, B 180.000đ, C 240.000đ mỗi đơn. Chi nhiều nhất chưa chắc là đắt nhất."],
      ["num", "Sản phẩm giá 500.000đ giảm 20%, sau đó giảm thêm 10% trên giá đã giảm. Giá cuối là?", ["360.000đ", "350.000đ", "370.000đ", "400.000đ"], 0, "500.000 × 0,8 × 0,9 = 360.000đ. Hai lần giảm không cộng thẳng thành 30%."],
      ["sjt", "Bạn phát hiện báo cáo vừa gửi sếp có một số sai. 30 phút nữa sếp dùng báo cáo đó để họp. Bạn làm gì?", ["Lặng lẽ sửa file trên thư mục chung", "Chờ sau họp rồi giải thích để sếp không rối", "Báo sếp ngay: sai chỗ nào, số đúng là gì, kèm bản đã sửa", "Nhờ đồng nghiệp xem lại toàn bộ báo cáo trước đã"], 2, "Sếp cần biết trước khi dùng số. Nói ngắn gọn chỗ sai và đưa luôn bản đúng."],
      ["sjt", "Hai quản lý cùng giao việc hạn chiều nay, bạn không kịp cả hai. Bạn làm gì?", ["Làm việc của người giao trước", "Cố làm cả hai, chất lượng tới đâu hay tới đó", "Làm việc của người có chức cao hơn", "Ước lượng thời gian, báo cả hai và xin thống nhất việc ưu tiên"], 3, "Ưu tiên là quyết định của hai quản lý. Việc của bạn là cho họ biết sớm và đủ thông tin."],
      ["sjt", "Khách hàng mới xin danh sách khách hàng hiện tại của công ty \"để tham khảo\". Bạn làm gì?", ["Từ chối khéo và gửi ví dụ khách hàng đã đồng ý công khai", "Gửi danh sách nhưng bỏ số điện thoại", "Gửi để giữ quan hệ", "Không trả lời"], 0, "Danh sách khách hàng là thông tin mật, nhưng vẫn có cách đáp ứng nhu cầu thật của khách."]
    ],
    B: [
      ["logic", "Không nhân viên thử việc nào được duyệt chi. Lan được duyệt chi. Kết luận nào chắc chắn đúng?", ["Lan là quản lý", "Mọi nhân viên chính thức đều được duyệt chi", "Lan sắp hết thử việc", "Lan không phải nhân viên thử việc"], 3, "Nếu Lan đang thử việc thì không được duyệt chi. Lan được duyệt nên không phải thử việc; chức danh thì chưa biết."],
      ["logic", "Số tiếp theo của dãy 2, 5, 11, 23, 47 là?", ["94", "95", "93", "71"], 1, "Mỗi số bằng số trước nhân 2 cộng 1: 47 × 2 + 1 = 95."],
      ["logic", "Báo cáo K, L, M, N nộp từ thứ Hai đến thứ Năm, mỗi ngày một bản. M nộp thứ Tư. N không nộp thứ Hai hay thứ Năm. K nộp trước L. L nộp ngày nào?", ["Thứ Hai", "Thứ Ba", "Thứ Năm", "Không đủ dữ kiện"], 2, "N chỉ còn thứ Ba. K và L là thứ Hai và thứ Năm, K trước nên L thứ Năm."],
      ["num", "Chi phí giảm từ 250 triệu xuống 215 triệu. Giảm bao nhiêu phần trăm?", ["14%", "16,3%", "35%", "12%"], 0, "35 / 250 = 14%. Chia cho kỳ gốc là 250."],
      ["num", "Trang A có 2.000 lượt xem và 60 đơn, trang B 1.500 lượt và 54 đơn, trang C 3.000 lượt và 84 đơn. Trang nào có tỷ lệ chuyển đổi cao nhất?", ["Trang A", "Trang C", "Trang B", "Trang A và C bằng nhau"], 2, "A 3,0%, B 3,6%, C 2,8%. Trang C nhiều đơn nhất nhưng tỷ lệ thấp nhất."],
      ["num", "Kho còn 1.200 sản phẩm, mỗi ngày bán 45. Hàng mới về sau 20 ngày. Lúc đó kho còn bao nhiêu?", ["Hết hàng", "300", "345", "900"], 1, "45 × 20 = 900 đã bán, còn 1.200 − 900 = 300."],
      ["sjt", "Một bạn trong nhóm chậm phần việc, có thể khiến cả nhóm trễ hạn ngày mai. Bạn làm gì?", ["Hỏi riêng bạn ấy vướng gì, chia lại việc, và báo quản lý nếu vẫn có rủi ro", "Báo quản lý ngay rằng bạn ấy làm chậm", "Tự làm hết phần của bạn ấy", "Nhắc trong nhóm chung để bạn ấy có trách nhiệm"], 0, "Tìm nguyên nhân và cách cứu hạn trước, rồi báo rủi ro đúng lúc."],
      ["sjt", "Sếp giao việc gấp rồi chuẩn bị lên máy bay. Bạn chưa rõ yêu cầu. Bạn làm gì?", ["Làm theo cách mình đoán rồi sửa sau", "Chờ sếp hạ cánh rồi hỏi kỹ", "Hỏi đồng nghiệp xem lần trước làm thế nào", "Nhắn ngay một câu tóm tắt cách hiểu và hỏi 1–2 điểm mấu chốt"], 3, "Xác nhận nhanh trước khi sếp mất liên lạc giúp tránh làm sai cả việc."],
      ["sjt", "Khách gọi tới bực bội vì giao hàng trễ, lỗi do đơn vị vận chuyển. Bạn làm gì?", ["Giải thích đây là lỗi bên vận chuyển", "Xin lỗi, kiểm tra đơn, và hẹn giờ cụ thể sẽ báo lại", "Đưa số của đơn vị vận chuyển để khách tự hỏi", "Tặng ngay mã giảm giá cho khách bớt giận"], 1, "Khách cần có người nhận xử lý và biết khi nào có tin tiếp, hơn là biết lỗi của ai."]
    ]
  }
};
