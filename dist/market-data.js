// Dữ liệu thị trường cho khung chi tiết nghề (map-extras.js). NHÓM ĐIỀN, kèm nguồn.
// · roles[role_slug].salary: dải lương tham khảo theo cấp (chuỗi hiển thị nguyên văn, ví dụ "3–5 triệu/tháng").
// · roles[role_slug].demand: "Cao" | "Trung bình" | "Thấp" — mức nhu cầu tuyển dụng tại Việt Nam.
// · roles[role_slug].source / sourceUrl / updated: bắt buộc khi có salary hoặc demand (báo cáo lương, khảo sát…).
// Nghề chưa có dữ liệu sẽ hiện "Đang cập nhật". KHÔNG điền số ước đoán: người dùng dựa vào đây để chọn nghề.
//
// Ví dụ (đã comment, không hiển thị):
//   "data-analyst": {
//     salary: { intern: "…", fresher: "…", junior: "…" },
//     demand: "Cao",
//     source: "Tên báo cáo lương 2026", sourceUrl: "https://…", updated: "11/2026"
//   },
const MARKET_DATA = {
  roles: {},

  // Ngành học gợi ý: mặc định theo lĩnh vực (gợi ý chung, chưa phải yêu cầu tuyển dụng).
  // Muốn gợi ý riêng cho một nghề thì thêm majorsByRole[role_slug] = [...] — sẽ thay cho gợi ý theo lĩnh vực.
  majorsByIndustry: {
    HR: ["Quản trị nhân lực", "Quản trị kinh doanh", "Tâm lý học", "Luật"],
    MKT: ["Marketing", "Quản trị kinh doanh", "Truyền thông – Báo chí", "Thương mại điện tử"],
    FIN: ["Tài chính – Ngân hàng", "Kế toán – Kiểm toán", "Kinh tế", "Toán ứng dụng"],
    OPS: ["Quản trị kinh doanh", "Kinh doanh thương mại", "Thương mại điện tử", "Hệ thống thông tin quản lý"],
    SC: ["Logistics & Quản lý chuỗi cung ứng", "Kinh doanh quốc tế", "Ngoại thương", "Kinh tế"],
    DATA: ["Khoa học dữ liệu", "Hệ thống thông tin quản lý", "Công nghệ thông tin", "Toán – Thống kê", "Kinh tế"]
  },
  majorsByRole: {}
};
