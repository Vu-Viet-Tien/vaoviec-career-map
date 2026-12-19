---
name: vaoviec-skin
description: Làm giao diện riêng (skin) nền sáng, sát thực tế cho từng nghề trong trang mô phỏng VAOVIEC (vaoviec-career-map, dist/workspace/<nghề>.html). Dùng khi người dùng muốn "làm giao diện mới/đẹp/thực tế cho nghề X", "không dập khuôn như TA", hoặc làm tiếp các nghề chưa có giao diện.
---

# Làm giao diện riêng cho nghề trong VAOVIEC

Mỗi nghề có một nhiệm vụ mô phỏng 6 bước (Yêu cầu → Dữ liệu → Chọn nhận định → Viết → Kế hoạch & chỉ số → Bàn giao) chạy bằng `mission-engine.js`. Một **skin** vẽ lại toàn bộ giao diện theo đúng công cụ thật của nghề đó, nhưng vẫn dùng ô nhập của engine để chấm bài, lưu bài và tô lỗi đúng.

## Đường dẫn

- Repo: `D:\3. Dạy học\VAOVIEC\VÀO VIỆC\vaoviec-career-map` (nhánh master). Shell hay reset cwd, nên luôn dùng đường dẫn tuyệt đối.
- Nghề: `dist/workspace/<folder>.html` + `dist/workspace/<folder>-assets/case.js` (`const CASE`).
- Skin: `dist/workspace/skins/<tên>.js` + `<tên>.css`. Bộ khung chung là `skins/kit.js` + `kit.css` (`window.VVKit`).
- Công cụ của skill này: `scripts/dump.js`, `scripts/wire.py`, `scripts/vvtest.js`. Ví dụ mẫu: `examples/credit.js` / `credit.css` (thẩm định tín dụng) và `examples/flashsale.js`.

## Quy trình cho mỗi đợt (2–3 nghề)

1. **Tìm nghề chưa có skin**:
   ```bash
   cd "D:/3. Dạy học/VAOVIEC/VÀO VIỆC/vaoviec-career-map/dist/workspace" && grep -o "skin: *'[a-z]*'" -r --include=case.js .
   ```
   - Bỏ qua customer-service, accounts-payable và social-media: ba nghề này dùng desk mode riêng.
   - Bỏ qua talent-acquisition: trang riêng.
   - Bỏ qua content-marketing: định dạng cũ.
2. **Đọc dữ liệu nghề**:
   ```bash
   node "<skill>/scripts/dump.js" <folder> [...]
   ```
   Lệnh in ra brief, sources (bảng `head/rows`, `facts`, `quotes`), pillars, postChannels, planChannels, kpis, handoff và event.
3. **Chọn ẩn dụ giao diện thật của nghề.** Ví dụ đã làm:

   | Nghề | Skin | Giao diện |
   |---|---|---|
   | Kho | warehouse | |
   | PR | warroom | |
   | BI | datalab | |
   | Chứng từ XNK | docdesk | |
   | Điều phối vận tải | dispatch | |
   | Sự kiện | eventhub | |
   | Ngân hàng bán lẻ | branch | |
   | Ngân hàng đầu tư | dealroom | |
   | Kiểm toán | workpaper | |
   | Điều phối dự án | gantt | |
   | SEO | serp | |
   | Trade mkt | shelf | |
   | Ngân quỹ | ladder | |
   | Media | flowchart | |
   | AML | casefile | |
   | Copywriting | landing | |
   | Giao nhận | tracking | |
   | Tín dụng | credit | |
   | Sales | pipeline | CRM |
   | HRBP | people | |
   | Mua hàng | tender | |
   | Hoạch định nhu cầu | forecast | |
   | Phân tích cổ phiếu | research | |
   | Data analyst | notebook | |
   | Performance | adsmanager | |
   | Key account | deal | |
   | Kế toán tổng hợp | ledger | |
   | Thuế | einvoice | |
   | Vận hành sàn | flashsale | |

   - Dùng `grep -o "skin: *'[a-z]*'"` để biết danh sách hiện tại.
   - Có `insight.js/css` (nghiên cứu thị trường) và `health.js/css` (customer success) đã viết nhưng **chưa gắn**. Cần kiểm thử trước khi dùng.
   - Không trùng màu hoặc bố cục với skin đã có.
