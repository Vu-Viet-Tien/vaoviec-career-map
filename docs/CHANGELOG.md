# Changelog

## 29/12/2026 · Trang chủ: Thử công việc mở Workspace
- Nút Thử công việc ở đầu trang chủ và nút cùng tên phía dưới dẫn tới `#/workspace`. Trang danh sách `#/trai-nghiem` vẫn mở được từ Khám phá.

## 28/12/2026 · Khám phá: quay lại Bản đồ nghề nghiệp
- Đưa trang Khám phá về bản trước: hàng nút lĩnh vực, sơ đồ cây từ trái sang phải, khung thông tin nghề bên phải. Bỏ sáu cửa ảnh, mindmap toả nhánh và `explore.js`, `explore.css`. Bản đó nằm ở commit `2076f0f`, đề bài và hình mẫu vẫn ở `docs/redesign-kham-pha`.
- Công tắc chia sẻ dưới bản đồ Dành cho bạn cũng hỏi xác nhận ở lần bật đầu, dùng chung hộp với trang Hồ sơ.
- Trang Workspace vẫn là bản bàn làm việc. `desk.js` tự có các hàm nhỏ trước đây dùng chung với `explore.js`.

## 28/12/2026 · Khám phá: Sơ đồ toả nhánh
- Nút Sơ đồ mở mindmap của lĩnh vực đang chọn: ảnh cửa ở giữa, nhóm nghề toả hai bên, mỗi nghề có ảnh tròn. Trỏ hoặc focus vào một nhóm thì nhánh đó đậm lên. Bấm nghề vẫn mở tấm xem nhanh.
- Bấm một cửa lĩnh vực thì mở Sơ đồ và trượt xuống đó. Sơ đồ là kiểu xem mặc định; ai đã chọn Thẻ thì lần sau vào vẫn là Thẻ. Đường dẫn luôn ghi `xem=so-do` hoặc `xem=the`.
- Dưới 1080px, sơ đồ chạy dọc: thân bên trái, chạm vào nhóm nghề để mở nhánh, nhóm đầu mở sẵn. Khi tìm hoặc lọc trên cả sáu lĩnh vực vẫn là dạng hàng.

## 28/12/2026 · Hồ sơ: thẻ nhân viên
- Đầu trang là một thẻ nhân viên treo trước vách kính: ảnh bìa, ảnh đại diện, tên, ngành, trường. Bên cạnh là ba điểm mạnh lấy từ kinh nghiệm đã khai; hệ thống gợi ý mục có con số, người dùng đồng ý rồi mới hiện. Con số giữ nguyên văn.
- Hai tab thay cho năm mục cuộn: Mọi người thấy (Bài làm nổi bật, Kinh nghiệm và thành tích, Năng lực) và Chỉ bạn thấy (việc tiếp theo, đánh giá nghề, bài đã nộp, tạo CV). Bài chưa đạt 2/4 chỉ chủ hồ sơ thấy, ảnh xám. Kinh nghiệm hiện đủ mọi mục, xếp ba cột. Năng lực gộp tên trùng nghĩa, đổi sang tiếng Việt.
- Công tắc cho nhà tuyển dụng đối tác dùng chung lựa chọn cũ; lần đầu bật phải xem phạm vi rồi xác nhận.
- Xem như nhà tuyển dụng ghi rõ chỗ khác với liên kết chia sẻ. Nội dung liên kết chia sẻ không đổi.
- Bỏ khỏi trang: danh sách đang làm (đã có ở Workspace), ô số liệu, Nghề nên thử tiếp. `?muc=` cũ vẫn mở đúng mục; `?muc=bai-lam` chuyển sang Workspace.
- Mã ở `profile.js`, phần xếp chữ ở `profile-data.js`. Đề bài: `docs/redesign-ho-so`.

## 28/12/2026 · Workspace: bàn làm việc
- Đầu trang là một bàn làm việc: màn hình lớn hiện bài gần nhất với một nút chính (Làm tiếp, Sửa và nộp lại, Thử bài này hoặc Bắt đầu), chồng ảnh các bài đang dở bên trái, VaVi đứng bên phải mặc đồ của nghề đang mở. Mã ở `desk.js`, kiểu ở `desk.css`.
- Bốn tab Đang làm, Đã nộp, Chưa thử, Yêu thích, kèm tìm kiếm, lĩnh vực và nút Lọc (chế độ, đã lưu trữ). Trạng thái nằm trên đường dẫn; `?tab=thu-vien` giữ nguyên.
- Làm lại từ đầu, Lưu trữ, Yêu thích nằm trong nút ba chấm. Làm lại nói rõ phần sẽ mất; lưu trữ có nút Hoàn tác.
- Mỗi bài có thêm trường `hook` trong `app.js`: tình huống tối đa 50 ký tự, đã đối chiếu với nội dung bài.
- Bỏ Hoạt động gần đây, kiểu xem lưới/danh sách và thẻ Nên làm tiếp ở trang này (Kế hoạch tuần thay thế). Cách lưu tiến độ và cách chấm không đổi.

