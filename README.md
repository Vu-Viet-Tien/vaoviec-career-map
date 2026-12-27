# VAOVIEC

Web mô phỏng nghề cho sinh viên. Bản đang chạy: https://vaoviec-career-map.vercel.app

## Chạy local

Cần Node.js 20 trở lên. Mở terminal tại thư mục `vaoviec-career-map`:

```sh
npm install
npm run dev
```

Mở http://127.0.0.1:8000/ (Trang chủ) hoặc http://127.0.0.1:8000/#/career-map (Career Map).

AI chấm bài cần khóa Gemini. Tạo file `.env` trong thư mục này với một dòng `GEMINI_API_KEY=...`. File `.env` không được commit và không được tải lên Vercel. Không có khóa thì web vẫn chạy, phần chấm dùng nhận xét nhanh dựng sẵn.

## Deploy

```sh
npx vercel deploy --prod --yes
```

Khóa `GEMINI_API_KEY` đặt trong Vercel → Project → Settings → Environment Variables (chỉ dán phần giá trị). Có thể đổi chuỗi model bằng biến `GEMINI_MODEL` (các model cách nhau bởi dấu phẩy).

## Cấu trúc

- `dist/index.html`, `dist/home.css`, `dist/styles.css`, `dist/app.js`, `dist/career-data.js` — Trang chủ và Career Map. `career-data.js` dựng từ `01_CAREER_MAP.xlsx` bản 19/11 (82 nghề, 6 lĩnh vực, 39 nhánh; sheet Career_Map, Career_Branches, Sources). Giữ nguyên `role_id` và `role_slug` cũ. Không hiển thị `varies_by_jd`; trang chi tiết hiện chức danh/kinh nghiệm tham khảo và nguồn. Thẻ `framework_or_listing_review` gắn nhãn "Chờ rà soát chuyên môn".
- `dist/site-header.js`, `dist/site-header.css` — header chung.
- `dist/workspace/mission-engine.js` + `mission.css` — khung Workspace 6 bước dùng chung cho MISSION_002 (`employer-branding.html`, `employer-branding-assets/case.js`) MISSION_003 (`business-development`), MISSION_004 (`content-marketing`), MISSION_005 (`data-analyst`), MISSION_006 (`fpa-analyst`) và MISSION_007 (`equity-research`); mỗi nhiệm vụ gồm `<tên>.html` và `<tên>-assets/case.js`. Chữ riêng mỗi nghề nằm trong `CASE.ui`. Rubric các nhiệm vụ này ở `lib/review-simple.js`; `api/review.js` chọn bộ chấm theo trường `mission`.
- `dist/ds.css`, `dist/ui.js` — design system dùng chung; `dist/theme-dark.css` — chế độ tối (nút trên header, lưu `vaoviec-theme`).
- `dist/workspace/talent-acquisition.html` và `dist/workspace/talent-acquisition-assets/` — Workspace VaVi: `case.js` (nội dung case), `app.js` (logic), `style.css`, ảnh văn phòng, PDF JD và PDF.js.
- `dist/nova/` — trợ lý VaVi ở góc phải dưới mọi trang: `nova-mascot.js` (robot SVG), `nova-animation.js` (trạng thái hoạt ảnh), `nova-speech-bubble.js`, `nova-chat-window.js`, `nova-assistant.js` (gắn tất cả, gọi `/api/assistant`), `nova.css`.
- `dist/weather/` + `api/weather.js` — thời tiết cho nền Trang chủ và trang phục VaVi: `weather-service.js` (lấy dữ liệu, tùy chọn, sự kiện `vv:weather`), `day-info.js` (dịp trong năm; bảng ngày âm lịch tới 2031), `cities.js`, `hero-weather.js/.css` (nền động). Trang phục ở `dist/nova/nova-outfits.js`, lời thoại ở `dist/nova/nova-lines.js`, hành động theo thời tiết ở `dist/nova/nova-actions.js` (xem lặp một hành động: `&vavi=sneeze|catch|wipe|fan|startle|wind|cough|search|dry|dance|yawn|icecream|shade|tea|campfire|splash|drizzle|rainbow|stargaze|kite|clouds|water|mist`). Xem thử: `/?thoitiet=nong|nang|may|mat|mua|dong|lanh|gio|suong|nom|bui|phun|hanh|diu&ngay=2027-02-06&dem=1`. Nguồn Open-Meteo miễn phí chỉ cho mục đích phi thương mại: trước khi thu phí cần mua gói hoặc đổi nguồn.
- `lib/gemini.js` — gọi Gemini với chuỗi model dự phòng. `lib/review-core.js` — rubric chấm bài. `lib/assistant-core.js` — lời nhắc của VaVi (ngữ cảnh nghề và nhiệm vụ do server tự đọc; chế độ Thử sức không đưa đáp án).
- `api/review.js`, `api/assistant.js` là hàm Vercel; `scripts/dev-server.mjs` là máy chủ local.

## MISSION_001 · Talent Acquisition Intern

Luồng (cập nhật 14/11 theo feedback 13/11):

1. Giới thiệu vai trò, công ty, chọn chế độ Làm quen hoặc Thử sức, bấm **Bắt đầu nhiệm vụ**.
2. Đọc mail chị Mai và JD, đăng tin trên một kênh. Có thể **Đăng thêm kênh** ngay, không cần chờ tin nhắn của chị Mai.
3. Inbox nhận 9 thư theo thứ tự ngẫu nhiên: 5 thư kèm CV (bấm **Thêm vào ATS**) và 4 thư hỏi thông tin (bấm **Trả lời** để xem câu trả lời soạn sẵn, không bắt buộc).
4. ATS mini 3 cột: danh sách ứng viên, CV, quyết định (Đề xuất phỏng vấn / Cần xác minh / Dừng) kèm lý do bắt buộc. Tối đa 3 người được đề xuất.
5. Bàn giao: danh sách đề xuất lấy từ ATS, trả lời câu hỏi của chị Mai (ưu tiên ai, căn cứ, phương án dự phòng), gửi đề xuất.
6. AI chấm 4 tiêu chí và mức độ đầu tư. Gợi ý ghi vào CV trong Hồ sơ trải nghiệm chỉ mở khi bài đạt từ 2/4 tiêu chí và không bị đánh giá "Làm cho có".

Nội dung CV, thư và câu trả lời mẫu nằm trong `case.js`. Rubric và ghi chú đáp án nằm trong `lib/review-core.js` (bản nháp, chờ Bôn và Hà Anh duyệt). Tiến độ lưu trên trình duyệt theo tên miền, nên bản local và bản Vercel có tiến độ riêng.

## MISSION_002 · Employer Branding Executive

Tin tuyển CSKH của NOVA Commerce đăng 3 tuần chỉ có 11 hồ sơ. Người học:

1. Đọc brief của anh Quân và 6 tài liệu nghiên cứu (khảo sát nhân viên, câu nói nhân viên, lý do ứng viên bỏ đi, chính sách HR, tin của nơi khác, số liệu kênh).
2. Chọn đúng 3 trụ cột EVP và ghi bằng chứng. Có 3 lựa chọn bẫy: "không áp lực", "làm từ xa", "lương cao nhất thị trường".
3. Viết bài đăng cho một kênh, có bản xem trước. Bẫy: trích dẫn của Mai Anh chưa được đồng ý.
4. Chọn 1–3 kênh và đúng 2 chỉ số đo, rồi trả lời câu hỏi của anh Quân.
5. AI chấm 4 tiêu chí (rubric M02-A, bản nháp chờ duyệt) và mức độ đầu tư; có nhận xét nhanh dựng sẵn khi AI lỗi.

Trợ lý linh vật tên VaVi (mã nguồn vẫn ở `dist/nova/`).

## MISSION_003 · Business Development Executive (B2B)

