# Nhiệm vụ: làm lại trang Khám phá (`#/career-map`) theo ý "mỗi lĩnh vực là một cánh cửa"

Trang chủ mới đưa người dùng tới trước một văn phòng. Trang Khám phá nối tiếp: vẫn văn phòng đó, giờ là sáu cánh cửa dẫn vào sáu lĩnh vực. Chỉ sửa trang Khám phá, không sửa trang chủ, Workspace, trang chi tiết nghề hay cách tính điểm khớp.

Hình mẫu trong `docs/redesign-kham-pha/`:
- `mockup-kham-pha.html`: mở bằng trình duyệt, bấm thử được. Đây là bản chuẩn về hình và thao tác.
- `mockup-kham-pha-desktop.png`, `-xem-nhanh.png`, `-danh-cho-ban.png`, `-so-do.png`, `-mobile.png`

Chữ trong mẫu chỉ đầy đủ ở hai nghề Content Marketing và IT Project Coordination. Khi làm thật, lấy toàn bộ từ `careerData` và dữ liệu hồ sơ đang có, không chép số từ mẫu.

## Vấn đề hiện tại
- Trang là sơ đồ chữ và ô viền, chưa dùng ảnh nghề đã có trên web.
- Khung "Chọn một vị trí" bên phải để trống tới khi bấm.
- Cả 83 nghề đều thử được nên dấu tam giác xanh trên mọi nghề không giúp phân biệt gì.
- Xem nhanh một nghề không có nút thử ngay, dù ghi "Có thể trải nghiệm".
- Tab "Dành cho bạn" xen công tắc chia sẻ hồ sơ và bảng quy tắc vào phần gợi ý, trong khi chỉ có một nghề.

## Bố cục mới
### 1. Đầu trang
- Nền: dùng lại `/hero/office-city.webp`, phủ sáng ở giữa, mờ dần xuống `#dfe9f5`. Không chạy lại cảnh cửa hay canvas của trang chủ ở đây.
- H1: "Mở cửa vào **83 nghề.**" (số lấy từ `careerData.roles.length`, phần in đậm màu `#1b4fc4`).
- Một ô tìm kiếm lớn, tìm trong tất cả lĩnh vực, dùng lại logic tìm hiện có và nhận cả chữ không dấu. Bên cạnh là nút "Dành cho bạn".

### 2. Sáu cánh cửa
- Sáu nút ảnh đứng cạnh nhau, cao 372px, viền trắng 5px, bo 26px. Cửa đang chọn rộng hơn khoảng 3,3 lần. Trên ảnh chỉ có tên lĩnh vực và số nghề.
- Ảnh lấy từ `/nghe/<role_id>.webp`: Nhân sự `HR_003`, Marketing `MKT_001`, Tài chính `FIN_007`, Kinh doanh `OPS_012`, Chuỗi cung ứng `SC_002`, Dữ liệu `DATA_002`. Đặt `object-position` như trong mẫu để không cắt mất mặt người.
- Dùng `<button aria-pressed>`. Bấm thì đổi danh sách bên dưới, không cuộn trang.

### 3. Danh sách nghề
- Hàng tiêu đề: tên lĩnh vực, Lọc, Đã lưu, chuyển đổi **Thẻ | Sơ đồ**. Nhớ lựa chọn cho lần sau.
- Hàng nút nhóm nghề (`function`), cuộn ngang khi dài.
- **Thẻ** (mặc định): 4 cột, ảnh nghề 3:2, tên tiếng Anh, tên tiếng Việt. Chỉ hiện nhãn khi có trạng thái: "Đang làm", "Đã nộp", "Đã lưu". Bỏ dấu tam giác xanh.
- **Sơ đồ**: mỗi nhóm nghề một hàng, nghề nằm bên phải kèm ảnh nhỏ. Thay cho sơ đồ cây hiện tại.
- Bộ lọc kỹ năng, công cụ, ngành học giữ nguyên chức năng. Nút Lọc hiện số điều kiện đang bật.
- Không có kết quả: "Chưa có nghề nào khớp. Thử một từ ngắn hơn, ví dụ "kế toán"."

