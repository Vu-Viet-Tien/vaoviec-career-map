# Nhiệm vụ: ảnh thật cho từng nghề và trang phục VaVi theo nghề

Tài liệu nằm trong `docs/anh-nghe/`:

| File | Dùng để |
|---|---|
| `anh-83-nghe-va-vavi.html` | Bản mẫu, mở bằng trình duyệt |
| `mockup-workspace-desktop.png`, `mockup-workspace-mobile.png` | Hình thẻ Workspace sau khi sửa |
| `anh-nghe.json` | 83 nghề: `role_id`, đường dẫn ảnh, `alt`, `side`, tác giả, link tải |
| `tai-anh.mjs` | Tải ảnh bản nét (880×587) |
| `anh-xem-truoc/<role_id>.webp` | Ảnh cỡ nhỏ (376×250), dùng tạm nếu chưa tải được bản nét |
| `vavi/<role_id>.webp` | VaVi đã mặc đồ, nền trong suốt |
| `vavi-trang-phuc.js` | Hàm `vaviOutfit(role_id)` trả về các mảnh SVG trang phục |

## Lỗi hiện tại
Trong `hub.js`, `ILLUS` chỉ có hình cho `MISSION_001` đến `MISSION_012`. Hàm `illus()` dùng `ILLUS.MISSION_001` (3 thẻ ứng viên của nghề Tuyển dụng) cho mọi nghề còn lại, nên khoảng 70 nghề hiện cùng một hình sai.

## Việc 1: thay ảnh thẻ nghề
1. Chạy `node docs/anh-nghe/tai-anh.mjs <thư mục tĩnh>/nghe`, chép `vavi/` vào `<thư mục tĩnh>/nghe/vavi/`. Đường dẫn công khai phải là `/nghe/<role_id>.webp` và `/nghe/vavi/<role_id>.webp`. Tự lưu ảnh trên web mình, không gọi thẳng tới Unsplash.
2. Viết lại `illus(mission, id)`: lấy nghề bằng `roleOfMission(id)`, trả về khung tỉ lệ 3:2 bo góc 16px gồm ảnh nghề và VaVi đứng ở góc dưới.
   - VaVi cao 76% khung, thò ra mép dưới 5%. Mặc định đứng bên phải; nghề có `side: "left"` thì đứng bên trái để không che người trong ảnh.
   - Phủ lớp chuyển màu navy nhẹ phía VaVi đứng để nhìn rõ.
   - Rê chuột vào thẻ thì VaVi nhích lên 4px. Tắt hiệu ứng khi `prefers-reduced-motion: reduce`.
3. Dùng cho mọi nơi gọi `illus()` (Đang thực hiện, Đã nộp, Mô phỏng có thể thử). Đừng cố định chiều cao theo hình SVG cũ. Dạng danh sách nhỏ chỉ cần ảnh, không cần VaVi.
4. Ảnh có `loading="lazy"`, `decoding="async"`, `width`, `height`. Ảnh nằm trong liên kết đã có tên nghề thì `alt=""`; ảnh đứng riêng thì dùng `alt` trong JSON.
5. Không tải được ảnh thì hiện nền màu của lĩnh vực và VaVi. Bỏ hẳn việc lấy hình `MISSION_001` làm mặc định, xoá `ILLUS` khi không còn nơi nào dùng.
6. Ghi nguồn: thêm mục "Nguồn ảnh" ở trang Giới thiệu hoặc Điều khoản, liệt kê tên nghề, `@author` và link `photo_page`.

## Việc 2: VaVi sống động thay đồ theo nghề
VaVi trên web là `svg.nova-svg`, đang có sẵn các chỗ gắn quần áo theo thời tiết là `g.nv-w`.
1. Khi ở `/workspace/<slug>`, tìm `role_id` của bài và gọi `vaviOutfit(role_id)`. Hàm dùng đúng hệ toạ độ `viewBox 0 0 200 222`.
2. Trong lúc đó ẩn toàn bộ đồ thời tiết (`g.nv-w`), rồi gắn các mảnh vào nhóm mới `g.nv-job`:
   - `torso`: cuối `.nv-torso`
   - `armL`, `armR`: cuối `.nv-arm-l`, `.nv-arm-r`
   - `foreL`, `foreR`: trong `.nv-forearm` tương ứng, ngay trước `.nv-hand`
   - `hand`: đầu `.nv-hand` bên phải, để bàn tay nằm trên đồ vật
   - `neck`: trong `.nv-rig`, sau hai cánh tay và trước `.nv-head-look`
   - `head`: cuối `.nv-head`
   Gắn đúng nhóm để đồ chuyển động theo tay và đầu.
3. `svg.nova-svg` cần `overflow: visible` vì mũ và đồ cầm vượt khung. Kiểm tra màn hình nhỏ để đồ cầm không bị cắt và không gây cuộn ngang.
4. Rời Workspace thì gỡ `g.nv-job`, trả lại đồ thời tiết. Đổi từ nghề này sang nghề khác không được chồng hai bộ.
5. Nghề mới chưa có trang phục (`vaviOutfit` trả về `null`) thì giữ đồ thời tiết.
6. Giữ nguyên biểu cảm, cử động và nút bấm của VaVi.

## Không thay đổi
Tiến độ, bài làm, nội dung nghề, đường dẫn, bảng màu, font.

## Kiểm tra trước khi báo xong
- [ ] Đủ 83 nghề có ảnh và VaVi; so `role_id` trong `careerData.roles` với `anh-nghe.json`, không thiếu, không thừa.
- [ ] Không còn nghề nào khác Tuyển dụng dùng hình 3 thẻ ứng viên.
- [ ] Mở ít nhất 6 bài (mỗi lĩnh vực một bài), VaVi mặc đúng bộ và không lộ đồ thời tiết.
- [ ] Đi Workspace → Trang chủ → Workspace khác: đồ đổi đúng, không chồng.
- [ ] Xem ở 1366×768, 390×844 và chế độ tối.
- [ ] Cuộn hết trang Workspace vẫn mượt, ảnh chỉ tải khi gần tới.
- [ ] Không lỗi console.

Làm trên nhánh riêng, gửi ảnh chụp để duyệt trước khi đưa lên bản chính.