NOVA Commerce mở mảng quà Tết doanh nghiệp, mục tiêu ký 2 đơn trước 20/12. Người học đọc 6 tài liệu (8 lead, ghi chú CRM, bảng giá, case study, khảo sát HR, email mẫu cũ), chọn 3 lead ưu tiên kèm lý do, viết email tiếp cận (xem trước như hộp thư), chọn bước theo dõi và 2 chỉ số, trả lời chị Lan. Bẫy: lead đã từ chối hẹn tháng 3, lead 12 người, đối thủ, email chung, hứa giao 48h hoặc in logo dưới 300 hộp, case study chưa được phép, gửi đồng loạt mỗi ngày, chỉ đo số email gửi/lượt mở. Rubric M03-A (bản nháp).

## MISSION_004 · Content Marketing Executive

Ra mắt nồi chiên AirFry 5L, mục tiêu 300 nồi trong tháng 12 chỉ bằng nội dung. Người học đọc từ khoá, câu hỏi khách, thông số đã duyệt, hiệu quả bài cũ, kênh, đánh giá khách và bài đối thủ bị phản ứng; chọn 3 chủ đề, viết bài đầu tiên, chọn kênh và 2 chỉ số, trả lời chị Hằng. Bẫy: "giảm 90% dầu mỡ", trend iPhone 17, chê đối thủ, minigame, đăng vào nhóm cấm bán hàng, đánh giá chưa được đồng ý, chỉ đo tiếp cận/lượt thích. Rubric M04-A (bản nháp).

## MISSION_005 · Data Analyst

Doanh thu tuần 45 giảm 18%. Người học đọc doanh thu 4 tuần, theo kênh, nhật ký hệ thống, phễu app Android; chọn 3 phát hiện có bằng chứng, viết email báo cáo, chọn bước tiếp theo và 2 chỉ số, trả lời anh Hùng. Đáp án: tuần 44 bị thổi phồng (sale + 180 đơn trùng), lỗi thanh toán Android sau bản 3.2, "thêm vào giỏ" giảm do lỗi ghi dữ liệu. Bẫy: thời tiết, đối thủ, giá trị đơn, giảm giá 20%, gửi toàn công ty, đính kèm file có dữ liệu cá nhân. Rubric M05-A (bản nháp).

## MISSION_006 · FP&A Analyst

Tháng 10 lỗ 20 triệu thay vì lãi 350 triệu. Người học đọc báo cáo chênh lệch, ghi chú các phòng, chi phí vận chuyển theo tháng, kế hoạch quý IV và báo giá mới; chọn 3 khoản chênh lệch, viết bản ghi nhớ, chọn hành động và 2 chỉ số, trả lời chị Vân kèm ước tính tác động. Bẫy: giá vốn "nhờ nhà cung cấp", lạm phát, khoản 5 triệu, coi lương thấp là tiết kiệm, cắt 50% marketing trước 11/11, đính kèm bảng lương. Rubric M06-A (bản nháp).

## MISSION_007 · Equity Research Analyst

Chứng khoán An Phát (giả lập) theo dõi cổ phiếu GDV (giả lập), báo lãi quý 3 tăng 87%. Người học đọc KQKD, thuyết minh, so sánh ngành, ghi chép ban lãnh đạo, bài diễn đàn và quy định phòng Phân tích; chọn 3 luận điểm, viết bản tin cập nhật, chọn cơ sở định giá và 2 chỉ số, khuyến nghị Mua / Nắm giữ / Bán cho chị Thu. Đáp án: 64 tỷ lãi bán đất một lần nên lợi nhuận lõi chỉ +5%, P/E lõi 13,3 lần ngang ngành, tồn kho +35% là rủi ro → Nắm giữ. Bẫy: "P/E 11 lần rẻ", tin sáp nhập, tăng trưởng 87% bền vững, cổ tức chắc chắn, thông tin chưa công bố của Giám đốc tài chính, gửi khách/diễn đàn/báo chí trước khi duyệt, theo dõi giá hằng ngày hoặc độ "hot". Rubric M07-A (bản nháp). Case học nghề, không phải khuyến nghị đầu tư thật.

## MISSION_008–012 (20/11): mỗi lĩnh vực có nhiệm vụ

Cùng engine `workspace/mission-engine.js`, rubric M08–M12-A (bản nháp, chờ nhóm chuyên môn duyệt) trong `lib/review-simple.js`. Chạy thử AI: bài tốt 4/4 Đạt, bài dính bẫy 0/4 ở cả năm.

