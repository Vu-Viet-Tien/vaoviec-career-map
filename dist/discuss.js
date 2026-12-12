// Góc chia sẻ (đề xuất của Hà Uyên, 07/12): cảm nhận về nghề, góp ý cho case, kinh nghiệm thực tế.
// Dùng ở cuối trang mỗi nhiệm vụ (tự gắn vào #discuss) và trong chi tiết nghề trên Career Map: vvDiscuss.mount(el, "MISSION_005").
// "Góp ý cho case" dễ lộ đáp án nên chỉ hiện với người đã nộp bài nhiệm vụ đó trên trình duyệt này.
(() => {
  const KINDS = { nghe: "Cảm nhận về nghề", "thuc-te": "Kinh nghiệm thực tế", case: "Góp ý cho case" };
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const submitted = thread => { const k = `vaoviec-workspace-mission-${thread.slice(-3)}-v1`, s = read(k); return !!(s?.submission || s?.history?.length || read(k + "-portfolio")?.length); };
  const signedIn = () => !!read("vaoviec-account")?.id;
  async function call(body, thread) {
    const res = await fetch("/api/comments" + (body ? "" : "?thread=" + thread), body ? { method: "POST", credentials: "same-origin", headers: { "x-vaoviec": "1", "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify(body) } : { credentials: "same-origin", cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Không kết nối được. Thử lại sau nhé.");
    return data;
  }

  function mount(el, thread, limit = 5) {
    const st = { items: null, posts: [], error: "", msg: "", busy: false, all: false, draft: { kind: "nghe", text: "", anonymous: false } };
    const spoilerOk = submitted(thread);
    const paint = () => {
      const visible = (st.items ?? []).filter(c => c.kind !== "case" || spoilerOk || c.mine);
      const hiddenCase = (st.items?.length ?? 0) - visible.length;
      const list = st.all ? visible : visible.slice(0, limit);
      el.innerHTML = `<h3 class="dc-title">Góc chia sẻ${visible.length ? ` <small>${visible.length}</small>` : ""}</h3>
        <p class="dc-lead">Cảm nhận và kinh nghiệm của người đã thử hoặc đang làm nghề này. Đây là ý kiến cá nhân, không phải tư vấn của VAOVIEC.</p>
        ${st.error ? `<p class="dc-error" role="alert">${esc(st.error)} <button type="button" class="dc-link" data-dc="reload">Tải lại</button></p>`
          : !st.items ? '<p class="dc-lead">Đang tải…</p>'
          : list.length ? `<ul class="dc-list">${list.map(c => `<li><p class="dc-meta"><strong>${esc(c.name || "Một bạn ẩn danh")}</strong>${c.done ? '<span class="dc-tag ok">Đã làm mô phỏng</span>' : ""}<span class="dc-tag">${KINDS[c.kind] ?? ""}</span><time>${new Date(c.at).toLocaleDateString("vi-VN")}</time></p><p class="dc-text">${esc(c.text)}</p>${c.mine ? `<button type="button" class="dc-link" data-dc="delete" data-id="${esc(c.id)}">Xoá</button>` : signedIn() ? `<button type="button" class="dc-link" data-dc="report" data-id="${esc(c.id)}">Báo cáo</button>` : ""}</li>`).join("")}</ul>${visible.length > list.length ? `<button type="button" class="dc-link" data-dc="all">Xem cả ${visible.length} chia sẻ</button>` : ""}`
          : '<p class="dc-lead">Chưa có chia sẻ nào. Bạn có thể là người đầu tiên.</p>'}
        ${st.posts.length ? `<div class="dc-cd"><h4 class="dc-cd-title">Bài cộng đồng về nghề này</h4><ul>${st.posts.slice(0, 3).map(p => `<li><a href="/#/cong-dong/bai/${encodeURIComponent(p.id)}">${esc(p.title)}</a><small>${p.score ? `${Number(p.score.pass) || 0}/4 tiêu chí · ` : ""}♥ ${Number(p.likes) || 0} · 💬 ${Number(p.comments) || 0}</small></li>`).join("")}</ul><a class="dc-link" href="/#/cong-dong?m=${esc(thread)}">Xem tất cả ở Cộng đồng</a></div>` : ""}
        ${hiddenCase ? `<p class="dc-lead">${hiddenCase} góp ý về case sẽ hiện sau khi bạn nộp bài, để không lộ đáp án.</p>` : ""}
        ${signedIn() ? `<form class="dc-form">
          <label>Bạn muốn chia sẻ<select name="kind">${Object.entries(KINDS).map(([k, l]) => `<option value="${k}"${st.draft.kind === k ? " selected" : ""}>${l}</option>`).join("")}</select></label>
          <label>Nội dung<textarea name="text" rows="3" maxlength="600" placeholder="Ví dụ: ngoài đời phần này thường mất cả buổi vì phải chờ số từ phòng khác…">${esc(st.draft.text)}</textarea></label>
          <label class="dc-check"><input type="checkbox" name="anonymous"${st.draft.anonymous ? " checked" : ""}>Ẩn tên của tôi</label>
          ${st.msg ? `<p class="dc-error" role="alert">${esc(st.msg)}</p>` : ""}
          <p class="dc-foot"><button class="dc-send" ${st.busy ? "disabled" : ""}>${st.busy ? "Đang gửi…" : "Đăng chia sẻ"}</button><small>Hiện công khai. Đừng để lộ đáp án hoặc thông tin nội bộ công ty.</small></p>
        </form>` : '<p class="dc-foot"><button type="button" class="dc-send" data-account="login">Đăng nhập để chia sẻ</button></p>'}`;
    };
    const load = async () => {
      st.error = "";
      // Phase 1: kèm bài Cộng đồng cùng nhiệm vụ (lỗi ở đây không chặn Góc chia sẻ).
      const posts = fetch("/api/community?feed=1&mission=" + encodeURIComponent(thread), { credentials: "same-origin", cache: "no-store" }).then(r => r.ok ? r.json() : { items: [] }).then(d => d.items ?? []).catch(() => []);
      try { st.items = (await call(null, thread)).items; } catch (e) { st.error = e.message; }
      st.posts = await posts;
      if (el.isConnected) paint();
    };
    el.addEventListener("input", e => { const f = e.target; if (f.name in st.draft) st.draft[f.name] = f.type === "checkbox" ? f.checked : f.value; });
    el.addEventListener("submit", async e => {
      e.preventDefault(); e.stopPropagation();
      if (st.busy) return;
      st.busy = true; st.msg = ""; paint();
      try {
        const { item } = await call({ action: "add", thread, ...st.draft });
        st.items = [item, ...(st.items ?? [])]; st.draft.text = "";
        window.vvToast?.("Đã đăng chia sẻ. Cảm ơn bạn!", "success");
      } catch (err) { st.msg = err.message; }
      st.busy = false; paint();
    });
    el.addEventListener("click", async e => {
      const b = e.target.closest("[data-dc]");
      if (!b) return;
      const { dc, id } = b.dataset;
      if (dc === "reload") return load();
      if (dc === "all") { st.all = true; return paint(); }
      if (dc === "delete" && !(await window.vvConfirm?.({ title: "Xoá chia sẻ này?", message: "Không khôi phục lại được.", confirmLabel: "Xoá", tone: "danger" }))) return;
      try {
        const r = await call({ action: dc, thread, id });
        if (dc === "delete" || r.hidden) st.items = st.items.filter(c => c.id !== id);
        window.vvToast?.(dc === "delete" ? "Đã xoá." : "Đã ghi nhận báo cáo. Nhóm sẽ xem lại.", "success");
      } catch (err) { window.vvToast?.(err.message, "error"); }
      paint();
    });
    const onAccount = () => { if (!el.isConnected) return removeEventListener("vaoviec:account", onAccount); load(); };
    addEventListener("vaoviec:account", onAccount);
    paint(); load();
  }
  window.vvDiscuss = { mount };

  const auto = () => { const el = document.querySelector("#discuss"), id = typeof CASE !== "undefined" ? CASE.id ?? "MISSION_001" : null; if (el && /^MISSION_\d{3}$/.test(id ?? "")) mount(el, id); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto); else auto();
})();
