# Schema dữ liệu mới

Backend là Upstash Redis (key–value và list), không phải Firebase hay Supabase, nên không có "security rules". Quyền được kiểm tra trong từng handler `api/*.js`:
- Người dùng chỉ sửa hoặc xoá được bản ghi có `uid` của mình.
- Admin được xác định ở server bằng `ADMIN_EMAILS` (biến môi trường, email phân tách bởi dấu phẩy), không bằng biến phía client.
- `uid` không bao giờ trả ra client; client chỉ nhận cờ `mine`.

Dữ liệu cá nhân trên trình duyệt đi qua lớp `dist/store.js` (`vvStore.get/set/update/remove/keys`), để sau đổi backend không phải sửa UI.

## Server (Redis)
| Collection | Key | Bản ghi |
|---|---|---|
| posts | `vv:post:<id>` (JSON), `vv:posts` (list id mới nhất), `vv:posts:queue` (chờ duyệt), `vv:user:<uid>:posts` (bài của tôi) | `{id, uid, name, anonymous, kind: 'bai-lam'|'hoi-dap'|'ung-tuyen'|'hanh-trinh', title, body, tags:[industry], role?, mission?, verified, score?{pass,total,criteria[{title,ok}]}, reference, status:'live'|'pending'|'hidden'|'rejected', pinned, featured, likes, comments, at}` |
| comments | `vv:pc:<id>` (list JSON) | `{id, uid, name, parent?, text, at}`; chỉ lồng 1 cấp |
| likes | `vv:pl:<id>:<uid>` (SET NX) + đếm trong post | |
| saves | `vv:saved:<uid>` (list id) | |
| reports | `vv:pr:<id>:<uid>` (SET NX), `vv:prn:<id>` (INCR) | Đủ 3 báo cáo thì chuyển `hidden` và vào hàng chờ |
| submissions_shared | post `kind:'bai-lam'` có `reference:true` | Bài tham khảo ẩn danh, chỉ hiện khi pass ≥ 3/4 |
| resources | `vv:res:<id>`, `vv:res` / `vv:res:queue` | `{id, uid, anonymous, role, title, url, note, status, at}` |
| mentor_requests | `vv:mentor` (list JSON) | `{id, uid?, field, need, goal, slots, contact?, at, status}` |
| credits | `vv:credits:<uid>:<isoWeek>` (INCR) | Lượt AI đã dùng trong tuần, theo loại tác vụ |

## Trình duyệt (localStorage, đồng bộ theo tài khoản)
| Collection | Key | Bản ghi |
|---|---|---|
| goals | `vaoviec-user-goals` | `{items:[{id, text, cat:'mo-phong'|'cv'|'phong-van'|'doc'|'khac', due, done, at}]}` |
| activity_log | `vaoviec-user-activity` | `{days:{'2026-12-12': n}, items:[{type, label, href, at}]}` |
| roadmap | `vaoviec-user-roadmap` | `{role, month:'2027-06', at}` |
| aptitude_attempts | `vaoviec-user-aptitude` | `{attempts:[{set, type, title, score, total, secs, answers[], at}], updatedAt}` (tối đa 100 lần, đồng bộ theo tài khoản) |
| notifications | `vaoviec-user-notifs` (đã có, `ux.js`) | thêm loại `community`, `goal`, `streak` |

## Trình duyệt (chỉ máy này, không đồng bộ)
| Mục | Key | Bản ghi |
|---|---|---|
| nháp bài cộng đồng | `vaoviec-cd-draft` | `{kind, title, body, tags[], mission, anonymous, attach}` |
| bật thử cờ tính năng | `vaoviec-flags` | `{FEATURE_DM?: true, ...}` ghi đè mặc định trong `dist/flags.js` |


### Luyện tập: case và thảo luận nhóm (Phase 4)
`vaoviec-user-practice.chats[]` nhận thêm `kind: "case" | "group"`, `ref` là id case trong `PRACTICE.cases` (`dist/practice-data.js`). Máy chủ không lưu nội dung trao đổi.

### Cộng đồng (Phase 2)
- Bài (`vv:post:<id>`) thêm `reference` (boolean, chỉ đúng khi `kind = bai-lam`, đã nộp nhiệm vụ và `score.pass ≥ 3`) và `url` (chỉ với `kind = tai-nguyen`, bắt buộc https).
- `kind` nhận thêm `tai-nguyen`; bài loại này luôn vào hàng chờ `vv:posts:queue`.
- `GET /api/community?refs=MISSION_xxx`: tối đa 10 bài tham khảo, luôn ẩn tên, không trả bài của chính người xem; cần đăng nhập và đã nộp nhiệm vụ.
- Thư viện bài làm `#/workspace?tab=thu-vien` chỉ đọc dữ liệu mô phỏng có sẵn, không thêm khoá mới.

### Hướng dẫn và chấm CV (Phase 5)
- `vaoviec-guide-cvrole` (localStorage, qua `vvStore`): nghề chọn gần nhất ở công cụ chấm CV. Nội dung CV chỉ nằm trong bộ nhớ trang, không lưu, không gửi đi.
- Nội dung bài và CV mẫu: `dist/guide-data.js` (`GUIDE.cats`, `GUIDE.articles`, `GUIDE.cvs`).

### Mentor, góp ý, thông báo (Phase 6–7)
- Redis `vv:mentor` (LIST, tối đa 500): `{ id, uid, name, email, field, role, format, goal, at, status }`. Email chỉ đọc được qua `GET /api/community?inbox=1` (admin); không trả `uid`.
- Redis `vv:feedback` (LIST, tối đa 500): `{ id, cat, text, page, signedIn, at }`; nội dung đã che email/SĐT.
- `vaoviec-user-notifs` nhận thêm `cat: "goal"` với id `goal-due-<goal>-<ngày>`, `goal-late-<goal>-<ngày>`, `streak-<ngày>`.
- `vaoviec-nova-firstrun` (localStorage): thời điểm đã xem lời chào lần đầu của VaVi.
- `dist/pricing-config.js` (`PRICING`): gói, giá nháp, lượt AI mỗi tuần, cách kiếm thêm lượt. Chỉ dùng khi `FEATURE_PRICING` bật.
