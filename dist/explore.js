// Trang Khám phá (#/career-map): mỗi lĩnh vực là một cánh cửa (docs/redesign-kham-pha).
// Nạp TRƯỚC app.js; dùng roles, branches, missions, matchesRole, missionActions, flows, mapX… khi được gọi.
// Trạng thái nằm trên URL: ?linh-vuc=&nhom=&q=&xem=so-do|the&da-luu&ky-nang=&cong-cu=&nganh=, hoặc ?for-you.
const XP_DOORS = { // ảnh cửa và điểm giữ khung để không cắt mất mặt người
  HR: ["HR_003", "97% 50%"], MKT: ["MKT_001", "78% 50%"], FIN: ["FIN_007", "46% 50%"],
  OPS: ["OPS_012", "72% 50%"], SC: ["SC_002", "48% 50%"], DATA: ["DATA_002", "38% 50%"]
};
const XP_DEFAULT = "MKT";
const XP_VIEW_KEY = "vaoviec-explore-view";
const XP_PER_TIER = 4;
const XP_PHONE = matchMedia("(max-width: 860px)");
const XP_WIDE = matchMedia("(min-width: 1080px)"); // đủ rộng để sơ đồ toả hai bên; hẹp hơn thì sơ đồ chạy dọc
const xp = { ind: XP_DEFAULT, fn: "", q: "", view: "the", saved: false, skill: "", you: false, tier: "", all: false, ready: false, scroll: null };
const xpEl = id => document.getElementById(id);
const xpIcon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const xpImg = (id, lazy = true) => `<img src="/nghe/${id}.webp" alt="" width="880" height="587"${lazy ? ' loading="lazy"' : ""} decoding="async" onerror="this.remove()">`;

// ---------- Trạng thái và đường dẫn ----------
const xpStoredView = () => { try { return localStorage.getItem(XP_VIEW_KEY) === "the" ? "the" : "so-do"; } catch { return "so-do"; } };
const xpFiltering = () => !!(xp.saved || normalize(xp.skill) || window.mapX?.active());
const xpGlobal = () => !!normalize(xp.q) || xpFiltering(); // tìm và lọc chạy trên toàn bộ lĩnh vực
function xpRead(route) {
  const p = new URLSearchParams(route.split("?")[1] ?? ""), ind = p.get("linh-vuc"), fn = p.get("nhom");
  xp.you = p.has("for-you");
  xp.ind = industries.has(ind) ? ind : XP_DEFAULT;
  xp.fn = branches.some(b => b.industry_id === xp.ind && b.function_id === fn) ? fn : "";
  xp.q = p.get("q") ?? "";
  xp.view = ["so-do", "the"].includes(p.get("xem")) ? p.get("xem") : xp.fn ? "the" : xpStoredView();
  xp.saved = p.has("da-luu");
  xp.skill = p.get("ky-nang") ?? "";
  window.mapX?.set({ tool: p.get("cong-cu") ?? "", major: p.get("nganh") ?? "" });
}
function xpUrl() {
  if (xp.you) return careerMapPath + "?for-you";
  const f = window.mapX?.filters() ?? {}, out = [];
  const add = (k, v) => { if (v) out.push(k + "=" + encodeURIComponent(v)); };
  add("linh-vuc", xp.ind); add("nhom", xp.fn); add("q", xp.q.trim());
  add("xem", xp.view);
  if (xp.saved) out.push("da-luu");
  add("ky-nang", xp.skill.trim()); add("cong-cu", f.tool); add("nganh", f.major);
  return careerMapPath + "?" + out.join("&");
}
// Đổi trạng thái: ghi URL rồi vẽ lại. push = false cho thao tác gõ chữ, để nút Quay lại không phải lùi từng chữ.
function xpGo(patch, push = true) {
  const { tool, major, ...rest } = patch;
  if (tool != null || major != null) window.mapX?.set({ tool, major });
  Object.assign(xp, rest);
  const replace = !push || !!selected;
  xpHide();
  const url = xpUrl();
  if (url !== location.hash) history[replace ? "replaceState" : "pushState"](null, "", url);
  mapMeta();
  xpPaint();
}
const XP_CLEAR = { q: "", saved: false, skill: "", tool: "", major: "" };

