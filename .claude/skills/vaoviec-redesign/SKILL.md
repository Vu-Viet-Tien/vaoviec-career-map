---
name: vaoviec-redesign
description: Thiết kế lại một trang chính của VAOVIEC (vaoviec-career-map, các trang trong dist/ như Chấm CV, Đối chiếu JD, Thử công việc, Workspace, Hồ sơ…) theo file PROMPT-redesign-*.md và mockup HTML người dùng đưa. Dùng khi người dùng gửi prompt redesign kèm mockup, hoặc nói "sửa trang X cho giống mockup", "làm đẹp lại trang X", "tương tự như lần trước". Không dùng cho giao diện bên trong từng nghề mô phỏng (đó là skill vaoviec-skin).
---

# Thiết kế lại trang VAOVIEC theo mockup

Đã dùng thành công 3 lần (12/2026): Chấm CV (`guide.js`/`guide.css`, tiền tố `cc-`), Đối chiếu JD (`apply.js`/`apply.css`, `jd-`), Thử công việc (`matching.js`/`matching.css`, `tc-`). Đọc mã của 3 trang đó khi cần mẫu, kết quả và ảnh chụp nằm ở `docs/redesign-*/`.

## Đường dẫn

- Repo: `D:\3. Dạy học\VAOVIEC\VÀO VIỆC\vaoviec-career-map` (nhánh master). Shell hay đổi cwd nên luôn `cd` bằng đường dẫn tuyệt đối.
- Mockup và prompt người dùng thường để ở `D:\`. Chép vào `docs/redesign-<trang>/` ngay từ đầu.

## Quy trình

1. **Đọc hết prompt.** Lập danh sách: bố cục từng phần, ràng buộc, lỗi cần sửa ("Phần 1b", "Phần 3"…), tiêu chí hoàn thành. Mockup HTML viết inline style, chỉ để tra cỡ chữ/khoảng cách/màu, không chép nguyên khối.
2. **Đọc code trước khi viết.** Tìm route trong `dist/app.js` (bảng `pages`: `"#/route": { el, draw }`), module trang, nguồn dữ liệu, chỗ lưu tiến độ. Báo ngắn các file sẽ sửa.
3. **Viết phần JS mới ra file nháp** (scratchpad) rồi dùng Python ghép vào file thật giữa hai dòng mốc chú thích (`s.index("// ---------- …")`). Cách này nhanh và ít lỗi hơn nhiều lần Edit nhỏ. Giữ lại bản gốc trong scratchpad để tra.
4. **CSS mới** nối vào cuối file CSS của trang, một tiền tố riêng (`xx-`), kèm khối `@media` điện thoại và khối dark mode ở cuối.
5. `node --check` mọi file JS đã sửa (repo không có build/lint/test).
6. **Kiểm tra trên trình duyệt** (mục dưới), sửa, kiểm lại.
7. Chụp ảnh 1280 và 390, sáng và tối, lưu `docs/redesign-<trang>/screenshots/`.
8. Báo cáo: đã làm gì, file đã sửa, từng tiêu chí, chỗ chưa làm/chưa kiểm. Không commit nếu chưa được bảo.
9. Khi được bảo: tạo nhánh, commit (lời commit tiếng Việt như lịch sử repo), merge vào master khi được đồng ý, push. **Push KHÔNG tự deploy**: deploy bằng `npx vercel deploy --prod --yes` (hỏi trước), rồi kiểm tra `https://vaoviec-career-map.vercel.app/<file>.js` có mã mới.

## Kiến trúc cần biết

