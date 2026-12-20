# Prompt cho Claude Code: Thiết kế lại trang "Thử công việc" của VAOVIEC.

> **Cách dùng**
> 1. Mở Claude Code trong thư mục dự án `vaoviec-career-map`.
> 2. Chép 4 file mockup đi kèm vào thư mục `docs/redesign-thu-cong-viec/`:
>    - `mockup-thu-cong-viec-danh-sach.png`: ảnh toàn trang danh sách nghề (`#/trai-nghiem`), khổ 1280px.
>    - `mockup-thu-cong-viec-chi-tiet.png`: ảnh toàn trang chi tiết nghề (`#/trai-nghiem/<nghề>`), khổ 1280px.
>    - `mockup-thu-cong-viec-danh-sach.html` và `mockup-thu-cong-viec-chi-tiet.html`: bản HTML tĩnh của chính 2 mockup trên, mở bằng trình duyệt để tra cỡ chữ, khoảng cách và màu.
> 3. Dán toàn bộ nội dung bên dưới dòng kẻ làm prompt.

---

## Bối cảnh

Cần thiết kế lại 2 trang của luồng "Thử công việc".

**Trang danh sách (`#/trai-nghiem`).** Hiện tại:
- Chỉ có tiêu đề "Thử công việc" và một lưới phẳng **82 thẻ**, trang cao khoảng 6.900px.
- Không có ô tìm kiếm, không có bộ lọc, không nhóm theo lĩnh vực.
- 10 bài "Đang làm" và 2 bài "Đã nộp" nằm rải rác giữa các thẻ "Chưa làm".
- Thẻ nào cũng có cùng một nút "Chọn nghề này →".

**Trang chi tiết nghề (ví dụ `#/trai-nghiem/it-project-coordinator`).** Hiện tại:
- Tiêu đề chung chung "Nhiệm vụ cho mục tiêu của bạn".
- Danh sách nhiệm vụ trộn nhiệm vụ của nghề này với nhiệm vụ của nghề khác (nút "Xem nghề").
- Nhãn kỹ năng đặt phía trên tiêu đề nhiệm vụ.
- Phần giải thích hai chế độ **Làm quen / Thử sức** bị đẩy xuống cuối trang thành một đoạn chữ nhỏ.

Mình muốn thiết kế lại theo 2 mockup đính kèm và **giữ nguyên nhận diện của VAOVIEC.**

**Xem 2 ảnh trong `docs/redesign-thu-cong-viec/` trước tiên.** File HTML chỉ để tra giá trị vì được viết bằng inline style. Đừng copy nguyên khối; hãy chuyển thành component và CSS theo đúng quy ước của repo.

## Ràng buộc bắt buộc

1. **Không đổi màu chủ đạo và font.** Chỉ dùng các biến CSS có sẵn trong `:root`:
   - Màu: `--vv-navy`, `--vv-ink`, `--vv-muted`, `--vv-blue`, `--vv-blue-hover`, `--vv-blue-soft`, `--vv-bg`, `--vv-surface`, `--vv-line`, `--vv-line-strong`, `--vv-ok`/`--vv-ok-bg`, `--vv-warn`/`--vv-warn-bg`.
   - Màu cam thương hiệu `#e8590c`.
   - `--vv-r-*`, `--vv-shadow-*`, `--vv-font`.
   - **Màu chấm của 6 lĩnh vực:** khai báo thành biến mới, ví dụ `--vv-cat-data`, `--vv-cat-marketing`. Màu chỉ dùng cho chấm tròn nhỏ, luôn đi kèm chữ tên lĩnh vực (không dùng màu làm cách phân biệt duy nhất). Mockup dùng tạm các màu sau, có thể chỉnh lại cho hợp dark mode:

     | Lĩnh vực | Màu |
     |---|---|
     | Dữ liệu | `#1b4fc4` |
     | Marketing | `#e8590c` |
     | Tài chính & Ngân hàng | `#136c3f` |
     | Nhân sự | `#7a3fb0` |
     | Kinh doanh & Vận hành | `#0b1f4d` |
     | Chuỗi cung ứng | `#8a4b00` |

   - Chữ nhấn trên nền navy dùng `#8fb3ff`. Nếu thêm màu này, khai báo thành biến.
