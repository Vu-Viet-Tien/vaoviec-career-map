# Prompt cho Claude Code: Thiết kế lại trang "Hồ sơ trải nghiệm" của VAOVIEC.

> **Cách dùng**
> 1. Mở Claude Code trong thư mục dự án `vaoviec-career-map`.
> 2. Chép 2 file đi kèm vào thư mục `docs/redesign-ho-so/`:
>    - `mockup-ho-so-trai-nghiem.png`: ảnh toàn trang `#/ho-so` (chủ hồ sơ xem) ở khổ 1280px, dùng dữ liệu thật của tài khoản Vũ.
>    - `mockup-ho-so-trai-nghiem.html`: bản HTML tĩnh của chính mockup đó, dùng để tra cỡ chữ, khoảng cách và màu.
> 3. Dán toàn bộ nội dung bên dưới dòng kẻ làm prompt.

---

## Bối cảnh

Trang `#/ho-so` (`<main id="profile">`) hiện **cao khoảng 11.900px**. Thứ tự các khối, từ trên xuống:

1. Ảnh bìa, tên và 4 nút hành động ngang hàng: Chỉnh sửa hồ sơ / Xem như người khác / Chia sẻ hồ sơ / Xuất PDF.
2. Thanh "Hồ sơ hoàn thiện 55%".
3. Dòng thông báo có in **email đầy đủ** của người dùng.
4. 4 ô số liệu.
5. "Hành trình nghề nghiệp" với 3 cột.
6. "Hợp nghề", chỉ có một đoạn chữ hướng dẫn.
7. **"Bài làm gần đây": 16 thẻ rất cao.** Thẻ nào cũng lặp lại câu hỏi "Bạn thấy công việc này thế nào?" với 4 nút, cùng các nút Tiếp tục / Về nghề này / Làm lại. Riêng khối này chiếm khoảng 7.600px.
8. **"Nghề bạn chưa thử": liệt kê cả 66 nghề.**
9. **"Bài nổi bật": nằm ở cuối trang**, trong khi đây là phần nhà tuyển dụng cần thấy trước tiên.

Mình muốn thiết kế lại theo mockup đính kèm và **giữ nguyên nhận diện của VAOVIEC.** Hãy **xem ảnh `docs/redesign-ho-so/mockup-ho-so-trai-nghiem.png` trước tiên.** File HTML chỉ dùng để tra giá trị; hãy chuyển thành component và CSS theo đúng quy ước của repo.

## Ràng buộc bắt buộc

1. **Không đổi màu chủ đạo và font.**
   - Chỉ dùng các biến `--vv-*` có sẵn: navy, ink, muted, blue, blue-hover, blue-soft, bg, surface, line, line-strong, ok, warn, err, `--vv-r-*`, `--vv-shadow-*`, `--vv-font`.
   - Màu chấm lĩnh vực dùng chung biến `--vv-cat-*` (nếu đã tạo theo prompt Thử công việc).
   - Dark mode phải chạy.
2. **Không bịa dữ liệu.** Mọi con số, trạng thái và tiến độ đều lấy từ dữ liệu thật. Mục "Việc tiếp theo" chỉ liệt kê việc người dùng thật sự còn thiếu. Không hiện phần trăm cộng thêm nếu code chưa có công thức tính.
3. **Không làm mất tính năng.** Mọi hành động hiện có phải còn, chỉ được dời chỗ:
   - Đổi ảnh bìa, đổi ảnh đại diện.
   - Chỉnh sửa hồ sơ, Xem như người khác, Chia sẻ, Xuất PDF.
   - Yêu thích, Làm lại từ đầu, Về nghề này.
   - Đánh dấu nổi bật, Ẩn khỏi hồ sơ công khai, Lịch sử phiên bản.
   - Đánh giá "Bạn thấy công việc này thế nào?".
   - Tìm bài làm, lọc theo lĩnh vực, sắp xếp.
4. **Quyền riêng tư.**
   - Không in email đầy đủ trên trang. Nếu cần nhắc việc đồng bộ tài khoản, che bớt email (ví dụ `vu••••@gmail.com`) và đặt dòng nhắc vào menu tài khoản, không để trong thân trang.
   - Chế độ "Xem như người khác" / "Xem như nhà tuyển dụng" **không bao giờ** hiện bài đã bật "Ẩn khỏi hồ sơ công khai", bài đang làm dở, email hay số điện thoại.
5. Icon dùng SVG nét; không dùng emoji. Nút chỉ có icon (`⋯`) phải có `aria-label`.