## 28/12/2026 · Khám phá: mỗi lĩnh vực là một cánh cửa
- Đầu trang dùng cảnh văn phòng, một ô tìm kiếm cho cả 83 nghề và sáu cửa ảnh. Danh sách nghề xem dạng Thẻ hoặc Sơ đồ, nhãn Đang làm / Đã nộp / Đã lưu. Mã ở `explore.js`, kiểu ở `explore.css`; bỏ sơ đồ cây và khung chi tiết bên phải. Đề bài và hình mẫu: `docs/redesign-kham-pha`.
- Bấm một nghề mở tấm xem nhanh trượt từ phải, có nút Thử công việc / Làm tiếp / Xem kết quả. So sánh và Chia sẻ nằm trong nút ba chấm.
- Dành cho bạn: nghề khớp nhất ở thẻ lớn, ba mức Hợp nhất, Nghề gần, Vươn xa; quy tắc nằm trong nút Cách tính. Chưa có hồ sơ thì hiện lời mời thay vì chuyển trang.
- Lĩnh vực, nhóm, từ khoá, bộ lọc và cách xem nằm trên đường dẫn. Link cũ (`?playable`, `?linh-vuc`, `?for-you`) vẫn mở được.
- Công tắc chia sẻ hồ sơ với nhà tuyển dụng chuyển sang trang Hồ sơ, giữ nguyên lựa chọn đã lưu và mặc định tắt.

## 28/12/2026 · Ảnh thật cho 83 nghề, VaVi mặc đồ theo nghề
- Workspace: thẻ Đang thực hiện, Đã nộp và Có thể thử dùng ảnh nghề kèm VaVi mặc đồ nghề, lưu tại `dist/nghe`. Bỏ hình vẽ cũ (khoảng 70 nghề dùng chung hình 3 thẻ ứng viên).
- Trong trang mô phỏng, VaVi mặc đồ của nghề đó thay cho đồ thời tiết. Nghề chưa có đồ thì giữ đồ thời tiết.
- Điện thoại: đầu trang mô phỏng hết tràn ngang (ẩn mục Khám phá ở màn hình hẹp), VaVi không còn bị cắt.
- Thêm mục Nguồn ảnh ở trang Điều khoản. Thêm nghề mới: cập nhật `docs/anh-nghe/anh-nghe.json`, chạy `tai-anh.mjs` rồi `tao-du-lieu.mjs`.

## 28/12/2026 · Trả lại kiểu ba nút bắt đầu cũ, chỉ còn tên
- Nền trắng, viền mảnh và biểu tượng nét xanh như trước cho hợp cảnh văn phòng; bỏ dòng mô tả, giữ cỡ gọn. Thanh "làm dở" cùng viền với ba nút.

## 28/12/2026 · Thanh điều hướng dưới trên điện thoại
- Bốn nút trải đều cả thanh (trước chừa trống một ô bên phải) và thanh nằm sát đáy màn hình.

## 28/12/2026 · Ba nút bắt đầu và thanh "làm dở" kiểu mới
- Ba nút nhỏ một hàng (cả trên điện thoại), chỉ còn biểu tượng và tên, cùng bộ màu với lưới ô bên dưới. Dòng "làm dở" rút thành một thanh ngắn có nút Tiếp tục.

## 28/12/2026 · Chữ ở đầu Trang chủ rõ hơn
- Vùng mờ sau logo và khẩu hiệu chuyển từ trong suốt sang trắng (chế độ tối: sẫm).

## 28/12/2026 · "Cách VAOVIEC hoạt động" thành lưới ô lớn
- Bỏ dòng thời gian 1-2-3. Bốn ô: Bản đồ nghề nghiệp, Mô phỏng công việc, Hồ sơ năng lực và câu chốt trước cửa sổ thành phố; ba ô đầu bấm được để vào thẳng trang tương ứng. Kiểu nằm riêng ở `how.css`, đã gỡ kiểu `.pj` cũ khỏi `home.css`.

## 28/12/2026 · Trang chủ liền một tông xanh, thêm đốm sáng
- Lúc cửa kính mở, một đốm sáng vàng bay vào văn phòng rồi đậu vào ngôi sao trong logo (`hero-spark.js`). Tắt khi máy bật giảm chuyển động.
- Ảnh văn phòng mới có cửa kính nhìn ra thành phố (`hero/office-city.webp`), thay `office-azure.webp`.
- Sàn văn phòng ở hero tan dần vào mục "Cách VAOVIEC hoạt động"; mục này và chân trang Trang chủ dùng nền xanh nhạt cùng tông. Chữ xanh đậm hơn một bậc cho dễ đọc.

## 28/12/2026 · Hộp giới thiệu của 82 nghề theo kiểu Talent Acquisition
- Ba bước Vai trò, Về công ty, Chế độ bấm qua lại được; có thẻ nhân viên theo tên công ty; phím Esc không còn đóng hộp giữa chừng.
- Bước Về công ty chia mục từ nội dung case: Về công ty, Bối cảnh, Về vị trí này, Nhiệm vụ lần này. Không đổi nội dung `case.js`.

