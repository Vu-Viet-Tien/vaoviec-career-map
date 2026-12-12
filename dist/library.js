// Thư viện bài làm của tôi (Phase 2, 12/12/2026): #/workspace?tab=thu-vien
// Gom mọi phiên bản đã nộp và đã chấm của 12 mô phỏng (đọc từ dữ liệu sẵn có qua playableMissions / missionInfo),
// lọc theo lĩnh vực, mức đạt và từ khoá; mở xem nội dung từng bản (hubX.sections). Không tạo khoá lưu mới.
window.vvLibrary = (() => {
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const ui = { field: "", level: "", q: "" };
  const date = t => t ? new Date(t).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" }) : "";
  const fieldName = id => (typeof INDUSTRY_TONES !== "undefined" && INDUSTRY_TONES[id]?.label) || id;
  function entries() {
    const out = [];
    for (const x of typeof playableMissions === "function" ? playableMissions() : []) {
      const vs = [...(x.info.past ?? []), ...(x.info.versions ?? [])].filter(v => v.score && v.sub);
      vs.forEach((v, i) => out.push({ x, v, n: v.version ?? i + 1, at: v.at ?? v.sub?.submittedAt ?? 0 }));
    }
    return out.sort((a, b) => b.at - a.at);
  }
  const active = () => location.hash.startsWith("#/workspace") && new URLSearchParams(location.hash.split("?")[1] ?? "").get("tab") === "thu-vien";
  function paint(focusSel) {
    const hub = document.querySelector("#hub"), all = entries();
    const fields = [...new Set(all.map(e => e.x.role.industry_id))];
    const q = ui.q.trim().toLowerCase();
    const list = all.filter(e => (!ui.field || e.x.role.industry_id === ui.field)
      && (!ui.level || (ui.level === "dat" ? e.v.score.pass >= 3 : e.v.score.pass < 3))
      && (!q || `${e.x.role.role_name} ${e.x.mission.caseName} ${e.x.mission.company}`.toLowerCase().includes(q)));
    const sections = v => (window.hubX?.sections?.(v.sub) ?? []).map(([h, t]) => `<h4>${esc(h)}</h4><p>${esc(t).replace(/\n/g, "<br>")}</p>`).join("") || "<p>Bản này không có nội dung xem lại được.</p>";
    hub.innerHTML = `<div class="hub-hero"><p class="hub-eyebrow">Workspace</p><h1>Thư viện bài làm của tôi</h1><p class="hub-lead">Mọi phiên bản bạn đã nộp và được chấm, xếp mới nhất trước. Dùng để so sánh, ôn lại trước phỏng vấn hoặc chọn bài đưa vào hồ sơ.</p>
        <p><a class="hub-link" href="#/workspace">← Về Bàn làm việc</a></p></div>
      <form class="lib-filters" role="search" onsubmit="return false"><label>Tìm<input id="lib-q" type="search" value="${esc(ui.q)}" placeholder="Tên nghề, case, công ty"></label>
        <label>Lĩnh vực<select id="lib-field"><option value="">Tất cả</option>${fields.map(f => `<option value="${esc(f)}"${f === ui.field ? " selected" : ""}>${esc(fieldName(f))}</option>`).join("")}</select></label>
        <label>Kết quả<select id="lib-level"><option value="">Tất cả</option><option value="dat"${ui.level === "dat" ? " selected" : ""}>Từ 3/4 tiêu chí</option><option value="chua"${ui.level === "chua" ? " selected" : ""}>Dưới 3/4</option></select></label></form>
      <p class="lib-count" aria-live="polite">${list.length} bản${list.length !== all.length ? ` / ${all.length}` : ""}</p>
      ${!all.length ? `<div class="vv-empty hub-empty"><strong>Chưa có bài nào được chấm.</strong><span>Nộp một mô phỏng để bắt đầu thư viện của bạn.</span><a class="hub-btn" href="#/workspace">Chọn mô phỏng</a></div>`
        : !list.length ? '<div class="vv-empty hub-empty"><strong>Không có bản nào khớp bộ lọc.</strong><button type="button" class="hub-link" data-lib="reset">Xoá bộ lọc</button></div>'
        : `<ol class="lib-list">${list.map(({ x, v, n, at }) => `<li class="lib-item"><div class="lib-head"><div><h2><a href="${esc(workspacePath(x.mission, x.role))}#result">${esc(x.role.role_name)}</a></h2><p>${esc(x.mission.caseName)} · bản ${esc(n)} · ${date(at)}</p></div><span class="hub-pill ${v.score.pass >= 3 ? "ok" : "warn"}">${v.score.pass}/${v.score.total ?? 4} tiêu chí</span></div>
          <ul class="lib-crit">${(v.score.criteria ?? []).map(c => `<li class="${c.ok ? "ok" : ""}">${c.ok ? "✓" : "○"} ${esc(c.title)}</li>`).join("")}</ul>
          <details><summary>Xem nội dung bản này</summary><div class="lib-body">${sections(v)}</div></details>
          <p class="lib-acts"><a class="hub-link" href="${esc(workspacePath(x.mission, x.role))}">Sửa & nộp lại</a>${v.score.pass >= 3 ? `<a class="hub-link" href="#/cong-dong/viet?m=${esc(x.role.mission_id)}">Chia sẻ lên cộng đồng</a>` : ""}</p></li>`).join("")}</ol>`}`;
    document.title = "Thư viện bài làm · VAOVIEC.";
    if (focusSel) { const f = hub.querySelector(focusSel); f?.focus(); if (f?.setSelectionRange) f.setSelectionRange(f.value.length, f.value.length); }
  }
  let bound = false;
  function render() {
    if (!active()) return false;
    if (!bound) {
      bound = true;
      const hub = document.querySelector("#hub");
      hub.addEventListener("input", e => { if (active() && e.target.id === "lib-q") { ui.q = e.target.value; paint("#lib-q"); } });
      hub.addEventListener("change", e => { if (!active()) return; if (e.target.id === "lib-field") { ui.field = e.target.value; paint("#lib-field"); } if (e.target.id === "lib-level") { ui.level = e.target.value; paint("#lib-level"); } });
      hub.addEventListener("click", e => { if (active() && e.target.closest('[data-lib="reset"]')) { Object.assign(ui, { field: "", level: "", q: "" }); paint(); } });
    }
    paint();
    return true;
  }
  return { render };
})();
