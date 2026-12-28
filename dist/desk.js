// Trang Workspace (#/workspace): bàn làm việc của người dùng (docs/redesign-workspace).
// Nạp TRƯỚC app.js; dùng getSimulationProgress, rankFresh, matchItem, ago (hub.js), pickDiverse (app.js) khi được gọi.
// Trạng thái nằm trên URL: ?tab=dang-lam|da-nop|chua-thu|yeu-thich&linh-vuc=&q=&che-do=lam-quen|thu-suc&luu-tru&tat-ca. ?tab=thu-vien do library.js vẽ.
const DK_TABS = [["dang-lam", "Đang làm"], ["da-nop", "Đã nộp"], ["chua-thu", "Chưa thử"], ["yeu-thich", "Yêu thích"]];
const DK_MODES = { "lam-quen": "guided", "thu-suc": "self" };
const DK_CAP = { "dang-lam": 6, "chua-thu": 9, "yeu-thich": 9 };
const dk = { tab: "", ind: "", q: "", mode: "", shelf: false, more: false };
const DK_CLEAR = { ind: "", q: "", mode: "", shelf: false, more: false };
const dkHere = () => /^#\/workspace(\?|$)/.test(location.hash) && !/[?&]tab=thu-vien\b/.test(location.hash);
const dkEl = id => document.getElementById(id);
const dkIcon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const dkImg = (id, lazy = true) => `<img src="/nghe/${id}.webp" alt="" width="880" height="587"${lazy ? ' loading="lazy"' : ""} decoding="async" onerror="this.remove()">`;
// Chỉ thay HTML khi có đổi, để giữ focus và không nháy ảnh.
function dkSet(el, html) { if (el.dkHtml !== html) { el.dkHtml = html; el.innerHTML = html; } }
const dkCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Trạng thái và đường dẫn ----------
function dkRead() {
  const p = new URLSearchParams(location.hash.split("?")[1] ?? ""), tab = p.get("tab");
  dk.tab = DK_TABS.some(([k]) => k === tab) ? tab : "";
  dk.ind = Object.hasOwn(INDUSTRY_TONES, p.get("linh-vuc") ?? "") ? p.get("linh-vuc") : "";
  dk.q = p.get("q") ?? "";
  dk.mode = Object.hasOwn(DK_MODES, p.get("che-do") ?? "") ? p.get("che-do") : "";
  dk.shelf = p.has("luu-tru");
  dk.more = p.has("tat-ca");
}
function dkUrl() {
  const out = [], add = (k, v) => { if (v) out.push(k + "=" + encodeURIComponent(v)); };
  add("tab", dk.tab); add("linh-vuc", dk.ind); add("q", dk.q.trim()); add("che-do", dk.mode);
  if (dk.shelf) out.push("luu-tru");
  if (dk.more) out.push("tat-ca");
  return "#/workspace" + (out.length ? "?" + out.join("&") : "");
}
// push = false cho gõ chữ và Xem thêm, để nút Quay lại không phải lùi từng bước nhỏ.
function dkGo(patch, push = true) {
  Object.assign(dk, patch);
  const url = dkUrl();
  if (url !== location.hash) history[push ? "pushState" : "replaceState"]({ dk: 1 }, "", url);
  dkPaint();
}

// ---------- Dữ liệu ----------
function dkData() {
  const sim = getSimulationProgress(), fav = window.vv?.fav("mission");
  const isShelved = x => !!window.hubX?.isArchived(x.id, x.info);
  return {
    all: sim.list,
    active: sim.progress.filter(x => !isShelved(x)),
    shelved: sim.progress.filter(isShelved),
    done: sim.submitted,
    fresh: rankFresh(sim.list),
    fav: sim.list.filter(x => fav?.has(x.id))
  };
}
// Kết quả gần nhất của bài đã nộp; past: bản nộp ở lượt trước (đã bấm làm lại nhưng chưa làm gì).
function dkResult(x) {
  if (x.info.latest) return { score: x.info.latest, past: false };
  if (x.info.versions.length) return { score: null, past: false };
  return { score: [...x.info.past].sort((a, b) => b.at - a.at)[0]?.score ?? null, past: true };
}
const dkPassed = r => !!r.score && r.score.pass >= r.score.total;
const dkOpen = x => workspacePath(x.mission, x.role);
const dkResultUrl = (x, r) => r.past ? "#/ho-so" : dkOpen(x) + "#result";
const dkTip = score => { const t = score ? window.hubX?.coachTip(score) ?? "" : ""; return t.length > 170 ? t.slice(0, 167).trimEnd() + "…" : t; };
// Bài hiện trên màn hình lớn, theo bốn tình trạng trong đề bài.
function dkFocus(d) {
  if (d.active.length) return { kind: "resume", x: d.active[0] };
  const redo = d.done.find(x => { const r = dkResult(x); return r.score && !dkPassed(r); });
  if (redo) return { kind: "redo", x: redo };
  if (!d.done.length && !d.shelved.length) return { kind: "new", list: pickDiverse(d.fresh, 3, { ind: new Set(), fn: new Set() }) };
  if (d.fresh.length) return { kind: "try", x: d.fresh[0] };
  return d.done.length ? { kind: "result", x: d.done[0] } : { kind: "resume", x: d.shelved[0] };
}