4. **Viết skin** (copy cấu trúc từ `examples/credit.js`), gồm 6 view: `brief, data, evp, post, plan, handoff`.
   - Đăng ký: `window.VVSkins = Object.assign(window.VVSkins ?? {}, { <tên>: { css: '/workspace/skins/<tên>.css', render: M => ... K.views(M, {...}) } })`.
   - Mỗi view **bắt buộc** dùng hàm kit để giữ data-bind:
     - `K.steps` cho thanh bước, `K.next` cho nút sang bước.
     - `K.srcBtn` cho nút nguồn, `K.current` lấy nguồn đang mở, `K.srcBody` hiện bảng, facts hoặc quotes.
     - `M.errorBox('data'|'evp'|'post'|'plan')` ở đầu view.
     - Chọn nhận định: `K.pillars(M, cls, CASE.pillars.map((p,i)=>K.pick(M,p,i,cls,(p,i,on)=>inner)).join(''))`.
     - Viết: `const P=K.post(M)`, rồi `K.form(cls, P.channel()+P.title()+P.quote()+P.tools()+P.body(12)+P.len()+P.table())`, cạnh đó `P.preview()` và `P.pct`.
     - Kế hoạch: `K.plan(cls, fieldset hành động dùng K.planOpt(M,'plan-channel',c,cls,inner), fieldset chỉ số dùng K.planOpt(M,'plan-kpi',...) + K.target(M))`. Hai fieldset phải là anh em, theo đúng thứ tự đó.
     - Bàn giao: `K.missing(M) + K.handoff(cls, ... K.eventMsg/K.event ... K.rec(M,label) + K.submit(M,label,btnCls))`, cạnh đó `K.summary(M)` trả về `{picks, post, channels, kpis}`.
     - Brief: thêm `M.handoffExtras()` bên dưới.
     - Biến có sẵn trên M: `CASE, UI, s, esc, PICK, MAX_CH, KPI_N, readCount(), chosen()`.
   - Phần "wow" là **biểu đồ hoặc hình ảnh hoá dữ liệu thật trong case** ở view Dữ liệu: parse `src.head/rows/facts` bằng regex. Luôn có fallback `K.srcBody` khi parse không khớp. Mỗi hàm parse trả `''` nếu không khớp.
5. **Viết CSS**:
   - Mọi selector có tiền tố `.sk-<tên>`; class riêng có tiền tố 2 chữ.
   - Container của engine cần 2 class để thắng mission.css, ví dụ `.xx-plan.eb-plan{display:grid}`, `.xx-ins.eb-pillars{display:grid}`, `.xx-mail.eb-form{display:grid}`, `.xx-final.eb-handoff{display:grid}`.
   - Option của plan dùng `display:flex!important` (hoặc `grid!important`).
   - `legend{float:left;width:100%}`.
   - Card có `min-width:0;min-inline-size:0`. `#app{max-width:1320px;margin:0 auto}`.
   - Breakpoint 900px (gộp 1 cột, bỏ sticky) và 560px (thu padding, `.kt-line/.kt-to{flex-wrap:wrap}`).
   - Focus-visible rõ cho mọi nút.
6. **Gắn skin** (thêm `skin:` vào case.js và thẻ script kit + skin vào html):
   ```bash
   python "<skill>/scripts/wire.py" <folder>:<skin> ...
   ```
   Sau đó chạy `node --check` cho từng file skin.
