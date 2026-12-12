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

### Phase 1: Cộng đồng `#/cong-dong`
- Trang Cộng đồng (`dist/community.js`, `community.css`): bảng tin 4 loại bài (Bài làm, Hỏi đáp, Ứng tuyển, Hành trình), lọc theo loại, lĩnh vực và nghề, nút "Xem thêm" phân trang, tab Đã lưu và Bài của tôi.
- Chi tiết bài `#/cong-dong/bai/<id>`: thích, lưu, báo cáo, sao chép link, bình luận lồng 1 cấp (trả lời, xoá), "Ghim lên hồ sơ" cho bài của mình, ghim và xoá cho admin.
- Soạn bài `#/cong-dong/viet`: markdown cơ bản (escape trước rồi mới áp **đậm**, *nghiêng*, gạch đầu dòng), xem trước, tối đa 2 lĩnh vực, gắn mô phỏng kèm điểm 4 tiêu chí đọc từ bản chấm gần nhất (chỉ gửi điểm và tên tiêu chí, không gửi bài nộp), đăng ẩn danh, nháp tự lưu ở `vaoviec-cd-draft`. Cảnh báo khi nội dung có email hoặc số điện thoại; server tự che.
- Kiểm duyệt `#/admin/kiem-duyet`: bài ẩn danh và bài bị 3 báo cáo vào hàng chờ; Duyệt, Không duyệt, Xoá hẳn. Quyền admin do server kiểm theo `ADMIN_EMAILS`.
- Tích hợp: nút "Chia sẻ lên cộng đồng" dưới kết quả chấm của cả 12 mô phỏng (`caseX.community`); Góc chia sẻ hiện tối đa 3 bài cộng đồng cùng nhiệm vụ; mục "Bài nổi bật" trên Hồ sơ.
- Bài mẫu tĩnh (`community-data.js`): 1 bài quy tắc cộng đồng được ghim và 6 bài của "Đội VAOVIEC.", không mở bình luận.
- `dist/store.js` (`vvStore`): lớp bọc localStorage, không ném lỗi khi bộ nhớ bị chặn hoặc đầy.
- `dist/flags.js`: `FEATURE_PRICING`, `FEATURE_DM`, `FEATURE_PEER_MATCH` mặc định tắt. Bật cho mọi người: đổi giá trị mặc định trong file rồi deploy. Bật thử trên một máy: đặt localStorage `vaoviec-flags` = `{"FEATURE_DM":true}`.
- Kiểm thử: chạy handler API bằng Node với Redis bộ nhớ tạm (đăng bài, che email/SĐT, ẩn danh vào hàng chờ, admin duyệt, thích, bình luận lồng, lưu, ghim, xoá) và render mọi route bằng DOM giả (escape HTML đúng). Lần chạy tự động này không khởi động được server local nên chưa thử bằng trình duyệt trước deploy; đã mở thử trên web thật sau deploy.
- TODO chủ dự án:
  - Đặt `ADMIN_EMAILS` trên Vercel (Settings → Environment Variables) rồi deploy lại, nếu chưa có thì không ai vào được trang kiểm duyệt.
  - Duyệt lại nội dung 7 bài mẫu trong `dist/community-data.js`.
  - Cân nhắc thông báo khi có bình luận mới (chưa làm, dự kiến Phase 7).

### Phase 3: Lộ trình và động lực (`dist/progress.js`, `progress.css`)
- Hoạt động hợp nhất được suy ra từ dữ liệu sẵn có, không cần backend mới:
  - bài nộp mô phỏng, bài ngắn, hội thoại và phỏng vấn AI, câu chuyện STAR, nhật ký nghề, bài test năng lực;
  - cộng nhật ký `vaoviec-user-activity` cho việc như tick mục tiêu.
- Trang chủ: khối chuỗi ngày (hiện tại và kỷ lục), hàng 7 ngày T2–CN tô màu ngày có luyện, mục tiêu gần hạn nhất. Hiện khi đã đăng nhập hoặc đã có hoạt động.
- `#/thong-ke`:
  - số bài theo lĩnh vực, thời gian luyện 8 tuần gần nhất, biểu đồ đường tỷ lệ tiêu chí đạt theo thời gian (SVG), tiêu chí hay trượt nhất;
  - mục tiêu có hạn chót (Mô phỏng / CV / Phỏng vấn / Đọc / Khác, tự tick);
  - lịch sử hoạt động có bộ lọc.
- Lộ trình trong tab "Hôm nay" của `#/luyen-tap`: chọn nghề mục tiêu và tháng nộp đơn (15 tháng tới). Thời gian được chia 20/40/20/20% thành Khám phá → Thực hành → Hoàn thiện hồ sơ → Luyện vòng tuyển dụng; mỗi chặng có chỉ tiêu đếm được, tự cập nhật theo dữ liệu.
- Khoá mới (đồng bộ theo tài khoản): `vaoviec-user-goals`, `vaoviec-user-roadmap`, `vaoviec-user-activity`.
- TODO: thời gian luyện của bài ngắn, hội thoại và câu chuyện là ước tính; chỉ mô phỏng được đo thật.