// ---------- Mảnh dùng chung ----------
const dkHook = x => x.mission.hook ?? x.mission.caseName;
const dkVavi = id => `<img class="dk-vv" src="/nghe/vavi/${id}.webp" alt="" width="456" height="508" loading="lazy" decoding="async" onerror="this.remove()">`;
function dkStep(info) {
  const p = info.progress, n = p?.total ? Math.min(p.done + 1, p.total) : 0;
  return {
    bar: n ? `<span class="dk-st" role="img" aria-label="Bước ${n}/${p.total}">${Array.from({ length: p.total }, (_, i) => `<i${i < n ? ' class="on"' : ""}></i>`).join("")}</span>` : "",
    next: p?.label ? `Tiếp theo: ${escape(p.label)}` : "Đã bắt đầu"
  };
}
// Phần sẽ mất khi làm lại (mission-engine.js restart: giữ mọi bản đã nộp, xoá bài đang làm).
function dkLose(x) {
  const p = x.info.progress, step = p?.total ? ` (bước ${Math.min(p.done + 1, p.total)}/${p.total})` : "";
  return x.info.status === "progress"
    ? `Phần đang làm của bài “${x.mission.caseName}”${step} sẽ bị xoá, gồm lựa chọn, ghi chú và nội dung đã viết.${x.info.everSubmitted ? " Các bản đã nộp vẫn còn trong Hồ sơ trải nghiệm." : ""}`
    : `Nội dung bài “${x.mission.caseName}” trong Workspace sẽ trống để bạn làm lại từ bước 1. Các bản đã nộp và kết quả vẫn còn trong Hồ sơ trải nghiệm.`;
}
function dkMenu(x) {
  const id = escape(x.id), name = escape(x.mission.caseName), st = x.info.status, on = window.vv?.fav("mission").has(x.id);
  const shelved = st === "progress" && window.hubX?.isArchived(x.id, x.info);
  const items = [`<button type="button" data-dk-fav="${id}">${on ? "Bỏ yêu thích" : "Yêu thích"}</button>`];
  if (st === "new") items.push(`<a href="${escape(rolePath(x.role))}">Xem nghề</a>`);
  if (st === "submitted" && x.info.latest) items.push(`<a href="#/hanh-trinh?m=${id}">Năng lực được cập nhật</a>`);
  if (st === "submitted" && x.info.versions.length + x.info.pastVersions > 1) items.push(`<button type="button" data-hub-diff="${id}">So sánh các bản</button>`);
  if (st !== "new") items.push(`<button type="button" data-restart="${escape(dkOpen(x))}" data-name="${escape(x.role.role_name)}" data-lose="${escape(dkLose(x))}">Làm lại từ đầu</button>`);
  if (st === "progress") items.push(shelved ? `<button type="button" data-dk-unshelf="${id}">Bỏ lưu trữ</button>` : `<button type="button" data-dk-shelf="${id}">Lưu trữ</button>`);
  return `<div class="dk-m"><button type="button" data-dk-menu="${id}" aria-expanded="false" aria-label="Tuỳ chọn khác: ${name}">${dkIcon('<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>')}</button><div hidden>${items.join("")}</div></div>`;
}
function dkCard(x) {
  const { info, role, mission } = x, r = info.status === "submitted" ? dkResult(x) : null, step = info.status === "progress" ? dkStep(info) : null;
  const url = r ? dkResultUrl(x, r) : dkOpen(x);
  const foot = step ? `${step.bar}<span class="dk-w">${step.next}${info.updatedAt ? ` · ${ago(info.updatedAt)}` : ""}</span>`
    : r ? `<span class="dk-w">${r.score ? `Đạt ${r.score.pass}/${r.score.total} tiêu chí` : "Chưa có kết quả chấm"}</span>` : "";
  return `<article class="dk-c${window.vvNghe?.[role.role_id]?.side === "left" ? " is-left" : ""}"><span class="dk-p">${dkImg(role.role_id)}${dkVavi(role.role_id)}</span>
    <h3><a href="${escape(url)}">${escape(info.status === "new" ? dkHook(x) : mission.caseName)}</a></h3><span class="dk-n">${escape(role.role_name)}</span>${foot}${dkMenu(x)}</article>`;
}
function dkRow(x) {
  const { role, mission, info } = x, r = dkResult(x), full = dkPassed(r), tip = dkTip(r.score), at = info.lastSubmittedAt || info.updatedAt;
  const meta = [role.role_name, r.score ? `Đạt ${r.score.pass}/${r.score.total} tiêu chí` : "Chưa có kết quả chấm", at && new Date(at).toLocaleDateString("vi-VN")].filter(Boolean).join(" · ");
  const see = cls => `<a class="${cls}" href="${escape(dkResultUrl(x, r))}">Xem kết quả</a>`;
  return `<article class="dk-s">${dkImg(role.role_id)}<div><h3>${escape(mission.caseName)}</h3><span class="dk-n">${escape(meta)}</span>${tip ? `<p><b>Sửa trước:</b> ${escape(tip)}</p>` : ""}
    <div class="dk-go">${full || !r.score ? see("dk-pri") : `<a class="dk-pri" href="${escape(dkOpen(x))}">Sửa và nộp lại</a>${see("dk-sec")}`}</div></div>${dkMenu(x)}</article>`;
}