## Bước 0: Đọc code trước

- Tìm component của `#profile`, các thẻ bài làm, khối Hành trình, khối Hợp nghề, nav.subnav "Mục trong Hồ sơ" và chế độ "Xem như người khác".
- Báo ngắn gọn các file sẽ sửa trước khi làm.

## Phần 1: Bố cục mới (theo mockup)

### 1. Thẻ đầu hồ sơ

- **Ảnh bìa** cao khoảng 160px. Giữ ảnh người dùng đã tải lên; nút "Đổi ảnh bìa" chỉ hiện khi rê chuột hoặc focus.
- **Ảnh đại diện** 120px, đè lên mép dưới ảnh bìa.
- **Thông tin chính:**
  - H1 tên, cỡ 32px.
  - Dòng phụ: ngành · trường · khoá, năm học.
  - Nếu chưa có giới thiệu: chip viền đứt "+ Viết giới thiệu 1–2 câu". Nếu đã có: hiện đoạn giới thiệu (tối đa 2 dòng, có nút "Xem thêm").
- **Nút hành động: chỉ 2 nút chính và 1 menu.**
  - "Chia sẻ hồ sơ" (nút đặc).
  - "Xem như nhà tuyển dụng" (nút viền), đổi tên từ "Xem như người khác".
  - Nút `⋯` mở menu gồm: Chỉnh sửa hồ sơ, Xuất PDF, Đổi ảnh bìa, Đổi ảnh đại diện.
- **Thanh tab mục ở cuối thẻ:** Tổng quan · Bài làm (số) · Hành trình nghề nghiệp · Hợp nghề · Thống kê và mục tiêu.
  - Đây là thanh thay cho nav.subnav bên trái. Thanh này hiện ở **mọi khổ màn hình**; trên điện thoại thì cuộn ngang.
  - Mỗi mục là link thật kèm `?muc=`, theo đúng prompt sửa lỗi điều hướng trước đó.
  - Mục đang xem có gạch chân xanh và `aria-current="location"`. "Thống kê và mục tiêu" vẫn dẫn sang `#/thong-ke`.

### 2. Bố cục hai cột bên dưới

Cột chính khoảng 2/3, cột phụ khoảng 1/3. Cột phụ dính khi cuộn ở desktop.

#### Cột chính, theo thứ tự

1. **Bài nổi bật** (đưa lên đầu)
   - Có dòng phụ "Nhà tuyển dụng thấy phần này đầu tiên".
   - Khi có bài: lưới tối đa 3 thẻ bài đã ghim, mỗi thẻ có điểm tiêu chí và nút bỏ ghim.
   - Khi chưa có: khung viền đứt giải thích điều kiện (bài đạt chuẩn, tối đa 3 bài), kèm nút hành động phù hợp: "Hoàn thành một bài" nếu chưa có bài đạt chuẩn, hoặc "Chọn bài nổi bật" nếu đã có.
   - **Cho phép ghim thẳng từ bài làm** đã đạt chuẩn, không bắt buộc phải đi qua Cộng đồng như hiện nay. Nếu vẫn giữ luồng ghim từ Cộng đồng, ghi rõ cả hai cách.

2. **Bài làm (16)** dạng danh sách gọn, thay cho 16 thẻ cao.
   - **Đầu khối:**
     - Các chip lọc trạng thái kèm số đếm: Tất cả · Đang làm · Đã nộp · Yêu thích.
     - Mặc định chọn **Đang làm** nếu có bài đang làm, ngược lại chọn Tất cả.
     - Ô tìm kiếm, lọc lĩnh vực và sắp xếp gom vào một nút "Bộ lọc" (hoặc giữ một hàng gọn bên dưới).
   - **Mỗi hàng bài đang làm** gồm:
     - Chấm màu lĩnh vực.
     - Tên nghề, kèm chế độ (Thử sức / Làm quen) bằng chữ nhỏ.
     - Dòng phụ: tình huống · thời gian cập nhật.
     - Thanh tiến độ mảnh và chữ "Bước x/y · Tiếp theo: …".
     - Nút "Tiếp tục".
     - Nút `⋯` mở menu: Về nghề này, Yêu thích, Làm lại từ đầu (có xác nhận), Ẩn khỏi hồ sơ công khai.
   - **Câu hỏi "Bạn thấy công việc này thế nào?" bỏ khỏi từng hàng.** Thay bằng:
     - (a) Hỏi một lần ngay sau khi nộp bài.
     - (b) Nút "Đánh giá nhanh N bài" ở khối Hợp nghề, mở một hộp thoại đánh giá lần lượt từng bài.
     - (c) Trong menu `⋯` có mục "Đánh giá mức hứng thú".
   - Mỗi lần hiện 3–5 hàng, cuối khối có "Xem tất cả N →" (mở rộng tại chỗ hoặc dùng `?muc=bai-lam&loc=dang-lam`).