2. **Dark mode** (`html[data-theme="dark"]`) phải chạy tốt.
3. **Không bịa số liệu.**
   - Mọi con số (82 nghề, số nghề mỗi lĩnh vực, số bài đang làm/đã nộp, thời lượng) phải tính từ dữ liệu thật.
   - Đoạn mô tả nghề, danh sách "Một ngày của…", kỹ năng và công cụ lấy từ dữ liệu nghề đang có (cùng nguồn với mẫu JD theo nghề). Nghề nào thiếu dữ liệu thì **ẩn khối đó**, không viết chữ giữ chỗ.
4. **Không đổi route hay luồng làm nhiệm vụ** (Hộp thư/Workspace, chấm điểm). Chỉ đổi 2 trang này và các nhãn chữ.
5. **Việt hóa nhãn tiếng Anh lộ ra cho người dùng:**

   | Hiện tại | Đổi thành |
   |---|---|
   | "Adjacent" | "Nghề gần" |
   | "Task 01" | "Nhiệm vụ 1" |
   | "Career Matching" | "bài định hướng nghề" (hoặc tên tiếng Việt đang dùng trong app) |

   Tên nghề tiếng Anh vẫn giữ, kèm tên tiếng Việt.
6. Icon dùng SVG nét có sẵn hoặc SVG inline; không dùng emoji. Dùng lại các component sẵn có: header, nút, thẻ, VaVi.

## Bước 0: Đọc code trước

- Tìm component của `#/trai-nghiem` và `#/trai-nghiem/:id`, nguồn dữ liệu nghề/nhiệm vụ, và nơi lưu tiến độ ("Đang làm" / "Đã nộp").
- Trong DOM đang có sẵn các nút ẩn "Đã lưu", "Lọc", "Có thể trải nghiệm" (có vẻ thuộc trang Bản đồ nghề). Hãy xem có tái sử dụng được logic lọc không.
- Báo ngắn gọn các file sẽ sửa trước khi làm.

## Phần 1: Trang danh sách `#/trai-nghiem` (`mockup-thu-cong-viec-danh-sach.png`)

### 1. Phần đầu trang
Nền chuyển từ `--vv-blue-soft` xuống `--vv-bg`, gồm:
- Nhãn nhỏ "THỬ CÔNG VIỆC".
- H1 48px/800: "Thử **một ngày làm** nghề bạn đang tò mò" (cụm in đậm màu xanh).
- Một dòng mô tả: "<N> nghề, mỗi nghề một tình huống thật từ doanh nghiệp giả lập, làm trong 15–20 phút. Không cần làm bài định hướng nghề trước." Số N tính từ dữ liệu.
- **Ô tìm kiếm lớn** cao 56px, có icon kính lúp và `<label>` (có thể ẩn bằng class sr-only).
  - Tìm theo tên nghề (Anh và Việt), kỹ năng, công cụ và tiêu đề tình huống; không phân biệt dấu tiếng Việt.
  - Gõ đến đâu lọc đến đó (debounce khoảng 150ms).
  - Đồng bộ với URL `?q=`.
- Nút viền **"Chưa biết chọn gì? Gợi ý nghề cho tôi"** dẫn tới công cụ "Tìm nghề phù hợp với tôi" hiện có.

### 2. "Tiếp tục nơi bạn dừng"
- **Chỉ hiện khi người dùng có ít nhất 1 bài Đang làm hoặc Đã nộp.**
- Tiêu đề kèm số đếm thật ("10 đang làm · 2 đã nộp") và link "Xem tất cả →". Link này bật bộ lọc trạng thái tương ứng ở dưới.
- Một dải thẻ nhỏ cuộn ngang (`overflow-x:auto`, có scroll-snap). Thẻ gồm: chấm và tên lĩnh vực, nhãn trạng thái, tên nghề, tình huống, "Tiếp tục →". Bài làm gần nhất đứng đầu.

