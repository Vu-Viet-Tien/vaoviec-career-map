# Nghiên cứu dữ liệu thị trường cho 82 nghề (19/12/2026)

Mục tiêu: điền `dist/market-data.js` (dải lương Intern / Fresher / Junior và mức nhu cầu tuyển dụng) bằng số liệu **có nguồn kiểm chứng được**. Nghề chưa có số liệu vẫn hiện "Đang cập nhật". Mức nhu cầu còn được dùng để sắp thứ tự nghề trong cùng nhánh Best-fit / Adjacent / Stretch (`dist/matching.js`), nên điền sai sẽ làm gợi ý sai.

## Kết quả rà nguồn công khai

| Nguồn | Có gì | Dùng được không |
|---|---|---|
| [CV Work · Lương theo vị trí](https://cvwork.vn/luong) | Trung bình và khoảng 25–75% theo khoảng 20 nhóm vị trí rộng (Kế toán, Nhân sự, Marketing, Logistics, Data Analyst…), tính từ tin tuyển dụng đang đăng, cập nhật hằng ngày | **Chưa.** Không chia theo cấp kinh nghiệm, nhóm quá rộng so với 82 nghề (ví dụ không tách SEO với Brand), một số dòng bất thường (Bảo vệ trung bình 18 triệu). Chỉ hợp để tham khảo xu hướng chung. |
| [Manpower Vietnam Salary Guide 2026](https://www.slideshare.net/slideshow/manpower-vietnam-salary-guide-2026-industry-salary-trends-talent-insights/288558899) | 12 ngành, hơn 700 vị trí, chia dưới 5 năm và từ 5 năm, đơn vị USD/tháng | **Có thể**, nếu nhóm tải bản PDF gốc từ Manpower. Bản trên SlideShare là ảnh, khó trích chính xác. Mức "dưới 5 năm" rộng hơn Intern/Fresher/Junior, nên khi hiển thị cần ghi đúng nhãn của nguồn. |
| [Michael Page · Highest-paying jobs 2026](https://www.michaelpage.com.vn/advice/career-advice/salary-and-negotiation/highest-paying-jobs-vietnam) | Mức lương cấp giám đốc, quản lý | **Không**, vì không có cấp mới đi làm. Bảng ghi lương năm nhưng phần chữ lại gọi là lương tháng. |
| Blog, trang tuyển sinh, bài "lương bao nhiêu" | Dải lương chung chung, nguồn không rõ | **Không.** Các trang lệch nhau nhiều và không nêu phương pháp. |

Kết luận: chưa có nguồn công khai nào cho số **theo từng nghề và từng cấp** đủ tin cậy để hiển thị. Vì vậy bản này **không điền số vào web**.

## Cách nhóm thu thập (đề xuất)

**Lương.** Dùng một nguồn chính có phương pháp rõ, ví dụ bản PDF gốc của Manpower hoặc một báo cáo lương của nền tảng tuyển dụng có ghi cỡ mẫu.
- Mỗi nghề ghép với vị trí gần nhất trong nguồn. Ghi lại tên vị trí gốc để người khác kiểm tra được.
- Nếu nguồn không chia đúng Intern/Fresher/Junior, chỉ điền cấp mà nguồn có, không tự suy ra cấp khác.

**Nhu cầu tuyển dụng.** Đếm tin đăng trong 4 tuần trên **một** trang tuyển dụng, với từ khoá cố định cho mỗi nghề (ghi lại từ khoá đã dùng).
- Xếp mức theo một quy tắc chung, ví dụ chia 82 nghề thành 3 nhóm bằng nhau theo số tin: Cao / Trung bình / Thấp.
- Ghi rõ trang đã đếm, khoảng thời gian và quy tắc chia mức trong `source`.

**Nhập liệu.** Điền vào [market-data-template.csv](market-data-template.csv) (82 dòng, đủ `role_slug`). Khi đủ cột `source`, `sourceUrl`, `updated` thì chuyển sang `market-data.js` theo mẫu ở đầu tệp đó.
- Mỗi dòng có người nhập và người kiểm tra lại.
- Cập nhật lại 6 tháng một lần.

## Việc đã làm

- Không thay đổi `market-data.js`: các nghề vẫn hiện "Đang cập nhật".
- Thêm `docs/market-data-template.csv` (82 nghề) để nhóm điền.

## Cập nhật lần rà thứ hai (19/12/2026)

Đã tìm thêm, chưa có nguồn nào cho bảng số theo từng vị trí và cấp bậc tải được trực tiếp:

| Nguồn | Có gì | Dùng được không |
|---|---|---|
| Navigos Group (VietnamWorks), Báo cáo Lương và Thị trường Lao động 2026 (Talent Guide 2026) | Khảo sát hơn 250 doanh nghiệp và hơn 1.600 người lao động; có nhóm dưới 2 năm kinh nghiệm theo ngành (theo bài báo tóm tắt) | **Nguồn chính nên ưu tiên.** Nhóm cần tải bản gốc từ trang Navigos/VietnamWorks rồi ghép vị trí gần nhất cho 82 nghề. Bài báo tóm tắt: https://vneconomy.vn/muc-luong-tren-100-trieu-dongthang-xuat-hien-ngay-cang-nhieu.htm |
| TopCV, công cụ tra cứu mức lương | Tra theo vị trí: https://www.topcv.vn/cong-cu-tra-cuu-muc-luong | Có thể dùng làm nguồn thứ hai để đối chiếu; cần ghi ngày tra và vị trí đã tra |
| TopCV, báo cáo Xu hướng tuyển dụng 2026 | Theo tóm tắt: Kinh doanh/Bán hàng chiếm 47,5% nhu cầu tuyển dụng | Chỉ ở mức nhóm ngành, chưa đủ cho từng nghề; dùng để kiểm tra chéo cột demand |
| JobsGO, báo cáo thị trường lao động 2025–2026 | https://jobsgo.vn/blog/bao-cao-thi-truong-lao-dong-nam-2025-2026/ | Nhận định chung (nhóm Junior 1–3 năm được tìm nhiều), không có bảng theo nghề |
| CareerLink, bài lương từng nghề (ví dụ Data Analyst) | https://www.careerlink.vn/cam-nang-luong/muc-luong-data-analyst/ | Bài viết tham khảo, không nêu phương pháp → không dùng làm nguồn chính |

Kết luận giữ nguyên: `dist/market-data.js` chưa điền số. Việc tiếp theo cho nhóm: tải Talent Guide 2026 bản gốc, điền `docs/market-data-template.csv` theo cách ở trên, ghi `source`, `sourceUrl`, `updated` cho từng dòng.