| Nhiệm vụ | Nghề (Career Map) | Case | Đáp án chính · bẫy |
|---|---|---|---|
| MISSION_008 `/workspace/procurement` | OPS_009 Mua hàng (Chuỗi cung ứng) | Chọn nhà cung cấp 1.200 nồi chiên cho Tết, chị Hằng | Minh An (948 tr, giao 20/12). Bẫy: Sun Home "rẻ hơn 66 tr" (thật ra 21 tr, không đạt BH/CR, trả trước 100%), voucher 5 tr của KitchenPro, gửi báo giá cho nhà cung cấp khác |
| MISSION_009 `/workspace/performance-marketing` | MKT_003 Marketing hiệu suất | Chia 300 tr quảng cáo tháng 12, anh Khoa | Nền tảng báo 1.720 đơn, thật 1.150; Meta 4,5 → 1,8; video Tết 0,8 đã mỏi; Google gần trần. Bẫy: +100 tr Meta, dồn hết Google, tắt hẳn TikTok, gửi danh sách khách cho agency |
| MISSION_010 `/workspace/ecommerce-operations` | OPS_004 Vận hành TMĐT | Kiểm tra 6 SKU trước flash sale 12/12, chị Ngọc | NV-103 nhập 25k thay vì 199k (lỗ ~47,5 tr), NV-102 vượt tồn (huỷ 8,8% > 3%), NV-106 sai xuất xứ, NV-105 giá sale > giá thường. Bẫy: thêm NV-107 chưa có hàng, "giá đã duyệt" |
| MISSION_011 `/workspace/credit-analyst` | FIN_003 Phân tích tín dụng | Ngân hàng An Tâm (giả lập) thẩm định khoản vay 5 tỷ của Bao Bì Xanh Việt, anh Tuấn | Số ngày thu tiền 65 → 126, Đại Lộc quá hạn 5,1 tỷ, Nợ vay/EBITDA 3,9 > 3,5, tài sản đã thế chấp → chưa duyệt 5 tỷ, xem xét ~2 tỷ có điều kiện. Bẫy: tăng 29% (2024), LOI xuất khẩu, chưa nợ xấu, quan hệ |
| MISSION_012 `/workspace/business-analyst` | OPS_001 Phân tích nghiệp vụ phần mềm (Dữ liệu) | Yêu cầu tính năng đổi trả trên app trong 2 sprint, chị Phương | Khách tự gửi yêu cầu + ảnh (3,9/6,5 ngày chờ ảnh), kiểm tra 7 ngày/còn tem, hoàn đúng phương thức. Bẫy: chatbot AI, bỏ 7 ngày, hoàn vào ví, làm lại giao diện |
| MISSION_013 `/workspace/import-export-documentation` | SC_001 Chứng từ xuất nhập khẩu (Chuỗi cung ứng) | Bộ chứng từ lô hàng nhập PO NV-1127, chị Mai | Invoice tính 1.800 ấm nhưng giao 1.600, C/O ghi INV-2411, B/L sai tên người nhận; không tự sửa chứng từ, không khai giá thấp |
| MISSION_014 `/workspace/warehouse-inventory` | SC_003 Vận hành kho và tồn kho (Chuỗi cung ứng) | Kiểm kê khu A kho Bắc Ninh, anh Quang | Tổng −7 che 127 chiếc lệch: phiếu xuất 40 nồi chiên, nhập 48 máy xay chưa ghi nhận, đếm nhầm BL-02/BL-03, 15 ấm chưa rõ; xử lý trước flash sale |
| MISSION_015 `/workspace/customer-service` | OPS_012 Dịch vụ khách hàng (Kinh doanh & Vận hành) | 180 ticket sau sale 12/12, chị Ngân | Hoàn tiền chạy lô 2 lần/tuần nhưng hứa 3 ngày, 60/72 đơn trễ cùng tuyến, lô MX-15 thiếu cối; voucher tối đa 100k |
| MISSION_016 `/workspace/social-media` | MKT_010 Truyền thông mạng xã hội (Marketing) | Nội dung bán nồi chiên dịp Tết, chị Trang | Minigame tiếp cận cao nhưng click 0,2%; review khách click 2,1%; câu hỏi máy rửa bát 31 lần; không ghi 'rẻ hơn 50%' |
| MISSION_017 `/workspace/compensation-benefits` | HR_002 Lương thưởng và phúc lợi (Nhân sự) | Rà bảng lương CSKH tháng 12, chị Hạnh | Người nghỉ việc, người mới vào được tính đủ công, làm thêm ngày thường tính 300% (dư ~10,5 triệu); thưởng miệng chưa có quyết định |
| MISSION_018 `/workspace/logistics-coordination` | OPS_005 Điều phối logistics (Kinh doanh & Vận hành) | 1.200 đơn miền Trung trước Tết, anh Phong | Bên cước rẻ nhất tổng chi phí cao nhất (~42k/đơn), giao 4–6 ngày có thể trễ; 360 đơn dễ vỡ; lời hứa miệng của sale |
| MISSION_019 `/workspace/bi-analyst` | DATA_002 Phân tích và báo cáo BI (Dữ liệu) | Kiểm tra số doanh thu tuần 50 trước họp, chị Linh | Dashboard báo +18% do đơn Hủy bởi khách (~140 triệu) và dữ liệu nạp trùng (~80 triệu); số đúng ~+7% khớp Kế toán |
| MISSION_020 `/workspace/general-accountant` | FIN_010 Kế toán tổng hợp (Tài chính) | Đối chiếu TGNH trước khoá sổ tháng 11, chị Thu | Chênh 85 triệu: khoản thu chưa ghi, nhập sai, phí, lãi và UNC lệch thời điểm; không ghi thu nhập khác cho khớp |
| MISSION_021 `/workspace/learning-development` | HR_003 Đào tạo và phát triển (Nhân sự) | Chương trình cho 40 CSKH mới, chị Ngọc | Workshop được chấm 4,8 nhưng QA 72→73; kèm cặp QA 71→83; 58% lỗi là sai chính sách; ngân sách 60 triệu |
| MISSION_022 `/workspace/seo` | MKT_006 Tối ưu công cụ tìm kiếm (Marketing) | Click tự nhiên giảm 31% sau khi đổi web, anh Khôi | 120 URL thiếu 301, blog còn noindex, canonical sai; không mua backlink, không nhồi từ khoá |
| MISSION_023 `/workspace/accounts-receivable` | FIN_011 Kế toán phải thu (Tài chính) | Rà công nợ đại lý trước Tết, chị Thu | Gia Phúc vượt hạn mức, 140 triệu quá hạn trên 30 ngày; Minh An thiếu hoá đơn điều chỉnh; Hồng Phát mất liên lạc; không dọa kiện |
| MISSION_024 `/workspace/product-analyst` | DATA_004 Phân tích sản phẩm (Dữ liệu) | Thử nghiệm A/B nút Mua lại nhanh, chị Mai Anh | Doanh thu/người dùng +4% (KTC +1–7%), giá trị đơn −6%, hiệu ứng mới lạ, Android văng 2,1%; lượt bấm không phải thước đo |
| MISSION_025 `/workspace/sales` | OPS_016 Bán hàng (Kinh doanh & Vận hành) | 300 phần quà Tết cho khách doanh nghiệp, anh Dũng | 68% nhân viên khách chọn nồi chiên; gói B 366/450 triệu; tồn kho chỉ đủ giao 2 đợt; chiết khấu tối đa 5%, không giảm 15% |
| MISSION_026 `/workspace/public-relations` | MKT_015 Quan hệ công chúng (Marketing) | Bài báo về clip nồi chiên bốc khói, chị Hương | Máy trong clip không phải NC-5L; minh bạch 14 phản ánh dây nguồn lô tháng 9; không doạ kiện, không trả tiền gỡ bài |
| MISSION_027 `/workspace/hr-generalist` | HR_004 Nhân sự tổng hợp (Nhân sự) | Nhân viên kho nghỉ việc 18%, chị Hạnh | 55% nghỉ vì đổi ca đột xuất, 25% vì làm thêm trả chậm, lương ngang thị trường; không tăng lương đại trà, không phạt |
| MISSION_028 `/workspace/sales-admin` | OPS_007 Hỗ trợ hành chính kinh doanh (Kinh doanh & Vận hành) | Kiểm tra 6 đơn đại lý trước giờ chốt kho, chị Lan | Đơn thiếu PO ký, sai bảng giá (thiếu 9,6 triệu), vượt hạn mức, đơn trùng; không xuất hết cho kịp chỉ tiêu |
| MISSION_029 `/workspace/product-marketing` | MKT_011 Marketing sản phẩm (Marketing) | Định vị máy hút bụi V2 trước ra mắt, anh Minh | 46% khách than pin, V2 pin 45 phút, nhẹ 1,3 kg; không dùng 'lâu nhất, êm nhất' vì đối thủ hơn; giá chưa công bố không gửi KOL |
| MISSION_030 `/workspace/category-management` | OPS_015 Quản lý ngành hàng (Kinh doanh & Vận hành) | Sắp xếp ngành hàng bếp trước Tết, chị Vân | NC-5L 56% doanh thu, Tết +60%; BN-3, CC-26 tồn 160/140 ngày; trả 30% theo hợp đồng; không nhận 3.000 bộ để lấy 5% |
| MISSION_031 `/workspace/accounts-payable` | FIN_013 Kế toán phải trả (Tài chính) | Duyệt đợt thanh toán nhà cung cấp, chị Thu | Hàng thiếu 20 chiếc (26 triệu), hoá đơn đã trả 6/12, email giả danh đổi số tài khoản; trả 820 triệu, xác minh qua kênh trong hợp đồng |
| MISSION_032 `/workspace/influencer-marketing` | MKT_002 Marketing qua người có ảnh hưởng (Marketing) | Chọn người có ảnh hưởng cho chiến dịch Tết, chị Trang | Người 1,2 triệu theo dõi chủ yếu dưới 18, 1,5 triệu/đơn; B, C 53–71 nghìn/đơn; D 35% ảo; ghi rõ #hoptac |
| MISSION_033 `/workspace/tax-accounting` | FIN_015 Kế toán thuế (Tài chính) | Rà hoá đơn trước tờ khai GTGT tháng 11, chị Thu | Hoá đơn sai mã số thuế, trả tiền mặt, chi phí cá nhân; 360 triệu doanh thu chưa xuất hoá đơn; không dời kỳ, không lùi ngày |
| MISSION_034 `/workspace/crm-marketing` | MKT_007 Marketing quan hệ khách hàng (Marketing) | Kéo khách quay lại trước Tết, chị Quyên | Nhóm sắp rời 14.000 đã đồng ý, thử nghiệm 6,5% so với 2,0%; mã 30% cho tất cả ≈ 1,53 tỷ; không gửi người đã huỷ; giữ nhóm đối chứng |
| MISSION_035 `/workspace/data-quality` | DATA_009 Phân tích chất lượng dữ liệu (Dữ liệu) | Kiểm tra dữ liệu sản phẩm trước đồng bộ giá Tết, chị Linh | 46 sản phẩm giá thấp hơn giá vốn, 1.150 thiếu khối lượng (bù ~85 triệu), 312 trùng; chủ dữ liệu sửa, không xoá tự động, không tắt quy tắc |
| MISSION_036 `/workspace/internal-communications` | HR_011 Truyền thông nội bộ (Nhân sự) | Thông báo ca kho Tết giữa tin đồn, chị Hạnh | 58% nghe tin cắt thưởng, 72% không dùng email; trưởng ca trước, Zalo nhóm ca, bảng tin; ca đêm tự nguyện, không viết 'bắt buộc' |
| MISSION_037 `/workspace/supply-planning` | SC_004 Hoạch định cung ứng (Chuỗi cung ứng) | Kế hoạch cung ứng NC-5L mùa Tết, anh Phong | Cần thêm 4.500 máy, giao 8/1 và 16/1, đặt trước 18/12; không đặt 15.000 (dư ~10.500 sau Tết), hàng không chỉ dự phòng |
| MISSION_038 `/workspace/sales-operations` | OPS_014 Vận hành bán hàng (Kinh doanh & Vận hành) | Làm sạch pipeline, dự báo quý 1, anh Dũng | Pipeline 18 tỷ nhưng kỳ vọng 6,65 tỷ; 42 cơ hội quá 60 ngày; 4 tỷ sai giai đoạn; hoa hồng tính cả đơn huỷ |
| MISSION_039 `/workspace/hr-business-partner` | HR_006 Đối tác nhân sự (Nhân sự) | Kế hoạch nhân sự CSKH năm tới, chị Hạnh | Nghỉ việc 42% (60% trong 6 tháng đầu), người mới làm 30 yêu cầu/ngày, tự tra cứu đơn giảm nhu cầu sau quý 2; 12 thời vụ thay vì 30 cố định |
| MISSION_040 `/workspace/internal-control` | FIN_017 Kiểm soát nội bộ (Tài chính) | Rà quy trình hoàn tiền, anh Khải | 37 phiếu tự duyệt, 210 phiếu hoàn khi chưa nhận hàng (320 triệu), 64 phiếu sai tài khoản; tách quyền, kiểm tra tự động, không bắt KTT duyệt hết |
| MISSION_041 `/workspace/key-account` | OPS_006 Quản lý khách hàng trọng điểm (Kinh doanh & Vận hành) | Đàm phán hợp đồng với chuỗi Sao Việt, anh Dũng | Đồng ý 8% + phí trưng bày làm lợi nhuận gộp 1,08 → ~0,4 tỷ; 40 cửa hàng = 75% doanh thu; thưởng 3% có điều kiện; công nợ quá hạn 1,1 tỷ |
| MISSION_042 `/workspace/data-scientist` | DATA_006 Khoa học dữ liệu (Dữ liệu) | Đưa mô hình đơn bị bom vào dùng, anh Hưng | Bản AUC 0,99 rò rỉ dữ liệu; accuracy 94% bằng mốc; trả trước lỗ ~141 triệu, gọi xác nhận lợi ~31 triệu/tháng; không chặn theo tỉnh |
| MISSION_043 `/workspace/brand-marketing` | MKT_004 Marketing thương hiệu (Marketing) | Kế hoạch thương hiệu NOVA năm tới, chị Hằng | Biết 62% nhưng cân nhắc 18%; 41% sợ nhanh hỏng dù bảo hành 3 năm; 70% cửa hàng sai nhận diện; không ca sĩ 2 tỷ, không đổi logo |
| MISSION_044 `/workspace/credit-risk` | FIN_008 Phân tích rủi ro tín dụng (Tài chính) | Thẩm định khoản vay 5 tỷ An Phát, chị Mai | Hệ số trả nợ 0,72; khách Mỹ 62%; phải thu 6 → 15 tỷ; nhà xưởng đã thế chấp; duyệt 3 tỷ có điều kiện |
| MISSION_045 `/workspace/customer-success` | OPS_010 Thành công khách hàng (Kinh doanh & Vận hành) | Giữ chân chuỗi nhà thuốc Minh Tâm, chị Uyên | 13/25 nhà thuốc dùng hằng ngày, 16 chưa đào tạo; thuốc hết hạn 1,1% so với 3,4%; đào tạo thay vì giảm 30% |
| MISSION_046 `/workspace/internal-audit` | FIN_012 Kiểm toán nội bộ (Tài chính) | Kiểm toán quy trình mua hàng, chị Diệp | 18/60 đơn 1 báo giá (2,1 tỷ), 9 nhóm tách đơn, nhà cung cấp X; giữ phát hiện, không ghi gian lận khi chưa xác minh |
| MISSION_047 `/workspace/performance-management` | HR_009 Quản lý hiệu suất và nhân tài (Nhân sự) | Rà đánh giá cuối năm trước khi chốt thưởng, chị Hạnh | Kho 71% Xuất sắc (82% mục tiêu) so với CSKH 9% (104%); vượt ngân sách ~1,1 tỷ; họp hiệu chỉnh theo bằng chứng |
| MISSION_048 `/workspace/growth-marketing` | MKT_005 Growth Marketing (Marketing) | Tăng người mua lần đầu trên app, anh Minh | 68% người thêm giỏ bỏ ở bước đăng ký; web A/B 24% → 33%; quảng cáo ~417.000đ/người mua; A/B thay vì gấp đôi quảng cáo |
| MISSION_049 `/workspace/freight-forwarding` | SC_002 Dịch vụ khách hàng giao nhận (Chuỗi cung ứng) | Lô hàng xuất khẩu rớt tàu, chị Hương | Lỗi mã HS của NOVA; tàu 22/3 trễ 6 ngày (phạt ~54 triệu); tàu 18/3 kịp hạn, thêm 28 triệu NOVA chịu; không đổ cho hãng tàu |
| MISSION_050 `/workspace/cost-accounting` | FIN_016 Kế toán chi phí (Tài chính) | Giá thành ghế G2 trước quyết định ngừng, chị Thu | Khấu hao cộng trùng 600 triệu; G2 dùng 80% giờ máy; tính lại G2 lãi 55.000đ; ngừng mất ~820 triệu/quý |
| MISSION_051 `/workspace/market-research` | MKT_009 Nghiên cứu thị trường (Marketing) | Khảo sát trước khi ra mắt sữa hạt, chị Quyên | Mẫu fanpage healthy (78% so với 15%), câu hỏi gợi ý; 72% ý định so với 3,1% mua thật, mua lại 19%; bán thử 8 tuần trước khi đặt 3 tỷ |
| MISSION_052 `/workspace/data-engineer` | DATA_003 Kỹ sư dữ liệu (Dữ liệu) | Báo cáo buổi sáng trễ và sai, anh Hưng | Nạp lại 40 triệu dòng mỗi đêm (3 giờ 10 phút); cột đổi tên làm doanh thu thấp 38%; nạp tăng dần + kiểm tra chất lượng thay vì máy gấp 4 |
| MISSION_053 `/workspace/material-planning` | SC_005 Kế hoạch vật tư sản xuất (Chuỗi cung ứng) | Vật tư cho đơn 6.000 ghế, anh Phong | Hệ thống báo 18.000 ốc vít nhưng chỉ 9.000 dùng được, thiếu 9.000; vải thiếu 1.400 m²; gỗ đủ, mút dư; không đặt dư 30% (~1,6 tỷ) |
| MISSION_054 `/workspace/project-coordination` | OPS_013 Điều phối dự án (Kinh doanh & Vận hành) | Khai trương cửa hàng chậm 2 tuần, chị Vân | PCCC chậm 12 ngày trên đường găng do bản vẽ chưa chuyển; 14 việc không người phụ trách; tăng ca 180 triệu vượt dự phòng |
| MISSION_055 `/workspace/employee-relations` | HR_008 Quan hệ lao động (Nhân sự) | Kiến nghị tăng ca ở kho Bình Dương, chị Hạnh | 62 người vượt 40 giờ/tháng, 88 người trả thiếu ~214 triệu; đối thoại trong 5 ngày; không tìm người cầm đầu, không tăng lương đều |
| MISSION_056 `/workspace/aml-compliance` | FIN_019 Phòng chống rửa tiền (Tài chính) | Cảnh báo giao dịch Hưng Long, chị Diệp | 43 lần nộp dưới ngưỡng, 38 lần chuyển ra nước ngoài trong 24 giờ, dòng tiền gấp 4 khai báo; không đóng cảnh báo, không báo khách |
| MISSION_057 `/workspace/copywriting` | MKT_014 Copywriting (Marketing) | Viết lại trang máy lọc không khí, chị Trang | 31% khách hỏi độ ồn, máy 24 dB; 99,5% PM2.5; ~20.000đ điện/tháng; không ghi "diệt 100% virus, số 1" |
| MISSION_058 `/workspace/demand-planning` | OPS_008 Dự báo nhu cầu (Kinh doanh & Vận hành) | Dự báo nồi chiên cho Tết, anh Phong | Hết hàng 12/42 ngày, nhu cầu ~12.000; tách khuyến mãi; 13.500 (12.000–15.000); không 9.000 + 10%, không 20.000 |
| MISSION_059 `/workspace/logistics-sales` | SC_006 Kinh doanh logistics (Chuỗi cung ứng) | Báo giá vận chuyển cho chuỗi mỹ phẩm, anh Dũng | Vỡ 4,2%, mất ~95 triệu/tháng; giảm ~70 triệu so với chênh giá 36 triệu; giá 27.000đ có lãi; không giảm 15% dưới chi phí |
| MISSION_060 `/workspace/system-analyst` | DATA_005 Phân tích hệ thống (Dữ liệu & Công nghệ) | Yêu cầu hoàn tiền tự động, chị Lan | Thẻ 52%, ví 18%, COD 30% cần luồng khác nhau; mốc 24 giờ; 37 lần hoàn trùng; không làm theo câu gốc, không hứa tức thì |
| MISSION_061 `/workspace/hr-operations` | HR_010 Vận hành nhân sự (Nhân sự) | Đối soát bảng lương tháng 12, chị Hạnh | 4 người đã nghỉ vẫn có lương, 27 người tăng lương chưa nhập, 6 người mới thiếu; sửa kịp hạn; không chi bản nháp rồi trừ sau |
| MISSION_062 `/workspace/product-operations` | DATA_010 Vận hành sản phẩm (Dữ liệu & Công nghệ) | Tổng hợp 1.240 phản hồi cho họp ưu tiên quý, anh Khoa | 38% trùng; đồng bộ chậm 23% doanh thu, hoá đơn 41%; 11 tuần năng lực; không xếp theo bình chọn, không làm hết yêu cầu khách lớn |
| MISSION_063 `/workspace/hris` | HR_007 Hệ thống thông tin nhân sự (Nhân sự) | Kiểm tra dữ liệu trước khi chạy HRIS, chị Hạnh | 681 hồ sơ so với 620: 38 người đã nghỉ, 23 hồ sơ trùng; 112 thiếu quản lý; 15 trưởng bộ phận xem được lương; không chạy trước sửa sau |
| MISSION_064 `/workspace/people-analytics` | HR_014 Phân tích dữ liệu nhân sự (Nhân sự) | Vì sao nghỉ việc nhiều, chị Hạnh | Kho 36% so với cửa hàng 11%; 71% nghỉ trong 90 ngày đầu; lịch ca 58%, lương 19%; không tăng 10% cả công ty, không lọc ứng viên theo con cái |
| MISSION_065 `/workspace/trade-marketing` | MKT_008 Tiếp thị thương mại (Marketing) | Chương trình trưng bày Tết tại tạp hoá, chị Trang | 744/1.200 đạt chuẩn; đạt chuẩn +18%, không đạt +3%; 228 triệu trả cho cửa hàng không đạt; trả theo ảnh; không nhân đôi, không trả trước 100% |
| MISSION_066 `/workspace/media-planning` | MKT_013 Hoạch định truyền thông (Marketing) | Phân bổ 500 triệu cho NOVA Air, chị Mai | Tìm kiếm ~192.000đ/đơn, trần ~250 triệu; 71% đơn xem video rồi tìm kiếm; bỏ banner 2,5 triệu/đơn và KOL lớn; không dùng dữ liệu khách hàng khác |
| MISSION_067 `/workspace/treasury` | FIN_002 Ngân quỹ doanh nghiệp (Tài chính) | Dòng tiền thiếu hụt mùa Tết, chị Vân | Thấp nhất −9,5 tỷ tuần 5, cần 12,5 tỷ trong 3 tuần; hạn mức ~47 triệu lãi; khoản 4 tỷ quá hạn; không rút sổ tiết kiệm, không trả chậm nhà cung cấp |
| MISSION_068 `/workspace/external-audit` | FIN_014 Kiểm toán độc lập (Tài chính) | Phải thu và doanh thu cuối năm NOVA Home, anh Minh | 5,4 tỷ doanh thu ghi sớm vượt trọng yếu 3 tỷ; 3 khách lệch 2,6 tỷ; 9 khách không trả lời; không bỏ qua vì khách cần vay |
| MISSION_069 `/workspace/business-operations` | OPS_003 Vận hành doanh nghiệp (Vận hành) | Đơn giao trễ tăng gấp đôi, anh Khôi | Bình Dương 31% so với 4–5%; máy quét mới làm năng suất 42 xuống 28 đơn/giờ; shipper đúng giờ 97%; không thuê 20 shipper, không phạt trưởng kho |
| MISSION_070 `/workspace/it-project-coordinator` | OPS_011 Điều phối dự án CNTT (Vận hành) | App bán hàng cho 120 cửa hàng, chị Vân | Thanh toán trễ 8 ngày trên đường găng, lùi 4/2; đào tạo chưa có lịch; 2/5 lập trình viên nghỉ tuần kiểm thử; chạy thử 10 cửa hàng; không báo xanh, không bỏ kiểm thử |
| MISSION_071 `/workspace/data-governance` | DATA_007 Quản trị dữ liệu (Dữ liệu & Công nghệ) | Ba phòng, ba con số doanh thu, chị Linh | 412/438/455 tỷ do 3 định nghĩa; chênh 26 tỷ hàng trả, 17 tỷ đơn huỷ và VAT; 18% bản ghi trùng; 41 người xuất dữ liệu khách, chỉ 9 cần; không dùng số lớn nhất |
| MISSION_072 `/workspace/erp-consulting` | DATA_008 Tư vấn nghiệp vụ ERP (Dữ liệu & Công nghệ) | 37 yêu cầu tuỳ chỉnh của NOVA Home, anh Tùng | 22 cấu hình chuẩn, 9 đổi quy trình, 6 tuỳ chỉnh ~72 ngày công (so với ~444); 473 mã sai đơn vị tính; không làm đủ 37, không chuyển dữ liệu bẩn |
| MISSION_073 `/workspace/employee-experience` | HR_012 Trải nghiệm và gắn kết nhân viên (Nhân sự) | Khảo sát gắn kết và team building 800 triệu, chị Hạnh | Cửa hàng 54% so với văn phòng 78%; 'được ghi nhận' 41%; lịch ca 38%; team building năm ngoái chỉ +1 điểm; không gửi ý kiến gốc |
| MISSION_074 `/workspace/organizational-development` | HR_013 Phát triển tổ chức (Nhân sự) | Phòng Kinh doanh online duyệt báo giá chậm, chị Hạnh | 4 cấp duyệt, 3,5 ngày; 22% báo giá bị huỷ; 82% giảm ≤5%; trao quyền duyệt, bỏ cấp trưởng ca không cắt người; không thêm cấp phó |
| MISSION_075 `/workspace/affiliate-marketing` | MKT_017 Tiếp thị liên kết (Marketing) | Hoa hồng affiliate tháng 3, chị Trang | Trang mã 62% đơn, 12% khách mới; blogger 74% khách mới; đối tác X huỷ 38%, tạm giữ ~31 triệu theo điều khoản; không tăng 12% cho tất cả |
| MISSION_076 `/workspace/agency-account` | MKT_012 Điều phối khách hàng tại agency (Marketing) | NOVA Foods sửa lần 4, anh Việt | 840/600 giờ, 4/2 vòng sửa; 6 video ~90 triệu ngoài phạm vi; 2 lựa chọn, 1 người duyệt, chốt 20/12; không làm tặng, không giấu làm thêm giờ |
| MISSION_077 `/workspace/event-activation` | MKT_016 Sự kiện và kích hoạt thương hiệu (Marketing) | Dùng thử sản phẩm mùa Tết 400 triệu, chị Trang | Trường ~187.500đ/đơn, siêu thị ~167.000đ, lễ hội ~1,67 triệu; sự cố 2 người ngất; 4.200 số không có đồng ý; không dồn cho lễ hội, không nhắn tin khi chưa đồng ý |
| MISSION_078 `/workspace/retail-banking` | FIN_018 Quan hệ khách hàng cá nhân (Tài chính) | Khoản tiết kiệm 1,2 tỷ của khách nghỉ hưu, anh Hoàng | Cần ~240 triệu trong 6 tháng; khẩu vị thấp; bảo hiểm liên kết phí huỷ 5 năm; chia linh hoạt và kỳ hạn; không bán theo chỉ tiêu, không hứa 7% |
| MISSION_079 `/workspace/corporate-rm` | FIN_007 Quan hệ khách hàng doanh nghiệp (Tài chính) | Gỗ An Phát xin tăng hạn mức 20 lên 35 tỷ, anh Thắng | Tài sản 30 tỷ chỉ cho vay 21 tỷ; 28% phải thu quá hạn; nợ/vốn 2,8; tài trợ theo L/C 60 tỷ; không duyệt luôn 35 tỷ, không hứa thay Hội đồng |
| MISSION_080 `/workspace/market-risk` | FIN_009 Phân tích rủi ro thị trường (Tài chính) | Danh mục trái phiếu sát hạn mức, chị Hà | VaR 18/20 tỷ; 7 lần vượt trong 250 ngày; lỗ sốc 96 tỷ vượt 80 tỷ; 62% kỳ hạn dài; không nới hạn mức, không đổi dữ liệu cho số đẹp |
| MISSION_081 `/workspace/investment-analyst` | FIN_004 Phân tích đầu tư (Tài chính) | Bán lẻ Sao Mai tăng trưởng 30%, anh Long | Cửa hàng hiện hữu −4%; biên 24%→21%; lãi 85 tỷ nhưng dòng tiền −120 tỷ; giá 52.000đ so với ~41.000đ; không mua theo tin đồn, báo Tuân thủ về tin nội bộ |
| MISSION_082 `/workspace/investment-banking` | FIN_006 Phân tích Ngân hàng đầu tư (Tài chính) | Định giá bán 40% Dược Bình An, chị Ngọc | EBITDA 150 tỷ có 30 tỷ một lần; khoảng 760–1.120 tỷ so với 1.500 tỷ; khách hàng 35% doanh thu; 5/12 quỹ ký NDA; không thổi giá, không gửi bên chưa ký |
| MISSION_083 `/workspace/sales-accounting` | FIN_020 Kế toán bán hàng (Tài chính) | Giang Anh: rà 5 hoá đơn văn phòng phẩm trước khi phát hành, chị Vân | Nhầm giá thùng/ram 10,88 triệu; trường ký nhận 460/500 sổ; thiếu chiết khấu 5%; đơn chưa giao; phát hành 22,95 thay vì 39,1 triệu |