### 3. Thanh lọc
Một thẻ trắng gồm:
- **Hàng chip lĩnh vực** kèm số đếm (Tất cả 82 · Tài chính & Ngân hàng 19 · Marketing 17 · Nhân sự 14 · Kinh doanh & Vận hành 12 · Dữ liệu 11 · Chuỗi cung ứng 9). Số đếm tính động.
  - Chip đang chọn: nền navy, chữ trắng, `aria-pressed="true"`.
  - Trên điện thoại, hàng chip cuộn ngang.
- **Hàng phụ:**
  - Checkbox "Ẩn nghề đã nộp".
  - Checkbox "Dưới 15 phút" (dựa vào thời lượng có trong dữ liệu).
  - Ô "Sắp xếp" với 3 lựa chọn:
    - **Đang làm lên trước** (mặc định).
    - **Tên A–Z.**
    - **Phù hợp với tôi:** chỉ hiện nếu người dùng đã có kết quả định hướng nghề.
- Mọi lựa chọn lọc đồng bộ với query trên URL để chia sẻ link và nút Back hoạt động đúng.
- Khi không có kết quả: hiện trạng thái trống có nút "Xoá bộ lọc".

### 4. Danh sách theo lĩnh vực
- **Khi chọn "Tất cả" và không có từ khoá tìm kiếm:**
  - Nhóm thẻ theo lĩnh vực. Mỗi nhóm có tiêu đề H2 (chấm màu, tên lĩnh vực, "N nghề") và link "Xem tất cả N →".
  - Mỗi nhóm hiện tối đa 6 thẻ; link "Xem tất cả" chọn chip lĩnh vực đó.
- **Khi đã chọn một lĩnh vực hoặc đang tìm kiếm:** bỏ nhóm, hiện một lưới phẳng đầy đủ.
- **Lưới thẻ:** 3 cột ở desktop, 2 cột dưới 1024px, 1 cột dưới 640px.

### 5. Thẻ nghề (mới)
Thứ tự trong thẻ:
1. Hàng trên: chấm và tên lĩnh vực bên trái, nhãn trạng thái bên phải.
   - Chưa làm: nền nhạt, chữ muted.
   - Đang làm: `--vv-warn-bg` / `--vv-warn`.
   - Đã nộp: `--vv-ok-bg` / `--vv-ok`.
2. Tên nghề làm H3 18px/800; tên tiếng Việt ngay dưới, màu muted.
3. Khối "TÌNH HUỐNG": nền `--vv-bg`, bo góc 12px, chứa tiêu đề nhiệm vụ.
4. Hàng dưới:
   - Bên trái: icon đồng hồ, thời lượng, và nhãn "Nghề gần" nếu có (thay cho "Adjacent").
   - Bên phải: nút đổi theo trạng thái:
     - Chưa làm: **"Thử nhiệm vụ"** (nút viền).
     - Đang làm: **"Tiếp tục"** (nút đặc).
     - Đã nộp: **"Xem kết quả"** (nút đặc).

Cả thẻ có thể bấm được, nhưng chỉ dùng **một** `<a>` chính, mở rộng vùng bấm bằng pseudo-element; không lồng link trong link.

### 6. Dải "Một nhiệm vụ diễn ra như thế nào?"
Nền navy, lưới 3 thẻ BƯỚC 1–3:
1. Đọc tình huống trong Hộp thư.
2. Chọn Làm quen hoặc Thử sức.
3. Nhận phản hồi, ghi vào hồ sơ.

Nội dung chữ lấy theo mockup.

## Phần 2: Trang chi tiết nghề `#/trai-nghiem/:id` (`mockup-thu-cong-viec-chi-tiet.png`)

### 1. Breadcrumb
"Thử công việc / <Tên nghề>", có `aria-label` và `aria-current`. Bỏ mục cuối "Trải nghiệm".