3. **Thẻ bài đã nộp** (mỗi bài một thẻ)
   - Nhãn "ĐÃ NỘP · <lĩnh vực đầy đủ>".
   - Tiêu đề "<Nghề> · <tình huống>".
   - Dòng phụ: số bản, thời điểm nộp, chế độ.
   - Điểm lớn "x/4" kèm nhãn Đạt chuẩn (ok) hoặc Chưa đạt (err).
   - Lưới 4 tiêu chí: đạt là ✓ màu ok, chưa đạt là ○ màu err. Có thể bấm vào từng tiêu chí để xem nhận xét.
   - Checkbox "Ẩn khỏi hồ sơ công khai".
   - Nút "Xem nhận xét" và nút chính "Làm lại bản N+1". Nếu bài đạt chuẩn thì có thêm "Đánh dấu nổi bật".
   - "Lịch sử phiên bản" vào trong trang "Xem nhận xét", không bày sẵn trên thẻ.
   - **Bỏ nhãn lạ** "P/E · Chưa hiện công khai" đang lọt ra trên thẻ.

4. **Hành trình nghề nghiệp:** 3 thẻ ngang hàng.
   - **Kinh nghiệm:** nhãn "Bạn tự khai". Hiện 3 mục đầu, cuối thẻ có "+N mục khác".
   - **Năng lực:** nhãn "Chưa kiểm chứng". Hiện dạng chip **đã Việt hoá**:

     | Hiện tại | Đổi thành |
     |---|---|
     | Academic Achievement | Thành tích học tập |
     | Mathematical Problem Solving | Giải quyết bài toán |
     | Leadership | Lãnh đạo |
     | Project Management | Quản lý dự án |
     | Algorithm Design | Thiết kế thuật toán |

     Thêm dòng chú thích "AI suy ra từ thông tin bạn khai".
   - **Minh chứng:** nhãn "Từ mô phỏng". Khi trống thì giải thích điều kiện và có link tới bài nên làm tiếp.
   - Link "Sửa thông tin nền" đặt ở đầu khối. Dòng tóm tắt (Giai đoạn, Ngành, Trải nghiệm, Kỹ năng, Sở thích) chuyển vào trang chỉnh sửa.

5. **Nghề nên thử tiếp:** chỉ hiện 3–6 nghề được gợi ý (dựa trên Hợp nghề và bản đồ nghề, nếu có), kèm link "Xem N nghề chưa thử →" dẫn tới `#/trai-nghiem` có bộ lọc tương ứng. Bỏ danh sách 66 nghề.

#### Cột phụ, theo thứ tự

1. **Hồ sơ hoàn thiện**
   - Thanh phần trăm.
   - Danh sách "VIỆC TIẾP THEO" gồm 2–3 việc còn thiếu, ví dụ: Viết giới thiệu, Nộp một bài đạt chuẩn, Chọn bài nổi bật. Mỗi việc là một link tới đúng chỗ cần làm.
2. **Số liệu:** lưới 2×2 gồm bài đã nộp / bài đang làm / **bài đạt chuẩn** (chỉ số mới) / lĩnh vực đã thử. Cuối thẻ có link "Xem thống kê và mục tiêu →".
3. **Hợp nghề** (thẻ nền navy)
   - Đoạn giải thích ngắn.
   - Bộ đếm "x/N bài đã đánh giá".
   - Nút "Đánh giá nhanh N bài".
   - Khi đã có ít nhất 2 đánh giá: hiện biểu đồ 2 trục thu nhỏ (thích / làm tốt) và link xem chi tiết.
4. **Dùng hồ sơ để ứng tuyển:** các link Tạo CV từ bài làm, Đối chiếu với một JD, Xuất hồ sơ PDF.

### 3. Chế độ "Xem như nhà tuyển dụng"

Dùng cùng bố cục nhưng:
- Ẩn: cột phụ "Hồ sơ hoàn thiện", các nút sửa, các bài đang làm, các bài đã bật ẩn công khai.
- Chỉ hiện: Bài nổi bật, các bài đã nộp được công khai, Hành trình (Kinh nghiệm và Minh chứng), và nút "Liên hệ" nếu có.
- Có thanh trên cùng "Bạn đang xem như nhà tuyển dụng · Thoát".

