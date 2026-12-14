// Kỹ năng thể hiện qua từng tiêu chí chấm (C1–C4) của 12 mô phỏng.
// Dùng cho mục "Kỹ năng đã thể hiện qua mô phỏng" trên Hồ sơ: tiêu chí đạt "Đạt" → kỹ năng tương ứng.
// Đây là kết quả do AI chấm trong bài mô phỏng, không phải chứng chỉ. Tên kỹ năng dùng chung giữa các nghề
// để một kỹ năng thể hiện ở nhiều mô phỏng được gộp lại. Sửa bảng này khi rubric thay đổi.
const SKILL_MAP = {
  MISSION_001: { C1: "Viết tin tuyển dụng", C2: "Sàng lọc hồ sơ theo tiêu chí", C3: "Lập luận có căn cứ", C4: "Đề xuất cho người quản lý" },
  MISSION_002: { C1: "Xây dựng thông điệp có căn cứ", C2: "Viết nội dung trung thực, đúng người đọc", C3: "Chọn kênh và chỉ số đo lường", C4: "Đề xuất cho người quản lý" },
  MISSION_003: { C1: "Phân tích và chọn khách hàng tiềm năng", C2: "Viết email chuyên nghiệp", C3: "Chọn kênh và chỉ số đo lường", C4: "Đề xuất cho người quản lý" },
  MISSION_004: { C1: "Xây dựng thông điệp có căn cứ", C2: "Viết nội dung trung thực, đúng người đọc", C3: "Chọn kênh và chỉ số đo lường", C4: "Đề xuất cho người quản lý" },
  MISSION_005: { C1: "Phân tích số liệu tìm nguyên nhân", C2: "Viết báo cáo ngắn gọn, bảo mật dữ liệu", C3: "Chọn kênh và chỉ số đo lường", C4: "Đề xuất cho người quản lý" },
  MISSION_006: { C1: "Phân tích số liệu tìm nguyên nhân", C2: "Viết báo cáo ngắn gọn, bảo mật dữ liệu", C3: "Đề xuất hành động kèm chỉ số", C4: "Đề xuất cho người quản lý" },
  MISSION_007: { C1: "Đọc báo cáo tài chính", C2: "Viết báo cáo ngắn gọn, bảo mật dữ liệu", C3: "Định giá và chọn chỉ số theo dõi", C4: "Đề xuất cho người quản lý" },
  MISSION_008: { C1: "So sánh phương án theo tổng chi phí", C2: "Viết email chuyên nghiệp", C3: "Nhận diện và kiểm soát rủi ro", C4: "Đề xuất cho người quản lý" },
  MISSION_009: { C1: "Phân tích số liệu tìm nguyên nhân", C2: "Viết email chuyên nghiệp", C3: "Đề xuất hành động kèm chỉ số", C4: "Đề xuất cho người quản lý" },
  MISSION_010: { C1: "Kiểm tra dữ liệu, phát hiện lỗi", C2: "Viết báo cáo ngắn gọn, bảo mật dữ liệu", C3: "Nhận diện và kiểm soát rủi ro", C4: "Đề xuất cho người quản lý" },
  MISSION_011: { C1: "Đọc báo cáo tài chính", C2: "Viết báo cáo ngắn gọn, bảo mật dữ liệu", C3: "Nhận diện và kiểm soát rủi ro", C4: "Đề xuất cho người quản lý" },
  MISSION_012: { C1: "Phân tích yêu cầu nghiệp vụ", C2: "Viết user story và tiêu chí nghiệm thu", C3: "Ưu tiên phạm vi công việc", C4: "Đề xuất cho người quản lý" },
  MISSION_013: { C1: "Kiểm tra dữ liệu, phát hiện lỗi", C2: "Viết email chuyên nghiệp", C3: "Nhận diện và kiểm soát rủi ro", C4: "Đề xuất cho người quản lý" },
  MISSION_014: { C1: "Kiểm tra dữ liệu, phát hiện lỗi", C2: "Viết báo cáo ngắn gọn, bảo mật dữ liệu", C3: "Nhận diện và kiểm soát rủi ro", C4: "Đề xuất cho người quản lý" },
  MISSION_015: { C1: "Phân tích số liệu tìm nguyên nhân", C2: "Viết email chuyên nghiệp", C3: "Đề xuất hành động kèm chỉ số", C4: "Đề xuất cho người quản lý" },
  MISSION_016: { C1: "Xây dựng thông điệp có căn cứ", C2: "Viết nội dung trung thực, đúng người đọc", C3: "Chọn kênh và chỉ số đo lường", C4: "Đề xuất cho người quản lý" },
  MISSION_017: { C1: "Kiểm tra dữ liệu, phát hiện lỗi", C2: "Viết báo cáo ngắn gọn, bảo mật dữ liệu", C3: "Nhận diện và kiểm soát rủi ro", C4: "Đề xuất cho người quản lý" },
  MISSION_018: { C1: "Phân tích chi phí và rủi ro", C2: "Viết email công việc rõ ràng", C3: "Lập kế hoạch vận hành", C4: "Đề xuất cho người quản lý" },
  MISSION_019: { C1: "Kiểm tra dữ liệu, phát hiện lỗi", C2: "Viết báo cáo ngắn gọn, bảo mật dữ liệu", C3: "Chọn chỉ số đo lường", C4: "Đề xuất cho người quản lý" },
  MISSION_020: { C1: "Kiểm tra dữ liệu, phát hiện lỗi", C2: "Viết báo cáo ngắn gọn, bảo mật dữ liệu", C3: "Nhận diện và kiểm soát rủi ro", C4: "Đề xuất cho người quản lý" },
  MISSION_021: { C1: "Phân tích nhu cầu từ dữ liệu", C2: "Viết đề xuất ngắn gọn, bảo mật dữ liệu", C3: "Chọn chỉ số đo lường", C4: "Đề xuất cho người quản lý" },
  MISSION_022: { C1: "Kiểm tra dữ liệu, phát hiện lỗi", C2: "Viết email công việc rõ ràng", C3: "Chọn kênh và chỉ số đo lường", C4: "Đề xuất cho người quản lý" },
  MISSION_023: { C1: "Nhận diện và kiểm soát rủi ro", C2: "Viết email công việc rõ ràng", C3: "Kiểm tra dữ liệu, phát hiện lỗi", C4: "Đề xuất cho người quản lý" },
  MISSION_024: { C1: "Phân tích số liệu, đọc thử nghiệm", C2: "Viết báo cáo ngắn gọn, bảo mật dữ liệu", C3: "Chọn chỉ số đo lường", C4: "Đề xuất cho người quản lý" },
  MISSION_025: { C1: "Tìm hiểu nhu cầu khách hàng", C2: "Viết email công việc rõ ràng", C3: "Lập kế hoạch vận hành", C4: "Đề xuất cho người quản lý" },
  MISSION_026: { C1: "Xây dựng thông điệp có căn cứ", C2: "Viết nội dung trung thực, đúng người đọc", C3: "Nhận diện và kiểm soát rủi ro", C4: "Đề xuất cho người quản lý" },
  MISSION_027: { C1: "Phân tích nguyên nhân từ dữ liệu", C2: "Viết email công việc rõ ràng", C3: "Lập kế hoạch vận hành", C4: "Đề xuất cho người quản lý" },
  MISSION_028: { C1: "Kiểm tra dữ liệu, phát hiện lỗi", C2: "Viết email công việc rõ ràng", C3: "Lập kế hoạch vận hành", C4: "Đề xuất cho người quản lý" },
  MISSION_029: { C1: "Xây dựng thông điệp có căn cứ", C2: "Viết nội dung trung thực, đúng người đọc", C3: "Chọn kênh và chỉ số đo lường", C4: "Đề xuất cho người quản lý" },
  MISSION_030: { C1: "Phân tích số liệu kinh doanh", C2: "Viết email công việc rõ ràng", C3: "Lập kế hoạch vận hành", C4: "Đề xuất cho người quản lý" },
  MISSION_031: { C1: "Kiểm tra dữ liệu, phát hiện lỗi", C2: "Viết email công việc rõ ràng", C3: "Nhận diện và kiểm soát rủi ro", C4: "Đề xuất cho người quản lý" },
  MISSION_032: { C1: "Phân tích số liệu kênh", C2: "Viết nội dung trung thực, đúng người đọc", C3: "Chọn kênh và chỉ số đo lường", C4: "Đề xuất cho người quản lý" }
};