## 28/12/2026 · Trang chủ mở cửa kính bước vào văn phòng
- Hero mới (`hero-door.css`, `hero-door.js`, ảnh `hero/office-azure.webp`): cửa kính trượt mở, camera tiến vào văn phòng, rồi hiện logo, khẩu hiệu và ba thẻ. Dài 3,2 giây, tự chạy một lần mỗi lượt tải trang, có nút Bỏ qua / Xem lại.
- Máy bật giảm chuyển động hoặc ảnh lỗi: hiện ngay trạng thái hoàn chỉnh.
- Ảnh văn phòng thay nền trời theo thời tiết; vẫn giữ mưa, tuyết, chớp, nút tùy chọn (chuyển sang góc trái) và trang phục VaVi.
- Hướng dẫn cho người mới chờ intro xong mới mở.

## 27/12/2026 · Thêm nghề Kế toán bán hàng, case văn phòng phẩm Giang Anh
- Nghề mới FIN_020 và MISSION_083 `/workspace/sales-accounting`: rà 5 hoá đơn nháp trước khi phát hành, có biến cố khách xin ghi đủ số lượng chưa nhận.
- Giao diện riêng `stationery`: giấy ô ly, liên hoá đơn, tem giá, thanh Kho xuất / Khách ký nhận.
- Tổng số nghề và mô phỏng: 83. Case dùng số liệu giả lập, chờ người có chuyên môn kế toán rà soát.

## 26/12/2026 · Người rà soát nghề HR Generalist, Freight Forwarding Customer Service, Business Intelligence và Performance Marketing
- MISSION_027 hiện "Đã rà soát chuyên môn" với Phạm Thị Trang (Trung tâm Kỹ thuật, Cục Tần số vô tuyến điện).
- MISSION_049 hiện "Đã rà soát chuyên môn" với Trịnh Phú Thăng (DHL Global Forwarding), có liên kết LinkedIn.
- MISSION_019 hiện "Đã rà soát chuyên môn" với Hiếu Nguyễn (BIDV), có liên kết LinkedIn.
- MISSION_009 hiện "Đã rà soát chuyên môn" với Ngô Trọng Hiếu (Zenius Education).

## 23/12/2026 · Mũ và khăn của VaVi theo thời tiết
- Có nắng thì đội nón lá; mưa có ô nên không đội mũ; trời rét quấn khăn len nhiều vòng. Mũ Noel chỉ đội khi trời rét (cảm nhận từ 15°C trở xuống) trong các ngày 20-25/12.

## 23/12/2026 · Thêm hành động cho VaVi
- 11 hành động theo thời tiết: hắt hơi, hứng tuyết, lau mồ hôi, quạt mini, giật mình khi có sấm chớp, giữ mũ khi gió to, ho khi bụi mịn cao, soi đèn trong sương mù, hong khô khi trời nồm, nhảy khi đẹp trời, ngáp buổi khuya.
- 12 hành động nữa: ăn kem, che nắng, uống trà nóng, hơ lửa, nhảy vũng nước, hứng mưa phùn, cầu vồng khi vừa tạnh mưa, ngắm sao đêm quang, thả diều khi gió nhẹ, chọc mây, tưới cây ngày nắng, xịt khoáng khi hanh khô.
- Đồ mùa nóng: áo cộc, quần đùi, nón rơm; kính râm khi nắng gắt; khẩu trang khi AQI trên 150.
- `/api/weather` trả thêm độ ẩm và chỉ số không khí (Open-Meteo).

## 23/12/2026 · Thời tiết cho Trang chủ và VaVi
- Nền Trang chủ đổi theo thời tiết (nắng, mây, mưa, dông, lạnh có tuyết trang trí, đêm trăng sao), có cả chế độ tối. Dừng khi chuyển tab hoặc cuộn qua; cảnh tĩnh khi máy bật giảm chuyển động.
- VaVi mặc đồ theo nhiệt độ cảm nhận và mưa, thêm phụ kiện theo dịp (Tết, Trung thu, 8/3, 20/10, 30/4, 2/9, 20/11, Giáng sinh, thứ Hai, cuối tuần), cử chỉ và lời thoại tương ứng.
- Nút thời tiết ở góc Trang chủ: tắt hiệu ứng, chọn thành phố, nguồn dữ liệu. Điều khoản mục 2 bổ sung cách dùng vị trí.
- API mới `/api/weather` (Open-Meteo), lưu tạm 30 phút theo khu vực.

## 23/12/2026 · Thiết kế lại Hồ sơ trải nghiệm (docs/redesign-ho-so)
- Trang mới hai cột: thẻ đầu hồ sơ, thanh mục Tổng quan / Bài làm / Hành trình nghề nghiệp / Hợp nghề / Thống kê và mục tiêu, Bài nổi bật, danh sách bài gọn 3 dòng, thẻ bài đã nộp, cột phụ (hoàn thiện, số liệu, Hợp nghề, ứng tuyển). Thanh trái chỉ còn ở Thống kê và Hành trình.
- Xem như nhà tuyển dụng là một chế độ của trang (`?xem=nha-tuyen-dung`): không hiện bài đang làm, bài đã ẩn, email, số điện thoại. Xuất PDF dùng đúng bản này.
- Nhận xét, lịch sử phiên bản và so sánh phiên bản gom vào "Xem nhận xét". Đánh giá mức hứng thú có hộp "Đánh giá nhanh". Ghim bài đạt chuẩn ngay trên trang, tối đa 3 bài.
- Một nguồn số liệu: phân biệt "bài đã nộp" và "phiên bản đã nộp"; "đạt chuẩn" là từ 2/4 tiêu chí và không bị đánh giá "Làm cho có". Bài Talent Acquisition bấm "Chơi lại case" vẫn tính là đã nộp.
- Tên lĩnh vực lấy từ một nơi (INDUSTRY_TONES). Email trong menu tài khoản được che bớt.
- Thử công việc lọc được `?trang-thai=chua-lam`.

