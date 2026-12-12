# Kiến trúc VAOVIEC. (khảo sát 12/12/2026)

## Tổng quan
- **Frontend:** static site trong `dist/`, JS thuần, không bundler. Các file nạp bằng `<script>` trong `dist/index.html` và chia sẻ biến toàn cục (`roles`, `missions`, `escape`, `playableMissions`…).
- **Backend:** Vercel serverless trong `api/`. Gói Hobby cho tối đa **12 function**; hiện có 9 (`assistant, auth, career, comments, interview, review, stats, track, vote`). Tính năng mới nên gộp vào endpoint có sẵn qua tham số `action`, hoặc thêm tối đa 3 file.
- **Lưu trữ server:** Upstash Redis qua REST (`lib/redis.js`). Chạy local không có biến môi trường thì dùng bộ nhớ tạm; chỉ hỗ trợ các lệnh trong `memCommand`.
- **AI:** Google Gemini (`lib/gemini.js`). Các lõi: `review-core` (chấm 4 tiêu chí), `career-core` (Career Matching, JD, CV), `interview-core`, `practice-core`, `assistant-core` (VaVi).
- **Dev server:** `npm run dev` (`scripts/dev-server.mjs`, cổng 8000), phục vụ `dist/` và gọi các handler trong `api/`.

## Router
- Hash router trong `dist/app.js`, bảng `pages`: `{ key, el, title, draw }`.
- Khoá trang là `route.split("?")[0].split("/").slice(0,2).join("/")`, ví dụ `#/luyen-tap/aptitude` → `#/luyen-tap`.
- Mỗi trang là `<main class="hub-page" hidden>` trong `index.html`. `render()` bật hoặc tắt `hidden`, đặt `document.title` và gọi `renderSiteHeader({active})`.
- Trang chủ (`#home`, `.home-only`) và Career Map (`#explore`, `#/career-map`, `#/roles/<slug>`) là trường hợp riêng.
- Mô phỏng là trang HTML riêng `/workspace/<slug>` (cleanUrls), dùng `mission-engine.js` hoặc `<slug>-assets/app.js`, kèm `case-extras.js` và `case-tools.js`.

## Dữ liệu người dùng
- **localStorage là nguồn chính:**
  - `vaoviec-workspace-*`: tiến độ và bài nộp.
  - `vaoviec-user-*`: hồ sơ, matching, apply, practice, share, notifs…
- **Đồng bộ:** khi đăng nhập, `site-header.js` đồng bộ hai nhóm khoá trên lên `vv:data:<uid>` (Redis). Cách này last-write-wins theo `updatedAt`.
- **Tài khoản:** `lib/accounts.js`. Đăng nhập bằng email + mật khẩu hoặc Google; phiên là cookie HttpOnly; có `rateLimit`. Đăng ký bắt buộc đồng ý điều khoản (`termsVersion`).
- **Dữ liệu chung nhiều người** (Góc chia sẻ) ở `api/comments.js`, dạng Redis list `vv:cm:<MISSION>`:
  - Đủ 3 báo cáo thì bình luận tự ẩn.
  - Quản trị bằng `STATS_PASSWORD` (header `x-stats-password`, trang `/thong-ke`).

## Giao diện
- **Token:** `dist/ds.css` (`--vv-*`). **Dark mode:** `html[data-theme="dark"]` (`theme-dark.css`); nút đổi giao diện ở header.
- **Thành phần dùng chung:**
  - `window.vvConfirm` (dialog), `window.vvToast`, `vv.icon`.
  - `.hub-btn`, `.vv-btn`, `.vv-seg`, `.vv-empty`, `.hub-section`, `.hub-pill`, `.cm-table`.
- **Header:** `site-header.js` dùng `headerItems` và `HEADER_URLS`. Dưới 768px có thanh điều hướng dưới màn hình (ẩn trong `/workspace/`).
- **Thông báo, tìm kiếm, tour:** trong `ux.js` (khoá `vaoviec-user-notifs`, trang `#/thong-bao`).

## Bảo mật hiện có
- POST cần header `x-vaoviec: 1` để chặn gửi chéo trang. Mọi chuỗi người dùng được escape khi render.
- Email và số điện thoại được che trước khi gửi AI. Server không lưu CV/JD gốc; CV chỉ lưu khi người dùng chủ động lưu lên tài khoản.
