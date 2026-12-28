# Nhiệm vụ: làm lại trang Workspace (`#/workspace`) thành "bàn làm việc"

Trang chủ là cửa văn phòng, Khám phá là sáu cánh cửa, Workspace là chiếc bàn của người dùng trong chính văn phòng đó. Chỉ sửa trang danh sách Workspace. Không sửa trang làm bài `/workspace/<slug>`, cách chấm, cách lưu tiến độ, trang chủ và Khám phá.

Hình mẫu trong `docs/redesign-workspace/`:
- `mockup-workspace.html`: mở bằng trình duyệt, bấm thử được. Đây là bản chuẩn.
- `mockup-workspace-dang-lam.png`, `-da-nop.png`, `-chua-thu.png`, `-mobile.png`

Số liệu và tên bài trong mẫu là ví dụ chụp từ một tài khoản. Khi làm thật lấy từ dữ liệu tiến độ hiện có.

## Vấn đề hiện tại
- Trang dài khoảng 15.000px vì xếp chồng 15 bài đang làm, 2 bài đã nộp và 66 bài chưa thử.
- Phải qua tiêu đề, mô tả, thẻ gợi ý, hai liên kết, thanh số đếm và hai hàng bộ lọc mới tới bài đầu tiên.
- Mỗi bài đang làm lặp ba nút Tiếp tục, Làm lại từ đầu, Ẩn/Lưu trữ. "Làm lại từ đầu" nằm sát nút chính nên dễ bấm nhầm.
- Số đếm và tab hiện hai lần. "Hoạt động gần đây" lặp lại danh sách đang làm.
- Bài 0/4 tiêu chí có nút chính là "Xem kết quả", trong khi việc cần làm là sửa và nộp lại.

## Bố cục mới
### 1. Bàn làm việc
- Nền: `/hero/office-city.webp` phóng khoảng 1,5 lần, lấy phần cửa sổ, phủ sáng phía sau tiêu đề. Mặt bàn gỗ sáng vẽ bằng CSS gradient.
- H1: "Bàn làm việc **của <tên>.**" Chưa có tên thì "Bàn làm việc **của bạn.**"
- **Màn hình lớn** ở giữa: bài làm gần nhất. Gồm ảnh nghề, tên nghề, tên bài, thanh bước, "Tiếp theo: ..." và một nút **Làm tiếp**.
- Bên trái: ba ảnh xếp chồng và "<n> bài khác đang dở". Bấm vào thì cuộn xuống danh sách và mở hết. Ẩn khi không còn bài nào khác.
- Bên phải: VaVi đứng trên bàn, mặc đồ của nghề trên màn hình. Đây là VaVi hiện có (`.nova-mascot`), dùng `vaviOutfit(role_id)`, không tạo con thứ hai. Khi cuộn qua phần bàn thì VaVi về góc phải dưới như các trang khác.

Các trường hợp khác của màn hình lớn:
| Tình trạng | Nội dung | Nút |
|---|---|---|
| Có bài đang làm | bài gần nhất | Làm tiếp |
| Không có bài dở, có bài chưa đạt | bài đã nộp gần nhất, kèm điều nên sửa trước | Sửa và nộp lại |
| Đã xong hết bài đang có | một bài gợi ý theo nghề đã thử | Thử bài này |
| Người mới | "Chọn bài đầu tiên" và ba bài gợi ý | Bắt đầu |

### 2. Danh sách theo tab
- Một thanh tab kèm số: Đang làm, Đã nộp, Chưa thử, Yêu thích. Mỗi lúc chỉ hiện một nhóm. Bỏ thanh số đếm cũ.
- Mặc định mở tab đầu tiên có bài, theo thứ tự Đang làm, Đã nộp, Chưa thử.
- Bên phải là ô tìm kiếm, tìm được cả chữ không dấu. Hàng dưới là nút lĩnh vực. Bộ lọc chế độ (Làm quen / Thử sức) đưa vào nút "Lọc" cùng hàng.
- Bỏ nút chuyển lưới/danh sách nếu không có dữ liệu cho thấy nhiều người dùng; nếu giữ thì đặt trong "Lọc".