## 13/12/2026 · Feedback "Sửa CV + Map", "Sửa hiển thị" và "NOTE"

### Tạo bản đồ nghề (Hồ sơ → Sở thích → Gợi ý nghề)
- Một khung duy nhất ở giữa, thanh bước dính trên đầu khi cuộn. Giữ "Bắt đầu bằng CV", bỏ ô dán CV.
- Bắt buộc: giai đoạn (Đang đi học / Mới tốt nghiệp / Đang đi làm), ngành học hoặc "Chưa có chuyên ngành", năm học (chỉ khi đang đi học), ít nhất một trải nghiệm hoặc "Mình chưa có trải nghiệm", ít nhất một kỹ năng hoặc "Mình chưa rõ thế mạnh". Chứng chỉ & giải thưởng không bắt buộc. Báo lỗi ngay dưới từng trường.
- Trải nghiệm: chọn loại (kinh nghiệm làm việc / dự án, cuộc thi / hoạt động, CLB), vai trò, tổ chức, thời gian, việc đã làm; mỗi mục thu gọn được, sửa, xoá.
- Tải CV: hộp thoại xác nhận (tên tệp, dung lượng, dữ liệu và cách xử lý) → chỉ gửi khi bấm "Đồng ý và đọc CV" → hộp "Đang đọc CV…" có nút "Dừng đọc CV". Đọc xong: tiêu đề "Kiểm tra hồ sơ của bạn", thanh tệp "Đã đọc · Đổi tệp", các trường được điền sẵn (không ghi đè dữ liệu đã nhập). Bỏ bước Xác nhận riêng.
- Khối đồng ý AI gọn một đoạn, có "Xem dữ liệu sẽ gửi" và "Cách xử lý dữ liệu". Email, số điện thoại được che trước khi gửi.
- Sở thích: 5 câu, mỗi màn một câu, có tiến độ và giới hạn chọn; cả ô bấm được; "Mình chưa rõ" loại trừ các lựa chọn khác; Quay lại / Tiếp tục giữ câu trả lời; nút cuối "Xem bản đồ nghề".
- Sửa lại từ bản đồ hoặc Hồ sơ: lưu xong về thẳng bản đồ đã cập nhật.
- API `/api/career` (bước profile) trả thêm `title`, `org`, `start`, `end` cho từng trải nghiệm và loại "Chứng chỉ, giải thưởng". Khớp sở thích dùng 5 câu mới qua bảng trọng số cùng dạng; thuật toán tính điểm không đổi.

### Bản đồ nghề "Dành cho bạn"
- Mặc định khi mở Khám phá. Chưa có hồ sơ: "Nghề nghiệp nào phù hợp với bạn?" + "Tạo bản đồ nghề của tôi" + "Khám phá các lĩnh vực".
- 3 nghề mỗi nhánh (9 nghề), ưu tiên các hướng khác nhau; % khớp ở bên phải mỗi nghề. Bỏ "+N nghề khác", thêm "Khám phá thêm nghề →".
- Thanh công cụ gọn: "Cập nhật thông tin", tìm kiếm, "Đã lưu", nút "Lọc" gom các bộ lọc. Dòng cơ sở thu gọn "Đề xuất từ hồ sơ và sở thích của bạn".
- Khung xem nhanh dính khi cuộn: "Vì sao gợi ý cho bạn", 3 kỹ năng liên quan, 1 kỹ năng cần bổ sung, "Khớp hồ sơ" và "Khớp sở thích" tách riêng.
- Công tắc "Chia sẻ hồ sơ với nhà tuyển dụng" dưới bản đồ (mặc định tắt, dùng chung trạng thái).
- Nghề chưa có mô phỏng: nút "Xem kỹ năng cần học" / "Xem lộ trình" trong cửa sổ chi tiết.
- Sửa ô "Lọc theo kỹ năng" bị cắt chữ.

### Hồ sơ
- "Hồ sơ hoàn thiện X%" chỉ còn tiêu đề, thanh tiến độ và nút "Hoàn thiện hồ sơ". Bấm mở hộp thoại từng bước (ảnh, trường và chuyên ngành, khoá học, giới thiệu, kỹ năng, liên kết, CV, nộp một bài mô phỏng); bước chưa xong lên trước; Quay lại / Bỏ qua / Lưu và tiếp tục; bỏ qua không tăng tỷ lệ. Bước mô phỏng mở bản đồ với bộ lọc "Có thể trải nghiệm".
- Hành trình nghề nghiệp: bỏ khung viền; ba cột "Kinh nghiệm & hoạt động" (Do bạn cung cấp), "Năng lực suy luận" (Từ hồ sơ · Chưa kiểm chứng), "Minh chứng thực hành" (Từ kết quả mô phỏng). Thêm khối thông tin nền có liên kết sửa.