### 4. Hiển thị trên điện thoại (bắt buộc; mockup chỉ vẽ bản desktop)

- Dưới 1024px: cột phụ xuống dưới cột chính, nhưng thẻ "Hồ sơ hoàn thiện" đặt ngay dưới thẻ đầu hồ sơ.
- Thanh tab mục cuộn ngang, dính dưới header khi cuộn.
- Hàng bài làm: nút "Tiếp tục" xuống dòng và rộng hết hàng.
- Lưới 3 thẻ Hành trình thành 1 cột.
- Ở 390px không có thanh cuộn ngang; vùng bấm ít nhất 44px.

### 5. Khả năng truy cập

- Một H1 duy nhất. Mỗi khối là `<section>` có H2.
- Chip lọc dùng `<button aria-pressed>`. Kết quả lọc được thông báo qua `aria-live`.
- Menu `⋯` dùng mẫu menu button đúng chuẩn (`aria-haspopup`, `aria-expanded`, điều khiển được bằng phím mũi tên và Esc).
- Thanh tiến độ có `role="progressbar"` cùng `aria-valuenow` / `aria-valuemax`.
- Độ tương phản ít nhất 4.5:1 ở cả 2 theme.

## Phần 2: Sửa lỗi và chỗ không nhất quán (làm cùng lúc)

1. **Số liệu lệch nhau ngay trong trang:**
   - Ô số liệu ghi "3/82 mô phỏng đã nộp" và "14 đang làm dở", trong khi chip lọc ghi "Đã nộp 2".
   - Trang Thử công việc ghi 10 đang làm và 2 đã nộp; trang chủ ghi 12 bài đã bắt đầu.
   - "Trải nghiệm 8 mục" nhưng khối Kinh nghiệm có 5 + 4 = 9 mục.
   - "3 nhiệm vụ có kết quả" nhưng Minh chứng thực hành ghi "Chưa có".

   **Cách sửa:** dùng **một** hàm hoặc selector tiến độ chung cho cả app. Phân biệt rõ "phiên bản đã nộp" và "bài đã nộp" trên giao diện.
2. **Email đầy đủ hiện trên trang:** xem ràng buộc 4.
3. **Nhãn lạ "P/E · Chưa hiện công khai"** lọt ra trên thẻ bài đã nộp: tìm nguồn và bỏ, hoặc gắn đúng chỗ.
4. **Tên lĩnh vực không thống nhất:** trang này ghi "Tài chính", các trang khác ghi "Tài chính & Ngân hàng". Dùng một nguồn tên lĩnh vực chung.
5. **Chữ tiếng Anh lộ ra:** "Career Map" và tên năng lực tiếng Anh. Việt hoá ("Bản đồ nghề", và bảng tên năng lực ở mục Hành trình nghề nghiệp).
6. **Thông báo đỏ "Bạn chưa hoàn thành bài thực hành một cách nghiêm túc…"** đang hiện thẳng trên thẻ hồ sơ. Chuyển nó vào trang "Xem nhận xét". Trên thẻ chỉ giữ điểm và tiêu chí. Câu này không được hiện ở chế độ nhà tuyển dụng.

## Tiêu chí hoàn thành (tự kiểm trước khi báo xong)

- [ ] Ở 1280px, trang khớp với mockup về bố cục, thứ tự, màu và cỡ chữ.
- [ ] Trang `#/ho-so` của tài khoản Vũ cao dưới khoảng 2.500px ở chế độ mặc định (hiện là khoảng 11.900px).
- [ ] Mọi hành động cũ vẫn dùng được (xem danh sách ở ràng buộc 3).
- [ ] Đánh giá "Bạn thấy công việc này thế nào?" vẫn lưu đúng và được dùng ở khối Hợp nghề.
- [ ] Không còn email đầy đủ trên trang. Chế độ nhà tuyển dụng không lộ bài đang làm, bài đã ẩn hay thông tin liên lạc.
- [ ] Các con số khớp nhau trong trang và với trang Thử công việc, trang chủ.
- [ ] Thanh tab mục điều hướng đúng; mở `#/ho-so?muc=bai-lam` thì cuộn đúng tới khối Bài làm.
- [ ] Ở 390px không có thanh cuộn ngang. Dark mode đọc tốt.
- [ ] Build/lint/test chạy qua.
- [ ] Chụp màn hình ở 1280px và 390px (sáng và tối, cả chế độ nhà tuyển dụng) để so với mockup, kèm danh sách file đã sửa.