- SPA JS thuần, router hash. Trang là IIFE, dựng HTML bằng chuỗi gán `innerHTML`, bắt sự kiện bằng delegation (một listener trên phần tử gốc hoặc `document`).
- `app.js`: đổi hash (kể cả query) → `page.draw()` rồi `scrollTo(0,0)`. Mọi cuộn/focus sau khi đổi route phải chạy trong `requestAnimationFrame`/`setTimeout`. Muốn đổi URL mà không vẽ lại trang: `history.pushState`/`replaceState` rồi tự vẽ lại phần cần thiết.
- Dùng sẵn: `window.vvConfirm({title,message,confirmLabel,cancelLabel,tone})` → Promise<bool>; `window.vvToast(msg, kind, ms)`; `escape()`/`esc()`; VaVi qua `import("/nova/nova-mascot.js")`.
- Tiến độ mô phỏng: **một nguồn duy nhất** `getSimulationProgress()` trong `hub.js` (`list, progress, submitted, started, of(id), statusOf(id)`), nhãn `SIM_STATUS` (new → Chưa làm, progress → Đang làm, submitted → Đã nộp). Không tự đọc `localStorage` hay `bestOf()` để suy ra trạng thái.
- Dữ liệu nghề: `careerData.roles`/`roles` (`role_name`, `role_name_vi`, `role_description`, `daily_tasks`, `required_skills`, `common_tools`, `search_aliases`, `industry_id`, `mission_id`, `related_role_ids`). Nhiệm vụ: `missions[id]` (`caseName`, `duration`, `storageKey`, `url`). Kỹ năng mỗi bài: `SKILL_MAP[mission_id]`. Tên lĩnh vực: `industryTabs`. Đường vào bài: `workspacePath(mission, role)`.
- Workspace nhận `?mode=guided|self` (chọn sẵn chế độ). Tab Đối chiếu JD nhận `#/ung-tuyen?tab=jd&buoc=1&nghe=<slug>`.

## Quy tắc giao diện

- **Chỉ dùng biến có sẵn** trong `ds.css :root`: `--vv-navy, --vv-ink, --vv-muted, --vv-blue, --vv-blue-hover, --vv-blue-soft, --vv-bg, --vv-surface, --vv-surface-2, --vv-line, --vv-line-strong, --vv-ok/-bg, --vv-warn/-bg, --vv-err/-bg, --vv-r-*, --vv-shadow-*, --vv-font, --vv-focus, --vv-ease`, cam thương hiệu `--vv-brand`, chữ nhấn trên nền navy `--vv-blue-on-dark`, chấm lĩnh vực `--vv-cat-data|marketing|fin|hr|ops|sc`. Màu mới → khai báo biến trong `ds.css` + bản tối trong `theme-dark.css`.
- Mẫu chung: eyebrow 13px/700 chữ hoa giãn 1.5px màu xanh → H1 40–48px/800 (`clamp`) có cụm `<em>` màu xanh → lead 16–18px muted. Thẻ trắng viền `--vv-line`, bo `--vv-r-lg`. Nút chính 52px, nút thường ≥44px. Icon SVG nét (`fill:none; stroke:currentColor`), không emoji.
- Không bịa số: mọi con số, trạng thái tính từ dữ liệu; thiếu dữ liệu thì ẩn khối.

## Bẫy đã gặp (đọc kỹ)

- **Dark mode:** `.hub-page` đổi `--vv-navy` thành màu chữ sáng ⇒ nền navy phải dùng biến riêng của trang (`--xx-band: var(--vv-navy)`, dark: `#0f1a33`). `--vv-blue` tối là `#5b8cff`, chữ trắng trên đó không đủ tương phản ⇒ nút đặc dùng biến riêng, dark `#2f5fd0` (hover `#3d6ce0`). Chữ phụ trên nền navy dùng màu cố định sáng qua biến (vd `--xx-on-band: #c3d3ea`), **không** dùng `--vv-line-strong` (bị tối đi ở dark).
- **Nền tràn hết chiều ngang** mà không cuộn ngang: `border-image: linear-gradient(A, B) fill 0 / 0 / 0 100vmax;`.
- **Cuộn ngang ở 390px:** con của grid/flex cần `min-width: 0`, lưới dùng `repeat(n, minmax(0, 1fr))`.
- **`position: sticky` không chạy** nếu tổ tiên có `overflow: hidden` ⇒ dùng `overflow: clip`. Ở ≤960px app có thanh điều hướng dưới 66px (`body.has-bottomnav`) ⇒ thanh dính đáy đặt `bottom: calc(66px + env(safe-area-inset-bottom))`.
- **`<ol>`/`<ul>`:** `.hub-page ul` đã reset nhưng `ol` thì không ⇒ tự đặt `margin:0; padding:0; list-style:none`.
- **Không gọi hàm của engine quá sớm:** trong `workspace/mission-engine.js`, `save()` dùng hằng khai báo phía dưới ⇒ gọi ở đầu file gây lỗi TDZ làm hỏng cả trang. Thêm logic mới ngay trước lần `render();` đầu tiên ở cuối file.
- **Bản nháp trong bộ nhớ:** `apply.js` đọc `sessionStorage` một lần khi tải; đổi storage bằng JS khi test phải tải lại trang.
- Ảnh chụp ngay sau cuộn bị mờ/lệch ⇒ đặt `document.documentElement.style.scrollBehavior='auto'`, `scrollTo`, chờ ~1 giây.