### Trang chủ
- Logo nhỏ hơn khoảng 25%, hero gọn hơn. Ba thẻ có mô tả mới, cao bằng nhau, nền trắng, viền mảnh, nổi lên khi rê chuột.
- Gộp "đồng hành" và "Cách VAOVIEC hoạt động" thành một timeline dọc "Từ hiểu nghề đến làm được việc." với 3 giai đoạn và hình minh hoạ giao diện (bản đồ nghề mini, email giao nhiệm vụ, ba nguồn hồ sơ năng lực). Đường timeline tô xanh theo tiến độ cuộn; hiệu ứng chạy một lần, tắt khi bật giảm chuyển động.

### Điều hướng
- Thanh điều hướng phụ bên trái trên màn rộng (≥1280px) cho Khám phá, Workspace, Hồ sơ.

## 13/12/2026 · Feedback "Sửa trang chủ" và Refactor Khám phá

### Trang chủ
- Chỉ còn: logo và khẩu hiệu → "Hôm nay bạn muốn bắt đầu từ đâu?" (3 thẻ) → "VAOVIEC. đồng hành cùng bạn như thế nào?" (2 bước) → "Cách VAOVIEC hoạt động" → chân trang.
- Bỏ khỏi trang chủ: hai nút ở hero, khối email "Thử 15 phút", khối chuỗi ngày và mục tiêu, khối "Một đoạn bài trông như thế nào?".
- Thẻ 1 đổi thành "Tìm nghề phù hợp với tôi" (`#/career-map?for-you`): chưa có hồ sơ thì vào tạo hồ sơ nền tảng, đã có thì mở Bản đồ nghề nghiệp ở "Dành cho bạn".
- "Cách VAOVIEC hoạt động": chú thích mới cho 3 bước; bước 3 đổi tên thành "Hồ sơ năng lực".

### Điều hướng
- Menu chính còn Khám phá, Workspace, Hồ sơ. Bỏ "Hợp nghề". Tạm ẩn Ứng tuyển và Cộng đồng; các trang vẫn mở được bằng đường dẫn, bật lại menu đầy đủ bằng cờ `FEATURE_FULL_NAV`.
- Bỏ nút "Khám phá nghề" trùng chức năng trên header. Thanh dưới màn hình điện thoại: Trang chủ, Khám phá, Thực hành, Hồ sơ.
- Chân trang bỏ liên kết Cộng đồng và Kết nối mentor.

### Bản đồ nghề nghiệp
- Thêm "Dành cho bạn" ở đầu hàng lĩnh vực. Dùng chính mind map hiện có: gốc "Hồ sơ của bạn" → Best-fit (xanh lá), Adjacent (xanh dương), Stretch (vàng cam) → nghề được đề xuất từ Career Matching. Mỗi nhánh hiện 6 nghề, có nút mở thêm.
- Chưa có hồ sơ: hiện "Khám phá những nghề phù hợp với bạn" với hai nút Tạo hồ sơ nền tảng / Khám phá nghề trước. Hồ sơ chờ xác nhận hoặc chưa phân tích: dùng lại hồ sơ đã có.
- Đã có kết quả: hiện cơ sở đề xuất, ngày cập nhật và menu "Cập nhật hồ sơ" (`#/career-matching?buoc=info|confirm|interest`). Mở "Khám phá" sẽ ưu tiên "Dành cho bạn".
- Bộ lọc và tìm kiếm áp dụng trên danh sách đề xuất khi đang ở "Dành cho bạn"; nghề khớp nằm ngoài danh sách có nút chuyển sang lĩnh vực tương ứng.
- Bỏ các nút "Nghề hợp với bạn", "Trắc nghiệm nhanh 2 phút", "Bên trong doanh nghiệp", dải mời Career Matching, chip "Nghề của bạn" và thanh "Đã xem gần đây".
- Khung bên phải thành Career Preview: tên, tên tiếng Việt, lĩnh vực, mô tả 3 dòng, nhóm đề xuất và Profile/Interest Match (nếu có), 5 kỹ năng trọng tâm, nhiệm vụ mô phỏng rút gọn, nút "Xem chi tiết công việc", Lưu nghề, So sánh.
- Career Details thành cửa sổ nổi trên bản đồ (01 Personalized Insights, 02 Job Brief, 03 Competency Matching, 04 Career Opportunities, 05 Try this career, Nguồn tham khảo). Đầu và chân cố định, thân cuộn riêng; đóng bằng X, Esc hoặc bấm ra ngoài; trả focus về nút mở; giữ nguyên lĩnh vực, bộ lọc và vị trí cuộn của bản đồ. Nghề liên quan đổi nội dung ngay trong cửa sổ.
- Tạm ẩn "Trong doanh nghiệp" và "Góc chia sẻ" khỏi chi tiết nghề (dữ liệu và component vẫn giữ).
- Đường dẫn cũ `#/career-matching/<slug>` chuyển sang `#/roles/<slug>?chi-tiet`, mở thẳng cửa sổ chi tiết. Nút Chia sẻ dùng đường dẫn này.
- Trang `#/career-matching` chỉ còn quy trình tạo hồ sơ; xong là về Bản đồ nghề nghiệp ở "Dành cho bạn". Nút bỏ qua đổi thành "Bỏ qua, khám phá các lĩnh vực" (`#/career-map?linh-vuc`).
- Bỏ các nhãn kỹ thuật "FLOW 1 · CAREER MATCHING", "FLOW 2 · CAREER SIMULATION", "Chuyển sang Flow 2" khỏi giao diện.
- Không đổi thuật toán Career Matching và dữ liệu đã lưu (`vaoviec-user-matching`, nghề đã lưu, lịch sử thực hành).