// ---------- Bàn làm việc ----------
function dkScreen(f) {
  if (f.kind === "new") return `<div class="dk-scr is-new"><h2>Chọn bài đầu tiên</h2><ul>${f.list.map(x => `<li><a href="${escape(dkOpen(x))}">${dkImg(x.role.role_id, false)}<span><b>${escape(dkHook(x))}</b><small>${escape(x.role.role_name)}</small></span><em>Bắt đầu</em></a></li>`).join("")}</ul></div>`;
  const { x } = f, step = dkStep(x.info), r = f.kind === "redo" || f.kind === "result" ? dkResult(x) : null, tip = r && dkTip(r.score);
  const [title, body, label, url] = {
    resume: [x.mission.caseName, `${step.bar}<p>${step.next}</p>`, "Làm tiếp", dkOpen(x)],
    redo: [x.mission.caseName, r && `<p>Đạt ${r.score?.pass}/${r.score?.total} tiêu chí</p>${tip ? `<p class="dk-tip"><b>Sửa trước:</b> ${escape(tip)}</p>` : ""}`, "Sửa và nộp lại", dkOpen(x)],
    try: [dkHook(x), `<p>${escape(x.reason ?? "")} · ${escape(x.mission.duration)}</p>`, "Thử bài này", dkOpen(x)],
    result: [x.mission.caseName, r?.score ? `<p>Đạt ${r.score.pass}/${r.score.total} tiêu chí</p>` : "", "Xem kết quả", r && dkResultUrl(x, r)]
  }[f.kind];
  return `<div class="dk-scr">${dkImg(x.role.role_id, false).replace("<img ", '<img fetchpriority="high" ')}<div class="dk-t"><span class="dk-n">${escape(x.role.role_name)}</span><h2>${escape(title)}</h2>${body}<a class="dk-pri" href="${escape(url)}">${label}</a></div></div>${f.kind === "resume" ? dkMenu(x) : ""}`;
}
function dkPaintDesk(d, f) {
  const name = window.vv?.displayName().trim().split(/\s+/).at(-1);
  dkSet(dkEl("dk-h"), `Bàn làm việc <em>của ${escape(name || "bạn")}.</em>`);
  const rest = f.kind === "resume" ? d.active.filter(x => x !== f.x) : [];
  dkSet(dkEl("dk-left"), rest.length ? `<button type="button" class="dk-fan" data-dk-fan>${rest.slice(0, 3).reverse().map(x => dkImg(x.role.role_id, false)).join("")}<b>${rest.length} bài khác đang dở</b></button>` : "");
  dkSet(dkEl("dk-man"), dkScreen(f));
  dkDesk({ el: dkEl("dk-va"), role: (f.x ?? f.list[0]).role.role_id });
}
// Báo cho VaVi (nova-assistant.js) biết chỗ đứng và nghề cần mặc; null: về góc màn hình, mặc theo thời tiết.
function dkDesk(v) {
  const old = window.vvDesk;
  if (old?.el === v?.el && old?.role === v?.role) return;
  window.vvDesk = v;
  dispatchEvent(new Event("vv:desk"));
}