7. **Kiểm thử trong browser pane**:
   - Dev server: `.claude/launch.json` tên `vaoviec-dev`, cổng 8000. Dùng `preview_start {name:"vaoviec-dev"}` nếu chưa chạy.
   - Mỗi nghề:
     1. `navigate http://localhost:8000/workspace/<folder>`.
     2. Reset bằng javascript_tool: `localStorage.setItem(CASE.ui.storageKey, JSON.stringify({introSeen:true, mode:'guided', tab:'brief', attemptId:'tx', read:{brief:true}})); setTimeout(()=>location.reload(),10); 1`.
     3. Chờ 2 giây.
     4. Chạy nội dung `scripts/vvtest.js` trong javascript_tool.
   - Kết quả đạt có dạng: `[["skin","sk-<tên>",1],["dataErr",true,5|6,"data"],["evp","evp"],["evpErr",1],["post","post"],["postErr",3],["plan","plan"],["planErr",2],["handoff","handoff",true,true|false],["state",3,"<kênh>",2,2]]`. Phần tử cuối của handoff là false khi nghề không có sự kiện.
   - Sau đó click tab data và từng nguồn có biểu đồ (`#app [data-do="src"][data-id="..."]`), plan và handoff, rồi chụp màn hình (scale 0.45) để soát chữ chồng nhau, cột đảo thứ tự hoặc tràn.
8. **Commit, push, deploy** (repo tự deploy sau mỗi đợt):
   ```bash
   cd "D:/3. Dạy học/VAOVIEC/VÀO VIỆC/vaoviec-career-map" && git add -A dist/workspace && git commit -q -m "Giao diện riêng nền sáng: ...

   Co-Authored-By: <theo attribution hiện hành>" && git push -q && npx vercel deploy --prod --yes
   ```
   - Nếu lệnh Bash bị chặn với lời nhắn "Repeat the identical Bash call once now", gửi lại y nguyên lệnh đó.
   - Web: https://vaoviec-career-map.vercel.app

## Quy tắc nội dung (bắt buộc)

- **Nền SÁNG** nhưng đẹp: người dùng không muốn giao diện tối.
- Mỗi nghề một bảng màu và bố cục khác nhau, sát công cụ thật của nghề, không dập khuôn.
- **Không lộ đáp án**:
  - Biểu đồ chỉ gom và so số liệu cạnh nhau.
  - Không gắn nhãn đúng/sai, "lỗi", "nên làm gì" thay học viên.
  - Nhãn trung tính như "Cần kiểm tra" hay "Có ghi chú" thì được.
- Không thêm số liệu, nguồn, giá hay chỉ số thị trường bịa. Chỉ dùng số có trong case.
- Không dùng tên hoặc nhận diện thương hiệu thật cho app giả (ví dụ tránh đúng màu cam đặc trưng của sàn TMĐT thật). Công ty trong case là NOVA giả lập.
- Phần tài chính hoặc đầu tư ghi rõ là mô phỏng, không phải khuyến nghị đầu tư.
- Luôn `M.esc()` mọi chữ từ case hoặc người dùng.
- Không dùng font Georgia vì lỗi dấu tiếng Việt; dùng "Times New Roman" cho serif.
- Bàn phím dùng được, có focus rõ, responsive 360px, `aria-hidden` cho hình trang trí.
- Không đổi thuật toán chấm hoặc matching. Không commit .env. Báo cáo cho người dùng bằng tiếng Việt.

## Lỗi hay gặp

- Dùng `flex-direction:column-reverse` để đặt hàng tiêu đề sẽ làm đảo thứ tự dòng. Hãy đặt hàng tiêu đề trước trong HTML.
- Hai class trùng tên giữa ô số liệu và cột phải (`.xx-side` sticky): đặt tên khác nhau.
- Nhãn SVG chồng nhau: xen kẽ vị trí y hoặc tăng chiều cao viewBox.
- Bảng có hàng "Tổng" hoặc ô rỗng: lọc trước khi tính max.
- Số tiền dạng "1.290.000đ" thì bỏ dấu chấm; "1,8" thì đổi phẩy thành chấm; "2 tỷ"/"300 triệu" thì quy đổi đơn vị.
