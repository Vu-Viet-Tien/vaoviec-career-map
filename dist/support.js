// Phase 6–7 (12/12/2026): các trang hỗ trợ, vẽ vào <main id="support">.
// · #/bang-gia        bảng giá và hạn mức AI theo tuần (sau cờ FEATURE_PRICING, mặc định tắt: chỉ hiện thông báo đang miễn phí)
// · #/mentor          gửi yêu cầu kết nối mentor (cần đăng nhập; email tài khoản chỉ lưu ở server cho đội VAOVIEC. liên hệ)
// · #/gop-y           góp ý sản phẩm (không cần đăng nhập); #/gop-y/hop-thu: hộp thư cho admin (server kiểm ADMIN_EMAILS)
const supportPage = (() => {
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const el = () => document.querySelector("#support");
  const IND = { HR: "Nhân sự", MKT: "Marketing", FIN: "Tài chính", OPS: "Kinh doanh & Vận hành", SC: "Chuỗi cung ứng", DATA: "Dữ liệu" };
  const FORMATS = { "tro-chuyen": "Trò chuyện 30 phút về nghề", "gop-y-cv": "Góp ý CV", "gop-y-bai": "Góp ý một bài mô phỏng" };
  const FB = { loi: "Báo lỗi", "de-xuat": "Đề xuất tính năng", "noi-dung": "Nội dung chưa đúng", khac: "Khác" };
  const PII = /[^\s@]+@[^\s@]+\.[a-z]{2,}|(?:\+?84|0)(?:[ .-]?\d){8,10}\b/i;
  const ui = { busy: false, msg: "", sent: "", inbox: null, inboxErr: "", from: "" };
  const signedIn = () => { try { return !!(typeof readAccount === "function" && readAccount()?.id); } catch { return false; } };
  const money = n => n == null ? "Liên hệ" : n === 0 ? "0đ" : n.toLocaleString("vi-VN") + "đ";
  async function api(query, body) {
    const res = await fetch("/api/community" + (query ? "?" + query : ""), body
      ? { method: "POST", credentials: "same-origin", headers: { "x-vaoviec": "1", "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify(body) }
      : { credentials: "same-origin", cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { const e = new Error(data.error || "Không kết nối được. Thử lại sau nhé."); e.status = res.status; throw e; }
    return data;
  }
  // Nhớ trang trước khi vào Góp ý để điền sẵn ô "Trang liên quan". Đăng ký khi nạp file (trước router trong app.js) để chạy trước khi vẽ.
  addEventListener("hashchange", e => { if (location.hash.startsWith("#/gop-y")) { const u = new URL(e.oldURL); if (!u.hash.startsWith("#/gop-y")) ui.from = u.hash.slice(0, 120); } });
  const note = () => ui.msg ? `<p class="ap-error" role="alert">${esc(ui.msg)}</p>` : "";

  // ---------- Bảng giá ----------
  // Lượt AI tuần này: đếm trên trình duyệt từ hoạt động đã có (bài chấm AI, bài ngắn, hội thoại). Chỉ để hiển thị.
  function aiThisWeek() {
    const d = new Date(), mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)).getTime();
    const evs = window.vvProgress?.events?.() ?? [];
    return evs.filter(e => e.at >= mon && ["mission", "drill", "chat"].includes(e.type)).length;
  }
  function pricingView() {
    if (!window.vvFlag?.("FEATURE_PRICING")) return `<div class="hub-hero"><p class="cm-eyebrow">BẢNG GIÁ</p><h1>VAOVIEC. đang miễn phí</h1><p class="hub-lead">Trong giai đoạn thử nghiệm, mọi mô phỏng, test năng lực, hướng dẫn và công cụ CV đều miễn phí. Chúng tôi sẽ thông báo trước ít nhất 30 ngày nếu có gói trả phí, kèm quyền lợi, giá và cách huỷ.</p></div>
      <div class="ap-actions"><a class="hub-btn" href="#/workspace">Bắt đầu một mô phỏng</a><a class="vv-btn vv-btn-ghost" href="#/dieu-khoan?muc=phi">Chính sách phí và hoàn tiền</a></div>`;
    const P = typeof PRICING !== "undefined" ? PRICING : { plans: [], earn: [] }, used = aiThisWeek(), free = P.plans.find(p => p.id === "free");
    return `<div class="hub-hero"><p class="cm-eyebrow">BẢNG GIÁ${P.draft ? " · BẢN NHÁP" : ""}</p><h1>Chọn gói phù hợp</h1><p class="hub-lead">Gói Miễn phí đủ để thử nghề và luyện vòng tuyển dụng. Nâng cấp khi bạn cần luyện với AI nhiều hơn.</p></div>
      ${free?.aiPerWeek ? `<section class="hub-section sp-quota" aria-label="Hạn mức tuần này"><div><strong>${Math.min(used, free.aiPerWeek)}/${free.aiPerWeek}</strong> lượt AI đã dùng tuần này</div><div class="gd-bar"><i style="width:${Math.min(100, Math.round(used / free.aiPerWeek * 100))}%"></i></div><p class="ap-hint">Đếm trên trình duyệt này, làm mới vào thứ Hai.</p></section>` : ""}
      <ul class="sp-plans">${P.plans.map(p => `<li class="${p.highlight ? "hl" : ""}"><h2>${esc(p.name)}</h2><p class="sp-price"><strong>${money(p.price)}</strong>${p.period ? ` / ${esc(p.period)}` : ""}</p><ul>${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        ${p.id === "free" ? '<a class="vv-btn vv-btn-ghost" href="#/workspace">Đang dùng</a>' : p.price == null ? '<a class="vv-btn vv-btn-ghost" href="#/gop-y?loai=khac&chu-de=goi-nhom">Liên hệ</a>' : `<button type="button" class="hub-btn" data-sp="buy" data-id="${esc(p.id)}">Nâng cấp</button>`}</li>`).join("")}</ul>
      <section class="hub-section"><h2>Kiếm thêm lượt AI</h2><ul class="sp-earn">${P.earn.map(([t, n]) => `<li><span>${esc(t)}</span><strong>+${n}</strong></li>`).join("")}</ul></section>
      <p class="ap-hint">Trước khi thanh toán bạn sẽ thấy tổng giá, thời hạn, cách huỷ và hoàn tiền. Xem <a href="#/dieu-khoan?muc=phi">chính sách phí</a>.</p>`;
  }

  // ---------- Mentor ----------
  function mentorView() {
    const list = typeof roles !== "undefined" ? [...roles].sort((a, b) => a.role_name.localeCompare(b.role_name)) : [];
    if (ui.sent === "mentor") return `<div class="hub-hero"><p class="cm-eyebrow">MENTOR</p><h1>Đã gửi yêu cầu</h1><p class="hub-lead">Đội VAOVIEC. sẽ đọc yêu cầu và liên hệ qua email tài khoản của bạn khi tìm được người phù hợp, thường trong 5–7 ngày làm việc. Trong lúc chờ, hãy chuẩn bị bài mô phỏng hoặc CV bạn muốn được góp ý.</p></div><div class="ap-actions"><a class="hub-btn" href="#/workspace">Về Workspace</a><button type="button" class="hub-link" data-sp="again">Gửi yêu cầu khác</button></div>`;
    return `<div class="hub-hero"><p class="cm-eyebrow">MENTOR</p><h1>Kết nối với người đang làm nghề</h1><p class="hub-lead">Gửi một câu hỏi cụ thể, chúng tôi tìm người đang làm nghề đó để trò chuyện 30 phút hoặc góp ý CV, bài mô phỏng của bạn. Miễn phí trong giai đoạn thử nghiệm, số suất có hạn.</p></div>
      ${signedIn() ? `<form class="ap-form sp-form" data-sp-form="mentor" novalidate>
        <div class="ap-grid"><label>Lĩnh vực<select name="field"><option value="">Chưa chắc</option>${Object.entries(IND).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></label>
        <label>Nghề quan tâm<select name="role"><option value="">Chưa chọn</option>${list.map(r => `<option value="${esc(r.role_slug)}">${esc(r.role_name)}</option>`).join("")}</select></label></div>
        <fieldset class="sp-formats"><legend>Bạn muốn</legend>${Object.entries(FORMATS).map(([k, v], i) => `<label class="rp-opt"><input type="radio" name="format" value="${k}"${i ? "" : " checked"}><span>${esc(v)}</span></label>`).join("")}</fieldset>
        <label>Điều bạn muốn hỏi <small>(20–800 ký tự, càng cụ thể càng dễ tìm người phù hợp)</small><textarea name="goal" rows="5" maxlength="800" required placeholder="Ví dụ: Mình học Kinh tế năm 3, đã làm mô phỏng Data Analyst được 3/4 tiêu chí. Mình muốn biết thực tập sinh DA ở công ty TMĐT làm gì trong tháng đầu và nên học SQL tới mức nào."></textarea></label>
        <p class="ap-hint">Mentor liên hệ qua email tài khoản. Đừng ghi số điện thoại hay thông tin riêng trong nội dung; phần này sẽ được tự động che.</p>${note()}
        <div class="ap-actions"><button class="hub-btn" ${ui.busy ? "disabled" : ""}>${ui.busy ? "Đang gửi…" : "Gửi yêu cầu"}</button></div></form>`
      : `<div class="vv-empty hub-empty"><strong>Đăng nhập để gửi yêu cầu.</strong><span>Mentor liên hệ qua email tài khoản, nên cần đăng nhập trước.</span><button type="button" class="hub-btn" data-sp="login">Đăng nhập</button></div>`}
      <section class="hub-section"><h2>Trong lúc chờ</h2><ul class="sp-earn"><li><span>Đặt câu hỏi cho cộng đồng</span><a href="#/cong-dong/viet">Viết bài hỏi đáp</a></li><li><span>Chấm CV theo nghề</span><a href="#/huong-dan/cham-cv">Mở công cụ</a></li><li><span>Luyện phỏng vấn với AI</span><a href="#/luyen-tap?tab=phongvan">Bắt đầu</a></li></ul></section>`;
  }

  // ---------- Góp ý ----------
  function feedbackView() {
    const q = new URLSearchParams(location.hash.split("?")[1] ?? ""), pre = FB[q.get("loai")] ? q.get("loai") : "de-xuat";
    if (ui.sent === "feedback") return `<div class="hub-hero"><p class="cm-eyebrow">GÓP Ý</p><h1>Cảm ơn bạn!</h1><p class="hub-lead">Góp ý đã đến đội VAOVIEC. Chúng tôi đọc mọi góp ý; với lỗi, chúng tôi ưu tiên những lỗi làm mất bài hoặc không nộp được.</p></div><div class="ap-actions"><button type="button" class="hub-btn" data-sp="again">Gửi góp ý khác</button><a class="vv-btn vv-btn-ghost" href="/">Về trang chủ</a></div>`;
    return `<div class="hub-hero"><p class="cm-eyebrow">GÓP Ý</p><h1>Góp ý cho VAOVIEC.</h1><p class="hub-lead">Gặp lỗi, thấy nội dung chưa đúng hay muốn có tính năng mới? Viết vài dòng, không cần đăng nhập.</p></div>
      <form class="ap-form sp-form" data-sp-form="feedback" novalidate>
        <div class="vv-seg" role="radiogroup" aria-label="Loại góp ý">${Object.entries(FB).map(([k, v]) => `<label class="sp-seg"><input type="radio" name="cat" value="${k}"${k === pre ? " checked" : ""}><span>${esc(v)}</span></label>`).join("")}</div>
        <label>Nội dung <small>(10–1000 ký tự)</small><textarea name="text" rows="6" maxlength="1000" required placeholder="Với lỗi: bạn đang ở trang nào, đã bấm gì, mong đợi gì và thấy gì."></textarea></label>
        <label>Trang liên quan <small>(không bắt buộc)</small><input name="page" maxlength="120" value="${esc(ui.from)}" placeholder="#/workspace"></label>
        <p class="ap-hint">Email và số điện thoại trong nội dung sẽ được tự động che. Muốn được phản hồi, hãy đăng nhập và nhắn qua trang Facebook của VAOVIEC.</p>${note()}
        <div class="ap-actions"><button class="hub-btn" ${ui.busy ? "disabled" : ""}>${ui.busy ? "Đang gửi…" : "Gửi góp ý"}</button></div></form>`;
  }
  function inboxView() {
    if (!ui.inbox && !ui.inboxErr) { api("inbox=1").then(d => { ui.inbox = d; paint(); }, e => { ui.inboxErr = e.message; paint(); }); return '<p class="ap-hint">Đang tải hộp thư…</p>'; }
    if (ui.inboxErr) return `<div class="vv-empty hub-empty"><strong>${esc(ui.inboxErr)}</strong></div>`;
    const day = t => new Date(t).toLocaleString("vi-VN");
    return `<div class="hub-hero"><p class="cm-eyebrow">QUẢN TRỊ</p><h1>Hộp thư</h1></div>
      <section class="hub-section"><h2>Yêu cầu mentor (${ui.inbox.mentor.length})</h2>${ui.inbox.mentor.length ? `<ul class="sp-inbox">${ui.inbox.mentor.map(m => `<li><p><strong>${esc(m.name)}</strong> · ${esc(m.email)} · ${esc(FORMATS[m.format] ?? m.format)} · ${esc(IND[m.field] ?? "")} ${esc(m.role)} · ${day(m.at)}</p><p>${esc(m.goal)}</p></li>`).join("")}</ul>` : "<p>Chưa có yêu cầu.</p>"}</section>
      <section class="hub-section"><h2>Góp ý sản phẩm (${ui.inbox.feedback.length})</h2>${ui.inbox.feedback.length ? `<ul class="sp-inbox">${ui.inbox.feedback.map(f => `<li><p><span class="hub-pill">${esc(FB[f.cat] ?? f.cat)}</span> ${esc(f.page)} · ${f.signedIn ? "đã đăng nhập" : "khách"} · ${day(f.at)}</p><p>${esc(f.text)}</p></li>`).join("")}</ul>` : "<p>Chưa có góp ý.</p>"}</section>`;
  }

  // ---------- Điều phối ----------
  function paint() {
    const parts = location.hash.split("?")[0].split("/"), page = parts[1], sub = parts[2];
    const html = page === "bang-gia" ? pricingView() : page === "mentor" ? mentorView() : sub === "hop-thu" ? inboxView() : feedbackView();
    el().innerHTML = `<div class="sp-page">${html}</div>`;
    // Giữ nội dung đã nhập khi vẽ lại (đang gửi, gửi lỗi).
    const f = el().querySelector(`[data-sp-form="${ui.draft?.kind}"]`);
    if (f && !ui.sent) for (const [k, v] of Object.entries(ui.draft.d)) { const x = f.elements[k]; if (!x) continue; if (x instanceof RadioNodeList) { for (const r of x) r.checked = r.value === v; } else x.value = v; }
    document.title = `${page === "bang-gia" ? "Bảng giá" : page === "mentor" ? "Kết nối mentor" : sub === "hop-thu" ? "Hộp thư" : "Góp ý"} · VAOVIEC.`;
  }
  let bound = false, last = "";
  function render() {
    const key = location.hash.split("?")[0];
    if (key !== last) { Object.assign(ui, { msg: "", sent: "", inbox: null, inboxErr: "", draft: null }); last = key; }
    if (!bound) {
      bound = true;
      const root = el();
      root.addEventListener("click", e => {
        const b = e.target.closest("[data-sp]");
        if (!b) return;
        if (b.dataset.sp === "login") document.querySelector('[data-account="login"]')?.click();
        if (b.dataset.sp === "again") { ui.sent = ""; ui.msg = ""; paint(); }
        // TODO thanh toán: nối cổng thanh toán (lib/payments.js) khi chủ dự án chốt nhà cung cấp.
        if (b.dataset.sp === "buy") window.vvToast?.("Thanh toán chưa mở. Bạn vẫn dùng được mọi tính năng miễn phí.", "info", 4200);
      });
      root.addEventListener("submit", async e => {
        const f = e.target.closest("[data-sp-form]");
        if (!f) return;
        e.preventDefault();
        if (ui.busy) return;
        const kind = f.dataset.spForm, d = Object.fromEntries(new FormData(f));
        ui.draft = { kind, d };
        const text = (kind === "mentor" ? d.goal : d.text ?? "").trim(), min = kind === "mentor" ? 20 : 10;
        if (text.length < min) { ui.msg = `Nội dung cần ít nhất ${min} ký tự.`; paint(); el().querySelector("textarea")?.focus(); return; }
        if (PII.test(text) && !(await window.vvConfirm?.({ title: "Nội dung có email hoặc số điện thoại", message: "Phần này sẽ được tự động che khi gửi. Vẫn gửi?", confirm: "Gửi" }) ?? true)) return;
        ui.busy = true; ui.msg = ""; paint();
        try {
          await api("", kind === "mentor" ? { action: "mentor", field: d.field, role: d.role, format: d.format, goal: text } : { action: "feedback", cat: d.cat, text, page: d.page });
          ui.sent = kind; ui.draft = null;
        } catch (err) { ui.msg = err.status === 429 ? "Bạn gửi hơi nhiều, thử lại sau ít phút nhé." : err.message; }
        ui.busy = false; paint(); scrollTo({ top: 0 });
      });
    }
    paint();
  }
  return { render };
})();