## Theo dõi hành vi (Vercel Analytics, 18/11)

`dist/analytics.js` cung cấp `window.vvTrack(name, data)`. Bốn sự kiện nhiệm vụ, bắn từ `workspace/mission-engine.js` (MISSION_002–006) và `workspace/talent-acquisition-assets/app.js` (MISSION_001):

| Sự kiện | Khi nào |
|---|---|
| `mission_started` | Bắt đầu một lượt chơi (vào Workspace sau phần giới thiệu, hoặc sau khi bấm Làm lại từ đầu) |
| `mission_submitted` | Nộp bài lần đầu trong lượt chơi |
| `mission_completed` | Lượt chơi nhận được kết quả AI lần đầu (kèm `passed`/`total`) |
| `mission_resubmitted` | Sửa và nộp lại trong cùng lượt chơi (kèm `version`) |

Mỗi sự kiện có `mission_id`, `anon_id` (ngẫu nhiên, lưu ở localStorage — đếm người duy nhất), `session_id` (sessionStorage), `attempt_id` (đổi khi Làm lại từ đầu — đếm lượt chơi), `ts` (ISO), `mode`. Chạy local thì sự kiện chỉ ghi ra console và `sessionStorage["vaoviec-events-debug"]`. Custom events của Vercel cần gói Pro trở lên.