## 12/12/2026
- Thêm `docs/ARCHITECTURE.md`, `docs/ROADMAP-gap-features.md`, `docs/DATA-SCHEMA.md`.

### Phase 0: Nền móng
- Header dùng một menu 6 mục cho mọi trang: Hợp nghề, Khám phá, Workspace, Ứng tuyển, Cộng đồng, Hồ sơ.
  - Bỏ các quy tắc CSS từng ẩn mục "Ứng tuyển" và nhãn đôi "Nghề hợp với bạn | Hợp nghề".
  - Từ 960px trở xuống dùng thanh điều hướng dưới màn hình (Trang chủ, Hợp nghề, Thực hành, Cộng đồng, Hồ sơ).
- View không active được đặt `hidden` và `inert`.
- `<title>` thống nhất "… · VAOVIEC." (12 trang mô phỏng). Sửa chữ lặp "nhận nhận xét".
- `meta description` theo từng route; Career Map và từng nghề có title riêng. Thêm Open Graph cho trang chủ.
  - TODO: SPA dùng hash nên bot mạng xã hội chỉ đọc được OG của trang chủ. OG cho từng nghề cần trang HTML tĩnh riêng.
- Career Matching: khi cả ba nhánh đều trống, hiện "Nghề nên thử tiếp" theo lĩnh vực đã thử, kèm % khớp và kỹ năng còn thiếu.

### Phase 1: Cộng đồng `#/cong-dong`
- Trang Cộng đồng (`dist/community.js`, `community.css`): bảng tin 4 loại bài (Bài làm, Hỏi đáp, Ứng tuyển, Hành trình), lọc theo loại, lĩnh vực và nghề, nút "Xem thêm" phân trang, tab Đã lưu và Bài của tôi.
- Chi tiết bài `#/cong-dong/bai/<id>`: thích, lưu, báo cáo, sao chép link, bình luận lồng 1 cấp (trả lời, xoá), "Ghim lên hồ sơ" cho bài của mình, ghim và xoá cho admin.
- Soạn bài `#/cong-dong/viet`: markdown cơ bản (escape trước rồi mới áp **đậm**, *nghiêng*, gạch đầu dòng), xem trước, tối đa 2 lĩnh vực, gắn mô phỏng kèm điểm 4 tiêu chí đọc từ bản chấm gần nhất (chỉ gửi điểm và tên tiêu chí, không gửi bài nộp), đăng ẩn danh, nháp tự lưu ở `vaoviec-cd-draft`. Cảnh báo khi nội dung có email hoặc số điện thoại; server tự che.
- Kiểm duyệt `#/admin/kiem-duyet`: bài ẩn danh và bài bị 3 báo cáo vào hàng chờ; Duyệt, Không duyệt, Xoá hẳn. Quyền admin do server kiểm theo `ADMIN_EMAILS`.
- Tích hợp: nút "Chia sẻ lên cộng đồng" dưới kết quả chấm của cả 12 mô phỏng (`caseX.community`); Góc chia sẻ hiện tối đa 3 bài cộng đồng cùng nhiệm vụ; mục "Bài nổi bật" trên Hồ sơ.
- Bài mẫu tĩnh (`community-data.js`): 1 bài quy tắc cộng đồng được ghim và 6 bài của "Đội VAOVIEC.", không mở bình luận.
- `dist/store.js` (`vvStore`): lớp bọc localStorage, không ném lỗi khi bộ nhớ bị chặn hoặc đầy.
- `dist/flags.js`: `FEATURE_PRICING`, `FEATURE_DM`, `FEATURE_PEER_MATCH` mặc định tắt. Bật cho mọi người: đổi giá trị mặc định trong file rồi deploy. Bật thử trên một máy: đặt localStorage `vaoviec-flags` = `{"FEATURE_DM":true}`.
- Kiểm thử: chạy handler API bằng Node với Redis bộ nhớ tạm (đăng bài, che email/SĐT, ẩn danh vào hàng chờ, admin duyệt, thích, bình luận lồng, lưu, ghim, xoá) và render mọi route bằng DOM giả (escape HTML đúng). Lần chạy tự động này không khởi động được server local nên chưa thử bằng trình duyệt trước deploy; đã mở thử trên web thật sau deploy.
- TODO chủ dự án:
  - Đặt `ADMIN_EMAILS` trên Vercel (Settings → Environment Variables) rồi deploy lại, nếu chưa có thì không ai vào được trang kiểm duyệt.
  - Duyệt lại nội dung 7 bài mẫu trong `dist/community-data.js`.
  - Cân nhắc thông báo khi có bình luận mới (chưa làm, dự kiến Phase 7).

