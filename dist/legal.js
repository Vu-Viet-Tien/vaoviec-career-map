// Trang Điều khoản và Chính sách bảo mật (#/dieu-khoan), theo tab "chính sách & điều khoản" của tài liệu Flow 1+2 (bản biên tập 1.1, 12/12/2026).
// #/dieu-khoan?muc=<id> cuộn tới mục tương ứng: dieu-khoan, du-lieu, quyen, chia-se, phi, an-toan, lien-he, nguon-anh.
const legalPage = (() => {
  const VERSION = "1.1", DATE = "12/12/2026", CONTACT = "nhiphamyen.work@gmail.com";
  const TOC = [["dieu-khoan", "Điều khoản sử dụng"], ["du-lieu", "Dữ liệu và AI"], ["quyen", "Quyền của bạn"], ["chia-se", "Chia sẻ với doanh nghiệp"], ["phi", "Phí và hoàn tiền"], ["an-toan", "An toàn và khiếu nại"], ["lien-he", "Trợ giúp"], ["nguon-anh", "Nguồn ảnh"]];
  const sec = (id, n, title, body) => `<section class="lg-sec" id="lg-${id}" tabindex="-1" aria-labelledby="lg-h-${id}"><h2 id="lg-h-${id}"><span>${n}</span>${title}</h2>${body}</section>`;
  const def = (term, text) => `<div class="lg-def"><dt>${term}</dt><dd>${text}</dd></div>`;

  const html = () => `<div class="hub-hero lg-hero"><p class="cm-eyebrow">PHÁP LÝ</p><h1>Điều khoản và Chính sách bảo mật</h1>
      <p class="hub-lead">Bản biên tập ${VERSION} · có hiệu lực từ ${DATE}. VAOVIEC. do nhóm cá nhân vận hành.</p></div>
    <ul class="lg-cards">
      <li><strong>Hồ sơ của bạn</strong><span>Tạo tài khoản không tự chia sẻ CV.</span></li>
      <li><strong>Phản hồi từ AI</strong><span>Điểm gắn với từng bài và tiêu chí đánh giá.</span></li>
      <li><strong>Quyền chia sẻ</strong><span>Bạn chọn phần hồ sơ và bật chia sẻ một lần cho nhóm đối tác tuyển dụng.</span></li>
    </ul>
    <div class="lg-layout">
      <nav class="lg-toc" aria-label="Bạn muốn tìm gì?"><p>Bạn muốn tìm gì?</p>${TOC.map(([id, t]) => `<a href="#/dieu-khoan?muc=${id}" data-lg="${id}">${t}</a>`).join("")}</nav>
      <div class="lg-body">
      ${sec("dieu-khoan", "1", "Điều khoản sử dụng", `
        <p>Bạn có thể tìm hiểu nghề, chọn nhiệm vụ mô phỏng và xem lại kết quả luyện tập. Tính năng và quyền lợi của từng chương trình được ghi trên trang giới thiệu trước khi bạn tham gia. Khi đăng ký tài khoản, bạn được đọc và lưu điều khoản trước khi xác nhận. Việc tạo tài khoản không cho phép doanh nghiệp xem hồ sơ của bạn.</p>
        <h3>Khám phá nghề và luyện tập</h3>
        <p>Ở <strong>Career Matching</strong>, bạn có thể gửi CV hoặc tự điền thông tin. Trước khi xác nhận hồ sơ, hãy kiểm tra các kinh nghiệm và kỹ năng được trích xuất. Best-fit, Adjacent và Stretch là ba nhóm nghề gợi ý. Kỹ năng suy luận từ CV khác với kỹ năng đã có bài thực hành làm minh chứng. Thông tin thị trường được trình bày riêng với kết quả đối chiếu hồ sơ.</p>
        <p>Ở <strong>Career Simulation</strong>, bạn có thể vào thẳng một nghề hoặc tiếp tục từ bản đồ cá nhân. Bạn chọn khám phá công việc hoặc rèn kỹ năng, sau đó chọn làm có hướng dẫn hoặc tự thực hiện. Điểm và phản hồi gắn với bài nộp, phiên bản và tiêu chí của nhiệm vụ. Câu trả lời về mức độ hứng thú phản ánh trải nghiệm của bạn. Việc hoàn thành nhiệm vụ không tự công khai bài làm.</p>
        <p>Nếu bạn dùng chức năng đối chiếu mô tả công việc (JD), chỉ gửi nội dung được phép sử dụng. Kiểm tra yêu cầu mà hệ thống trích từ JD trước khi chọn nhiệm vụ luyện tập.</p>
        <h3>Tài khoản và nội dung của bạn</h3>
        <p>Bạn cung cấp thông tin chính xác trong phạm vi mình biết, cập nhật khi thay đổi và không mạo danh. Bạn có thể chỉnh sửa thông tin AI trích xuất hoặc suy luận trước khi xác nhận. Giữ an toàn tài khoản và thông báo khi nghi ngờ có truy cập trái phép. Không chia sẻ tài khoản trả phí hoặc chuyển quyền truy cập trái điều kiện gói. VAOVIEC. duy trì biện pháp bảo vệ phù hợp và hỗ trợ khóa phiên/ngăn truy cập khi có sự cố.</p>
        <p>Bạn giữ các quyền hợp pháp đối với CV, bài làm và nội dung của mình; quyền đối với phần nội dung được AI tạo được xác định theo pháp luật và điều kiện dịch vụ liên quan, không cam kết độc quyền tuyệt đối. Bạn cho VAOVIEC. quyền sử dụng có giới hạn, không độc quyền để lưu, hiển thị và xử lý nội dung trong phạm vi cung cấp tính năng bạn yêu cầu. Quyền này không tự bao gồm công khai, quảng cáo, bán lại nội dung hay huấn luyện mô hình.</p>
        <p>Bạn không tải tài liệu mật của công ty, dữ liệu khách hàng thật, thông tin cá nhân của người khác hoặc tài liệu không có quyền sử dụng. Với JD, chỉ gửi phần cần thiết và được phép sử dụng; việc JD xuất hiện công khai không tự cho phép mọi hình thức sao chép. Không sử dụng bài làm hoặc điểm số giả mạo; không ghi kinh nghiệm mô phỏng thành việc làm thật. Nếu nhiệm vụ có giới hạn sử dụng công cụ hỗ trợ, giới hạn đó phải được hiển thị trước khi làm.</p>
        <h3>Cộng đồng, bài tham khảo và tài nguyên</h3>
        <p>Bài viết và bình luận ở <strong>Cộng đồng</strong> hiện công khai. Email và số điện thoại trong nội dung được tự động che. Bài đăng ẩn danh và link tài nguyên được duyệt trước khi hiện; bài bị nhiều người báo cáo sẽ tạm ẩn để kiểm tra. Bạn có thể xoá bài và bình luận của mình bất cứ lúc nào.</p>
        <p>Khi chia sẻ bài làm mô phỏng đạt từ 3/4 tiêu chí, bạn có thể chọn <strong>cho phép dùng làm bài tham khảo ẩn danh</strong>. Khi đó, phần bạn viết trong bài chia sẻ (không phải nguyên bài nộp) được hiện cho người đã nộp cùng nhiệm vụ, không kèm tên bạn. Bỏ chọn bằng cách xoá bài.</p>
        <p>Chỉ chia sẻ nội dung bạn có quyền dùng. Không đăng đáp án sao chép từ nền tảng khác, tài liệu mật, link cần đăng nhập hoặc nội dung vi phạm bản quyền.</p>
        <h3>Mentor và góp ý sản phẩm</h3>
        <p>Khi gửi yêu cầu kết nối mentor, nội dung câu hỏi, lĩnh vực, nghề và email tài khoản của bạn được lưu để đội VAOVIEC. tìm người phù hợp và liên hệ. Thông tin này không hiện công khai và chỉ chia sẻ với mentor sau khi bạn đồng ý qua email. Góp ý sản phẩm có thể gửi không cần đăng nhập; email và số điện thoại trong nội dung được tự động che.</p>
      `)}
      ${sec("du-lieu", "2", "Dữ liệu cá nhân và AI", `
        <div class="cm-scroll"><table class="cm-table lg-table"><thead><tr><th>Dữ liệu bạn cung cấp hoặc tạo ra</th><th>Mục đích sử dụng</th></tr></thead><tbody>
          <tr><td>Tài khoản và liên hệ</td><td>Đăng nhập, nhận diện đúng tài khoản, trả lời hỗ trợ.</td></tr>
          <tr><td>CV, bảng hỏi, ngành học và sở thích</td><td>Gợi ý nghề và giải thích vì sao nghề xuất hiện trên bản đồ cá nhân.</td></tr>
          <tr><td>JD và yêu cầu bạn đã xác nhận</td><td>Tìm nhiệm vụ mô phỏng liên quan đến vị trí bạn chọn.</td></tr>
          <tr><td>Bản nháp, bài nộp, hội thoại trong nhiệm vụ</td><td>Tiếp tục bài đang làm, nhận hướng dẫn và chấm đúng phiên bản đã nộp.</td></tr>
          <tr><td>Điểm tiêu chí, phản hồi, cảm nhận sau bài</td><td>Theo dõi kỹ năng và hứng thú riêng biệt, gợi ý bước luyện tiếp theo.</td></tr>
          <tr><td>Lựa chọn chia sẻ và yêu cầu rút quyền</td><td>Ghi nhận phạm vi hồ sơ, thời điểm bật hoặc tắt và đối tác đã được cấp quyền.</td></tr>
          <tr><td>Vị trí ước lượng theo thành phố</td><td>Hiển thị thời tiết ở Trang chủ và trang phục của trợ lý VaVi.</td></tr>
        </tbody></table></div>
        <p>Khi tạo tài khoản, bạn cung cấp thông tin đăng nhập. Khi dùng <strong>Career Matching</strong>, hồ sơ có thể gồm ngành học, hoạt động, kỹ năng, sở thích và phần CV bạn gửi. Khi thực hành, dữ liệu có thể gồm bài nháp, bài nộp, hội thoại theo nhiệm vụ, điểm, phản hồi và lựa chọn lưu minh chứng. Khi yêu cầu hỗ trợ, chúng tôi dùng thông tin liên hệ và nội dung bạn gửi để giải quyết yêu cầu.</p>
        <p>VAOVIEC. sử dụng <strong>Gemini của Google</strong> cho các chức năng AI. Trước khi gửi CV, JD hoặc bài làm, hãy đọc thông báo của tính năng về dữ liệu được gửi, bên xử lý, mục đích và thời hạn lưu. Tránh đưa thông tin liên hệ của người khác, dữ liệu khách hàng hoặc bí mật doanh nghiệp vào tài liệu. Bạn có thể báo lỗi trích xuất hoặc đề nghị xem xét phản hồi. Khi báo lỗi, hãy nêu tên nhiệm vụ, phiên bản bài và phần cần xem lại.</p>
        <p>Việc dùng dữ liệu để cung cấp phản hồi cho bạn, công khai portfolio, chia sẻ với doanh nghiệp, gửi quảng cáo và huấn luyện mô hình là các mục đích riêng. Lựa chọn tùy chọn phải để bạn chủ động xác nhận. Khi một lựa chọn thay đổi, bạn được biết tính năng nào bị ảnh hưởng.</p>
        <h3>Những ai tham gia xử lý?</h3>
        <p>Google cung cấp Gemini cho chức năng AI. Nội dung có thể gồm đoạn CV, JD hoặc bài nộp cần cho tác vụ đã chọn. Hãy bỏ số điện thoại, địa chỉ nhà, tên khách hàng và thông tin mật khỏi nội dung tự do. Tên “Gemini” chưa cho biết dữ liệu nằm ở quốc gia nào, được Google giữ bao lâu hoặc có được dùng để cải thiện dịch vụ hay không. Những thông tin này phụ thuộc sản phẩm, gói và cấu hình VAOVIEC. sử dụng.</p>
        <p>Nhân sự hỗ trợ chỉ được sử dụng phần dữ liệu cần thiết để xử lý yêu cầu. Khi bạn liên hệ qua email, nội dung thư và tệp bạn đính kèm được chuyển qua dịch vụ thư điện tử. Việc cung cấp dữ liệu cho cơ quan có thẩm quyền được giới hạn theo căn cứ và phạm vi yêu cầu hợp pháp.</p>
        <p>Hiệu ứng thời tiết và chỉ số không khí dùng <strong>Open-Meteo</strong>. Máy chủ ước lượng thành phố từ địa chỉ mạng của bạn (không dùng GPS), rồi gửi cho Open-Meteo toạ độ của thành phố gần nhất trong danh sách hoặc toạ độ làm tròn khoảng 11 km; địa chỉ mạng của bạn không được gửi kèm. VAOVIEC. không lưu vị trí này vào hồ sơ. Thành phố bạn chọn và lựa chọn tắt hiệu ứng được lưu trên trình duyệt. Khi tắt ở Trang chủ, trang không gửi yêu cầu thời tiết nữa.</p>
        <h3>Chấm bài và huấn luyện AI</h3>
        <p>Gửi bài để nhận phản hồi là yêu cầu xử lý bài cho lần thực hành đó. Việc này không cấp quyền cho VAOVIEC. đưa bài, CV hoặc hội thoại vào tập huấn luyện riêng. Nếu VAOVIEC. mở chương trình đóng góp dữ liệu, lời mời phải nêu chính xác tài liệu, mục đích, người tiếp cận, thời hạn giữ và cách rút lại. Bạn có thể từ chối mà vẫn luyện tập. Việc nhà cung cấp AI xử lý dữ liệu theo cấu hình dịch vụ phải được giải thích riêng trước khi gửi.</p>
        <h3>Nội dung riêng tư và portfolio</h3>
        <p>Bạn quyết định bài nào sẽ trở thành minh chứng năng lực. Lưu minh chứng để tự theo dõi, công khai portfolio và mở hồ sơ cho nhóm nhà tuyển dụng đối tác là ba hành động riêng. Nếu tính năng liên kết công khai được mở, hãy xem trước nội dung người có liên kết sẽ thấy. Tắt liên kết có thể chặn lượt truy cập sau đó; người đã xem có thể đã lưu một bản.</p>
        <h3>Lưu trữ, xóa và bảo vệ dữ liệu</h3>
        <p>Tệp gốc, dữ liệu trích xuất, bản nháp và kết quả chấm là những bản ghi khác nhau. Khi yêu cầu xóa, bạn có thể chỉ định một tệp, dữ liệu đã trích từ tệp đó, từng bài nộp hoặc toàn bộ tài khoản. VAOVIEC. trả lời phạm vi đã xử lý, bên nhận cần phối hợp và phần phải giữ lại theo luật, nếu có. Thời hạn thực hiện yêu cầu dữ liệu ở mục 3 khác với thời hạn lưu thường lệ của từng loại dữ liệu.</p>
        <p>Bản sao lưu phục vụ khôi phục hệ thống cần có chu kỳ xóa riêng. Khi xảy ra sự cố có nguy cơ ảnh hưởng đến bạn, VAOVIEC. xử lý sự cố, xác định dữ liệu bị ảnh hưởng và thực hiện nghĩa vụ thông báo theo pháp luật. Nếu nghi ngờ bị lộ dữ liệu, bạn có thể báo sự cố ngay mà không cần đợi thông báo của hệ thống.</p>
        <h3>Bộ nhớ trình duyệt và thông báo</h3>
        <p>Trên thiết bị dùng chung, hãy đăng xuất khi hoàn tất. Xóa dữ liệu trang web trong trình duyệt có thể làm mất dữ liệu chỉ lưu trên thiết bị; thao tác này không xóa hồ sơ đã gửi lên máy chủ. Email trả lời yêu cầu hỗ trợ, thông báo giao dịch và lời mời quảng cáo có mục đích khác nhau. Bạn có thể yêu cầu dừng nhận tiếp thị mà vẫn tiếp tục nhận phản hồi cho yêu cầu đã gửi.</p>`)}
      ${sec("quyen", "3", "Xem, sửa, xóa và rút quyền", `
        <p>Bạn được biết hoạt động xử lý; đồng ý, từ chối, rút đồng ý; xem, sửa hoặc yêu cầu sửa; cung cấp, xóa, hạn chế hoặc phản đối xử lý; khiếu nại, tố cáo, khởi kiện và yêu cầu bảo vệ, bồi thường theo quy định.</p>
        <p>Để yêu cầu bản sao, chỉnh sửa hoặc xóa dữ liệu, dùng thông tin ở mục <a href="#/dieu-khoan?muc=lien-he" data-lg="lien-he">Liên hệ</a> cuối trang. Nêu tài khoản, dữ liệu liên quan và việc bạn muốn VAOVIEC. thực hiện. Đừng gửi mật khẩu hay ảnh căn cước trong email đầu tiên. Chúng tôi ưu tiên xác minh qua email đăng ký và chỉ hỏi thêm thông tin cần thiết.</p>
        <p>Theo Điều 5 Nghị định 356/2025/NĐ-CP, phản hồi thủ tục trong 02 ngày làm việc khi nhận yêu cầu đúng thủ tục. Thời hạn hoàn tất phụ thuộc vào loại yêu cầu và việc có cần bên đang giữ dữ liệu phối hợp hay không. Khi trả lời, VAOVIEC. sẽ nêu phần đã xử lý, phần còn lưu, lý do và cách bạn có thể yêu cầu xem xét tiếp.</p>
        <p>Rút quyền chia sẻ dừng quyền xem mới trong phạm vi bạn đã rút. Với dữ liệu đã chuyển, VAOVIEC. thông báo cho bên nhận và phối hợp xử lý. Nếu có căn cứ pháp luật để tiếp tục lưu một phần, bạn được thông báo phạm vi và lý do. Xóa tài khoản và tắt chia sẻ cho nhóm đối tác là hai yêu cầu riêng.</p>`)}
      ${sec("chia-se", "4", "Chia sẻ hồ sơ với doanh nghiệp", `
        <p class="lg-note">Cohort Access là tính năng dự kiến. Công tắc “Chia sẻ hồ sơ với nhà tuyển dụng” <strong>mặc định tắt</strong>. Bạn có thể bật ngay dưới kết quả Career Map hoặc phản hồi bài mô phỏng.</p>
        <h3>Ai được xem hồ sơ của bạn?</h3>
        <p>Chỉ nhân sự tuyển dụng được doanh nghiệp đối tác chỉ định và được VAOVIEC. cấp tài khoản có quyền xem nhóm hồ sơ phù hợp với vị trí đang tuyển. Doanh nghiệp phải được xác minh và có thỏa thuận bằng văn bản về mục đích sử dụng, thời hạn truy cập và bảo vệ dữ liệu. Sinh viên khác, khách truy cập và doanh nghiệp chỉ tài trợ đề bài không được xem hồ sơ qua tính năng này.</p>
        <h3>Nhà tuyển dụng thấy những gì?</h3>
        <dl class="lg-defs">
          ${def("Thông tin nền", "Hồ sơ tuyển dụng bạn đã lập, gồm tên hiển thị, ngành học, kinh nghiệm và vị trí quan tâm mà bạn đã điền.")}
          ${def("CV và email", "Chỉ tệp bạn chọn làm CV tuyển dụng và địa chỉ email bạn chọn hiển thị. Bạn có thể mở hồ sơ thực hành mà không đính kèm CV.")}
          ${def("Bài làm", "Tên nhiệm vụ và đúng phiên bản sản phẩm bạn chọn. Bạn có thể chia sẻ một bài hoàn chỉnh mà vẫn giữ riêng các bản nháp và những lần làm trước.")}
          ${def("Điểm và nhận xét AI", "Chỉ hiển thị cho bài đã chọn khi bạn bật thêm lựa chọn này. Người xem được biết đây là kết quả của một nhiệm vụ mô phỏng.")}
        </dl>
        <h3>Những gì vẫn riêng tư?</h3>
        <p>Nhà tuyển dụng không thấy CV chỉ dùng cho Career Matching, JD riêng mà bạn tải lên, hội thoại với AI, cảm nhận sau bài, lịch sử luyện tập hay giao dịch của bạn. Khi bạn làm thêm nhiệm vụ, sửa bài hoặc tải CV mới để phân tích, các nội dung đó không tự xuất hiện trong hồ sơ tuyển dụng.</p>
        <h3>Bạn bật một lần. Đối tác truy cập thế nào?</h3>
        <p>Bạn bật một lần cho nhóm nhà tuyển dụng đối tác, không cần xem danh sách hay duyệt từng doanh nghiệp. Quyền xem chỉ áp dụng cho mục đích tuyển dụng và phạm vi hồ sơ tuyển dụng mô tả trên trang này. Bạn có thể tắt bất cứ lúc nào.</p>
        <p>VAOVIEC. cấp cho đối tác quyền xem nhóm hồ sơ đã bật chia sẻ phù hợp với vị trí tuyển dụng. Đối tác chỉ tra cứu trong nhóm và thời hạn được cấp. Phí dịch vụ không mở quyền tra cứu toàn bộ tài khoản, lấy danh sách email hoặc xuất hồ sơ hàng loạt. Nếu VAOVIEC. muốn dùng hồ sơ cho mục đích mới hoặc chia sẻ thêm loại dữ liệu, bạn được hỏi lại trước khi thay đổi áp dụng.</p>
        <h3>Nhà tuyển dụng được dùng hồ sơ vào việc gì?</h3>
        <p>Đối tác được xem minh chứng và liên hệ về cơ hội tuyển dụng phù hợp qua thông tin bạn đã mở. Đối tác không được bán lại, đăng công khai, chuyển hồ sơ cho bên khác, dùng để quảng cáo hoặc sử dụng bài làm vào hoạt động kinh doanh. Đối tác không được tuyển hoặc loại ứng viên chỉ dựa vào điểm AI. VAOVIEC. không bán dữ liệu cá nhân.</p>
        <h3>Đổi phần chia sẻ, tắt hoặc xóa</h3>
        <dl class="lg-defs">
          ${def("Đổi một mục", "Trong Hồ sơ → Quyền riêng tư, bỏ chọn tệp CV, email, bài làm hoặc điểm AI rồi lưu. Các lượt xem sau chỉ hiển thị phạm vi mới.")}
          ${def("Tắt cho cả nhóm", "Tắt “Chia sẻ hồ sơ với nhà tuyển dụng đối tác”. VAOVIEC. dừng cấp quyền mới và đóng quyền xem hồ sơ trên nền tảng cho cả các đối tác từng có quyền. Bạn vẫn giữ tài khoản, bài luyện và kết quả riêng.")}
          ${def("Bản đối tác đã nhận", "Việc tắt công tắc không thể xóa từ xa bản sao nằm ngoài VAOVIEC. Bạn có thể yêu cầu VAOVIEC. xác định bên đã nhận, chuyển yêu cầu xóa và thông báo kết quả. Bạn không cần biết trước tên doanh nghiệp để gửi yêu cầu.")}
          ${def("Xóa khỏi VAOVIEC.", `Nếu muốn xóa cả tệp CV hoặc dữ liệu trích xuất đang lưu trong tài khoản, làm theo mục 3 <a href="#/dieu-khoan?muc=quyen" data-lg="quyen">Xem, sửa, xóa và rút quyền</a>. Bạn có thể xóa riêng tệp hoặc yêu cầu xóa tài khoản.`)}
        </dl>`)}
      ${sec("phi", "5", "Phí, hủy gói và hoàn tiền", `
        <p>Hiện VAOVIEC. miễn phí trong giai đoạn thử nghiệm. Nếu có gói trả phí hoặc hạn mức lượt dùng AI theo tuần, chúng tôi thông báo trước ít nhất 30 ngày trên trang Bảng giá, kèm giá, quyền lợi, hạn mức và cách huỷ.</p>
        <p>Nếu mua gói cá nhân, trước khi thanh toán bạn được xem tổng giá, quyền lợi, thời hạn truy cập, điều kiện gia hạn, cách hủy và thời hạn hoàn tiền của gói. Bạn có thể sửa lựa chọn trước khi xác nhận. Gói do doanh nghiệp tài trợ phải nêu rõ khoản nào người tham gia phải trả, nếu có.</p>
        <p>Nếu bị trừ tiền hai lần, chưa nhận quyền truy cập hoặc dịch vụ khác mô tả, hãy cung cấp mã đơn và thời điểm thanh toán để chúng tôi kiểm tra. Không cần gửi thông tin tài khoản thanh toán. Chúng tôi kiểm tra giao dịch, thông báo kết quả và áp dụng biện pháp phù hợp như kích hoạt lại, trả lượt hoặc hoàn tiền. Bạn giữ các quyền khiếu nại và yêu cầu bồi thường theo pháp luật.</p>
        <h3>Dữ liệu thanh toán</h3>
        <p>Khi gửi yêu cầu đối soát, chỉ cung cấp mã đơn, gói, số tiền, thời điểm và trạng thái giao dịch. Nếu cần gửi ảnh biên nhận, hãy che số dư và các giao dịch khác. Doanh nghiệp tài trợ chương trình không được dùng lịch sử giao dịch cá nhân của sinh viên để chọn hồ sơ. Điều kiện giá, kích hoạt, hủy và hoàn của từng gói phải xuất hiện trước bước người mua xác nhận.</p>`)}
      ${sec("an-toan", "6", "An toàn, khiếu nại và thay đổi điều khoản", `
        <p>Nếu nghi ngờ có người sử dụng trái phép tài khoản hoặc yêu cầu chuyển tiền để đổi lấy việc làm, hãy ghi lại tên chương trình và thời điểm xảy ra sự việc. VAOVIEC. có thể tạm hạn chế chức năng có rủi ro và thông báo lý do, phạm vi, cách yêu cầu xem xét khi pháp luật cho phép.</p>
        <p>Bạn có thể đề nghị VAOVIEC. hỗ trợ hoặc thương lượng, yêu cầu hòa giải, khiếu nại, tố cáo hoặc khởi kiện theo pháp luật Việt Nam. Bạn vẫn có quyền liên hệ cơ quan có thẩm quyền trong khi VAOVIEC. xử lý phản ánh.</p>
        <p>Phiên bản mới có ngày hiệu lực và tóm tắt thay đổi. Thay đổi ảnh hưởng trọng yếu được thông báo trước khi áp dụng; việc mở rộng xử lý dựa trên đồng ý phải xin đồng ý phù hợp, không lấy việc tiếp tục dùng web thay cho đồng ý riêng.</p>
        <h3>Báo cáo mạo danh và lừa đảo</h3>
        <p>Khi nhận được lời mời tự nhận là đối tác của VAOVIEC., hãy kiểm tra tên doanh nghiệp, vị trí và kênh liên hệ trước khi gửi hồ sơ. Đừng gửi mã OTP, mật khẩu, ảnh thẻ ngân hàng hoặc chuyển khoản theo yêu cầu “giữ chỗ”. Khi báo sự việc, hãy kèm đường dẫn, thời điểm và ảnh chụp đã che thông tin riêng.</p>`)}
      ${sec("lien-he", "7", "Liên hệ", `<p>Hỗ trợ người dùng và quyền riêng tư: <a href="mailto:${CONTACT}">${CONTACT}</a></p>`)}
      ${sec("nguon-anh", "8", "Nguồn ảnh", `<p>Ảnh minh họa nghề ở Workspace do các tác giả sau chia sẻ trên Unsplash. Người trong ảnh không liên quan tới VAOVIEC.</p>
        <ul class="lg-photos">${roles.filter(r => window.vvNghe?.[r.role_id]).map(r => { const p = vvNghe[r.role_id]; return `<li><span>${escape(r.role_name)}</span><a href="${escape(p.page)}" target="_blank" rel="noopener" aria-label="Ảnh nghề ${escape(r.role_name)} của @${escape(p.author)} trên Unsplash">@${escape(p.author)}</a></li>`; }).join("")}</ul>`)}
      </div>
    </div>`;

  const el = () => document.querySelector("#legal");
  function jump(id, smooth) {
    const t = el().querySelector(`#lg-${id}`);
    if (!t) return;
    t.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    t.focus({ preventScroll: true });
    el().querySelectorAll(".lg-toc a").forEach(a => a.toggleAttribute("aria-current", a.dataset.lg === id));
  }
  let bound = false;
  function render() {
    if (!el().firstChild) el().innerHTML = html();
    if (!bound) {
      bound = true;
      // Link mục lục không đổi route (tránh vẽ lại trang), chỉ cuộn tới mục.
      el().addEventListener("click", e => {
        const a = e.target.closest("a[data-lg]");
        if (!a) return;
        e.preventDefault();
        history.replaceState(null, "", `#/dieu-khoan?muc=${a.dataset.lg}`);
        jump(a.dataset.lg, true);
      });
    }
    const muc = new URLSearchParams(location.hash.split("?")[1] ?? "").get("muc");
    if (muc) requestAnimationFrame(() => jump(muc, false));
  }
  return { render };
})();