### Trang thống kê riêng (/thong-ke)

Mỗi sự kiện nhiệm vụ còn được gửi về `/api/track` và lưu vào Upstash Redis (`lib/event-store.js`, danh sách `vv:events`, tối đa 100.000 sự kiện). Trang `/thong-ke` (không có link công khai, `noindex`) đọc qua `/api/stats` khi nhập đúng mật khẩu `STATS_PASSWORD`; có lọc theo ngày/nhiệm vụ, phễu, lượt theo ngày và tải CSV.

Cài một lần trên Vercel: Storage → tạo Upstash Redis (Free) → Connect vào project (tự thêm `KV_REST_API_URL`, `KV_REST_API_TOKEN`); Settings → Environment Variables → thêm `STATS_PASSWORD`; deploy lại. Chạy local không có Redis thì dùng bộ nhớ tạm.

### Tài khoản và đồng bộ tiến độ

Đăng nhập bằng Google hoặc email + mật khẩu (`api/auth.js`, `lib/accounts.js`, giao diện trong `dist/site-header.js`). Mật khẩu băm scrypt; phiên đăng nhập là cookie `vv_session` HttpOnly, 30 ngày; giới hạn số lần thử theo IP. Tiến độ (`vaoviec-workspace-*` trong localStorage) tự đồng bộ lên Redis (`vv:data:<id>`) sau mỗi lần lưu; đăng nhập ở máy khác sẽ gộp và tải về. Đăng xuất xoá bài làm khỏi trình duyệt đó (vẫn còn trên tài khoản).