### 2. Phần đầu trang: 2 cột
- **Cột trái:**
  - Chấm và tên lĩnh vực.
  - H1 44px: tên nghề. Dòng phụ 20px màu xanh: tên tiếng Việt.
  - Đoạn mô tả nghề.
  - "Kỹ năng sẽ luyện": các chip nền `--vv-blue-soft`.
  - "Công cụ thường dùng": các chip viền.
  - Hai nút:
    - Nút chính: "Tiếp tục nhiệm vụ →" nếu đang làm, "Bắt đầu nhiệm vụ →" nếu chưa làm. Bấm thì cuộn tới thẻ nhiệm vụ.
    - Nút viền: "Xem trên bản đồ nghề".
- **Cột phải:** thẻ trắng có bóng "Một ngày của <tên tiếng Việt>". Danh sách việc hằng ngày có dấu ✓, cuối thẻ có link "Xem yêu cầu tuyển dụng thường gặp →" dẫn sang tab Đối chiếu JD với nghề này đã được chọn sẵn.

### 3. "Bạn muốn làm theo cách nào?"
- **Chuyển phần giải thích ở cuối trang hiện tại lên đây.**
- Hai thẻ dạng radio lớn (`<input type="radio">` thật nằm trong `<label>`):
  - **Làm quen:** kiến thức nền, hướng dẫn từng bước, gợi ý khi bị kẹt.
  - **Thử sức:** chỉ có yêu cầu và tài liệu, chấm theo tiêu chí, bài đạt chuẩn được gợi ý vào CV.
- Lựa chọn này được truyền vào khi bấm vào nhiệm vụ, thay cho việc hỏi lại sau khi đã vào.
- **Bên phải tiêu đề:** bộ chọn mục đích "Khám phá công việc / Chuẩn bị ứng tuyển" (`role="radiogroup"`), thay cho nút "Đổi mục đích". Giữ đúng logic gợi ý của tab "Được gợi ý / Tất cả nhiệm vụ" hiện có. Nếu vẫn cần tab đó, đặt dưới tiêu đề "Nhiệm vụ đặc trưng của nghề".

### 4. "Nhiệm vụ đặc trưng của nghề"
- Mỗi nhiệm vụ **của chính nghề này** là một thẻ lớn. Thẻ đang làm có viền xanh 2px. Thứ tự trong thẻ:
  1. Nhãn "NHIỆM VỤ 1" kèm nhãn trạng thái.
  2. Tiêu đề nhiệm vụ 24px.
  3. Hàng thông tin: thời lượng · loại ("Nhiệm vụ đầy đủ") · chế độ đang chọn. Dùng khoảng cách để tách, không dùng dấu "/".
  4. Chip kỹ năng, đặt **dưới** tiêu đề.
- Bên phải thẻ:
  - Nút chính "Tiếp tục" / "Bắt đầu" / "Xem kết quả".
  - Nút phụ "Làm lại từ đầu", chỉ hiện khi đang làm. Có hộp xác nhận trước khi xoá tiến độ.

### 5. "So sánh với nghề gần"
- **Tách hẳn khỏi danh sách nhiệm vụ chính.** Đây là các nhiệm vụ hiện đang được gắn "Nghề gần để so sánh".
- Dòng mô tả: "Làm thử một nhiệm vụ của nghề cùng kỹ năng để biết mình hợp hướng nào hơn."
- Lưới 2 thẻ nhỏ. Mỗi thẻ gồm:
  - Nhãn "NGHỀ GẦN · <tên nghề>".
  - Tiêu đề tình huống.
  - Dòng "Cùng kỹ năng: <kỹ năng chung>", tính từ phần kỹ năng giao nhau.
  - Thời lượng và trạng thái.
  - Nút viền "Xem nghề <tên>".

### 6. Dải cuối trang
Nền `--vv-blue-soft`: "Làm xong thì sao?" kèm một dòng giải thích, và nút "Xem kết quả và hồ sơ năng lực →".

## Phần 3: Sửa lỗi và chỗ không nhất quán (làm cùng lúc)

