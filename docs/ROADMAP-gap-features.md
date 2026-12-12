# Roadmap: các tính năng còn thiếu (12/12/2026)

Mỗi phase làm xong sẽ được đánh dấu [x] và ghi vào `docs/CHANGELOG.md`. Cờ tính năng nằm ở `dist/flags.js`.

**Ràng buộc chung:**
- Gói Vercel Hobby tối đa 12 function (đang có 9). Tính năng cộng đồng dùng 1 function mới, `api/community.js`, chung cho posts, comments, resources, mentor và kiểm duyệt qua `action`.
- Không đổi luồng đang chạy tốt: Career Map, Workspace, Matching, Ứng tuyển, Luyện tập.

## Phase 0: Nền móng
- [x] Header: một menu chung cho mọi trang (Hợp nghề, Khám phá, Workspace, Luyện tập, Ứng tuyển, Hồ sơ, Cộng đồng). Bỏ nhãn trùng "Nghề hợp với bạn | Hợp nghề" trong trang mô phỏng. Sửa `site-header.js`.
- [x] View không active: thêm `inert` cùng `hidden` khi đổi route (`app.js`).
- [x] `<title>` thống nhất "VAOVIEC." (các `dist/workspace/*.html` đang ghi "VÀO VIỆC"). Sửa chữ lặp "nhận nhận xét".
- [x] Career Matching: khi cả ba nhóm đều 0 nghề, hiện "Nghề nên thử tiếp" theo lĩnh vực đã thử, kèm lý do còn thiếu (`matching.js`).
- [x] Meta description theo route (`app.js`, cập nhật thẻ `<meta name="description">`). OG image cho trang chủ.
- **Rủi ro:** OG theo route không có tác dụng với bot vì SPA dùng hash. Chỉ trang chủ và hồ sơ công khai (HTML riêng) có OG thật.

## Phase 1: Cộng đồng `#/cong-dong`
- [x] `api/community.js` (Redis, đăng ký trong `scripts/dev-server.mjs`). Giao diện `dist/community.js` + `community.css` + `community-data.js`, route `#/cong-dong`, `#/cong-dong/bai/<id>`, `#/cong-dong/viet`, `#/admin/kiem-duyet`. Feed có 4 loại bài, phân trang, lọc theo loại, lĩnh vực và nghề.
- [x] Đăng bài: tiêu đề, nội dung markdown cơ bản (render an toàn: escape trước rồi mới áp in đậm, nghiêng, gạch đầu dòng, xuống dòng), tag, gắn mô phỏng kèm điểm 4 tiêu chí, ẩn danh.
- [x] Thích, bình luận lồng 1 cấp, lưu, ghim (admin), báo cáo.
- [x] Kiểm duyệt: bài ẩn danh vào hàng chờ duyệt. Trang `#/admin/kiem-duyet` chỉ admin dùng được (server kiểm `ADMIN_EMAILS`). Tự chặn email và số điện thoại trong nội dung.
- [x] Tích hợp: nút "Chia sẻ lên cộng đồng" ở kết quả mô phỏng; Góc chia sẻ hiện bài cộng đồng cùng nghề; "Bài nổi bật" trên Hồ sơ.
- [x] Seed: 1 bài ghim về quy tắc cộng đồng và 6 bài mẫu "Đội VAOVIEC." (nằm tĩnh trong `community-data.js`, không cần ghi Redis).
- [x] `dist/store.js`: lớp trừu tượng cho localStorage.

## Phase 2: Thư viện bài tham khảo
- [x] Lựa chọn "Cho phép dùng làm bài tham khảo ẩn danh" (đặt ở bước chia sẻ lên Cộng đồng, ngay sau khi nộp).
- [x] Khối "Bài tham khảo" trong mô phỏng, chỉ mở sau khi đã nộp ít nhất 1 bản, chỉ hiện bài đạt ≥ 3/4.
- [x] `#/workspace?tab=thu-vien`: thư viện bài đã chấm của chính mình, lọc theo nghề, số tiêu chí đạt và phiên bản.
- [x] Gửi tài liệu (link, ghi chú) theo nghề, qua duyệt: loại bài "Tài nguyên" ở Cộng đồng.