Bật đăng nhập Google: tạo OAuth Client ID (Web) trong Google Cloud Console, thêm Authorized JavaScript origin `https://vaoviec-career-map.vercel.app`, rồi đặt biến `GOOGLE_CLIENT_ID` trong Vercel. Không có biến này thì hộp đăng nhập chỉ hiện email + mật khẩu.

### Tiện ích trải nghiệm (nâng cấp 19/11)

`dist/ux.js` + `dist/ux.css` nạp ở mọi trang (kể cả Workspace), không đổi luồng nhiệm vụ hay cách chấm:
- Tìm kiếm toàn trang (Ctrl/⌘+K hoặc `/`): nghề, nhiệm vụ, bài làm; Truy cập nhanh có ghim; Đã xem gần đây.
- Trung tâm thông báo: chuông + số chưa đọc, dropdown, trang `#/thong-bao` (lọc loại, chưa đọc, tải thêm, xoá). Thông báo sinh từ dữ liệu thật: kết quả AI, bài làm dở > 1 ngày, gợi ý hồ sơ, cập nhật sản phẩm.
- Hồ sơ cá nhân: ảnh đại diện / ảnh bìa (cắt, thu phóng, nén WebP), tên, trường, chuyên ngành, khoá, giới thiệu, kỹ năng, LinkedIn/GitHub/Portfolio, CV PDF (≤ 2 MB trên máy bằng IndexedDB; ≤ 680 KB lưu thêm lên tài khoản), % hoàn thiện có gợi ý.
- Portfolio: dự án nổi bật (sắp xếp ↑↓), yêu thích, tìm / lọc / sắp xếp, thời gian làm bài, xem như người khác, xuất PDF (in), liên kết công khai `/ho-so-cong-khai?id=…` (cần đăng nhập; không gồm email, CV).
- Workspace: tìm, lọc trạng thái / lĩnh vực / yêu thích, lưới / danh sách, hoạt động gần đây, gợi ý nhiệm vụ liên quan.
- Career Map: lưu nghề + bộ lọc Đã lưu, lọc theo kỹ năng, kỹ năng dạng thẻ, breadcrumb, chia sẻ, so sánh tối đa 3 nghề, Đã xem gần đây / số nghề đã khám phá.
- Hướng dẫn người mới (xem lại ở chân trang hoặc phím `?`), phím tắt `g` + `k/w/h/n`, nút lên đầu trang.

