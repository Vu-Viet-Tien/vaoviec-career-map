// Bài mẫu tĩnh của Cộng đồng (Phase 1, 12/12/2026). Không ghi Redis; luôn hiện cùng feed, bài quy tắc được ghim đầu.
// Nội dung do Đội VAOVIEC. tự soạn, bối cảnh công ty giả lập NOVA Commerce. Chủ dự án duyệt lại trước khi quảng bá.
const communitySeed = (() => {
  const day = d => Date.UTC(2026, 11, d, 2);
  const base = { seed: true, name: "Đội VAOVIEC.", anonymous: false, status: "live", likes: 0, comments: 0, mine: false, verified: false, score: null, role: "", mission: "" };
  return [
    { ...base, id: "seed-quy-tac", kind: "hoi-dap", pinned: true, at: day(12), tags: [],
      title: "Quy tắc cộng đồng VAOVIEC. (đọc trước khi đăng)",
      body: "Cộng đồng là nơi bạn chia sẻ bài làm, hỏi đáp và kể hành trình vào nghề. Để ai cũng thấy an toàn khi đăng:\n\n- **Tôn trọng.** Góp ý vào bài, không nhắm vào người.\n- **Không lộ đáp án.** Chia sẻ cách nghĩ và điểm 4 tiêu chí, đừng dán nguyên bài nộp để người khác chép.\n- **Không thông tin cá nhân.** Email và số điện thoại sẽ tự bị che. Đừng đăng CV, JD hay tài liệu nội bộ của công ty thật.\n- **Nói thật.** Kinh nghiệm phỏng vấn, mức lương hay quy trình tuyển cần ghi rõ là trải nghiệm cá nhân.\n\nBài **ẩn danh** sẽ qua hàng chờ duyệt trước khi hiện. Bài bị 3 người báo cáo sẽ tạm ẩn để quản trị viên xem lại." },
    { ...base, id: "seed-bai-lam-cskh", kind: "bai-lam", at: day(11), tags: ["HR"], mission: "MISSION_001",
      title: "Mình chọn 3 ứng viên CSKH ca chiều thế nào",
      body: "Ở nhiệm vụ tuyển CSKH của NOVA Commerce, lỗi hay gặp nhất là chọn người có CV đẹp nhưng **không xác nhận được ca chiều**.\n\nCách mình làm lại ở phiên bản 2:\n- Lọc trước theo lịch làm, rồi mới xem kinh nghiệm.\n- Mỗi ứng viên ghi một lý do gắn với JD, không viết chung chung.\n- Câu hỏi phỏng vấn hỏi tình huống thật: khách đổi trả lúc 21h thì xử lý sao.\n\nTừ 2/4 lên 4/4 tiêu chí chủ yếu nhờ bước lọc lịch làm." },
    { ...base, id: "seed-hoi-dap-excel", kind: "hoi-dap", at: day(10), tags: ["DATA", "FIN"],
      title: "Chưa giỏi Excel có làm được case phân tích không?",
      body: "Được. Các case Data và FP&A trên VAOVIEC. cho sẵn bảng số liệu NOVA Commerce, bạn chủ yếu cần **đọc số và rút ra kết luận**.\n\nVài thứ nên ôn trước:\n- Tính % thay đổi và tỷ trọng.\n- Lọc, sắp xếp, tính tổng theo nhóm.\n- Viết một câu kết luận có số đi kèm, ví dụ *doanh thu kênh app tăng 18% nhưng tỷ lệ hoàn đơn cũng tăng*.\n\nBạn đã thử case nào? Kể khó khăn ở dưới, mọi người cùng gỡ." },
    { ...base, id: "seed-ung-tuyen-cv", kind: "ung-tuyen", at: day(9), tags: ["MKT"],
      title: "Biến bài mô phỏng thành 1 dòng CV có số",
      body: "Sau khi làm xong case Performance Marketing, đừng ghi *\"có kinh nghiệm chạy quảng cáo\"*. Hãy ghi việc bạn đã làm và kết quả trong bài:\n\n- Phân bổ lại ngân sách giả lập 3 kênh cho NOVA Commerce dựa trên CPA.\n- Đề xuất cắt nhóm quảng cáo có CPA cao gấp 2 lần trung bình.\n\nGhi rõ đây là **bài mô phỏng**. Nhà tuyển dụng đánh giá cao sự trung thực hơn một dòng nghe to tát." },
    { ...base, id: "seed-hanh-trinh-ops", kind: "hanh-trinh", at: day(8), tags: ["OPS", "SC"],
      title: "Từ sinh viên kinh tế sang vận hành TMĐT: 3 tháng thử nghề",
      body: "Đây là câu chuyện tổng hợp từ nhiều bạn dùng thử, không phải một người cụ thể.\n\n**Tháng 1:** thử 4 nghề trên Career Map, thấy hợp với việc có quy trình và số liệu.\n**Tháng 2:** làm case Vận hành TMĐT và Mua hàng, nộp lại 3 lần mỗi case.\n**Tháng 3:** luyện phỏng vấn theo JD, kể được 2 câu chuyện STAR từ bài làm.\n\nĐiều đáng giá nhất: biết mình **không** hợp với việc gì trước khi đi thực tập." },
    { ...base, id: "seed-hoi-dap-phong-van", kind: "hoi-dap", at: day(7), tags: ["HR"],
      title: "Trả lời câu \"Điểm yếu của bạn là gì?\" sao cho thật",
      body: "Một khung đơn giản:\n\n- Nêu một điểm yếu **có thật** và liên quan tới công việc.\n- Kể bạn đã làm gì để cải thiện, có ví dụ.\n- Nói kết quả hiện tại, kể cả khi chưa hoàn hảo.\n\nVí dụ: *mình hay ôm việc. Ở case tuyển dụng, mình đã tập chia nhỏ việc và hỏi lại trưởng nhóm trước hạn 1 ngày.*" },
    { ...base, id: "seed-bai-lam-fpa", kind: "bai-lam", at: day(6), tags: ["FIN"], mission: "MISSION_006",
      title: "Ghi chú khi làm case FP&A: viết khuyến nghị trước, bảng sau",
      body: "Mẹo nhỏ từ đội nội dung: ở case FP&A, người chấm đọc **khuyến nghị** đầu tiên.\n\n- Mở đầu bằng 1 câu: nên làm gì, vì sao, tác động bao nhiêu.\n- Bảng số chỉ để chứng minh câu đó.\n- Nêu 1 rủi ro và cách theo dõi.\n\nThử áp dụng rồi so điểm 4 tiêu chí giữa hai phiên bản nhé." }
  ];
})();