## Phase 3: Lộ trình và động lực
- [x] Lộ trình theo nghề mục tiêu và tháng nộp đơn (15 tháng tới), gồm 4 chặng có chỉ tiêu. Gắn vào tab "Hôm nay" của `#/luyen-tap`.
- [x] Hàng 7 ngày (T2–CN) và chuỗi ngày trên trang chủ: chuỗi hiện tại và kỷ lục.
- [x] Mục tiêu có hạn chót, chia theo loại; mục gần hạn nhất hiện ở trang chủ.
- [x] `#/thong-ke`: số bài theo lĩnh vực, tỷ lệ tiêu chí đạt theo thời gian, tiêu chí hay trượt, thời gian luyện mỗi tuần.
- [x] Lịch sử hoạt động hợp nhất, có bộ lọc.

## Phase 4: Bộ luyện vòng tuyển dụng
- [x] `aptitude-data.js`: 4 dạng (Numerical, Verbal T/F/CS, Logical, SJT), mỗi dạng 3 bộ × 10 câu, bối cảnh NOVA Commerce. Trang `#/luyen-tap/aptitude` có giờ, lời giải, lịch sử và so sánh với lần trước.
- [x] Bài hướng dẫn ngắn cho từng dạng.
- [x] Group case với 2–3 nhân vật AI và assessor chấm theo hành vi (mở rộng `interview-core`).
- [x] Case interview 1-1 (profitability, market sizing, pricing, market entry), quay ngẫu nhiên, lời giải mẫu.
- [x] Ngân hàng câu hỏi phỏng vấn theo nghề, liên kết với "Câu chuyện".
- [ ] (cờ `FEATURE_PEER_MATCH`) Ghép đôi luyện 1-1. Hoãn: cần nhắn tin giữa người dùng (Phase 7, `FEATURE_DM`) và quy tắc an toàn trước.

## Phase 5: CV và hướng dẫn
- [x] Chấm CV theo vai trò (lấy từ `career-data.js`) và số tháng kinh nghiệm.
- [x] 8–10 CV mẫu hư cấu có chú thích.
- [x] `#/huong-dan`: 4 chuyên mục × 2 bài gốc, có mục lục và thời gian đọc.

## Phase 6: Bảng giá và quota (cờ `FEATURE_PRICING`, mặc định tắt)
- [x] `#/bang-gia` (giá nháp trong `dist/pricing-config.js`), hạn mức AI theo tuần (chỉ hiển thị), cách kiếm thêm lượt, `lib/payments.js` stub.
- [ ] Áp hạn mức thật ở server và nối cổng thanh toán (chờ chủ dự án chốt giá và nhà cung cấp).

## Phase 7: Mentor, tin nhắn, thông báo
- [x] `#/mentor` (form gửi yêu cầu, admin xem ở `#/gop-y/hop-thu`), `#/gop-y` góp ý sản phẩm, thông báo mục tiêu tới hạn / quá hạn và giữ chuỗi ngày, lời chào lần đầu của VaVi (một gợi ý mỗi lần).
- [ ] Thông báo khi có bình luận mới ở Cộng đồng (cần lưu thông báo ở server theo tài khoản).
- [ ] (cờ `FEATURE_DM`) Tin nhắn 1-1. Hoãn: cần quy tắc an toàn, chặn/báo cáo và kiểm duyệt trước khi mở cho sinh viên.

## Việc cần chủ dự án quyết định
- Giá các gói và số lượt miễn phí mỗi tuần.
- Cổng thanh toán.
- Danh sách email admin (`ADMIN_EMAILS` trên Vercel).
- Duyệt nội dung bài mẫu, aptitude và blog.