// ---------- Danh sách ----------
const DK_LINKS = [
  ["#/luyen-tap", "Kế hoạch tuần", '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M8.5 14.5l2 2 4-3.5"/>'],
  ["#/workspace?tab=thu-vien", "Mọi bản đã nộp", '<path d="M4 5h5v15H4zM9 5h5v15H9zM15 6l4.5-1L22 19l-4.5 1z"/>'],
  ["#/ung-tuyen", "Chuẩn bị ứng tuyển", '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>']
];
const DK_SHELL = `<section class="dk-top"><div class="dk-win" aria-hidden="true"></div><div class="dk-ban" aria-hidden="true"></div>
    <div class="dk-in"><h1 id="dk-h"></h1><div class="dk-desk"><div id="dk-left"></div><div class="dk-man" id="dk-man"></div><div class="dk-va" id="dk-va" aria-hidden="true"></div></div></div></section>
  <div class="dk-main"><div class="dk-in">
    <div class="dk-bar"><div class="dk-tab" id="dk-tabs" role="group" aria-label="Loại bài"></div>
      <label class="dk-q">${'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>'}<input id="dk-q" type="search" placeholder="Tìm bài, nghề, công ty" aria-label="Tìm bài" autocomplete="off"></label></div>
    <div class="dk-row"><div class="dk-g" id="dk-g" role="group" aria-label="Lĩnh vực"></div><button type="button" class="dk-f" id="dk-f" aria-expanded="false" aria-controls="dk-fp">Lọc<b hidden></b></button></div>
    <div class="dk-fp" id="dk-fp" hidden></div>
    <p class="vv-sr" id="dk-live" role="status"></p><div id="dk-ls"></div>
    <nav class="dk-dr" aria-label="Công cụ khác">${DK_LINKS.map(([url, label, d]) => `<a href="${url}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${label}</a>`).join("")}</nav>
  </div></div>`;
function dkPaint() {
  const d = dkData(), f = dkFocus(d), hero = f.kind === "resume" ? f.x : null;
  dkPaintDesk(d, f);
  // Mặc định mở tab đầu tiên có bài để hiện (bài trên màn hình lớn không lặp lại trong danh sách).
  const tab = dk.tab || (d.active.some(x => x !== hero) ? "dang-lam" : d.done.length ? "da-nop" : "chua-thu");
  const src = { "dang-lam": dk.shelf ? d.shelved : d.active, "da-nop": d.done, "chua-thu": d.fresh, "yeu-thich": d.fav }[tab];
  const count = { "dang-lam": d.active.length, "da-nop": d.done.length, "chua-thu": d.fresh.length, "yeu-thich": d.fav.length };
  dkSet(dkEl("dk-tabs"), DK_TABS.map(([k, l]) => `<button type="button" data-dk-tab="${k}" aria-pressed="${k === tab}">${l}<small>${count[k]}</small></button>`).join(""));
  const q = dkEl("dk-q");
  if (q.value.trim() !== dk.q.trim()) q.value = dk.q;
  // Lĩnh vực có bài trong tab đang mở
  const fields = Object.keys(INDUSTRY_TONES).filter(id => id === dk.ind || src.some(x => x.role.industry_id === id));
  dkSet(dkEl("dk-g"), fields.length < 2 && !dk.ind ? "" : [["", "Mọi lĩnh vực"], ...fields.map(id => [id, INDUSTRY_TONES[id].label])].map(([id, l]) => `<button type="button" data-dk-ind="${id}" aria-pressed="${id === dk.ind}">${escape(l)}</button>`).join(""));
  // Lọc: chế độ (bài chưa thử chưa có chế độ) và bài đã lưu trữ
  const mode = tab === "chua-thu" ? "" : dk.mode, btn = dkEl("dk-f"), on = (mode ? 1 : 0) + (dk.shelf && tab === "dang-lam" ? 1 : 0);
  btn.hidden = tab === "chua-thu";
  if (btn.hidden) dkFilter(false);
  btn.querySelector("b").hidden = !on; btn.querySelector("b").textContent = on;
  dkSet(dkEl("dk-fp"), `<div role="group" aria-label="Chế độ"><span>Chế độ</span>${[["", "Tất cả"], ["lam-quen", MODE_LABELS.guided], ["thu-suc", MODE_LABELS.self]].map(([k, l]) => `<button type="button" data-dk-mode="${k}" aria-pressed="${k === dk.mode}">${l}</button>`).join("")}</div>
    ${tab === "dang-lam" ? `<button type="button" data-dk-shelves aria-pressed="${dk.shelf}"${d.shelved.length || dk.shelf ? "" : " disabled"}>Đã lưu trữ ${d.shelved.length}</button>` : ""}`);
  // Danh sách
  const narrowed = !!(dk.q.trim() || dk.ind || mode || (dk.shelf && tab === "dang-lam"));
  let list = src.filter(x => matchItem(x, dk.q) && (!dk.ind || x.role.industry_id === dk.ind) && (!mode || x.info.mode === DK_MODES[mode]));
  if (tab === "dang-lam" && !narrowed) list = list.filter(x => x !== hero);
  const total = list.length, cap = DK_CAP[tab] ?? Infinity;
  if (!dk.more && !dk.q.trim() && total > cap) list = list.slice(0, cap);
  const empty = narrowed && src.length ? 'Không có bài nào khớp. <button type="button" class="dk-text" data-dk-reset>Bỏ lọc</button>'
    : tab === "yeu-thich" ? "Chưa có bài yêu thích. Bấm ⋯ trên một bài để thêm."
    : tab === "da-nop" ? "Chưa có bài nào đã nộp."
    : tab === "chua-thu" ? "Bạn đã thử hết các bài hiện có."
    : dk.shelf ? 'Không còn bài lưu trữ. <button type="button" class="dk-text" data-dk-shelves>Về bài đang làm</button>'
    : hero ? "Bài đang làm nằm trên màn hình phía trên." : "Không có bài nào đang dở.";
  dkSet(dkEl("dk-ls"), (dk.shelf && tab === "dang-lam" && total ? '<p class="dk-note">Bài đã lưu trữ. Làm tiếp thì bài tự về tab Đang làm. <button type="button" class="dk-text" data-dk-shelves>Về bài đang làm</button></p>' : "")
    + (!total ? `<p class="dk-em">${empty}</p>` : tab === "da-nop" ? `<div class="dk-sub">${list.map(dkRow).join("")}</div>` : `<div class="dk-grid">${list.map(dkCard).join("")}</div>`)
    + (list.length < total ? `<div class="dk-mo"><button type="button" class="dk-sec" data-dk-more>Xem thêm ${total - list.length} bài</button></div>` : ""));
  const say = `${DK_TABS.find(([k]) => k === tab)[1]}: ${total} bài`;
  if (dkEl("dk-live").textContent !== say) dkEl("dk-live").textContent = say;
}
function dkFilter(open) {
  dkEl("dk-fp").hidden = !open;
  dkEl("dk-f").setAttribute("aria-expanded", String(open));
}

// Router (app.js) và mọi lần dữ liệu đổi (đăng nhập, đồng bộ) gọi hàm này.
function renderHub() {
  const hub = document.querySelector("#hub");
  if (window.vvLibrary?.render()) { hub.classList.remove("dk"); return dkDesk(null); }
  if (!hub.querySelector(":scope > .dk-top")) { hub.innerHTML = DK_SHELL; hub.classList.add("dk"); }
  // Đánh dấu bước này của lịch sử là trang Workspace để Quay lại giữ chỗ đang xem.
  if (!history.state?.dk) queueMicrotask(() => { if (dkHere()) history.replaceState({ ...history.state, dk: 1 }, "", location.hash); });
  dkRead();
  dkPaint();
}
addEventListener("hashchange", () => { if (!dkHere()) dkDesk(null); });
// Trình duyệt mở lại trang từ bộ nhớ đệm (Quay lại từ trang làm bài): đọc lại tiến độ.
addEventListener("pageshow", e => { if (e.persisted && dkHere()) renderHub(); });

// ---------- Sự kiện ----------
function dkCloseMenu(focus) {
  const b = document.querySelector('#hub [data-dk-menu][aria-expanded="true"]');
  if (!b) return;
  b.setAttribute("aria-expanded", "false");
  b.nextElementSibling.hidden = true;
  if (focus) b.focus({ preventScroll: true });
}
const dkFocusOn = sel => document.querySelector("#hub")?.querySelector(sel)?.focus({ preventScroll: true });
document.addEventListener("click", event => {
  const t = event.target;
  if (!dkHere()) return;
  const menu = t.closest("[data-dk-menu]"), opened = menu?.getAttribute("aria-expanded") === "true";
  if (!t.closest(".dk-m > div")) dkCloseMenu();
  if (menu) {
    if (!opened) { menu.setAttribute("aria-expanded", "true"); menu.nextElementSibling.hidden = false; }
    return;
  }
  if (!t.closest("#hub")) return;
  const b = t.closest("button");
  if (!b) return;
  const v = b.dataset;
  if (b.closest(".dk-m")) dkCloseMenu(true);
  if (v.dkFav) {
    const on = vv.fav("mission").toggle(v.dkFav);
    window.vvToast?.(on ? "Đã thêm vào Yêu thích." : "Đã bỏ khỏi Yêu thích.", "success", 2200);
    dkPaint();
    dkFocusOn(`[data-dk-menu="${CSS.escape(v.dkFav)}"]`);
  } else if (v.dkShelf || v.dkUnshelf) {
    const id = v.dkShelf || v.dkUnshelf, put = on => { hubX.setArchived(id, on); if (dkHere()) dkPaint(); };
    put(!!v.dkShelf);
    dkFocusOn('#dk-tabs [aria-pressed="true"]');
    window.vvToast?.(v.dkShelf ? "Đã lưu trữ. Xem lại trong nút Lọc." : "Đã đưa về tab Đang làm.", "success", 7000, { label: "Hoàn tác", run: () => { put(!v.dkShelf); dkFocusOn(`[data-dk-menu="${CSS.escape(id)}"]`); } });
  } else if (v.dkTab) {
    dkGo({ ...DK_CLEAR, q: dk.q, tab: v.dkTab });
    dkFocusOn(`[data-dk-tab="${v.dkTab}"]`);
  } else if (v.dkInd != null) {
    dkGo({ ind: v.dkInd, more: false });
    dkFocusOn(`[data-dk-ind="${v.dkInd}"]`);
  } else if (v.dkMode != null) {
    dkGo({ mode: v.dkMode, more: false });
    dkFocusOn(`[data-dk-mode="${v.dkMode}"]`);
  } else if (v.dkShelves != null) {
    dkGo({ tab: "dang-lam", shelf: !dk.shelf, more: false });
    dkFocusOn('#dk-tabs [aria-pressed="true"]');
  } else if (b.id === "dk-f") dkFilter(b.getAttribute("aria-expanded") !== "true");
  else if (v.dkReset != null) { dkGo(DK_CLEAR); dkEl("dk-q").focus(); }
  else if (v.dkMore != null) {
    const n = document.querySelectorAll("#dk-ls article").length;
    dkGo({ more: true }, false);
    document.querySelectorAll("#dk-ls article h3 a")[n]?.focus({ preventScroll: true });
  } else if (v.dkFan != null) {
    dkGo({ ...DK_CLEAR, tab: "dang-lam", more: true });
    scrollTo({ top: dkEl("dk-tabs").getBoundingClientRect().top + scrollY - 92, behavior: dkCalm() ? "instant" : "smooth" });
    dkFocusOn('[data-dk-tab="dang-lam"]');
  }
});
document.addEventListener("input", e => { if (e.target.id === "dk-q") dkGo({ q: e.target.value }, false); });
document.addEventListener("keydown", e => {
  if (e.key !== "Escape" || !dkHere() || document.querySelector("dialog[open]")) return;
  if (document.querySelector('#hub [data-dk-menu][aria-expanded="true"]')) dkCloseMenu(true);
  else if (!dkEl("dk-fp")?.hidden && document.activeElement?.closest("#dk-fp, #dk-f")) { dkFilter(false); dkEl("dk-f").focus(); }
});
// Tab ra khỏi menu thì đóng menu.
document.addEventListener("focusin", e => { const m = document.querySelector('#hub [data-dk-menu][aria-expanded="true"]')?.parentElement; if (m && !m.contains(e.target)) dkCloseMenu(); });
