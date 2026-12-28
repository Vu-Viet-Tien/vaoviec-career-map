# Nhiệm vụ: làm lại trang Hồ sơ (`#/ho-so`) quanh một tấm thẻ nhân viên

Trang chủ là cửa văn phòng, Khám phá là sáu cánh cửa, Workspace là chiếc bàn, Hồ sơ là tấm thẻ đeo của người dùng. Chỉ sửa trang Hồ sơ và chế độ "Xem như nhà tuyển dụng". Không sửa cách chấm bài, cách tính phần trăm hoàn thiện, dữ liệu người dùng hay nội dung liên kết chia sẻ.

Hình mẫu trong `docs/redesign-ho-so/`:
- `mockup-ho-so.html`: mở bằng trình duyệt, bấm thử được. Đây là bản chuẩn.
- `mockup-ho-so-moi-nguoi-thay.png`, `-chi-ban-thay.png`, `-nha-tuyen-dung.png`, `-mobile.png`

**Tên, điểm số và thành tích trong mẫu là ví dụ từ một tài khoản. Không được viết cứng vào mã nguồn.** Lấy từ hồ sơ của người đang đăng nhập.

## Vấn đề hiện tại
- Thành tích mạnh nhất bị giấu sau "+6 mục khác", trong khi bài 0/4 "Chưa đạt" chiếm phần lớn trang.
- Danh sách bài đang làm lặp lại Workspace.
- Không rõ phần nào người khác thấy, phần nào chỉ mình thấy.
- Năm tab nhưng phần lớn chỉ cuộn xuống cùng một trang.
- Danh sách năng lực dài, lẫn tiếng Anh và có mục trùng ý ("Thành tích học tập", "Academic Excellence", "Student Achievement").

## Bố cục mới
### 1. Đầu trang
- Nền `/hero/office-city.webp`, lệch về vách kính bên trái, phủ sáng phía chữ.
- **Thẻ nhân viên** treo bằng dây: ảnh bìa của người dùng làm dải trên, ảnh đại diện, họ tên, ngành, trường, logo VAOVIEC. Giữ chức năng đổi ảnh bìa và ảnh đại diện. Chưa có ảnh bìa thì dùng dải xanh như mẫu.
- H1: "Hồ sơ **của <tên>.**" Dưới là phần giới thiệu, chưa có thì hiện "Viết 1–2 câu giới thiệu".
- **Ba điểm mạnh** cỡ lớn, kèm dòng "Thông tin tự khai". Người dùng tự chọn trong các mục kinh nghiệm của mình. Lần đầu, hệ thống gợi ý ba mục có con số cụ thể và người dùng xác nhận trước khi hiện. Không tự thêm hoặc làm tròn số. Có ít hơn ba thì hiện đúng số mục đang có.
- Nút: Chia sẻ hồ sơ, Xem như nhà tuyển dụng, Tải PDF.

### 2. Hai tab: "Mọi người thấy" và "Chỉ bạn thấy"
Thay cho năm tab cũ. Bên phải là công tắc "Cho nhà tuyển dụng đối tác xem", dùng chung dữ liệu với công tắc đang ở trang Khám phá. Giữ nguyên trạng thái người dùng đã chọn, không tự bật. Bật lần đầu thì hiện rõ những gì sẽ được xem rồi mới xác nhận.

**Mọi người thấy**
- *Bài làm nổi bật:* tối đa 3 khung ảnh. Bài đạt từ 2/4 tiêu chí hiện ảnh màu và kết quả. Khi chưa có, chủ hồ sơ thấy tối đa 3 bài gần đạt nhất ở dạng ảnh xám kèm nút "Sửa bài" hoặc "Làm tiếp"; người ngoài không thấy cả mục này. Vẫn ghim được bài viết từ Cộng đồng.
- *Kinh nghiệm và thành tích:* ba cột Thành tích, Dự án, Học tập. Hiện hết, không giấu sau "+n mục khác". Mỗi mục có tiêu đề ngắn và một dòng chi tiết. Việc tách mục cũ thành hai dòng phải giữ nguyên ý và số liệu gốc; mục nào không chắc thì giữ nguyên câu. Ghi "Tự khai".
- *Năng lực:* ba nhóm Kỹ thuật, Tư duy, Làm việc nhóm. Gộp mục trùng nghĩa, hiển thị tiếng Việt, tối đa 4 mục mỗi nhóm rồi "Xem thêm". Giữ dòng "AI gợi ý từ thông tin tự khai, chưa kiểm chứng". Năng lực đã có minh chứng thì gắn "Đã kiểm chứng" kèm link tới bài.
- *Kiểm chứng:* gợi ý một bài thử liên quan tới một năng lực trong danh sách.