## Mẫu tương tác dùng lại

- **Trạng thái trên URL** (lọc, bước): đọc bằng `new URLSearchParams(location.hash.split("?")[1])`; đổi bằng `pushState` (để Back chạy) và tự vẽ lại; gõ tìm kiếm dùng `replaceState` + debounce 150ms, giữ focus và vị trí con trỏ. Xem `filters()/filterUrl()/setFilters()` trong `matching.js`, `stepOf()/toStep()` trong `apply.js`.
- **Bỏ dấu tiếng Việt khi tìm:** `s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")`.
- **Ô chọn có tìm kiếm (combobox)** thay `<select>` dài: gõ chỉ lọc, Enter/bấm mới áp dụng, hỏi `vvConfirm` trước khi ghi đè dữ liệu người dùng (`comboFilter/pickRole` trong `apply.js`).
- **Vùng kéo thả file:** input file thật ẩn bằng `clip-path` (vẫn Tab được), nút "Chọn file" là `<label for>` của nó (`.jd-drop` trong `apply.css`).
- **Thẻ bấm được cả thẻ:** một `<a>` chính, `::after { position:absolute; inset:0 }`, `aria-label` có tên riêng ("Thử nhiệm vụ <nghề>").
- **Bottom sheet điện thoại** cho bộ lọc phụ: lớp `.open` + nền mờ, Esc đóng, trả focus về nút mở, giữ mở khi vẽ lại (`sheet()` trong `matching.js`).
- **Nhóm nút chọn một:** `role="radiogroup"` + `role="radio" aria-checked`, phím mũi tên; chip lọc là `<button aria-pressed>`; số kết quả đọc qua `aria-live`.
- **Nhiều bước:** thanh tiến trình `<ol>` với `aria-current="step"`, chỉ hiện một bước, đổi bước thì focus tiêu đề bước mới (`tabindex="-1"`).

## Kiểm tra trên trình duyệt

- Server: `preview_start` name `vaoviec-chamcv` (cấu hình trong `D:\3. Dạy học\VAOVIEC\.claude\launch.json`, `npm run dev` cổng 8123). Cổng 8000 có thể đang bị phiên khác dùng.
- Đặt cỡ: `resize_window` 1280×900 và 390×844; tối: `colorScheme:"dark"` **và** `document.documentElement.dataset.theme='dark'`.
- Dán `scripts/check.js` vào `javascript_tool` để đo cuộn ngang và nút dưới 44px.
- Không gọi AI thật khi test: nạp kết quả mẫu vào `localStorage` (vd `vaoviec-user-apply.match`) hoặc trạng thái bài (`missions[id].storageKey` với `{introSeen:true, updatedAt}` = Đang làm; thêm `submission` = Đã nộp). Ghi lại khoá đã tạo và xoá khi xong, không đụng khoá đã có sẵn.
- Luôn đọc `read_console_messages` (onlyErrors) sau mỗi thay đổi lớn, kể cả khi mở trang Workspace.
- Ảnh chụp lưu dạng `.jpg` trong thư mục `tool-results` của phiên (đường dẫn hiện ở kết quả công cụ); `cp` sang `docs/redesign-<trang>/screenshots/` với tên `1280-sang-<phan>.jpg`, `390-toi-<phan>.jpg`.
- Xong thì `resize_window preset:"desktop"`, colorScheme light.
