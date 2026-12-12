# Schema dữ liệu mới

Backend là Upstash Redis (key–value và list), không phải Firebase hay Supabase, nên không có "security rules". Quyền được kiểm tra trong từng handler `api/*.js`:
- Người dùng chỉ sửa hoặc xoá được bản ghi có `uid` của mình.
- Admin được xác định ở server bằng `ADMIN_EMAILS` (biến môi trường, email phân tách bởi dấu phẩy), không bằng biến phía client.
- `uid` không bao giờ trả ra client; client chỉ nhận cờ `mine`.

Dữ liệu cá nhân trên trình duyệt đi qua lớp `dist/store.js` (`vvStore.get/set/update/list`), để sau đổi backend không phải sửa UI.

## Server (Redis)
| Collection | Key | Bản ghi |
|---|---|---|
| posts | `vv:post:<id>` (JSON), `vv:posts` (list id mới nhất), `vv:posts:queue` (chờ duyệt) | `{id, uid, name, anonymous, kind: 'bai-lam'|'hoi-dap'|'ung-tuyen'|'hanh-trinh', title, body, tags:[industry/roleSlug], mission?, score?{pass,total,criteria[]}, status:'live'|'pending'|'hidden', pinned, likes, comments, at}` |
| comments | `vv:post:<id>:c` (list JSON) | `{id, uid, name, parent?, text, at}`; chỉ lồng 1 cấp |
| likes | `vv:post:<id>:l:<uid>` (SET NX) + đếm trong post | |
| saves | `vv:user:<uid>:saved` (list id) | |
| reports | `vv:post:<id>:r:<uid>` (SET NX), `vv:post:<id>:rn` (INCR) | Đủ 3 báo cáo thì chuyển `hidden` và vào hàng chờ |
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
| aptitude_attempts | `vaoviec-user-aptitude` | `{attempts:[{set, type, score, total, secs, answers[], at}]}` |
| notifications | `vaoviec-user-notifs` (đã có, `ux.js`) | thêm loại `community`, `goal`, `streak` |