**Đang làm:** lưới 3 cột, 6 bài đầu rồi "Xem thêm <n> bài". Không lặp lại bài đang hiện trên màn hình lớn. Mỗi thẻ có ảnh nghề và VaVi, tên bài, tên nghề, thanh bước, "Tiếp theo: ... · thời gian". Bấm cả thẻ để làm tiếp.

**Đã nộp:** mỗi bài một hàng rộng gồm ảnh, tên bài, "Đạt x/4 tiêu chí", ngày nộp và một câu "Sửa trước". Chưa đạt đủ thì nút chính là "Sửa và nộp lại", nút phụ "Xem kết quả". Đã đạt đủ thì nút chính là "Xem kết quả".

**Chưa thử:** lưới 3 cột, 9 bài đầu. Dòng chữ lớn là **tình huống**, tên nghề ở dưới, ví dụ "Sổ lệch sao kê 85 triệu" / General Accounting. Thêm trường `hook` (tối đa 50 ký tự) cho mỗi bài; 66 câu mẫu có trong biến `H` của file HTML. Đối chiếu từng câu với nội dung bài trước khi dùng. Bài liên quan nghề đã thử xếp lên đầu, thay cho khung "Gợi ý cho bạn".

**Yêu thích trống:** "Chưa có bài yêu thích. Bấm ⋯ trên một bài để thêm."

### 3. Menu ⋯ trên mỗi thẻ
- Đang làm: Yêu thích, Làm lại từ đầu, Lưu trữ.
- Đã nộp: Yêu thích, Năng lực được cập nhật, Làm lại từ đầu.
- Chưa thử: Yêu thích, Xem nghề.
- "Làm lại từ đầu" phải hỏi lại, nói rõ phần nào sẽ mất. Lưu trữ xong hiện nút "Hoàn tác". Vẫn có cách mở lại bài đã lưu trữ (đặt trong "Lọc").

### 4. Cuối trang
Ba lối đi: Kế hoạch tuần (`#/luyen-tap`), Mọi bản đã nộp (`#/workspace?tab=thu-vien`), Chuẩn bị ứng tuyển (`#/ung-tuyen`). Bỏ "Hoạt động gần đây".

## Đường dẫn
Tab, lĩnh vực và từ khoá lưu trên URL. Giữ nguyên `?tab=thu-vien` và mọi link cũ, gồm link "Cả <n> bài" từ trang chủ.

## Kỹ thuật
- Dùng lại ảnh `/nghe/<role_id>.webp`, `/nghe/vavi/<role_id>.webp`, trường `side`, biến màu và font hiện có. Không thêm thư viện.
- Ảnh có `loading="lazy"`, `width`, `height`; riêng ảnh trên màn hình lớn tải ngay. Chỉ dựng thẻ của tab đang mở.
- Không `backdrop-filter`, không hiệu ứng theo chuột. Tắt chuyển động khi `prefers-reduced-motion: reduce`.
- Thanh bước có `role="img"` và nhãn "Bước 2/6". Menu mở được bằng bàn phím, Esc đóng và trả focus về nút.
- Dưới 1060px ẩn chồng ảnh bên trái. Dưới 700px màn hình lớn thành khung dọc, danh sách 2 cột.
- Làm cả chế độ tối.

## Kiểm tra trước khi báo xong
- [ ] Thử đủ bốn tình trạng của màn hình lớn.
- [ ] Số trên tab khớp số bài thật; không mất tiến độ của bài nào sau khi sửa.
- [ ] Làm tiếp mở đúng bài và đúng bước.
- [ ] Lưu trữ, hoàn tác, yêu thích, làm lại đều chạy và còn nguyên sau khi tải lại trang.
- [ ] Bài chưa có tên bước (ví dụ Employer Branding) hiện "Đã bắt đầu", không hiện chữ trống.
- [ ] Chỉ có một VaVi nổi, mặc đúng đồ, không che nút.
- [ ] Chụp 1920×950, 1366×768, 390×844 và chế độ tối. Không lỗi console, không cuộn ngang.

Làm trên nhánh riêng, gửi ảnh chụp để duyệt trước khi đưa lên bản chính.