### 4. Xem nhanh
- Bỏ cột phải cố định. Bấm một nghề thì mở tấm trượt từ phải, rộng 440px (điện thoại: toàn màn hình).
- Thứ tự: ảnh nghề và VaVi mặc đồ nghề đó (`/nghe/vavi/<role_id>.webp`), lĩnh vực và nhóm, tên, mô tả, thanh khớp hồ sơ, kỹ năng đã có và cần thêm, bài thử kèm thời lượng.
- Nút dính dưới đáy: chính là **Thử công việc** / **Làm tiếp** / **Xem kết quả** theo trạng thái, mở đúng `/workspace/<slug>`. Nút phụ: Chi tiết nghề, Lưu nghề. Giữ chức năng So sánh trong trang chi tiết hoặc menu phụ.
- Chưa có hồ sơ thì ẩn phần khớp, thay bằng liên kết "Thêm hồ sơ để xem mức khớp".
- Esc, bấm ra ngoài và nút đóng đều đóng được. Trả focus về thẻ vừa bấm. Ẩn VaVi nổi khi tấm này đang mở.

### 5. Dành cho bạn (`#/career-map?for-you`)
- Giữ đường dẫn này vì trang chủ đang trỏ tới.
- Nghề khớp cao nhất hiện thẻ lớn: ảnh, mức khớp, lý do gợi ý, kỹ năng, nút thử. Các nghề còn lại hiện dạng thẻ như trên.
- Ba mức gọi bằng tiếng Việt: Hợp nhất (Best-fit), Nghề gần, Vươn xa (Stretch). Giữ nguyên ngưỡng và cách tính. Bảng quy tắc đưa vào nút "Cách tính".
- Chưa có gợi ý nào: hiện lời mời cập nhật hồ sơ, không để trống.
- Công tắc "Chia sẻ hồ sơ với nhà tuyển dụng" chuyển sang trang Hồ sơ. Giữ nguyên trạng thái bật/tắt người dùng đã chọn, tuyệt đối không tự bật.

## Đường dẫn
Lĩnh vực, nhóm, từ khoá và cách xem lưu trên URL (thêm tham số vào `#/career-map`) để nút Quay lại và chia sẻ link hoạt động. Link cũ vẫn mở đúng.

## Kỹ thuật
- Không thêm thư viện. Ảnh `loading="lazy"`, `decoding="async"`, có `width`/`height`; riêng ảnh cửa đang mở và nền tải ngay.
- Chuyển động: nền thu nhẹ một lần khi vào trang, cửa mở rộng 0,45 giây, tấm xem nhanh trượt 0,32 giây. `prefers-reduced-motion: reduce` thì tắt hết. Không dùng `backdrop-filter`, không hiệu ứng theo chuột.
- Dùng lại biến màu và font hiện có, làm cả chế độ tối.
- Dưới 860px: các cửa thành hàng cuộn ngang, danh sách 2 cột, không cuộn ngang toàn trang.
- Vùng bấm tối thiểu 44px, thấy rõ focus, dùng được bằng bàn phím.

## Kiểm tra trước khi báo xong
- [ ] Đủ sáu lĩnh vực, tổng số nghề bằng `careerData.roles.length`.
- [ ] Tìm "ke toan" và "kế toán" ra cùng kết quả.
- [ ] Ba trạng thái Chưa thử, Đang làm, Đã nộp hiện đúng nút và mở đúng bài.
- [ ] Từ trang chủ bấm "Tìm nghề phù hợp với tôi" mở đúng phần Dành cho bạn.
- [ ] Thử tài khoản mới, tài khoản có gợi ý, và khi chưa đăng nhập.
- [ ] Nút Quay lại của trình duyệt giữ đúng lĩnh vực đang xem.
- [ ] Chụp 1920×950, 1366×768, 390×844 và chế độ tối. Không lỗi console.

Làm trên nhánh riêng, gửi ảnh chụp để duyệt trước khi đưa lên bản chính.