1. **Số bài mô phỏng lệch nhau giữa các trang:**
   - Trang này đếm được 10 "Đang làm" và 2 "Đã nộp".
   - Trang chủ ghi "Xem cả 12 mô phỏng", dù thư viện có 82 nghề.
   - Tab Đối chiếu JD ghi "Sẽ dùng kết quả 3 bài mô phỏng của bạn".
   - Ở Đối chiếu JD, IT Project Coordination bị ghi "Chưa làm", trong khi ở đây là "Đang làm".

   **Cách sửa:** tạo **một** hàm hoặc selector duy nhất cho tiến độ (ví dụ `getSimulationProgress()`) và dùng nó ở mọi nơi. Nếu "3 bài" là có chủ đích (ví dụ chỉ tính bài đạt một mức nhất định), hãy ghi rõ điều kiện đó trên giao diện.
2. **Danh sách quá dài:** 82 thẻ phẳng, không tìm kiếm, không lọc. Xử lý bằng Phần 1, mục 1, 3 và 4.
3. **Bài đang làm nằm rải rác:** sắp xếp mặc định "Đang làm lên trước", và thêm dải "Tiếp tục nơi bạn dừng".
4. **Nhãn tiếng Anh và thuật ngữ:** "Adjacent", "Task 01", "Career Matching". Xem ràng buộc 5.
5. **Trang chi tiết lẫn nhiệm vụ nghề khác vào danh sách chính,** còn phần giải thích chế độ nằm ở cuối trang. Xử lý bằng Phần 2, mục 3, 4 và 5.

## Hiển thị trên điện thoại (bắt buộc; mockup chỉ vẽ bản desktop)

- Phần đầu trang: ô tìm kiếm và nút gợi ý xếp thành 2 hàng.
- Dải "Tiếp tục": thẻ rộng khoảng 80% màn hình, vuốt ngang.
- Chip lĩnh vực cuộn ngang. Hàng phụ (checkbox và sắp xếp) gom vào nút "Bộ lọc" mở bottom sheet.
- Trang chi tiết: 2 cột thành 1 cột, khối "Một ngày của…" nằm dưới mô tả. Hai thẻ chế độ xếp dọc. Nút chính của thẻ nhiệm vụ rộng hết thẻ.
- Ở 390px không có thanh cuộn ngang ở cấp trang; vùng bấm ít nhất 44px.

## Khả năng truy cập

- Ô tìm kiếm có label.
- Kết quả lọc thông báo số lượng qua vùng `aria-live` (ví dụ "Có 11 nghề").
- Chip lọc là `<button aria-pressed>`.
- Thẻ có một link chính rõ tên, ví dụ "Thử nhiệm vụ IT Project Coordination", không lặp lại chỉ chữ "Thử nhiệm vụ".
- Độ tương phản đạt 4.5:1 ở cả 2 theme.
- Hiệu ứng tôn trọng `prefers-reduced-motion`.

## Tiêu chí hoàn thành (tự kiểm trước khi báo xong)

- [ ] Ở 1280px, 2 trang khớp với ảnh mockup về bố cục, thứ tự, màu và cỡ chữ.
- [ ] Gõ "excel" hoặc "bao cao" (không dấu) thì lọc ra đúng nghề. Chọn chip "Dữ liệu" thì còn 11 thẻ. Bật "Ẩn nghề đã nộp" thì 2 nghề đã nộp biến mất. Tải lại trang vẫn giữ nguyên bộ lọc (nhờ URL).
- [ ] Dải "Tiếp tục nơi bạn dừng" hiện đúng 10 + 2 và ẩn với tài khoản mới.
- [ ] Nút trên thẻ đổi đúng theo trạng thái (Thử nhiệm vụ / Tiếp tục / Xem kết quả).
- [ ] Số bài mô phỏng giống nhau ở trang chủ, trang này và Đối chiếu JD.
- [ ] Trang chi tiết: chọn Thử sức rồi bấm nhiệm vụ thì vào thẳng chế độ Thử sức. Nhiệm vụ nghề gần nằm ở khu riêng.
- [ ] Không còn chữ "Adjacent", "Task 01", "Career Matching" trên giao diện.
- [ ] Ở 390px không có thanh cuộn ngang. Dark mode đọc tốt.
- [ ] Build/lint/test chạy qua.
- [ ] Chụp màn hình 2 trang ở 1280px và 390px (cả theme sáng và tối) để so với mockup, kèm danh sách file đã sửa.