### Phase 3: Lộ trình và động lực (`dist/progress.js`, `progress.css`)
- Hoạt động hợp nhất được suy ra từ dữ liệu sẵn có, không cần backend mới:
  - bài nộp mô phỏng, bài ngắn, hội thoại và phỏng vấn AI, câu chuyện STAR, nhật ký nghề, bài test năng lực;
  - cộng nhật ký `vaoviec-user-activity` cho việc như tick mục tiêu.
- Trang chủ: khối chuỗi ngày (hiện tại và kỷ lục), hàng 7 ngày T2–CN tô màu ngày có luyện, mục tiêu gần hạn nhất. Hiện khi đã đăng nhập hoặc đã có hoạt động.
- `#/thong-ke`:
  - số bài theo lĩnh vực, thời gian luyện 8 tuần gần nhất, biểu đồ đường tỷ lệ tiêu chí đạt theo thời gian (SVG), tiêu chí hay trượt nhất;
  - mục tiêu có hạn chót (Mô phỏng / CV / Phỏng vấn / Đọc / Khác, tự tick);
  - lịch sử hoạt động có bộ lọc.
- Lộ trình trong tab "Hôm nay" của `#/luyen-tap`: chọn nghề mục tiêu và tháng nộp đơn (15 tháng tới). Thời gian được chia 20/40/20/20% thành Khám phá → Thực hành → Hoàn thiện hồ sơ → Luyện vòng tuyển dụng; mỗi chặng có chỉ tiêu đếm được, tự cập nhật theo dữ liệu.
- Khoá mới (đồng bộ theo tài khoản): `vaoviec-user-goals`, `vaoviec-user-roadmap`, `vaoviec-user-activity`.
- TODO: thời gian luyện của bài ngắn, hội thoại và câu chuyện là ước tính; chỉ mô phỏng được đo thật.

### Phase 4: Luyện vòng tuyển dụng
- Test năng lực `#/luyen-tap/aptitude` (`dist/aptitude-data.js`, `dist/recruit-prep.js`): 4 dạng (Numerical, Verbal Đúng/Sai/Không thể kết luận, Logical, Tình huống), mỗi dạng 3 bộ × 10 câu, bối cảnh NOVA Commerce, nội dung tự soạn.
  - Làm bài có đồng hồ (hết giờ tự nộp), trộn phương án, chấm, lời giải từng câu, so với lần trước và trung bình của dạng. Lịch sử lưu ở `vaoviec-user-aptitude` và được Thống kê / Lộ trình đếm.
- Hướng dẫn từng dạng `#/luyen-tap/huong-dan/<dạng>`: mục lục, ví dụ, bẫy thường gặp, link làm bộ đề.
- Ngân hàng câu hỏi phỏng vấn `#/luyen-tap/cau-hoi`: 13 câu theo vòng (HR, hành vi, tình huống) + câu theo nghề sinh từ `career-data.js`; câu hành vi gợi ý câu chuyện STAR đã viết hoặc link viết mới.
- Tab "Case & nhóm" trong Luyện tập: 4 case (lợi nhuận, ước lượng thị trường, định giá, gia nhập thị trường), bốc ngẫu nhiên.
  - Case 1-1: AI là người phỏng vấn, chỉ đưa số liệu khi được hỏi; nhận xét 4 tiêu chí và hướng giải mẫu.
  - Thảo luận nhóm: AI đóng 2 ứng viên (Khoa, Ngân) và điều phối; người đánh giá nhận xét theo hành vi (đóng góp, lắng nghe, dẫn dắt, đưa nhóm tới kết luận).
  - Máy chủ: `lib/practice-core.js` thêm `kind: case | group` (8 lượt), dùng chung hạn mức `practice`.
- Kiểm thử local (360px, sáng/tối): làm bộ num-1 và chấm đúng 6/10, lưu lịch sử; hướng dẫn, ngân hàng câu hỏi theo nghề; case 1-1 với AI thật 3 lượt + nhận xét; thảo luận nhóm lượt mở đầu.
- Hoãn: ghép đôi luyện 1-1 (`FEATURE_PEER_MATCH`) cần nhắn tin giữa người dùng và quy tắc an toàn trước.
- TODO chủ dự án: nhờ người có chuyên môn duyệt đáp án 120 câu test và 4 hướng giải mẫu.

### Phase 2: Bài tham khảo và thư viện
- Soạn bài Cộng đồng: với loại Bài làm gắn mô phỏng đạt từ 3/4 tiêu chí, có ô "Cho phép dùng làm bài tham khảo ẩn danh". Server chỉ nhận cờ khi tài khoản đã nộp nhiệm vụ đó và điểm ≥ 3/4.
- Dưới kết quả chấm của 12 mô phỏng: khối "Xem bài tham khảo của bạn khác". Server (`GET /api/community?refs=`) chỉ trả bài khi người xem đã nộp nhiệm vụ, luôn ẩn tên, không gồm bài của chính mình.
- Thư viện bài làm `#/workspace?tab=thu-vien` (`dist/library.js`): mọi phiên bản đã chấm, lọc theo lĩnh vực, mức đạt và từ khoá, xem lại nội dung từng bản, link sửa và chia sẻ.
- Loại bài "Tài nguyên" ở Cộng đồng: link https kèm ghi chú, luôn qua hàng chờ duyệt; link mở tab mới với `rel="noopener nofollow ugc"`.
- Trang Điều khoản: thêm mục "Cộng đồng, bài tham khảo và tài nguyên".
- Kiểm thử: chạy handler bằng Node với Redis bộ nhớ tạm (cờ tham khảo theo điểm, quyền xem 401/403, ẩn tên, link `javascript:` bị từ chối, tài nguyên vào hàng chờ và hiện sau khi duyệt); trình duyệt 360px: thư viện, bộ lọc, khối bài tham khảo, không lỗi console.
- Hạn chế: điểm 4 tiêu chí do trình duyệt gửi lên (server chỉ kiểm đã nộp bài). Muốn chặt hơn cần lưu điểm chấm ở server.

