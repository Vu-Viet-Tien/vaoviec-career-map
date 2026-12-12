# Changelog

## 12/12/2026
- Thêm `docs/ARCHITECTURE.md`, `docs/ROADMAP-gap-features.md`, `docs/DATA-SCHEMA.md`.

### Phase 0: Nền móng
- Header dùng một menu 6 mục cho mọi trang: Hợp nghề, Khám phá, Workspace, Ứng tuyển, Cộng đồng, Hồ sơ.
  - Bỏ các quy tắc CSS từng ẩn mục "Ứng tuyển" và nhãn đôi "Nghề hợp với bạn | Hợp nghề".
  - Từ 960px trở xuống dùng thanh điều hướng dưới màn hình (Trang chủ, Hợp nghề, Thực hành, Cộng đồng, Hồ sơ).
- View không active được đặt `hidden` và `inert`.
- `<title>` thống nhất "… · VAOVIEC." (12 trang mô phỏng). Sửa chữ lặp "nhận nhận xét".
- `meta description` theo từng route; Career Map và từng nghề có title riêng. Thêm Open Graph cho trang chủ.
  - TODO: SPA dùng hash nên bot mạng xã hội chỉ đọc được OG của trang chủ. OG cho từng nghề cần trang HTML tĩnh riêng.
- Career Matching: khi cả ba nhánh đều trống, hiện "Nghề nên thử tiếp" theo lĩnh vực đã thử, kèm % khớp và kỹ năng còn thiếu.
