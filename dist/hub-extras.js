// Bổ sung cho trang Workspace và Hồ sơ (hub.js) — chỉ thêm, không đổi luồng nhiệm vụ hay cách lưu bài:
// · Lưu trữ (ẩn) thẻ "Đang làm" mà không xoá dữ liệu; làm tiếp nhiệm vụ thì tự hiện lại.
// · Ẩn từng bài khỏi hồ sơ công khai.
// · Gợi ý cải thiện ngắn lấy từ nhận xét AI của tiêu chí chưa đạt.
// · So sánh nội dung + điểm giữa các phiên bản nộp.
// · Xem chi tiết bài nộp + nhận xét AI (dùng cho bài nổi bật, cả ở trang công khai).
// · Kỹ năng đã thể hiện qua mô phỏng: tổng hợp từ tiêu chí đạt "Đạt" (dist/skill-map.js).
// Dữ liệu riêng lưu ở localStorage "vaoviec-user-hub" (đồng bộ theo tài khoản như các khoá vaoviec-user-*).
const hubX = (() => {
  const KEY = "vaoviec-user-hub";
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const get = () => { try { return { archived: {}, hidden: [], ...(JSON.parse(localStorage.getItem(KEY)) ?? {}) }; } catch { return { archived: {}, hidden: [] }; } };
  const set = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };

  // ---------- Lưu trữ thẻ đang làm ----------
  // Lưu thời điểm lưu trữ; nếu nhiệm vụ được cập nhật sau đó (người dùng làm tiếp) thì coi như bỏ lưu trữ.
  const isArchived = (id, info) => { const ts = get().archived[id]; return !!ts && !(info?.updatedAt > ts); };
  function setArchived(id, on) { const v = get(); if (on) v.archived[id] = Date.now(); else delete v.archived[id]; set(v); }

  // ---------- Ẩn khỏi hồ sơ công khai ----------
  const isHidden = key => get().hidden.includes(key);
  function toggleHidden(key) { const v = get(); v.hidden = v.hidden.includes(key) ? v.hidden.filter(k => k !== key) : [...v.hidden, key]; set(v); return v.hidden.includes(key); }

  // ---------- Gợi ý cải thiện ----------
  const coachTip = score => (score && score.pass < score.total ? (score.tip || score.priority || "") : "");

  // ---------- Nội dung một bài nộp (đủ dạng: engine 6 bước và Talent Acquisition) ----------
  function sections(sub) {
    const p = sub?.payload ?? {}, out = [];
    if (Array.isArray(p.pillars) && p.pillars.length) out.push(["Lựa chọn và căn cứ", p.pillars.map(x => `${x.label ?? x.id}: ${x.evidence ?? ""}`).join("\n")]);
    if (p.post && (p.post.title || p.post.body)) out.push([`Bài viết${p.post.channelLabel ? ` · gửi ${p.post.channelLabel}` : ""}`, [p.post.title, p.post.body].filter(Boolean).join("\n\n").replace(/\*\*([^*\n]+)\*\*/g, "$1")]);
    const rows = (p.post?.table?.cells ?? []).filter(r => r.some(x => x.trim()));
    if (rows.length > 1) out.push(["Bảng số liệu kèm theo", rows.map(r => r.join(" | ")).join("\n")]);
    if (Array.isArray(p.posts) && p.posts.length) out.push(["Tin đăng tuyển", p.posts.map(x => [x.channel ?? x.id, x.title, x.body ?? x.text ?? x.content].filter(Boolean).join(" · ")).join("\n")]);
    if (p.decisions && typeof p.decisions === "object") {
      const rows = Object.entries(p.decisions).map(([who, d]) => `${who}: ${[d?.decision ?? d?.status ?? "", d?.reason ?? ""].filter(Boolean).join(" — ")}`).filter(r => !/:\s*$/.test(r));
      if (rows.length) out.push(["Quyết định sàng lọc", rows.join("\n")]);
    }
    if (p.event?.answer) out.push(["Xử lý thay đổi giữa chừng", p.event.answer]);
    const rec = p.recommendation ?? sub?.recommendation;
    if (rec) out.push(["Khuyến nghị cho quản lý", rec]);
    return out;
  }
  const criteriaOf = sub => {
    const r = sub?.ai?.status === "done" ? sub.ai.review : null;
    return r ? r.criteria.map(c => ({ id: c.id, ok: c.status === "Đạt", title: r.criteria_titles?.[c.id] ?? c.id, comment: c.comment ?? "", improvement: c.improvement ?? "" })) : [];
  };

  // ---------- Hộp thoại dùng chung ----------
  function dialog(title, body, cls = "") {
    const dlg = document.createElement("dialog");
    dlg.className = `vv-dialog hx-dialog ${cls}`;
    dlg.innerHTML = `<div class="vv-dialog-body"><header class="vv-dialog-head"><h2>${title}</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng">${window.vv ? vv.icon(vv.I.close) : "×"}</button></header><div class="hx-body">${body}</div></div>`;
    document.body.append(dlg);
    const close = () => { dlg.close(); dlg.remove(); };
    dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
    dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-x]")) close(); });
    dlg.showModal();
    return dlg;
  }
  const scoreText = v => (v.score ? `${v.score.pass}/${v.score.total} tiêu chí Đạt` : v.pending ? "AI đang chấm" : "Chưa có kết quả AI");
  const label = v => `${v.past ? "Lượt trước · " : ""}Bản ${v.version}`;

  // ---------- So sánh phiên bản ----------
  function openDiff(title, versions) {
    const list = versions.filter(v => v.sub).sort((a, b) => a.at - b.at);
    if (list.length < 2) return;
    let ia = list.length - 2, ib = list.length - 1;
    const opts = sel => list.map((v, i) => `<option value="${i}"${i === sel ? " selected" : ""}>${esc(label(v))} · ${esc(scoreText(v))}</option>`).join("");
    const dlg = dialog(`So sánh phiên bản · ${esc(title)}`, "", "hx-wide");
    const body = dlg.querySelector(".hx-body");
    const paint = () => {
      const A = list[ia], B = list[ib];
      const ca = criteriaOf(A.sub), cb = criteriaOf(B.sub);
      const ids = [...new Set([...ca, ...cb].map(c => c.id))];
      const mark = (a, b) => (a === b ? "" : a ? "hx-down" : "hx-up");
      const sa = new Map(sections(A.sub)), sb = new Map(sections(B.sub));
      const names = [...new Set([...sa.keys(), ...sb.keys()])];
      body.innerHTML = `<div class="hx-pick"><label>Bản A<select data-hx="a" class="vv-select">${opts(ia)}</select></label><span aria-hidden="true">→</span><label>Bản B<select data-hx="b" class="vv-select">${opts(ib)}</select></label></div>
        <table class="hx-crit"><caption class="vv-sr">Điểm từng tiêu chí</caption><thead><tr><th>Tiêu chí</th><th>${esc(label(A))}</th><th>${esc(label(B))}</th></tr></thead><tbody>
        ${ids.length ? ids.map(id => { const a = ca.find(c => c.id === id), b = cb.find(c => c.id === id); return `<tr class="${mark(a?.ok, b?.ok)}"><td>${esc((a ?? b).title)}</td><td>${a ? (a.ok ? "✓ Đạt" : "Cần bổ sung") : "–"}</td><td>${b ? (b.ok ? "✓ Đạt" : "Cần bổ sung") : "–"}</td></tr>`; }).join("") : `<tr><td colspan="3">Hai bản chưa có kết quả AI để so sánh điểm.</td></tr>`}
        <tr class="hx-total"><td>Tổng</td><td>${esc(scoreText(A))}</td><td>${esc(scoreText(B))}</td></tr></tbody></table>
        ${names.map(n => { const a = sa.get(n) ?? "", b = sb.get(n) ?? ""; const changed = a.trim() !== b.trim(); return `<section class="hx-sec"><h3>${esc(n)} ${changed ? '<span class="hub-pill warn">Đã sửa</span>' : '<span class="hub-pill">Giữ nguyên</span>'}</h3><div class="hx-cols"><div><small>${esc(label(A))}</small><p>${a ? esc(a) : "<em>Không có</em>"}</p></div><div><small>${esc(label(B))}</small><p>${b ? esc(b) : "<em>Không có</em>"}</p></div></div></section>`; }).join("") || '<p class="hub-meta">Không đọc được nội dung các bản này.</p>'}`;
    };
    paint();
    body.addEventListener("change", e => { const t = e.target.dataset.hx; if (!t) return; if (t === "a") ia = +e.target.value; else ib = +e.target.value; paint(); body.querySelector(`[data-hx="${t}"]`)?.focus(); });
  }

  // ---------- Xem chi tiết bài nộp + nhận xét AI ----------
  // project.detail: { sections: [[tên, nội dung]], criteria: [...], summary } — có sẵn trong ảnh chụp hồ sơ công khai.
  function detailOf(sub) {
    const r = sub?.ai?.status === "done" ? sub.ai.review : null;
    return { sections: sections(sub), criteria: criteriaOf(sub), summary: r?.overall_summary ?? "" };
  }
  function openDeliverable(p) {
    const d = p.detail;
    if (!d) return;
    dialog(`${esc(p.title)} · ${esc(p.caseName ?? "")}`, `
      <p class="hub-meta">${esc(p.company ?? "")}${p.total ? ` · ${p.pass}/${p.total} tiêu chí Đạt` : ""} · Bài mô phỏng VAOVIEC., nhận xét do AI đánh giá.</p>
      ${d.summary ? `<p class="hx-summary">${esc(d.summary)}</p>` : ""}
      ${d.criteria?.length ? `<ul class="hx-crit-list">${d.criteria.map(c => `<li class="${c.ok ? "ok" : "no"}"><strong>${c.ok ? "✓" : "!"} ${esc(c.title)}</strong>${c.comment ? `<span>${esc(c.comment)}</span>` : ""}</li>`).join("")}</ul>` : ""}
      ${(d.sections ?? []).map(([n, t]) => `<section class="hx-sec"><h3>${esc(n)}</h3><p>${esc(t)}</p></section>`).join("")}`, "hx-wide");
  }

  // ---------- Kỹ năng đã thể hiện qua mô phỏng ----------
  // Lấy bản tốt nhất của mỗi nhiệm vụ; tiêu chí "Đạt" → kỹ năng tương ứng trong SKILL_MAP.
  function shownSkills(items) {
    const map = typeof SKILL_MAP !== "undefined" ? SKILL_MAP : {};
    const out = new Map();
    for (const x of items) {
      const all = [...x.info.past, ...x.info.versions].filter(v => v.score);
      for (const v of all) for (const c of v.score.criteria) {
        if (!c.ok) continue;
        const skill = map[x.id]?.[c.id];
        if (!skill) continue;
        const prev = out.get(skill) ?? { skill, missions: new Set(), src: null };
        prev.missions.add(x.role.role_name);
        // Bản nộp gần nhất đạt tiêu chí này, để mở đúng bài làm căn cứ.
        if (v.sub && (!prev.src || v.at > prev.src.v.at)) prev.src = { x, v, criterion: c.title };
        out.set(skill, prev);
      }
    }
    return [...out.values()].map(s => ({ skill: s.skill, missions: [...s.missions], src: s.src })).sort((a, b) => b.missions.length - a.missions.length || a.skill.localeCompare(b.skill, "vi"));
  }

  return { isArchived, setArchived, isHidden, toggleHidden, coachTip, openDiff, openDeliverable, detailOf, shownSkills, sections };
})();
window.hubX = hubX;