### Phase 5: CV và hướng dẫn (`dist/guide.js`, `guide-data.js`, `guide.css`)
- `#/huong-dan`: 8 bài gốc trong 4 chuyên mục (Chọn nghề, CV và hồ sơ, Phỏng vấn, Những ngày đầu đi làm), lọc `?cm=`, mục lục, thời gian đọc, bài đọc tiếp.
- `#/huong-dan/cham-cv`: chấm CV theo nghề hoàn toàn trên trình duyệt (không gửi, không lưu CV). Thang 100 điểm:
  - Đúng nghề 35: kỹ năng bắt buộc, công cụ, việc hằng ngày và đầu ra lấy từ `career-data.js`.
  - Bằng chứng 30: dòng có số liệu, dòng bắt đầu bằng động từ, có dự án.
  - Cấu trúc 20: đủ các phần, độ dài khoảng một trang.
  - Kinh nghiệm 15: số tháng đọc từ các mốc "MM/YYYY – MM/YYYY | nay" (gộp khoảng trùng).
  - Gợi ý sửa: kỹ năng còn thiếu kèm link mô phỏng đúng nghề, thông tin cá nhân nên bỏ (ngày sinh, giấy tờ, địa chỉ), ghi rõ "Dự án mô phỏng".
- `#/huong-dan/cv-mau`: 8 CV hư cấu (7 nghề có mô phỏng + 1 CV yếu để đối chiếu), ghi chú "Điểm tốt / Nên sửa", nút "Chấm thử CV này".
- Footer: thêm link Bài hướng dẫn, Chấm CV theo nghề, Test năng lực, Cộng đồng.
- Kiểm thử 360px: danh sách, lọc chuyên mục, bài viết, chấm CV mẫu (CV yếu 25/100, CV Data Analyst 65/100), không tràn ngang.
- TODO chủ dự án: duyệt nội dung 8 bài và 8 CV mẫu.

### Phase 6: Bảng giá (cờ `FEATURE_PRICING`, mặc định tắt)
- `#/bang-gia` (`dist/support.js`): cờ tắt thì hiện "VAOVIEC. đang miễn phí" kèm cam kết báo trước 30 ngày; cờ bật thì hiện 3 gói từ `dist/pricing-config.js`, lượt AI đã dùng tuần này (đếm trên trình duyệt), cách kiếm thêm lượt. Nút Nâng cấp chỉ báo "Thanh toán chưa mở".
- `lib/payments.js`: stub có danh sách việc cần làm (giá lấy ở server, webhook có chữ ký, hạn mức đếm ở server). Không có endpoint nào gọi tới.
- Trang Điều khoản, mục Phí: thêm câu về giai đoạn miễn phí và báo trước khi có gói trả phí.

### Phase 7: Mentor, góp ý, thông báo, VaVi
- `#/mentor`: gửi yêu cầu (lĩnh vực, nghề, hình thức, câu hỏi). Cần đăng nhập; server lưu email tài khoản để liên hệ, giới hạn 3 yêu cầu/ngày.
- `#/gop-y`: góp ý không cần đăng nhập (4 loại, tự điền trang vừa xem), giới hạn 5 lần/giờ; admin xem cả hai ở `#/gop-y/hop-thu`.
- Thông báo (dùng trung tâm thông báo sẵn có, loại mới "Mục tiêu"): mục tiêu tới hạn hôm nay/ngày mai, quá hạn tới 3 ngày, nhắc giữ chuỗi từ 17h nếu hôm nay chưa luyện.
- VaVi: lần đầu mở chat hiện lời chào và đúng một gợi ý mỗi lần (Hợp nghề → Mô phỏng → Lộ trình), bấm "Gợi ý khác" để sang bước sau. Bong bóng chào lần đầu cũng đổi lời.
- Footer: thêm Kết nối mentor, Góp ý sản phẩm. Trang Điều khoản: mục "Mentor và góp ý sản phẩm".
- Hoãn: tin nhắn 1-1 (`FEATURE_DM`) và thông báo bình luận mới.
- Kiểm thử: API bằng Node với Redis bộ nhớ tạm (góp ý khách, che SĐT, lọc ký tự trang, mentor cần đăng nhập, hộp thư chỉ admin); trình duyệt 360px: bảng giá khi cờ tắt/bật, mentor khi chưa đăng nhập, góp ý tự điền trang trước, VaVi lời chào từng bước, thông báo mục tiêu tới hạn.