// ---------- Vẽ trang ----------
const xpOrdered = () => xp.ordered ??= branches.flatMap(b => roles.filter(r => r.function_id === b.function_id));
const xpDeep = (role, q) => [...role.required_skills, ...role.common_tools, ...role.daily_tasks].some(s => normalize(s).includes(q));
function xpList() {
  if (!xpGlobal()) return xpOrdered().filter(r => r.industry_id === xp.ind && (xp.view === "so-do" || !xp.fn || r.function_id === xp.fn));
  const pass = r => (!xp.saved || isSaved(r)) && matchesSkill(r, xp.skill) && (window.mapX?.pass(r) ?? true);
  const list = xpOrdered().filter(r => matchesRole(r, xp.q) && pass(r));
  const q = normalize(xp.q);
  // Không có tên nghề nào khớp thì tìm tiếp trong kỹ năng, công cụ và việc hằng ngày.
  // Khớp ngay ở tên nghề hoặc từ khoá thì đứng trước nghề chỉ khớp tên lĩnh vực, nhóm nghề.
  const byName = r => matchesRole({ ...r, industry_group: "", function: "" }, xp.q);
  if (q && list.length) return [...list.filter(byName), ...list.filter(r => !byName(r))];
  return q.length < 3 ? list : xpOrdered().filter(r => xpDeep(r, q) && pass(r));
}
const xpStatus = role => isPlayable(role) ? missionProgress(missions[role.mission_id]) : "new";
function xpTags(role) {
  const st = xpStatus(role);
  return (st === "progress" ? '<span class="xp-tag">Đang làm</span>' : st === "submitted" ? '<span class="xp-tag done">Đã nộp</span>' : "") + (isSaved(role) ? '<span class="xp-tag">Đã lưu</span>' : "");
}
const xpLink = (role, cls) => `class="${cls}" href="${escape(rolePath(role))}" data-role="${escape(role.role_id)}"`;
const xpCard = (role, note = "") => `<li><a ${xpLink(role, "xp-card")}><span class="xp-photo">${xpImg(role.role_id)}<span class="xp-tags">${xpTags(role)}</span></span><b>${escape(role.role_name)}</b><span class="xp-vi">${escape(role.role_name_vi)}</span>${note ? `<span class="xp-lv">${note}</span>` : ""}</a></li>`;
const xpGrid = cards => `<ul class="xp-grid">${cards.join("")}</ul>`;
function xpRows(list) {
  const rows = branches.map(b => [b, list.filter(r => r.function_id === b.function_id)]).filter(([, l]) => l.length);
  return `<div class="xp-map">${rows.map(([b, l]) => `<div class="xp-row"><h3>${escape(b.function)}</h3><i aria-hidden="true"></i><div>${l.map(r => `<a ${xpLink(r, "xp-node")}>${xpImg(r.role_id)}<span>${escape(r.role_name)}</span>${xpTags(r)}</a>`).join("")}</div></div>`).join("")}</div>`;
}
// Sơ đồ của một lĩnh vực. Màn hình rộng: ảnh cửa ở giữa, nhóm nghề toả hai bên (nửa đầu bên phải).
// Hẹp hơn: thân chạy dọc bên trái, chạm vào nhóm nghề để mở nhánh, nhóm đầu mở sẵn.
function xpMind(list) {
  const rows = branches.map(b => [b, list.filter(r => r.function_id === b.function_id)]).filter(([, l]) => l.length);
  const cost = l => l.length + .8, total = rows.reduce((n, [, l]) => n + cost(l), 0);
  let cut = 1, best = Infinity;
  for (let i = 1, sum = 0; i < rows.length; i++) { sum += cost(rows[i - 1][1]); const gap = Math.abs(total - 2 * sum); if (gap < best) { best = gap; cut = i; } }
  const [photo, at] = XP_DOORS[xp.ind] ?? [list[0].role_id, "50% 50%"];
  const wide = XP_WIDE.matches;
  const head = (b, l) => wide ? `<h3>${escape(b.function)}</h3>` : `<h3><button type="button" data-branch aria-expanded="${b === rows[0][0]}">${escape(b.function)}<small aria-label="${l.length} nghề">${l.length}</small>${xpIcon('<path d="m6 9 6 6 6-6"/>')}</button></h3>`;
  const side = (part, cls) => `<div class="xp-side ${cls}">${part.map(([b, l]) => `<div class="xp-row">${head(b, l)}<div${wide || b === rows[0][0] ? "" : " hidden"}>${l.map(r => `<a ${xpLink(r, "xp-node")}>${xpImg(r.role_id)}<span>${escape(r.role_name)}</span>${xpTags(r)}</a>`).join("")}</div></div>`).join("")}</div>`;
  return `<div class="xp-map xp-mind ${wide ? "wide" : "tall"}"><svg class="xp-lines" aria-hidden="true"></svg><div class="xp-hub" aria-hidden="true" style="--at:${at}">${xpImg(photo, false)}<b>${escape(industryTabs[xp.ind])}</b><small>${list.length} nghề</small></div>${side(rows.slice(0, cut), "right")}${side(rows.slice(cut), "left")}</div>`;
}
// Vẽ nhánh cong theo vị trí thật của các ô; chạy lại khi khung đổi kích thước.
function xpLines(map) {
  const svg = map.querySelector(".xp-lines"), hub = map.querySelector(".xp-hub img");
  if (!hub?.offsetWidth) { svg.innerHTML = ""; return; }
  const o = map.getBoundingClientRect(), box = el => { const r = el.getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, y: r.top - o.top + r.height / 2 }; };
  const curve = (x1, y1, x2, y2) => { const m = (x1 + x2) / 2; return `M${x1.toFixed(1)} ${y1.toFixed(1)}C${m.toFixed(1)} ${y1.toFixed(1)} ${m.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
  const c = box(hub), w = Math.round(o.width), h = Math.round(o.height);
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  const wide = map.classList.contains("wide"), x = (c.l + c.r) / 2;
  const elbow = (x1, y1, x2, y2) => { const k = Math.min(14, x2 - x1, Math.max(0, y2 - y1)); return `M${x1.toFixed(1)} ${y1.toFixed(1)}V${(y2 - k).toFixed(1)}Q${x1.toFixed(1)} ${y2.toFixed(1)} ${(x1 + k).toFixed(1)} ${y2.toFixed(1)}H${x2.toFixed(1)}`; };
  svg.innerHTML = [...map.querySelectorAll(".xp-row")].map(row => {
    const right = row.parentElement.classList.contains("right"), g = box(row.querySelector("h3")), imgs = [...row.querySelectorAll(".xp-node img")].filter(n => n.offsetWidth).map(box);
    const trunk = wide ? curve(x, c.y, right ? g.l : g.r, g.y) : elbow(x, c.y, g.l, g.y);
    const twig = imgs.map(n => wide ? curve(right ? g.r : g.l, g.y, right ? n.l : n.r, n.y) : elbow(g.l + 20, g.y, n.l, n.y)).join("");
    return `<g><path class="trunk" pathLength="1" d="${trunk}"/><path class="twig" d="${twig}"/></g>`;
  }).join("");
  // Nhánh chỉ chạy ra ở lần vẽ đầu, không chạy lại khi đổi kích thước hoặc mở nhóm.
  if (!map.dataset.drawn) { map.dataset.drawn = "1"; setTimeout(() => map.classList.add("drawn"), 900); }
}
XP_WIDE.addEventListener("change", () => { if (xp.ready && !explore.hidden) xpPaint(); });
const xpResize = new ResizeObserver(list => list.forEach(e => e.target.isConnected && xpLines(e.target)));
function xpWatchMind() {
  const map = document.querySelector("#xp-list .xp-mind");
  if (map === xp.mind) return;
  xpResize.disconnect();
  xp.mind = map;
  if (map) { xpResize.observe(map); document.fonts?.ready.then(() => map.isConnected && xpLines(map)); }
}
// Trỏ hoặc focus vào một nhóm: nhánh đó đậm lên, các nhánh khác nhạt đi.
function xpFocusBranch(event) {
  const map = event.target.closest?.(".xp-mind"), row = event.target.closest?.(".xp-row");
  if (!xp.mind?.classList.contains("wide") || (xp.mindRow ?? null) === ((map && row) || null)) return;
  xp.mindRow = (map && row) || null;
  const rows = [...xp.mind.querySelectorAll(".xp-row")], on = rows.indexOf(xp.mindRow);
  xp.mind.classList.toggle("focus", on >= 0);
  rows.forEach((r, i) => r.classList.toggle("on", i === on));
  xp.mind.querySelectorAll(".xp-lines g").forEach((g, i) => g.classList.toggle("on", i === on));
}
document.addEventListener("pointerover", xpFocusBranch);
document.addEventListener("focusin", xpFocusBranch);
// Chỉ thay HTML khi có đổi, để giữ focus và không nháy ảnh.
function xpSet(el, html) { if (el.xpHtml !== html) { el.xpHtml = html; el.innerHTML = html; } }

function xpPaintDoors() {
  const box = xpEl("xp-doors"), open = xp.you || xpGlobal() ? "" : xp.ind;
  if (!box.children.length) {
    xpEl("xp-bg").src = "/hero/office-city.webp";
    xpEl("xp-total").textContent = roles.length + " nghề.";
    box.innerHTML = [...industries.keys()].map(id => {
      const list = roles.filter(r => r.industry_id === id), [photo, at] = XP_DOORS[id] ?? [list[0].role_id, "50% 50%"];
      return `<button type="button" class="xp-door" data-door="${escape(id)}" aria-pressed="false" style="--at:${at}">${xpImg(photo, id !== open)}<span>${escape(industryTabs[id])}<small>${list.length} nghề</small></span></button>`;
    }).join("");
  }
  const doors = [...box.children];
  doors.forEach(d => d.setAttribute("aria-pressed", String(d.dataset.door === open)));
  // Điện thoại: đưa cửa đang mở vào giữa hàng (cửa hẹp 152px, cửa mở 232px, cách 12px), không cuộn trang.
  const i = doors.findIndex(d => d.dataset.door === open);
  if (XP_PHONE.matches && i >= 0 && xp.doorAt !== open) box.scrollTo({ left: 16 + i * 164 + 116 - box.clientWidth / 2, behavior: xp.doorAt == null || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  xp.doorAt = open;
}
function xpPaint() {
  if (document.activeElement !== search) search.value = xp.q;
  else if (search.value.trim() !== xp.q.trim()) search.value = xp.q;
  xpPaintDoors();
  xpEl("xp-you").setAttribute("aria-pressed", String(xp.you));
  xpEl("xp-field").hidden = xp.you;
  xpEl("xp-foryou").hidden = !xp.you;
  xp.you ? xpPaintYou() : xpPaintField();
  xpMark();
}
function xpPaintField() {
  const list = xpList(), global = xpGlobal(), f = window.mapX?.filters() ?? {};
  xpEl("xp-title").textContent = !global ? industryTabs[xp.ind] : xp.saved && !normalize(xp.q) ? "Nghề đã lưu" : `${list.length} nghề phù hợp`;
  // Thanh công cụ
  const on = [normalize(xp.skill), f.tool, f.major].filter(Boolean).length, badge = xpEl("filter-toggle").querySelector("b");
  badge.hidden = !on; badge.textContent = on;
  xpEl("saved-filter").setAttribute("aria-pressed", String(xp.saved));
  xpEl("saved-filter").querySelector("b").textContent = roles.filter(isSaved).length;
  document.querySelectorAll("#xp-view button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === xp.view)));
  if (document.activeElement !== skillInput) skillInput.value = xp.skill;
  window.mapX?.fillFilters();
  // Nhóm nghề
  const groups = xpEl("xp-groups");
  groups.hidden = global || xp.view === "so-do";
  xpSet(groups, `<button type="button" data-fn="">Tất cả</button>` + branches.filter(b => b.industry_id === xp.ind).map(b => `<button type="button" data-fn="${escape(b.function_id)}">${escape(b.function)}</button>`).join(""));
  groups.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.fn === xp.fn)));
  // Danh sách
  const what = [xp.skill.trim() && `kỹ năng “${escape(xp.skill.trim())}”`, window.mapX?.active() && escape(window.mapX.label())].filter(Boolean).join(", ");
  const note = global ? `<p class="xp-note">${what ? `<span>Đang lọc: ${what}</span>` : "<span>Trong cả sáu lĩnh vực</span>"}<button type="button" class="xp-text" data-xp-reset>${xpFiltering() ? "Bỏ lọc" : "Xoá tìm kiếm"}</button></p>` : "";
  const empty = xp.saved && !roles.some(isSaved)
    ? '<p class="xp-empty">Bạn chưa lưu nghề nào. Mở một nghề rồi bấm “Lưu nghề”.</p>'
    : '<p class="xp-empty">Chưa có nghề nào khớp. Thử một từ ngắn hơn, ví dụ "kế toán".</p>';
  xpSet(xpEl("xp-list"), note + (!list.length ? empty : xp.view === "so-do" ? (global ? xpRows(list) : xpMind(list)) : xpGrid(list.map(r => xpCard(r)))));
  xpWatchMind();
  xpSay(`${xpEl("xp-title").textContent}: ${list.length} nghề`);
}
function xpSay(text) { const el = xpEl("xp-live"); if (el.textContent !== text) el.textContent = text; }
// Đánh dấu thẻ của nghề đang mở xem nhanh.
function xpMark() {
  explore.querySelectorAll("[data-role]").forEach(a => a.dataset.role === selected?.role_id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}

// ---------- Dành cho bạn ----------
const xpBar = pct => `<div class="xp-fit"><span>Khớp ${pct}%</span><i style="--m:${pct}%" aria-hidden="true"></i></div>`;
const XP_GO = { new: "Thử công việc", progress: "Làm tiếp", submitted: "Xem kết quả" };
const xpTryLink = role => {
  if (!isPlayable(role)) return "";
  const a = missionActions(missions[role.mission_id], role);
  return `<a class="xp-pri" href="${escape(a.url)}">${XP_GO[a.status]}</a>`;
};
// Chọn nghề tiêu biểu: theo thứ tự xếp hạng, ưu tiên nghề khác lĩnh vực và nhóm nghề với những nghề đã chọn.
function pickDiverse(list, n, used) {
  const out = [];
  for (const pass of [x => !used.ind.has(x.role.industry_id) && !used.fn.has(x.role.function_id), x => !used.fn.has(x.role.function_id), () => true])
    for (const x of list) { if (out.length >= n) break; if (!out.includes(x) && pass(x)) { out.push(x); used.ind.add(x.role.industry_id); used.fn.add(x.role.function_id); } }
  return out;
}
const XP_TIER_NOTE = { best: "Khớp từ 70%, có liên hệ trực tiếp", adjacent: "Khớp từ 50%", stretch: "Khớp từ 30%, đúng sở thích" };
function xpInvite(title, text, url, label) {
  return `<div class="xp-invite"><img src="/nghe/vavi/HR_001.webp" alt="" width="456" height="508" decoding="async"><div><h2>${title}</h2><p>${text}</p><a class="xp-pri" href="${url}">${label}</a></div></div>`;
}
function xpPaintYou() {
  const st = profileStatus(), box = xpEl("xp-foryou");
  if (st !== "ready") {
    xpSay("Dành cho bạn");
    return xpSet(box, xpInvite(...({
      unconfirmed: ["Còn một bước nữa", "Trả lời 5 câu về sở thích để xem nghề gần với bạn.", "#/career-matching?buoc=interest", "Trả lời tiếp"],
      input: ["Hồ sơ của bạn đang làm dở", "Thông tin đã nhập vẫn còn. Hoàn tất để xem nghề gần với bạn.", "#/career-matching?buoc=info", "Hoàn tất hồ sơ"]
    }[st] ?? ["Nghề nào gần với bạn?", "Tải CV hoặc tự điền vài thông tin, khoảng 3 phút.", "#/career-matching?buoc=info", "Thêm hồ sơ"])));
  }
  const recs = window.flows.forYou().list.filter(x => x.tier);
  if (!recs.length) {
    xpSay("Chưa có nghề gợi ý");
    return xpSet(box, xpInvite("Chưa đủ thông tin để gợi ý", "Thêm trải nghiệm, kỹ năng hoặc làm một bài thử để có gợi ý đầu tiên.", "#/career-matching?buoc=info", "Cập nhật hồ sơ"));
  }
  const top = recs.reduce((a, b) => b.profile > a.profile ? b : a), role = top.role, rest = recs.filter(x => x !== top);
  const have = top.skills.filter(s => s.status !== "gap").slice(0, 3), gap = top.skills.filter(s => s.status === "gap").slice(0, 1);
  const used = { ind: new Set([role.industry_id]), fn: new Set([role.function_id]) };
  const count = t => recs.filter(x => x.tier === t).length;
  if (xp.tier && !rest.some(x => x.tier === xp.tier)) xp.tier = "";
  const shown = window.flows.TIERS.flatMap(([t]) => { const l = rest.filter(x => x.tier === t); return xp.tier ? (t === xp.tier ? l : []) : xp.all ? l : pickDiverse(l, XP_PER_TIER, used); });
  const total = xp.tier ? shown.length : rest.length;
  xpSet(box, `<div class="xp-bar"><h2>Gần với bạn nhất</h2><button type="button" class="xp-btn" data-xp-rules>Cách tính</button></div>
    <article class="xp-best">${xpImg(role.role_id, false)}<div>
      <span class="xp-level">${escape(tierLabel(top.tier))}</span><h3>${escape(role.role_name)}</h3><p class="xp-sub">${escape(role.role_name_vi)}</p>
      ${xpBar(top.profile)}<p>${escape(window.flows.reason(top))}</p>
      <div class="xp-skills">${have.map(s => `<span>${escape(s.skill)}</span>`).join("")}${gap.map(s => `<span class="gap">Cần thêm: ${escape(s.skill)}</span>`).join("")}</div>
      <div class="xp-acts">${xpTryLink(role)}<a ${xpLink(role, "xp-sec")}>Xem nghề</a></div></div></article>
    <div class="xp-levels" role="group" aria-label="Lọc theo mức gần">${window.flows.TIERS.map(([t, label]) => `<button type="button" data-tier="${t}" aria-pressed="${xp.tier === t}"${rest.some(x => x.tier === t) ? "" : " disabled"}><b>${escape(label)} · ${count(t)} nghề</b><span>${XP_TIER_NOTE[t]}</span></button>`).join("")}</div>
    ${shown.length ? xpGrid(shown.map(x => xpCard(x.role, `${escape(tierLabel(x.tier))} · Khớp ${x.profile}%`))) : ""}
    ${shown.length < total ? `<p class="xp-all"><button type="button" class="xp-btn" data-xp-all>Xem cả ${total} nghề</button></p>` : ""}
    <div class="xp-more"><span>Thêm kỹ năng và sở thích để có gợi ý sát hơn.</span><a class="ghost" href="#/career-matching?buoc=interest">Sửa sở thích</a><a href="#/career-matching?buoc=info">Cập nhật hồ sơ</a></div>`);
  xpSay(`Dành cho bạn: ${recs.length} nghề`);
}
// Phần gợi ý nằm dưới sáu cánh cửa: cuộn tới để thấy ngay.
function xpToEl(id) {
  const top = xpEl(id).getBoundingClientRect().top + scrollY - 84;
  scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}
function xpRules() {
  const r = window.flows.forYou(), q = r.bg.q ?? {}, items = r.a.items?.length ?? 0;
  const basis = [r.a.major && `ngành ${escape(r.a.major)}`, items && `${items} trải nghiệm`, r.ev.done.length && `${r.ev.done.length} bài thử đã làm`, (q.act?.length || q.style?.length || r.bg.likes?.length || r.bg.work?.length) && "5 câu sở thích"].filter(Boolean).join(", ") || "hồ sơ bạn đã xác nhận";
  const dlg = document.createElement("dialog"), from = document.activeElement;
  dlg.className = "vv-dialog xp-rules";
  dlg.setAttribute("aria-labelledby", "xp-rules-h");
  dlg.innerHTML = `<div class="vv-dialog-body"><header class="vv-dialog-head"><h2 id="xp-rules-h">Cách tính</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng">${xpIcon('<path d="M6 6l12 12M18 6 6 18"/>')}</button></header>
    <div class="xp-rules-body"><p>Gợi ý dựa trên ${basis}. Cập nhật ${new Date(r.at || Date.now()).toLocaleDateString("vi-VN")}.</p>${window.flows.rulesHtml()}</div></div>`;
  document.body.append(dlg);
  const close = () => { dlg.close(); dlg.remove(); from?.focus({ preventScroll: true }); };
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-x]")) close(); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.showModal();
}

// ---------- Xem nhanh ----------
// Nút Lưu và So sánh: chỉ đổi chữ, không vẽ lại tấm để ảnh không nháy.
function xpButtons() {
  if (!selected) return;
  const saved = isSaved(selected), comparing = readCompare().includes(selected.role_slug);
  const save = detail.querySelector("[data-save-role]"), cmp = detail.querySelector("[data-compare-role]");
  save.textContent = saved ? "Đã lưu" : "Lưu nghề"; save.setAttribute("aria-pressed", String(saved));
  cmp.textContent = comparing ? "Bỏ khỏi so sánh" : "So sánh nghề"; cmp.setAttribute("aria-pressed", String(comparing));
}
function renderDetail() {
  const role = selected, mission = isPlayable(role) ? missions[role.mission_id] : null, x = fitOf(role);
  const have = x?.skills.filter(s => s.status !== "gap").slice(0, 3) ?? [], gap = x?.skills.filter(s => s.status === "gap").slice(0, 2) ?? [];
  const fit = x ? xpBar(x.profile) + `<div class="xp-skills">${have.map(s => `<span>Đã có: ${escape(s.skill)}</span>`).join("")}${gap.map(s => `<span class="gap">Cần thêm: ${escape(s.skill)}</span>`).join("")}</div>`
    : `<p><a class="xp-text" href="${profileCta()[1]}">Thêm hồ sơ để xem mức khớp</a></p>`;
  detail.innerHTML = `<div class="xp-p-head">${xpImg(role.role_id, false).replace('alt=""', `alt="${escape(window.vvNghe?.[role.role_id]?.alt ?? "")}"`)}
      <button type="button" class="xp-x" data-xp-close aria-label="Đóng">${xpIcon('<path d="M6 6l12 12M18 6 6 18"/>')}</button>
      <details class="xp-menu"><summary aria-label="Thao tác khác">${xpIcon('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')}</summary><div>
        <button type="button" data-compare-role="${escape(role.role_slug)}"></button>
        <button type="button" data-vv="share" data-title="${escape(role.role_name)} · VAOVIEC." data-url="${escape("/" + rolePath(role))}">Chia sẻ</button></div></details>
      <img class="xp-p-vavi" src="/nghe/vavi/${role.role_id}.webp" alt="" width="456" height="508" decoding="async" onerror="this.remove()"></div>
    <div class="xp-p-body"><small>${escape(industryTabs[role.industry_id] ?? role.industry_group)} · ${escape(role.function)}</small>
      <h2 id="xp-p-title">${escape(role.role_name)}</h2><span class="xp-sub">${escape(role.role_name_vi)}</span>
      <p>${escape(role.role_description)}</p>${fit}
      ${mission ? `<div class="xp-mission"><b>${escape(mission.caseName)}</b>${escape(mission.company)} · ${escape(mission.duration)}${reviewedLine(mission)}</div>` : ""}</div>
    <div class="xp-p-foot">${xpTryLink(role)}<button type="button" class="xp-sec" data-open-details="${escape(role.role_slug)}">Chi tiết nghề</button><button type="button" class="xp-sec" data-save-role="${escape(role.role_slug)}"></button></div>`;
  xpButtons();
}
// Mở tấm xem nhanh cho nghề `selected`.
function xpShow() {
  window.vv?.recent.add({ type: "role", id: selected.role_slug, title: selected.role_name, sub: selected.role_name_vi, url: "/" + rolePath(selected) });
  detail.dataset.shown = selected.role_id;
  renderDetail();
  detail.scrollTop = 0;
  detail.inert = false;
  detail.setAttribute("aria-modal", String(XP_PHONE.matches));
  document.body.classList.add("xp-open");
  xpInert(XP_PHONE.matches); // điện thoại: tấm phủ kín màn hình, khoá phần phía sau
  xpMark();
  detail.focus({ preventScroll: true });
}
function xpHide() {
  if (!document.body.classList.contains("xp-open")) { selected = null; return; }
  const id = detail.dataset.shown;
  selected = null;
  document.body.classList.remove("xp-open");
  xpInert(false);
  xpMark();
  // Trả focus về thẻ vừa bấm trước khi khoá tấm.
  if (detail.contains(document.activeElement)) [...explore.querySelectorAll(`[data-role="${id}"]`)].find(a => a.offsetParent)?.focus({ preventScroll: true });
  detail.inert = true;
}
const xpInert = on => document.querySelectorAll("#explore, .site-header, .site-footer, .vv-bottomnav").forEach(el => { el.inert = on || (el === explore && explore.hidden); });
// Bấm thẻ: thêm một bước vào lịch sử để nút Quay lại (và vuốt lùi trên điện thoại) đóng tấm.
function xpOpenRole(role) {
  const open = !!selected, state = open ? history.state : { xpRole: true };
  selected = role;
  history[open ? "replaceState" : "pushState"](state, "", rolePath(role));
  mapMeta();
  xpShow();
}
function xpClose() {
  if (!selected) return;
  const pushed = history.state?.xpRole;
  xpHide();
  if (pushed) { xp.scroll = scrollY; history.back(); }
  else { history.replaceState(null, "", xpUrl()); mapMeta(); }
}

// Router (app.js) gọi khi đường dẫn là #/career-map, #/explore hoặc #/roles/<slug>.
function xpRoute(route) {
  const role = selected;
  if (!role) { xpHide(); xpRead(route); }
  else if (!(history.state?.xpRole && xp.ready)) xpRead("?linh-vuc=" + role.industry_id);
  xp.ready = true;
  xpPaint();
  if (role) xpShow();
  if (xp.scroll != null) { scrollTo({ top: xp.scroll, behavior: "instant" }); xp.scroll = null; }
}

// ---------- Sự kiện ----------
function openFilterPanel(open) {
  xpEl("filter-panel").hidden = !open;
  xpEl("filter-toggle").setAttribute("aria-expanded", String(open));
}
document.addEventListener("click", event => {
  const t = event.target;
  // Bấm ra ngoài tấm xem nhanh thì đóng (nút và liên kết khác tự xử lý bên dưới).
  if (selected && document.body.classList.contains("xp-open") && !t.closest("#detail, [data-role], dialog, a, .vv-toasts, .compare-tray") && t.isConnected && !(t.closest("button") && t.closest("#explore"))) return xpClose();
  if (t.closest("#detail")) {
    if (t.closest("[data-xp-close]")) return xpClose();
    const menu = detail.querySelector(".xp-menu[open]");
    if (menu && !t.closest("summary")) menu.open = false;
    return;
  }
  if (!t.closest("#explore")) return;
  const card = t.closest("[data-role]");
  if (card) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    return xpOpenRole(rolesById.get(card.dataset.role));
  }
  const b = t.closest("button");
  if (!b) return;
  if (b.dataset.door) { // cửa dẫn thẳng xuống sơ đồ của lĩnh vực đó
    xpGo({ ...XP_CLEAR, ind: b.dataset.door, fn: "", you: false, view: "so-do" });
    return xpToEl("xp-field");
  }
  if (b.dataset.branch != null) {
    const leaves = b.closest(".xp-row").lastElementChild, open = leaves.hidden;
    leaves.hidden = !open;
    b.setAttribute("aria-expanded", String(open));
    return xpLines(b.closest(".xp-mind"));
  }
  if (b.dataset.fn != null) return xpGo({ fn: b.dataset.fn });
  if (b.dataset.view) {
    try { localStorage.setItem(XP_VIEW_KEY, b.dataset.view); } catch { /* chặn lưu: chỉ không nhớ cho lần sau */ }
    return xpGo({ view: b.dataset.view }, false);
  }
  if (b.id === "xp-you") {
    xpGo(xp.you ? { you: false } : { ...XP_CLEAR, you: true });
    if (xp.you) xpToEl("xp-foryou");
    return;
  }
  if (b.id === "saved-filter") return xpGo({ saved: !xp.saved });
  if (b.dataset.xpReset != null) { xpGo(XP_CLEAR); search.focus(); return; }
  // Các nút còn lại không đổi đường dẫn: đóng tấm xem nhanh trước.
  xpClose();
  if (b.id === "filter-toggle") { const open = xpEl("filter-panel").hidden; openFilterPanel(open); if (open) skillInput.focus(); return; }
  if (b.dataset.tier) { xp.tier = xp.tier === b.dataset.tier ? "" : b.dataset.tier; xpPaint(); document.querySelector(`#xp-foryou [data-tier="${b.dataset.tier}"]`)?.focus({ preventScroll: true }); return; }
  if (b.dataset.xpAll != null) { const n = document.querySelectorAll("#xp-foryou .xp-card").length; xp.all = true; xpPaint(); document.querySelectorAll("#xp-foryou .xp-card")[n]?.focus({ preventScroll: true }); return; }
  if (b.dataset.xpRules != null) xpRules();
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !selected || document.querySelector("dialog[open]")) return;
  const menu = detail.querySelector(".xp-menu[open]");
  if (menu) { menu.open = false; menu.querySelector("summary").focus(); return; }
  event.preventDefault();
  xpClose();
});
xpEl("search").addEventListener("input", () => {
  const q = xpEl("search").value;
  // Bắt đầu tìm là một bước mới trong lịch sử; gõ tiếp thì chỉ cập nhật bước đó.
  xpGo({ q, you: false }, !normalize(xp.q) && !!normalize(q));
});
xpEl("skill-filter").addEventListener("input", () => xpGo({ skill: xpEl("skill-filter").value }, false));
xpEl("tool-filter").addEventListener("change", e => xpGo({ tool: e.target.value }));
xpEl("major-filter").addEventListener("change", e => xpGo({ major: e.target.value }));
