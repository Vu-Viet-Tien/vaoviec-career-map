// Cấu hình bảng giá và hạn mức (Phase 6, 12/12/2026). Chỉ hiện khi bật cờ FEATURE_PRICING (flags.js), mặc định TẮT.
// TODO chủ dự án: chốt giá, quyền lợi và hạn mức trước khi bật cờ. Các con số dưới đây là giá trị nháp để dựng giao diện.
// Hạn mức hiện chỉ hiển thị (đếm trên trình duyệt). Muốn áp dụng thật phải đếm ở server (lib/accounts.js rateLimit theo tài khoản).
const PRICING = {
  currency: "VND",
  draft: true,
  plans: [
    { id: "free", name: "Miễn phí", price: 0, period: "", aiPerWeek: 15,
      features: ["12 mô phỏng công việc, chấm 4 tiêu chí", "Career Map 103 nghề, Hợp nghề", "Test năng lực, hướng dẫn, CV mẫu", "15 lượt AI mỗi tuần (chấm bài, luyện hội thoại, góp ý CV)"] },
    { id: "plus", name: "Plus", price: 49000, period: "tháng", aiPerWeek: 80, highlight: true,
      features: ["Mọi thứ trong gói Miễn phí", "80 lượt AI mỗi tuần", "Case phỏng vấn và thảo luận nhóm không giới hạn bộ đề", "Ưu tiên xếp lịch gặp mentor"] },
    { id: "nhom", name: "Trường / CLB", price: null, period: "", aiPerWeek: null,
      features: ["Tài khoản cho cả lớp hoặc CLB", "Bảng theo dõi tiến độ cho giảng viên", "Buổi hướng dẫn trực tuyến", "Liên hệ để báo giá"] }
  ],
  // Cách kiếm thêm lượt AI (chưa cộng thật, chỉ hiển thị).
  earn: [
    ["Chia sẻ một bài làm lên Cộng đồng và được duyệt", 5],
    ["Gửi một tài nguyên hữu ích được duyệt", 3],
    ["Hoàn thành mục tiêu tuần trên trang Thống kê", 2],
    ["Gửi góp ý sản phẩm có thông tin để tái hiện lỗi", 2]
  ]
};