**Chỉ bạn thấy**
- Phần trăm hoàn thiện và các việc tiếp theo (dữ liệu đang có).
- "Bạn thích nghề nào sau khi làm thử?" kèm nút Đánh giá nhanh (chức năng Hợp nghề đang có).
- Bài đã nộp kèm ô "Ẩn khỏi hồ sơ". Xem nhận xét và Sửa nằm trong trang bài.
- Tạo CV từ bài làm, Đối chiếu với một JD, Thống kê và mục tiêu.

Bỏ khỏi trang Hồ sơ: danh sách bài đang làm, khung số liệu, "Nghề nên thử tiếp". Các phần này đã có ở Workspace, Thống kê và Khám phá.

### 3. Xem như nhà tuyển dụng
- Thanh trên cùng: "Đây là những gì nhà tuyển dụng thấy." và nút Thoát.
- Ẩn mọi nút sửa, tab, công tắc, bài chưa đạt, email và số điện thoại. Mục trống thì ẩn hẳn, không hiện "Chưa có".
- Phải dùng cùng một bộ lọc dữ liệu với trang chia sẻ thật để hai bên không lệch nhau. Nếu liên kết chia sẻ hiện chưa gồm Kinh nghiệm thì giữ nguyên quy định đó, ghi rõ trong bản xem trước, và hỏi mình trước khi đổi.

## Đường dẫn cũ vẫn phải chạy
`?muc=tong-quan`, `?muc=hanh-trinh`, `?muc=noi-bat` mở tab "Mọi người thấy" và cuộn đúng mục. `?muc=hop-nghe` mở "Chỉ bạn thấy". `?muc=bai-lam` chuyển sang Workspace với đúng bộ lọc. `?xem=nha-tuyen-dung` và `#/thong-ke` giữ nguyên.

## Kỹ thuật
- Dùng lại `/nghe/<role_id>.webp`, trang phục VaVi, biến màu, font hiện có. Không thêm thư viện. VaVi ở trang này mặc bộ `HR_001`.
- Thẻ đung đưa rất nhẹ bằng `transform: rotate`, dưới 1 độ. Tắt khi `prefers-reduced-motion: reduce`. Không `backdrop-filter`.
- Công tắc dùng `role="switch"`, tab có trạng thái rõ, focus nhìn thấy được, vùng bấm tối thiểu 44px.
- Bản PDF và bản in dùng nội dung tab "Mọi người thấy", không in nền văn phòng.
- Mobile: thẻ ở trên, điểm mạnh xếp dọc, các mục một cột. Làm cả chế độ tối.

## Kiểm tra trước khi báo xong
- [ ] Đăng xuất hoặc mở cửa sổ ẩn danh với liên kết chia sẻ: không lộ email, số điện thoại, bài chưa đạt, bài đã ẩn.
- [ ] Bản "Xem như nhà tuyển dụng" khớp với trang chia sẻ thật.
- [ ] Công tắc chia sẻ không đổi trạng thái sau khi cập nhật.
- [ ] Không mất mục kinh nghiệm nào; số liệu giống hệt bản gốc.
- [ ] Thử tài khoản đầy đủ, tài khoản mới chưa khai gì, tên dài và không có ảnh.
- [ ] Mọi đường dẫn cũ ở trên đều mở đúng.
- [ ] Chụp 1920×950, 1366×768, 390×844 và chế độ tối. Không lỗi console, không cuộn ngang.

Làm trên nhánh riêng, gửi ảnh chụp để duyệt trước khi đưa lên bản chính.