Dữ liệu người dùng lưu ở localStorage `vaoviec-user-*` (object có `updatedAt`), đồng bộ lên tài khoản cùng tiến độ nhiệm vụ. Chưa có: lọc theo cấp độ (dữ liệu nghề ghi `varies_by_jd`), thông báo đẩy từ máy chủ, quên mật khẩu qua email.

## Bổ sung UX 20/11 (không đổi luồng cũ)

| Trang | File | Nội dung |
|---|---|---|
| Bài mô phỏng (11 nhiệm vụ engine chung) | `workspace/mission-engine.js` | Thanh 3 giai đoạn sáng theo bước đang mở; "Việc tiếp theo" theo bước hiện tại; nút "Sang bước sau" tô đỏ ô thiếu + lý do cụ thể (vẫn có link bỏ qua, danh sách bước bên trái vẫn đi tự do) |
| Bài mô phỏng (cả 12) | `workspace/case-tools.js/.css` | Ngăn kéo "Xem nhanh dữ liệu" (không chặn ô đang gõ), Sổ nháp (ghi chú `vaoviec-user-scratch`, máy tính % tăng/giảm, bấm giờ), đồng hồ tự đo ở cột bước khi chọn Thử sức |
| Workspace | `hub-extras.js`, `hub.js` | Gợi ý "Nên sửa trước" trên thẻ ≤ nửa tiêu chí Đạt, so sánh phiên bản, Ẩn / Lưu trữ thẻ đang làm (`vaoviec-user-hub`), lọc theo chế độ |
| Hồ sơ | `hub-extras.js`, `hub.js`, `ux.js`, `lib/accounts.js` | Ẩn từng bài khỏi hồ sơ công khai; bài 0 tiêu chí Đạt không hiện công khai; bài nổi bật xem được nội dung bài nộp + nhận xét AI (cả `/ho-so-cong-khai`); "Kỹ năng đã thể hiện qua mô phỏng" từ `skill-map.js` (không phải chứng chỉ) |
| Career Map | `map-extras.js/.css`, `market-data.js`, `skill-groups.js`, `api/vote.js` | Khối lương & thị trường (**nhóm điền số liệu có nguồn vào `market-data.js`**, chưa có thì ghi Đang cập nhật), ngành học gợi ý theo lĩnh vực, "Phù hợp X% kỹ năng lõi" theo nhóm kỹ năng, đề xuất làm mô phỏng (Redis `vv:votes:<slug>`, bảng trên `/thong-ke`), lọc công cụ / ngành học, trắc nghiệm 4 câu gợi ý 3 nghề |

## Đề xuất của Nhi, Hà Anh, Hà Uyên (07/12)

| Phần | File | Ghi chú |
|---|---|---|
| Tiêu chí, áp lực ở Thử sức, phản tư | `dist/workspace/case-extras.js/.css` | Dùng chung cho 12 nhiệm vụ. Hạn 25 phút không khoá bài; tin chen ngang không tính vào điểm |
| Ứng tuyển `/#/ung-tuyen` | `dist/apply.js/.css`, `dist/recruit-test.js`, `api/career.js`, `lib/career-core.js` | Đối chiếu JD, CV, luyện 3 vòng, theo dõi đơn. Thêm case mới thì thêm dòng vào `MISSIONS` trong `career-core.js` |
| Bên trong doanh nghiệp `/#/doanh-nghiep` | `dist/company-map.js` | Nối 82 nghề có sẵn theo `function_id`. Thêm nhóm nghề mới thì thêm vào `fns` |
| Nhóm việc bạn hợp (Hồ sơ) | `workPreferenceHtml` trong `dist/hub.js` | Lấy từ phần phản tư cuối bài và kết quả chấm |
| Góc chia sẻ | `dist/discuss.js/.css`, `api/comments.js` | Redis `vv:cm:<nhiệm vụ>`; 3 báo cáo thì tự ẩn; gỡ hoặc hiện lại ở `/thong-ke`. Thêm case thứ 13 trở đi thì sửa `THREADS` |

## Tab "tính năng" trong sheet (11/12)

| Phần | File | Ghi chú |
|---|---|---|
| Luyện tập `/#/luyen-tap` | `dist/practice.js/.css`, `dist/practice-data.js`, `lib/practice-core.js` | Hôm nay, bài ngắn, giao tiếp, phỏng vấn, câu chuyện STAR, nhật ký nghề. Lưu ở `vaoviec-user-practice`. Link mở thẳng: `?tab=ngan&bai=email`, `?tab=phongvan&don=<id đơn>`. Thêm bài ngắn hoặc tình huống: sửa `practice-data.js`, rồi thêm đáp án tham chiếu hoặc vai ở `practice-core.js` |
| API luyện tập | `api/career.js` | Thêm bước `drill`, `chat`, `chat_review`; 60 lượt mỗi 10 phút cho mỗi IP. `vercel.json` phải giữ `includeFiles` để hàm đọc được `practice-data.js` |
| Kết quả bài mô phỏng | `dist/workspace/mission-engine.js`, `case-extras.js` | So với bản trước, tới chỗ cần sửa, phương án tham khảo, xuất Word/CSV, hạn 15/25/40 phút (`vaoviec-case-minutes`) |
| Chuỗi liên phòng ban | `PRACTICE.chain`, `chainHtml` trong `dist/company-map.js` | Khuyến nghị và ghi chú bước trước hiện trong đề bước sau |
| Ứng tuyển | `dist/apply.js` | JD từ file hoặc từ nghề, sửa yêu cầu AI đọc sai, tối đa 10 bản CV, lịch phỏng vấn |
| Link minh chứng, chia sẻ hồ sơ | `dist/hub.js`, `dist/minh-chung.html`, `lib/accounts.js`, `api/auth.js` | Chọn bản, phần, thời hạn (Redis `EX`). Góp ý lưu ở `vv:proofnote:<id>`, tối đa 30, xoá khi chủ bài tắt link |

## Flow 1 · Career Matching và Flow 2 · Career Simulation (12/12)
Theo tài liệu VAOVIEC_Flow_1_2. Mã ở `dist/matching.js`, `dist/matching.css`, bước AI `profile` trong `lib/matching-core.js` (gọi qua `/api/career`).
- **#/career-matching** (Flow 1): INPUT gồm CV (dán hoặc chọn PDF/TXT, email và số điện thoại được che trước khi gửi) và Personal Background (ngành, năm học, sở thích, thế mạnh, loại việc, môi trường, năng lực muốn phát triển, mục tiêu, trải nghiệm tự kể cho bạn chưa có CV). AI làm Profile Analysis: trải nghiệm → năng lực suy luận ("chưa kiểm chứng"), đối chiếu đúng tên với năng lực cốt lõi của 82 nghề. Không có AI thì phân tích nhanh theo từ khoá.
- **Personalized Career Map** 3 nhánh, mỗi nghề chỉ thuộc một nhánh (bảng quy tắc hiện ngay trên trang):
  - Profile Match = 80% mức đáp ứng năng lực cốt lõi (minh chứng = 1, tự nhận = 0,5, nền tảng gần = 0,3) + 20% phù hợp ngành học.
  - Best-fit: Profile ≥ 70% và có trải nghiệm đúng nghề / ngành đúng nhóm / đã làm tốt mô phỏng của nghề. Adjacent: Profile ≥ 50%. Stretch: 30–49% và Interest ≥ 60% (hoặc nghề cần năng lực muốn phát triển).
  - Market Outlook chỉ dùng sắp thứ tự trong nhánh, không cộng vào độ phù hợp.
- **#/career-matching/<slug>** Career Details 5 phần: Why this career, Job Brief, Competency Matching (đã có / cần bổ sung, ưu tiên, nơi luyện), Career Opportunities, Try this career → Flow 2.
- **#/trai-nghiem/<slug>** (Flow 2): chọn Career Exploration (task đặc trưng + nghề gần để so sánh) hoặc Skill Development (task theo Skill Gaps: mô phỏng + bài ngắn). Có thể vào thẳng, bỏ qua Flow 1. Guided/Independent = Làm quen/Thử sức trong nhiệm vụ.
- **#/hanh-trinh?m=MISSION_xxx** sau mô phỏng: Performance Evaluation, Competency Update (Flow 1 vs sau Flow 2), Career Reflection (ma trận Performance × Interest) hoặc Skill Progress (ban đầu / hiện tại / tiến bộ, tiến độ lộ trình), Next Steps, Updated Career Profile → Career Map được tính lại bằng minh chứng mô phỏng. Minh chứng cùng nhóm năng lực chỉ tính "đã kiểm chứng" cho chính nghề của mô phỏng; nghề khác chỉ tính "nền tảng gần".
- Lưu: `vaoviec-user-matching`, `vaoviec-user-flow` (đồng bộ tài khoản); nguyên văn CV chỉ ở `vaoviec-matching-cv` trên máy, server không lưu CV.
- Lối vào: nút dưới "Khám phá nghề" ở trang chủ, nút trên Career Map, banner trong trang nghề, menu tài khoản, link sau phần phản tư của mỗi nhiệm vụ.
- **Lối vào nổi bật hơn (12/12, sau góp ý "chưa thấy web thay đổi"):**
  - Trang chủ: nút chính là "Tìm nghề hợp với bạn" (Flow 1), "Khám phá 82 nghề" thành nút phụ.
  - Menu: thêm mục đầu tiên "Nghề hợp với bạn" (rút gọn "Hợp nghề" khi màn ≤ 1280px). Ở màn ≤ 1280px, Ứng tuyển chuyển vào menu tài khoản; nút CTA "Khám phá nghề" chỉ hiện ở màn > 1480px; ≤ 900px ẩn icon menu; điện thoại hiện Hợp nghề · Workspace · Hồ sơ (đang ở Career Map thì hiện Khám phá thay Workspace).
  - Trắc nghiệm nhanh 2 phút gộp vào Flow 1: nút "Phân tích đầy đủ" điền sẵn sở thích (câu 1, 2, 4) vào form Flow 1.
  - Career Map: dải mời / tóm tắt Career Map riêng, chip lọc "Nghề của bạn", viền màu theo nhánh (xanh lá Best-fit, xanh dương Adjacent, cam Stretch).
  - Hồ sơ: thẻ "Hành trình nghề nghiệp"; Workspace: nút "Năng lực được cập nhật" trên thẻ bài đã chấm. Hướng dẫn người mới thêm bước giới thiệu Nghề hợp với bạn.

## Điều khoản, đồng ý dữ liệu và bản thiết kế UI/UX (12/12, đợt 2)

Theo các tab "chính sách & điều khoản", "chỗ tick đồng ý" và "nháp UI UX" trong tài liệu Flow 1+2:

- **Điều khoản và Chính sách bảo mật** (`#/dieu-khoan`, `dist/legal.js`): toàn văn bản 1.1, có mục lục; `?muc=chia-se` nhảy thẳng tới một mục. Footer có cột "Pháp lý".
- **Đăng ký**: ô "Tôi đồng ý với Điều khoản sử dụng…" mặc định chưa tích và bắt buộc. Máy chủ (`lib/accounts.js`) từ chối nếu thiếu, lưu `termsVersion` và `termsAt`. Lần đầu đăng nhập Google mà chưa đồng ý: API trả `428` với `code: "terms"`, giao diện hỏi đồng ý rồi gửi lại.
- **Xác nhận trước khi gửi AI**, không thêm checkbox: Flow 1 có bước "Xem lại dữ liệu" ("Quay lại sửa" / "Đồng ý và phân tích"); nhiệm vụ hỏi "Sửa bài" / "Nộp bài để AI chấm"; Đối chiếu JD và CV hỏi trước khi gửi; trợ lý VaVi báo một lần trước câu hỏi đầu tiên.
- **Chia sẻ hồ sơ với nhà tuyển dụng**: công tắc mặc định tắt. Nằm dưới Career Map và dưới phần nhận xét của nhiệm vụ, hai nơi dùng chung khoá `vaoviec-user-share`. Hiện mới lưu lựa chọn, vì Cohort Access là tính năng dự kiến.
- **Flow 1 dạng các bước** (S02–S04): Thông tin (CV hoặc tự nhập, có "Bỏ qua, thử nghề trước") → Xem lại dữ liệu → Xác nhận kinh nghiệm và năng lực ("Chưa kiểm chứng", Sửa / Xoá / Thêm) → Sở thích → danh sách nghề "Dành cho bạn / Tất cả nghề / Xem bản đồ", có lọc lĩnh vực, "Có mô phỏng" và tìm kiếm. Bảng quy tắc phân nhóm Best-fit / Adjacent / Stretch có điều kiện không chồng lấn (theo comment của Nhi).
- **Flow 2** (S06–S07): `#/trai-nghiem` có trang chọn nghề; mỗi nghề có thẻ nhiệm vụ (kỹ năng, thời lượng, loại bài, lý do gợi ý, trạng thái), hai tab "Được gợi ý / Tất cả nhiệm vụ" và nút "Đổi mục đích".
- **Đối chiếu JD** (S11–S12):
  - AI trích từng mục kèm đoạn nguyên văn trong JD, nhãn Nhiệm vụ / Yêu cầu / Ưu tiên, và mô phỏng phù hợp (`lib/career-core.js`, trường `kind`, `quote`, `mission`).
  - Người dùng sửa, xoá hoặc thêm mục rồi mới xác nhận.
  - Bảng kết quả có ba cột "Yêu cầu JD / Minh chứng hiện tại / Hành động"; mục chưa có mô phỏng hiện nút mờ "Chưa có task".
  - Có hai mục đích (hiểu công việc / chuẩn bị ứng tuyển) và nút "Lưu JD mục tiêu".
- **Trang chủ** (S01): ba điểm bắt đầu: Khám phá nghề, Thử công việc, Chuẩn bị theo JD.
- **Hồ sơ** (S13): ba cột tách nguồn: Bạn tự khai / AI suy luận (chưa kiểm chứng) / Minh chứng thực hành.
- **Điện thoại** (S14): dưới 768px có thanh điều hướng dưới màn hình (Trang chủ, Hợp nghề, Khám phá, Thực hành, Hồ sơ). Thanh này ẩn trong trang nhiệm vụ để không che ô nhập.
