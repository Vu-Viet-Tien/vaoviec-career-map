// Hồ sơ trải nghiệm #/ho-so (thiết kế lại 23/12, docs/redesign-ho-so).
// Nạp SAU hub.js: dùng getSimulationProgress, featuredItems, publicItems, fitHtml, pfProof, pfShare… của hub.js;
// flows (matching.js) và escape, readJSON, workspacePath (app.js) được dùng khi vẽ trang.
// URL: ?muc=<mục> cuộn tới mục (subnav.js) · ?loc=tat-ca|dang-lam|da-nop|yeu-thich mở sẵn bộ lọc, hiện hết bài
//      ?xem=nha-tuyen-dung chế độ Xem như nhà tuyển dụng.
// Mọi con số lấy từ getSimulationProgress(): bài đang làm, bài đã nộp, bài đạt chuẩn, phiên bản đã nộp.

const PS_LOC = { "tat-ca": "all", "dang-lam": "progress", "da-nop": "submitted", "yeu-thich": "fav" };
const PS_ROWS = 3, PS_CARDS = 2;
// status null: tự chọn "Đang làm" nếu có bài đang làm, ngược lại "Tất cả".
const pfState = { q: "", field: "", status: null, sort: "recent", all: false, allCards: false, tools: false, exp: false, bio: false, print: false, hash: "" };
const PS_IC = {
  more: '<svg class="ps-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/></svg>',
  star: '<svg class="ps-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/></svg>',
  ok: '<svg class="ps-i ok" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  no: '<svg class="ps-i no" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/></svg>',
  filter: '<svg class="ps-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  camera: '<svg class="ps-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  eye: '<svg class="ps-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12c1-2.5 4.5-7 9.5-7s8.5 4.5 9.5 7c-1 2.5-4.5 7-9.5 7s-8.5-4.5-9.5-7z"/><circle cx="12" cy="12" r="3"/></svg>'
};
const PS_LINKS = { linkedin: "LinkedIn", github: "GitHub", portfolio: "Portfolio" };
const psArrow = '<span aria-hidden="true">→</span>';
const psQuery = () => new URLSearchParams(location.hash.split("?")[1] ?? "");
const psRecruiter = () => pfState.print || psQuery().get("xem") === "nha-tuyen-dung";
const psKeyOf = x => x.mission.storageKey;
const psByKey = key => getSimulationProgress().started.find(x => psKeyOf(x) === key);
const psNextVersion = info => info.versions.length + 1;
const psLast = info => [...info.past, ...info.versions].sort((a, b) => a.at - b.at).at(-1) ?? null;
const psDot = x => `<span class="ps-dot" style="--dot:${x.tone.dot}" aria-hidden="true"></span>`;
// Thông báo kết quả lọc cho trình đọc màn hình: vùng cố định ngoài #profile vì trang được vẽ lại sau mỗi thao tác.
function psSay(text) {
  let el = document.querySelector("#ps-live");
  if (!el) { el = Object.assign(document.createElement("p"), { id: "ps-live", className: "vv-sr" }); el.setAttribute("aria-live", "polite"); document.body.append(el); }
  setTimeout(() => { el.textContent = text; }, 60);
}

// ---------- Nút ⋯ mở menu ----------
// items: { label, attrs (thuộc tính data-*), href, checked (true/false: mục bật tắt), danger }
let psMenuId = 0;
function psMenu(label, items, focusKey) {
  const id = "ps-menu-" + ++psMenuId;
  return `<div class="ps-menu pf-noprint"><button type="button" class="ps-more" data-ps-menu="${escape(focusKey)}" aria-haspopup="menu" aria-expanded="false" aria-controls="${id}" aria-label="${escape(label)}">${PS_IC.more}</button>
    <div class="ps-menu-list" id="${id}" role="menu" aria-label="${escape(label)}" hidden>${items.filter(Boolean).map(i => {
      const role = i.checked == null ? 'role="menuitem"' : `role="menuitemcheckbox" aria-checked="${i.checked}"`;
      const body = `${escape(i.label)}${i.checked ? PS_IC.ok : ""}`;
      return i.href ? `<a ${role} tabindex="-1" href="${escape(i.href)}">${body}</a>` : `<button type="button" ${role} tabindex="-1"${i.danger ? ' class="danger"' : ""} ${i.attrs}>${body}</button>`;
    }).join("")}</div></div>`;
}
const psOpenMenu = () => document.querySelector("#profile .ps-more[aria-expanded='true']");
function psToggleMenu(btn, open, where = "first") {
  const list = document.getElementById(btn.getAttribute("aria-controls"));
  btn.setAttribute("aria-expanded", String(open));
  if (!list) return;
  list.hidden = !open;
  if (!open) return;
  // Gần mép dưới màn hình thì mở lên trên.
  list.classList.remove("up");
  const r = list.getBoundingClientRect(), nav = document.querySelector(".vv-bottomnav");
  if (r.bottom > innerHeight - (nav?.offsetHeight ?? 0) - 8 && btn.getBoundingClientRect().top - r.height > 80) list.classList.add("up");
  const all = [...list.children];
  (where === "last" ? all.at(-1) : all[0])?.focus({ preventScroll: true });
}
const psItemMenu = (x, extra = []) => {
  const { info, role, mission } = x, key = psKeyOf(x), k = escape(key), prefs = pfPrefs();
  const passed = isPassed(info), feat = featuredItems().some(y => psKeyOf(y) === key);
  const proofs = (typeof readAccount === "function" ? readAccount() : null)?.proofs;
  return psMenu(`Thêm thao tác cho ${role.role_name}`, [
    ...extra,
    { label: "Về nghề này", href: "#/roles/" + role.role_slug },
    info.status === "progress" && info.everSubmitted && { label: `Xem bài đã nộp (${info.versions.length + info.pastVersions} bản)`, attrs: `data-ps-review="${k}"` },
    { label: "Yêu thích", attrs: `data-pf-fav="${k}"`, checked: prefs.favorites.includes(key) },
    passed && info.status === "progress" && { label: "Bài nổi bật", attrs: `data-pf-feat="${k}"`, checked: feat },
    { label: info.interest ? "Sửa đánh giá mức hứng thú" : "Đánh giá mức hứng thú", attrs: `data-ps-rate="${k}"` },
    proofCandidate(x) && { label: proofs?.[key] ? "Link minh chứng" : "Tạo link minh chứng", attrs: `data-pf-proof="${k}"` },
    window.hubX && { label: "Ẩn khỏi hồ sơ công khai", attrs: `data-pf-hide="${k}"`, checked: hubX.isHidden(key) },
    { label: "Làm lại từ đầu", attrs: `data-restart="${escape(workspacePath(mission, role))}" data-name="${escape(role.role_name)}"`, danger: true }
  ], key);
};

// ---------- Thẻ và hàng ----------
function psRow(x) {
  const { info, role, mission } = x, p = info.progress, step = p ? Math.min(p.done + 1, p.total) : 0;
  return `<li class="ps-row">${psDot(x)}
    <div class="ps-row-main"><p class="ps-row-title"><strong>${escape(role.role_name)}</strong>${info.mode ? `<span>${escape(MODE_LABELS[info.mode] ?? info.mode)}</span>` : ""}${info.everSubmitted ? "<span>Đang làm lại</span>" : ""}<span class="vv-sr">${escape(x.tone.label)}</span></p>
      <p class="ps-sub">${escape(mission.caseName)}${info.updatedAt ? ` · ${ago(info.updatedAt)}` : ""}</p>
      ${p ? `<div class="ps-step"><span class="ps-bar" role="progressbar" aria-label="Tiến độ ${escape(role.role_name)}" aria-valuemin="0" aria-valuemax="${p.total}" aria-valuenow="${p.done}" aria-valuetext="Bước ${step} trên ${p.total}"><i style="width:${Math.round(p.done / p.total * 100)}%"></i></span><span>Bước ${step}/${p.total} · Tiếp theo: ${escape(p.label)}</span></div>` : `<p class="ps-sub">Đã bắt đầu</p>`}</div>
    <a class="ps-btn sm" href="${escape(workspacePath(mission, role))}" aria-label="Tiếp tục ${escape(role.role_name)}">Tiếp tục</a>
    ${psItemMenu(x)}</li>`;
}
const psScore = (score, small = "") => score
  ? `<div class="ps-score${small}"><b class="${score.pass >= 2 ? "ok" : "no"}">${score.pass}<small>/${score.total}</small></b>${small ? "" : `<span class="vv-sr"> tiêu chí Đạt</span>`}</div>` : "";
const psVerdict = v => passedVersion(v) ? '<span class="ps-tag ok">Đạt chuẩn</span>' : v?.score ? '<span class="ps-tag err">Chưa đạt</span>' : `<span class="ps-tag">${v?.pending ? "AI đang chấm" : "Chưa có điểm"}</span>`;
// Bài đã nộp. pub: người xem ngoài thấy bản tốt nhất, không có nút sửa và không có nhận xét của AI.
function psCard(x, pub = false) {
  const { info, role, mission } = x, key = psKeyOf(x), k = escape(key);
  const v = pub ? bestVersion(info) : psLast(info), best = bestVersion(info);
  const feat = featuredItems().some(y => psKeyOf(y) === key), passed = isPassed(info);
  const mode = v?.mode || (v && !v.past ? info.mode : ""), mins = minutesOf(mission);
  const crit = v?.score?.criteria ?? [];
  const row = c => `${c.ok ? PS_IC.ok : PS_IC.no}<span>${escape(c.title)}<span class="vv-sr">: ${c.ok ? "Đạt" : "Cần bổ sung"}</span></span>`;
  return `<article class="ps-card ps-done" aria-labelledby="ps-c-${k}">
    <div class="ps-done-head"><div><p class="ps-kind">${pub ? "" : "ĐÃ NỘP · "}${escape(x.tone.label.toLocaleUpperCase("vi"))}</p>
        <h3 id="ps-c-${k}">${escape(role.role_name)} · ${escape(mission.caseName)}</h3>
        <p class="ps-sub">${v ? `Bản ${v.version}${v.at ? ` · nộp ${escape(fullDate(v.at))}` : ""}` : ""}${mode ? ` · ${escape(MODE_LABELS[mode] ?? mode)}` : ""}${mins ? ` · làm trong ${mins} phút` : ""}</p>
        ${!pub && best && v !== best && best.score.pass > (v.score?.pass ?? -1) ? `<p class="ps-sub">Bản tốt nhất: ${best.past ? "lượt trước, " : ""}bản ${best.version}, đạt ${best.score.pass}/${best.score.total} tiêu chí</p>` : ""}</div>
      <div class="ps-result">${psScore(v?.score)}${psVerdict(v)}</div></div>
    ${crit.length ? `<ul class="ps-crit">${crit.map(c => `<li>${pub ? `<span class="ps-crit-item">${row(c)}</span>` : `<button type="button" class="ps-crit-item" data-ps-review="${k}" data-crit="${escape(c.id)}" data-v="${escape(v.id)}">${row(c)}</button>`}</li>`).join("")}</ul>`
      : pub ? "" : `<p class="ps-sub">${v?.pending ? "AI đang chấm bản này. Kết quả sẽ hiện ở đây khi có." : "Bản này chưa có kết quả AI. Mở bài trong Workspace để chấm lại."}</p>`}
    ${pub ? "" : `<div class="ps-done-foot"><label class="ps-check"><input type="checkbox" data-ps-hide="${k}"${window.hubX?.isHidden(key) ? " checked" : ""}>Ẩn khỏi hồ sơ công khai</label>
      <div class="ps-acts">${passed ? `<button type="button" class="ps-btn ghost sm" data-pf-feat="${k}" aria-pressed="${feat}">${feat ? "Bỏ nổi bật" : "Đánh dấu nổi bật"}</button>` : ""}
        <button type="button" class="ps-btn ghost sm" data-ps-review="${k}">Xem nhận xét</button>
        <a class="ps-btn sm" href="${escape(workspacePath(mission, role))}">Làm lại bản ${psNextVersion(info)}</a>${psItemMenu(x)}</div></div>`}
  </article>`;
}
function psFeatured(sim, pub) {
  const list = featuredItems(sim.started).filter(x => !pub || publicItems([x]).length);
  if (pub && !list.length) return "";
  const signed = !!(typeof readAccount === "function" ? readAccount() : null)?.id;
  const any = sim.passed.length > 0, cont = sim.progress[0];
  const card = (x, i) => {
    const v = bestVersion(x.info), k = escape(psKeyOf(x)), pos = `data-pf-move="${k}"`;
    return `<li class="ps-feat"><div class="ps-feat-top">${psScore(v.score, " sm")}<span class="ps-sub">tiêu chí Đạt</span>${pub ? "" : psMenu(`Thêm thao tác cho bài nổi bật ${x.role.role_name}`, [
        i > 0 && { label: "Đưa lên trước", attrs: `${pos} data-dir="-1"` }, i < list.length - 1 && { label: "Đưa ra sau", attrs: `${pos} data-dir="1"` },
        window.hubX && v.sub && { label: "Xem như người xem hồ sơ", attrs: `data-pf-detail="${k}"` },
        proofCandidate(x) && { label: "Link minh chứng", attrs: `data-pf-proof="${k}"` }], "feat-" + psKeyOf(x))}</div>
      <h3>${escape(x.role.role_name)}</h3><p class="ps-sub">${escape(x.mission.caseName)}${!pub && window.hubX?.isHidden(psKeyOf(x)) ? " · đang ẩn, nhà tuyển dụng không thấy" : ""}</p>
      ${pub ? (v.sub && window.hubX ? `<button type="button" class="ps-link" data-pf-detail="${k}">Xem bài nộp và nhận xét ${psArrow}</button>` : "")
        : `<button type="button" class="ps-link" data-pf-feat="${k}">Bỏ ghim</button>`}</li>`;
  };
  return `<section class="ps-card" aria-labelledby="ps-feat"><div class="ps-h"><h2 id="ps-feat">Bài nổi bật</h2>${pub ? "" : '<span class="ps-sub">Nhà tuyển dụng thấy phần này đầu tiên</span>'}</div>
    ${list.length ? `<ul class="ps-grid3">${list.map(card).join("")}</ul>${!pub && sim.passed.length > list.length && list.length < FEATURED_MAX ? '<button type="button" class="ps-link" data-ps="pick">Chọn thêm bài nổi bật</button>' : ""}`
      : `<div class="ps-empty">${PS_IC.star}<div><strong>Chưa có bài nổi bật</strong><p>Chọn tối đa ${FEATURED_MAX} bài đạt chuẩn để ghim lên đầu hồ sơ. ${any ? `Bạn có ${sim.passed.length} bài đạt từ 2/4 tiêu chí, ghim được ngay tại đây hoặc trên thẻ bài làm.` : "Hiện bạn chưa có bài nào đạt từ 2/4 tiêu chí."}</p></div>
        ${any ? '<button type="button" class="ps-btn" data-ps="pick">Chọn bài nổi bật</button>' : `<a class="ps-btn" href="${cont ? escape(workspacePath(cont.mission, cont.role)) : "#/trai-nghiem"}">Hoàn thành một bài</a>`}</div>`}
    ${pub || !signed ? "" : `<div class="ps-posts pf-noprint" data-cd-featured></div><p class="ps-sub pf-noprint">Bài viết bạn đã đăng ở Cộng đồng cũng ghim được vào đây: mở bài, bấm “Ghim lên hồ sơ”. <a href="#/cong-dong?tab=cua-toi">Bài của tôi</a></p>`}</section>`;
}
function psWork(sim) {
  const s = pfState, favs = pfPrefs().favorites, isFav = x => favs.includes(psKeyOf(x));
  const counts = { all: sim.started.length, progress: sim.progress.length, submitted: sim.submitted.length, fav: sim.started.filter(isFav).length };
  if (!counts.all) return `<section class="ps-card" aria-labelledby="ps-work"><div class="ps-h"><h2 id="ps-work">Bài làm</h2></div>
    <div class="ps-empty"><div><strong>Bạn chưa làm bài nào</strong><p>Làm một mô phỏng 15–20 phút. Tiến độ, bài nộp và nhận xét sẽ tự hiện ở đây.</p></div><a class="ps-btn" href="#/trai-nghiem">Chọn mô phỏng đầu tiên</a></div></section>`;
  const status = s.status ?? (counts.progress ? "progress" : "all");
  const scoreOf = x => { const b = bestVersion(x.info); return b ? b.score.pass / b.score.total : -1; };
  const at = x => Math.max(x.info.lastSubmittedAt, x.info.updatedAt);
  const sort = (a, b) => s.sort === "oldest" ? at(a) - at(b) : s.sort === "score" ? scoreOf(b) - scoreOf(a) : s.sort === "name" ? a.role.role_name.localeCompare(b.role.role_name, "vi") : at(b) - at(a);
  const match = x => matchItem(x, s.q) && (!s.field || x.role.industry_id === s.field) && (status !== "fav" || isFav(x));
  const rows = status === "submitted" ? [] : sim.progress.filter(match).sort(sort);
  const cards = sim.submitted.filter(match).sort(sort);
  const cut = s.all ? rows : rows.slice(0, PS_ROWS), cutC = s.allCards || status === "submitted" ? cards : cards.slice(0, PS_CARDS);
  const loc = Object.keys(PS_LOC).find(k => PS_LOC[k] === status);
  const narrowed = !!(s.q || s.field);
  const none = !rows.length && !cards.length;
  const foot = none ? "" : rows.length ? `<div class="ps-foot"><span>Hiện ${cut.length} trên ${rows.length} bài đang làm</span>${rows.length > PS_ROWS ? s.all ? '<button type="button" class="ps-link" data-ps="less">Thu gọn</button>' : `<a class="ps-link" href="#/ho-so?muc=bai-lam&loc=${loc}" data-ps="all">Xem tất cả ${rows.length} ${psArrow}</a>` : ""}</div>`
    : `<div class="ps-foot"><span>${status === "progress" ? "Không có bài đang làm nào khớp bộ lọc." : `${cards.length} bài đã nộp, xem bên dưới.`}</span></div>`;
  return `<section class="ps-card ps-work" aria-labelledby="ps-work"><div class="ps-work-head"><h2 id="ps-work">Bài làm <small>${counts.all}</small></h2>
      <div class="ps-chips" role="group" aria-label="Lọc bài làm">${[["all", "Tất cả"], ["progress", "Đang làm"], ["submitted", "Đã nộp"], ["fav", "Yêu thích"]].map(([k, l]) => `<button type="button" data-pf-status="${k}" aria-pressed="${status === k}">${l} ${counts[k]}</button>`).join("")}
        <button type="button" class="ps-filter" data-ps="tools" aria-expanded="${s.tools}" aria-controls="ps-tools">${PS_IC.filter}Bộ lọc${narrowed || s.sort !== "recent" ? '<span class="vv-sr"> (đang áp dụng)</span><i aria-hidden="true"></i>' : ""}</button></div></div>
    <div class="ps-tools" id="ps-tools"${s.tools ? "" : " hidden"}><label>Tìm bài làm<input id="pf-q" type="search" placeholder="Tên nghề, công ty, tình huống" value="${escape(s.q)}"></label>
      <label>Lĩnh vực<select id="pf-field"><option value="">Mọi lĩnh vực</option>${[...sim.fields].map(f => `<option value="${f}"${s.field === f ? " selected" : ""}>${escape(INDUSTRY_TONES[f]?.label ?? f)}</option>`).join("")}</select></label>
      <label>Sắp xếp<select id="pf-sort">${[["recent", "Mới nhất"], ["oldest", "Cũ nhất"], ["score", "Điểm cao nhất"], ["name", "Tên A–Z"]].map(([k, l]) => `<option value="${k}"${s.sort === k ? " selected" : ""}>${l}</option>`).join("")}</select></label></div>
    ${cut.length ? `<ul class="ps-rows">${cut.map(psRow).join("")}</ul>` : ""}
    ${none ? `<div class="ps-none"><strong>${status === "fav" && !counts.fav ? "Chưa có bài yêu thích" : "Không có bài làm nào khớp bộ lọc"}</strong><p>${status === "fav" && !counts.fav ? "Mở nút ba chấm trên một bài làm và chọn “Yêu thích” để lưu vào đây." : "Đổi từ khoá hoặc bỏ bớt điều kiện lọc."}</p><button type="button" class="ps-btn ghost sm" data-pf-reset>${narrowed ? "Xoá bộ lọc" : "Xem tất cả bài làm"}</button></div>` : ""}${foot}</section>
    ${cutC.map(x => psCard(x)).join("")}
    ${cards.length > cutC.length ? `<a class="ps-link ps-morecards" href="#/ho-so?muc=bai-lam&loc=da-nop" data-ps="cards">Xem tất cả ${cards.length} bài đã nộp ${psArrow}</a>` : ""}`;
}
function psPublicWork(items) {
  const list = items.filter(x => !featuredItems().some(y => psKeyOf(y) === psKeyOf(x))).sort((a, b) => b.info.lastSubmittedAt - a.info.lastSubmittedAt);
  if (!items.length) return `<section class="ps-card" aria-labelledby="ps-work"><div class="ps-h"><h2 id="ps-work">Bài làm</h2></div><p class="ps-sub">Chưa có bài làm nào được công khai.</p></section>`;
  if (!list.length) return "";
  return `<section class="ps-stack" aria-labelledby="ps-work"><h2 id="ps-work">Bài làm đã nộp <small>${list.length}</small></h2>${list.map(x => psCard(x, true)).join("")}</section>`;
}
function psJourney(sim, pub, pubItems) {
  const j = window.flows?.journeyData() ?? { self: [], inferred: [], picks: [], hasBasis: false };
  const self = pub ? j.self.map(hideContacts) : j.self, open = pfState.exp || pub;
  const passed = pub ? pubItems.filter(x => isPassed(x.info)) : sim.passed;
  const skills = window.hubX ? hubX.shownSkills(passed) : [];
  const next = sim.progress[0] ?? sim.submitted.find(x => !isPassed(x.info));
  const edit = "#/career-matching?buoc=info";
  return `<section class="ps-card" aria-labelledby="ps-journey"><div class="ps-h"><h2 id="ps-journey">Hành trình nghề nghiệp</h2>${pub ? "" : `<a class="ps-link" href="${edit}">Sửa thông tin nền</a>`}</div>
    <div class="ps-grid3${pub ? " two" : ""}">
      <div class="ps-src"><div class="ps-src-h"><h3>Kinh nghiệm</h3><span class="ps-tag">${pub ? "Tự khai" : "Bạn tự khai"}</span></div>
        ${self.length ? `<ul id="ps-exp">${(open ? self : self.slice(0, 3)).map(t => `<li>${escape(t)}</li>`).join("")}</ul>${self.length > 3 && !pub ? `<button type="button" class="ps-link sm" data-ps="exp" aria-expanded="${open}" aria-controls="ps-exp">${open ? "Thu gọn" : `+${self.length - 3} mục khác`}</button>` : ""}`
          : `<p>${pub ? "Chưa có thông tin." : "Chưa có. Thêm CV hoặc kể vài trải nghiệm của bạn."}</p>${pub ? "" : `<a class="ps-link sm end" href="${edit}">Thêm kinh nghiệm ${psArrow}</a>`}`}</div>
      ${pub ? "" : `<div class="ps-src"><div class="ps-src-h"><h3>Năng lực</h3><span class="ps-tag warn">Chưa kiểm chứng</span></div>
        ${j.inferred.length ? `<ul class="ps-caps">${j.inferred.map(t => `<li>${escape(t)}</li>`).join("")}</ul><p class="ps-hint">AI suy ra từ thông tin bạn khai. Làm mô phỏng để kiểm chứng.</p>` : "<p>Chưa có. Năng lực được AI suy ra sau khi bạn tạo hồ sơ nền tảng.</p>"}</div>`}
      <div class="ps-src"><div class="ps-src-h"><h3>Minh chứng</h3><span class="ps-tag ok">Từ mô phỏng</span></div>
        ${passed.length ? `<ul>${passed.slice(0, pub ? 20 : 3).map(x => { const b = bestVersion(x.info); return `<li>${escape(x.role.role_name)}: đạt ${b.score.pass}/${b.score.total} tiêu chí</li>`; }).join("")}</ul>${skills.length ? `<ul class="ps-caps" aria-label="Kỹ năng đã thể hiện">${skills.slice(0, pub ? 30 : 6).map(s => `<li class="ok">${s.src && !pub ? `<button type="button" data-pf-skill="${escape(s.skill)}" aria-label="Mở bài làm thể hiện ${escape(s.skill)}">${escape(s.skill)}</button>` : escape(s.skill)}</li>`).join("")}</ul>` : ""}<p class="ps-hint">Do AI của VAOVIEC chấm bài mô phỏng, không phải chứng chỉ.</p>${pub ? "" : `<a class="ps-link sm end" href="#/hanh-trinh">Năng lực cập nhật ${psArrow}</a>`}`
          : `<p>Chưa có.${pub ? "" : " Bài đạt từ 2/4 tiêu chí sẽ thành minh chứng ở đây."}</p>${pub ? "" : next ? `<a class="ps-link sm end" href="${escape(workspacePath(next.mission, next.role))}">Làm tiếp ${escape(next.role.role_name)} ${psArrow}</a>` : `<a class="ps-link sm end" href="#/trai-nghiem">Chọn mô phỏng để làm ${psArrow}</a>`}`}</div>
    </div></section>`;
}
// Nghề nên thử tiếp: Hợp nghề trước, rồi bản đồ nghề của bạn, rồi nghề liên quan hoặc cùng lĩnh vực với nghề đã thử.
function psNext(sim) {
  if (!sim.untried.length) return "";
  const picks = window.flows?.journeyData().picks ?? [], fit = fitSuggestions(sim.started).slice(0, 2).map(r => r.x);
  const map = picks.map(r => sim.untried.find(x => x.role === r)).filter(Boolean);
  const list = [...new Map([...fit, ...map, ...suggestions(sim.list)].map(x => [x.id, x])).values()].filter(x => x.info.status === "new").slice(0, 3);
  return `<section class="ps-card pf-noprint" aria-labelledby="ps-next"><div class="ps-h"><h2 id="ps-next">Nghề nên thử tiếp</h2><a class="ps-link" href="#/trai-nghiem?trang-thai=chua-lam">Xem ${sim.untried.length} nghề chưa thử ${psArrow}</a></div>
    <ul class="ps-grid3">${list.map(x => `<li><a class="ps-next" href="#/trai-nghiem/${escape(x.role.role_slug)}"><strong>${escape(x.role.role_name)}</strong><span>${escape(x.tone.label)} · ${escape(x.mission.duration)}</span></a></li>`).join("")}</ul>
    <p class="ps-sub">${map.length || fit.length ? `Gợi ý từ ${[fit.length && "đánh giá của bạn", map.length && "bản đồ nghề của bạn"].filter(Boolean).join(" và ")}. <a href="#/career-map?for-you">Mở bản đồ nghề</a> · <a href="#/career-matching?buoc=interest">Sửa sở thích</a>` : `Gợi ý theo nghề bạn đã thử. <a href="#/career-map?for-you">Tạo bản đồ nghề</a> để có gợi ý sát với bạn hơn.`}</p></section>`;
}

// ---------- Cột phụ ----------
function psTodo(sim, comp) {
  if (!comp) return "";
  const miss = new Map(comp.missing.map(m => [m.id, m])), cont = sim.progress[0] ?? sim.submitted[0];
  const step = (id, label) => miss.has(id) && `<li><button type="button" data-vv="complete-profile" data-step="${id === "name" ? "study" : id}">${label}${psArrow}</button></li>`;
  const feat = featuredItems(sim.started).length;
  const todo = [
    step("bio", "Viết giới thiệu bản thân"),
    !sim.passed.length && `<li><a href="${cont ? escape(workspacePath(cont.mission, cont.role)) : "#/trai-nghiem"}">Nộp một bài đạt chuẩn${psArrow}</a></li>`,
    !feat && (sim.passed.length ? `<li><button type="button" data-ps="pick">Chọn bài nổi bật${psArrow}</button></li>` : `<li><a href="#/ho-so?muc=noi-bat" data-muc="noi-bat">Chọn bài nổi bật${psArrow}</a></li>`),
    step("name", "Thêm tên hiển thị"), step("study", "Thêm trường và chuyên ngành"), step("cohort", "Thêm khoá học"), step("avatar", "Thêm ảnh đại diện"), step("skills", "Thêm ít nhất 3 kỹ năng"), step("links", "Thêm liên kết LinkedIn, GitHub hoặc Portfolio"), step("cv", "Tải CV lên")
  ].filter(Boolean);
  return `<section class="ps-card ps-side ps-comp" aria-labelledby="ps-comp"><div class="ps-h"><h2 id="ps-comp">Hồ sơ hoàn thiện</h2><b>${comp.pct}%</b></div>
    <span class="ps-bar lg" role="progressbar" aria-labelledby="ps-comp" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${comp.pct}"><i style="width:${comp.pct}%"></i></span>
    ${todo.length ? `<h3>VIỆC TIẾP THEO</h3><ul class="ps-todo">${todo.slice(0, 3).join("")}</ul>` : "<p>Hồ sơ đã đủ mọi mục.</p>"}
    ${comp.missing.length > 1 ? `<button type="button" class="ps-link sm" data-vv="complete-profile">Điền lần lượt ${comp.missing.length} mục còn thiếu</button>` : ""}</section>`;
}
function psStats(sim) {
  const li = (n, l, of = "") => `<li><b>${n}${of ? `<small>/${of}</small>` : ""}</b><span>${l}</span></li>`;
  return `<section class="ps-card ps-side" aria-labelledby="ps-stats"><h2 id="ps-stats" class="vv-sr">Số liệu</h2>
    <ul class="ps-stats">${li(sim.submitted.length, "bài đã nộp")}${li(sim.progress.length, "bài đang làm")}${li(sim.passed.length, "bài đạt chuẩn")}${li(sim.fields.size, "lĩnh vực đã thử", Object.keys(INDUSTRY_TONES).length)}</ul>
    ${sim.versions > sim.submitted.length ? `<p class="ps-hint">Tổng cộng ${sim.versions} phiên bản đã nộp, tính cả các lần nộp lại${sim.progress.some(x => x.info.everSubmitted) ? " và bài đang làm lại" : ""}.</p>` : ""}
    <a class="ps-link" href="#/thong-ke">Xem thống kê và mục tiêu ${psArrow}</a></section>`;
}
function psFit(sim) {
  const list = sim.started, rated = list.filter(x => INTEREST_Y[x.info.interest] != null), left = list.length - rated.length, dots = fitDots(list);
  const detail = rated.length >= 2 || list.some(x => interestOf(x).tasks || interestOf(x).liked?.length);
  return `<section class="ps-card ps-side ps-fit" aria-labelledby="ps-fit"><h2 id="ps-fit">Hợp nghề</h2>
    <p>Cho biết bạn thấy mỗi nghề thế nào sau khi làm. VAOVIEC so theo hai trục thích và làm tốt để gợi ý nghề nên đi tiếp.</p>
    ${rated.length >= 2 ? dots.length ? `<div class="ps-plot" role="img" aria-label="Biểu đồ thích và làm tốt: ${escape(dots.map(d => `${d.x.role.role_name} đạt ${d.b.score.pass}/${d.b.score.total} tiêu chí, ${d.f.level.toLowerCase()}`).join("; "))}">${dots.map(d => `<i style="left:${(8 + d.b.score.pass / d.b.score.total * 84).toFixed(1)}%;bottom:${(8 + INTEREST_Y[d.f.level] * 84).toFixed(1)}%" title="${escape(d.x.role.role_name)}"></i>`).join("")}<span class="x">Làm tốt</span><span class="y">Thích</span></div>` : "<p>Nộp một bài đã đánh giá để có dữ liệu cho trục làm tốt.</p>" : ""}
    ${list.length ? `<p class="ps-count">${rated.length}/${list.length} bài đã đánh giá</p>
    <div class="ps-acts"><button type="button" class="ps-btn white" data-ps-rate="*">${left ? `Đánh giá nhanh ${left} bài` : "Xem lại đánh giá"}</button>${detail ? `<button type="button" class="ps-link" data-ps="fit">Xem chi tiết ${psArrow}</button>` : ""}</div>` : `<a class="ps-btn white" href="#/trai-nghiem">Thử một nghề</a>`}</section>`;
}
const psApply = () => `<section class="ps-card ps-side" aria-labelledby="ps-apply"><h2 id="ps-apply">Dùng hồ sơ để ứng tuyển</h2>
    <a class="ps-link" href="#/ung-tuyen?tab=cv">Tạo CV từ bài làm ${psArrow}</a><a class="ps-link" href="#/ung-tuyen?tab=jd">Đối chiếu với một JD ${psArrow}</a><button type="button" class="ps-link" data-pf="pdf">Xuất hồ sơ PDF ${psArrow}</button></section>`;

// ---------- Trang ----------
function renderProfile() {
  const page = document.querySelector("#profile"), s = pfState, qs = psQuery();
  // Đọc ?loc= một lần cho mỗi URL, để bấm chip lọc sau đó không bị URL cũ ghi đè.
  if (s.hash !== location.hash) { s.hash = location.hash; const st = PS_LOC[qs.get("loc")]; if (st) { s.status = st; s.all = s.allCards = true; } }
  const pub = psRecruiter(), sim = getSimulationProgress(), pubItems = pub ? publicItems(sim.list) : [];
  const vvOk = !!window.vv, p = vvOk ? vv.profile() : {}, account = typeof readAccount === "function" ? readAccount() : null;
  const name = (vvOk ? vv.displayName() : account?.name?.trim()) || "";
  const bio = pub ? hideContacts(p.bio).trim() : (p.bio ?? "").trim(), longBio = bio.length > 170 || bio.split("\n").length > 2;
  const headline = [p.major, p.university || account?.school, p.cohort].filter(Boolean).join(" · ");
  const links = Object.entries(PS_LINKS).filter(([k]) => p.links?.[k]);
  const base = "#/ho-so?" + (pub ? "xem=nha-tuyen-dung&" : "") + "muc=";
  const tabs = [["tong-quan", "Tổng quan"], ["bai-lam", "Bài làm", pub ? pubItems.length : sim.started.length], ["hanh-trinh", "Hành trình nghề nghiệp"], ...(pub ? [] : [["hop-nghe", "Hợp nghề"]])];
  const current = window.vvMuc?.() ?? "tong-quan";
  psMenuId = 0;
  page.classList.add("ps-page");
  page.classList.toggle("is-public", pub);
  page.innerHTML = `
    ${pub ? `<div class="ps-viewing pf-noprint" role="status">${PS_IC.eye}<span><strong>Bạn đang xem như nhà tuyển dụng</strong><small>Email, số điện thoại, bài đang làm và bài đã ẩn không hiện ở đây. Liên kết chia sẻ chưa gồm mục Kinh nghiệm.</small></span><button type="button" class="ps-link" data-pf="preview">Xem bản trong liên kết</button><a class="ps-btn white sm" href="#/ho-so">Thoát</a></div>` : ""}
    <section class="ps-card ps-head" aria-label="Thông tin chính">
      <div class="ps-cover"${p.cover ? ` style="background-image:url('${escape(p.cover)}')"` : ""}>${pub ? "" : `<button type="button" class="ps-cover-btn pf-noprint" data-vv="edit-profile" data-section="photo">${PS_IC.camera}${p.cover ? "Đổi ảnh bìa" : "Thêm ảnh bìa"}</button>`}</div>
      <div class="ps-id">
        ${pub ? `<span class="ps-avatar">${vvOk ? vv.avatarHTML() : ""}</span>` : `<button type="button" class="ps-avatar" data-vv="edit-profile" data-section="photo" aria-label="Đổi ảnh đại diện">${vvOk ? vv.avatarHTML() : ""}<span class="ps-cam pf-noprint">${PS_IC.camera}</span></button>`}
        <div class="ps-who"><h1>${escape(name || (pub ? "Người dùng VAOVIEC" : "Hồ sơ trải nghiệm của bạn"))}</h1>
          ${headline ? `<p class="ps-line">${escape(headline)}</p>` : ""}
          ${bio ? `<p class="ps-bio${longBio && !s.bio && !pub ? " clamp" : ""}" id="ps-bio">${escape(bio)}</p>${longBio && !pub ? `<button type="button" class="ps-link sm" data-ps="bio" aria-expanded="${s.bio}" aria-controls="ps-bio">${s.bio ? "Thu gọn" : "Xem thêm"}</button>` : ""}` : ""}
          ${pub || (bio && headline) ? "" : `<div class="ps-adds pf-noprint">${headline ? "" : '<button type="button" data-vv="edit-profile" data-section="info">+ Thêm trường, chuyên ngành, khoá học</button>'}${bio ? "" : '<button type="button" data-vv="edit-profile" data-section="bio">+ Viết giới thiệu 1–2 câu</button>'}</div>`}
          ${p.skills?.length ? `<ul class="ps-caps" aria-label="Kỹ năng">${p.skills.map(x => `<li>${escape(x)}</li>`).join("")}</ul>` : ""}
          ${links.length || (p.cv && !pub) ? `<p class="ps-links">${links.map(([k, l]) => `<a class="ps-link sm" href="${escape(p.links[k])}" target="_blank" rel="noopener noreferrer">${l}</a>`).join("")}${p.cv && !pub ? `<button type="button" class="ps-link sm pf-noprint" data-pf="cv">CV: ${escape(p.cv.name)}</button>` : ""}</p>` : ""}</div>
        ${pub ? "" : `<div class="ps-acts pf-noprint"><button type="button" class="ps-btn" data-pf="share">${account?.shareId ? "Liên kết chia sẻ" : "Chia sẻ hồ sơ"}</button><a class="ps-btn ghost" href="#/ho-so?xem=nha-tuyen-dung">Xem như nhà tuyển dụng</a>${psMenu("Thêm thao tác cho hồ sơ", [
          { label: "Chỉnh sửa hồ sơ", attrs: 'data-vv="edit-profile" data-section="info"' }, { label: "Xuất PDF", attrs: 'data-pf="pdf"' },
          { label: "Đổi ảnh bìa", attrs: 'data-vv="edit-profile" data-section="photo"' }, { label: "Đổi ảnh đại diện", attrs: 'data-vv="edit-profile" data-section="photo"' }], "profile")}</div>`}
      </div>
    </section>
    <nav class="ps-tabs pf-noprint" aria-label="Mục trong Hồ sơ">${tabs.map(([k, l, n]) => `<a href="${base}${k}" data-muc="${k}"${k === current ? ' aria-current="location"' : ""}>${l}${n == null ? "" : ` <span>${n}</span>`}</a>`).join("")}${pub ? "" : '<a href="#/thong-ke">Thống kê và mục tiêu</a>'}</nav>
    <div class="ps-body">
      <div class="ps-main">${psFeatured(sim, pub)}${pub ? psPublicWork(pubItems) : psWork(sim)}${psJourney(sim, pub, pubItems)}${pub ? "" : psNext(sim)}</div>
      ${pub ? "" : `<aside class="ps-aside pf-noprint" aria-label="Tóm tắt hồ sơ">${psTodo(sim, vvOk ? vv.completion() : null)}${psStats(sim)}${psFit(sim)}${psApply()}${window.flows?.shareToggle() ?? ""}</aside>`}
    </div>
    ${pub || account?.id ? "" : '<p class="ps-guest pf-noprint">Hồ sơ đang chỉ lưu trên trình duyệt này. Đăng nhập để giữ bài làm và nhận xét khi đổi máy. <button type="button" class="ps-link sm" data-account="login">Đăng nhập</button></p>'}`;
  if (!pub) window.vvCommunity?.mountFeatured(page);
  psStick();
}
// Cột phụ dính khi cuộn: nếu cao hơn màn hình thì dính theo mép dưới để vẫn đọc được hết.
function psStick() {
  const el = document.querySelector("#profile .ps-aside");
  if (el?.offsetHeight) el.style.top = Math.min(84, innerHeight - el.offsetHeight - 16) + "px";
}
addEventListener("resize", psStick);

// Vẽ lại mà không nhảy trang, rồi trả focus về đúng nút vừa bấm.
function rerenderProfile(selector, keepCaret = false) {
  const y = scrollY, caret = keepCaret ? document.activeElement?.selectionEnd : null;
  renderProfile();
  scrollTo({ top: y, behavior: "instant" });
  const el = selector === "body" ? null : document.querySelector(selector);
  el?.focus({ preventScroll: true });
  if (caret != null && el?.setSelectionRange) el.setSelectionRange(caret, caret);
}
const psMenuBtn = key => `#profile [data-ps-menu="${CSS.escape(key)}"]`;
function psFilter(patch, focus, keepCaret) {
  Object.assign(pfState, patch);
  rerenderProfile(focus, keepCaret);
  const page = document.querySelector("#profile"), foot = page.querySelector(".ps-foot")?.textContent ?? page.querySelector(".ps-none strong")?.textContent ?? "";
  psSay(foot);
}
// Ghi bộ lọc lên URL để tải lại trang vẫn đúng; không thêm bước vào nút Back.
function psSetLoc(status) {
  const loc = Object.keys(PS_LOC).find(k => PS_LOC[k] === status);
  history.replaceState(history.state, "", `#/ho-so?muc=bai-lam&loc=${loc}`);
  pfState.hash = location.hash;
}

// ---------- Hộp thoại ----------
function psDialog(title, body, cls = "") {
  const dlg = document.createElement("dialog"), from = document.activeElement;
  dlg.className = "vv-dialog ps-dialog " + cls;
  dlg.setAttribute("aria-labelledby", "ps-dlg-h");
  dlg.innerHTML = `<div class="vv-dialog-body"><header class="vv-dialog-head"><h2 id="ps-dlg-h">${title}</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng">${window.vv ? vv.icon(vv.I.close) : "×"}</button></header><div class="ps-dlg">${body}</div></div>`;
  document.body.append(dlg);
  dlg.psClose = () => { if (dlg.open) dlg.close(); dlg.remove(); dlg.psDone?.(); if (from?.isConnected) from.focus({ preventScroll: true }); };
  dlg.addEventListener("cancel", e => { e.preventDefault(); dlg.psClose(); });
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-x]")) dlg.psClose(); });
  dlg.showModal();
  return dlg;
}
// Xem nhận xét: lịch sử phiên bản, nhận xét từng tiêu chí, so sánh bản, câu trả lời phỏng vấn mẫu.
function psReview(key, vid, crit) {
  const x = psByKey(key);
  if (!x) return;
  const { info, role, mission } = x, all = [...info.past, ...info.versions].sort((a, b) => a.at - b.at), url = workspacePath(mission, role);
  if (!all.length) return;
  let v = all.find(y => y.id === vid) ?? all.at(-1);
  const iv = readJSON(key)?.interview, star = iv?.status === "done" ? iv.result?.star_answer : "";
  const dlg = psDialog(`Nhận xét · ${escape(role.role_name)}`, "", "hx-wide");
  const paint = () => {
    const s = v.score, d = v.sub && window.hubX ? hubX.detailOf(v.sub) : { criteria: [], sections: [] };
    const full = c => d.criteria.find(y => y.id === c.id) ?? {};
    dlg.querySelector(".ps-dlg").innerHTML = `<p class="ps-sub">${escape(mission.company)} · ${escape(mission.caseName)}</p>
      <h3>Lịch sử phiên bản</h3><div class="ps-vers" role="group" aria-label="Chọn phiên bản để xem">${all.map(y => `<button type="button" data-ver="${escape(y.id)}" aria-pressed="${y === v}">${y.past ? "Lượt trước · " : ""}Bản ${y.version} <b>${y.score ? `${y.score.pass}/${y.score.total}` : y.pending ? "đang chấm" : "chưa chấm"}</b></button>`).join("")}</div>
      <div class="ps-ver" aria-live="polite"><p class="ps-sub">Bản ${v.version}${v.at ? ` · nộp ${escape(fullDate(v.at))}` : ""}${v.mode || (!v.past && info.mode) ? ` · Chế độ ${escape(MODE_LABELS[v.mode || info.mode] ?? "")}` : ""}${s?.effort ? ` · Mức độ đầu tư: ${escape(s.effort)}` : ""}</p>
      ${s ? `${s.summary ? `<p class="ps-note${s.effort === "Làm cho có" ? " err" : ""}">${escape(s.summary)}</p>` : ""}
        <ul class="ps-notes">${s.criteria.map(c => `<li id="ps-n-${escape(c.id)}" tabindex="-1">${c.ok ? PS_IC.ok : PS_IC.no}<div><strong>${escape(c.title)}<span class="ps-tag ${c.ok ? "ok" : "err"}">${c.ok ? "Đạt" : "Cần bổ sung"}</span></strong>${full(c).comment ? `<p>${escape(full(c).comment)}</p>` : ""}${!c.ok && full(c).improvement ? `<p><b>Gợi ý:</b> ${escape(full(c).improvement)}</p>` : ""}</div></li>`).join("")}</ul>
        ${s.priority && s.pass < s.total ? `<p class="ps-note"><b>Ưu tiên sửa:</b> ${escape(s.priority)}</p>` : ""}` : `<p>${v.pending ? "AI đang chấm bản này. Mở bài trong Workspace để xem khi có kết quả." : "Bản này chưa có kết quả AI."}</p>`}
      ${d.sections.length ? `<details><summary>Nội dung bài nộp</summary>${d.sections.map(([n, t]) => `<h4>${escape(n)}</h4><p>${escape(t)}</p>`).join("")}</details>` : ""}</div>
      ${star ? `<details><summary>Câu trả lời phỏng vấn mẫu từ bài này</summary><p>${escape(star)}</p><button type="button" class="ps-link sm" data-copy>Sao chép</button></details>` : ""}
      <div class="ps-dlg-foot">${all.filter(y => y.sub).length > 1 && window.hubX ? '<button type="button" class="ps-btn ghost sm" data-diff>So sánh phiên bản</button>' : ""}${v.past ? "" : `<a class="ps-btn ghost sm" href="${escape(url)}#result=${encodeURIComponent(v.id)}">Mở trong Workspace</a>`}<a class="ps-btn sm" href="${escape(url)}">${info.status === "progress" ? "Tiếp tục làm" : `Làm lại bản ${psNextVersion(info)}`}</a></div>`;
  };
  paint();
  const c = crit && dlg.querySelector("#ps-n-" + CSS.escape(crit));
  if (c) { c.classList.add("on"); c.scrollIntoView({ block: "center" }); c.focus({ preventScroll: true }); }
  dlg.addEventListener("click", e => {
    const b = e.target.closest("[data-ver]");
    if (b) { v = all.find(y => y.id === b.dataset.ver) ?? v; paint(); dlg.querySelector(`[data-ver="${CSS.escape(v.id)}"]`)?.focus(); }
    if (e.target.closest("[data-diff]")) hubX.openDiff(role.role_name, all);
    if (e.target.closest("[data-copy]")) navigator.clipboard?.writeText(star).then(() => window.vvToast?.("Đã sao chép câu trả lời mẫu.", "success"));
  });
}
// Đánh giá mức hứng thú. Giữ các khoá khác (tasks, liked, note… chọn trong Workspace) khi đổi hoặc bỏ mức.
function psSaveInterest(key, level) {
  const k = key + "-interest", { level: old, ...rest } = readJSON(k) ?? {};
  if ((old ?? "") === level) return true;
  const next = level ? { ...rest, level, updatedAt: Date.now() } : rest;
  try {
    if (Object.keys(next).some(n => n !== "updatedAt")) localStorage.setItem(k, JSON.stringify(next)); else localStorage.removeItem(k);
    return true;
  } catch { window.vvToast?.("Trình duyệt không cho lưu đánh giá.", "error"); return false; }
}
function psRate(which) {
  const sim = getSimulationProgress(), one = which !== "*";
  const open = sim.started.filter(x => INTEREST_Y[x.info.interest] == null);
  // Bài đã nộp trước, vì đã làm hết nên dễ đánh giá nhất.
  const list = one ? sim.started.filter(x => psKeyOf(x) === which) : (open.length ? open : sim.started).sort((a, b) => (b.info.status === "submitted") - (a.info.status === "submitted"));
  if (!list.length) return;
  let i = 0, saved = 0;
  const dlg = psDialog(one ? "Mức hứng thú" : "Đánh giá nhanh", "");
  dlg.psDone = () => { rerenderProfile(one ? psMenuBtn(which) : '#profile [data-ps-rate="*"]'); if (saved) window.vvToast?.(`Đã lưu ${saved} đánh giá.`, "success"); };
  const paint = () => {
    const x = list[i], cur = interestOf(x).level ?? "", last = i === list.length - 1;
    dlg.querySelector(".ps-dlg").innerHTML = `<form>${one ? "" : `<p class="ps-sub" aria-live="polite">Bài ${i + 1}/${list.length}</p><span class="ps-bar" aria-hidden="true"><i style="width:${Math.round((i + 1) / list.length * 100)}%"></i></span>`}
      <p class="ps-rate-t"><strong>${escape(x.role.role_name)}</strong><span class="ps-sub">${escape(x.mission.caseName)}</span></p>
      <fieldset><legend>Bạn thấy công việc này thế nào?</legend>${INTEREST_LEVELS.map(l => `<label class="ps-opt"><input type="radio" name="level" value="${escape(l)}"${l === cur ? " checked" : ""}>${escape(l)}</label>`).join("")}</fieldset>
      <div class="ps-dlg-foot">${cur ? '<button type="button" class="ps-link sm" data-clear>Bỏ đánh giá</button>' : ""}${!one && i ? '<button type="button" class="ps-btn ghost sm" data-back>Quay lại</button>' : ""}${one ? "" : '<button type="button" class="ps-btn ghost sm" data-skip>Bỏ qua</button>'}<button class="ps-btn sm">${last ? "Lưu" : "Lưu và tiếp tục"}</button></div></form>`;
    dlg.querySelector("input:checked, input")?.focus();
  };
  const step = d => { if (i + d >= list.length) return dlg.psClose(); i = Math.max(0, i + d); paint(); };
  dlg.addEventListener("submit", e => {
    e.preventDefault();
    const level = new FormData(e.target).get("level");
    if (!level) return step(1);
    const changed = (interestOf(list[i]).level ?? "") !== level;
    if (!psSaveInterest(psKeyOf(list[i]), level)) return;
    if (changed) saved++;
    step(1);
  });
  dlg.addEventListener("click", e => {
    if (e.target.closest("[data-back]")) step(-1);
    if (e.target.closest("[data-skip]")) step(1);
    if (e.target.closest("[data-clear]")) { psSaveInterest(psKeyOf(list[i]), ""); paint(); window.vvToast?.("Đã bỏ đánh giá.", "success", 2200); }
  });
  paint();
}
function psPick() {
  const list = getSimulationProgress().passed;
  if (!list.length) return;
  const on = new Set(featuredItems().map(psKeyOf));
  const dlg = psDialog("Chọn bài nổi bật", `<form><p class="ps-sub">Chọn tối đa ${FEATURED_MAX} bài đạt chuẩn. Bài nổi bật hiện cả nội dung bài nộp và nhận xét khi bạn chia sẻ hồ sơ.</p>
    <fieldset><legend class="vv-sr">Bài đạt chuẩn</legend>${list.map(x => { const b = bestVersion(x.info); return `<label class="ps-opt"><input type="checkbox" name="k" value="${escape(psKeyOf(x))}"${on.has(psKeyOf(x)) ? " checked" : ""}><span>${escape(x.role.role_name)}<small>${escape(x.mission.caseName)}${window.hubX?.isHidden(psKeyOf(x)) ? " · đang ẩn khỏi hồ sơ công khai" : ""}</small></span><b>${b.score.pass}/${b.score.total}</b></label>`; }).join("")}</fieldset>
    <div class="ps-dlg-foot"><button type="button" class="ps-btn ghost sm" data-x>Huỷ</button><button class="ps-btn sm">Lưu</button></div></form>`);
  const limit = () => { const full = dlg.querySelectorAll("input:checked").length >= FEATURED_MAX; dlg.querySelectorAll("input").forEach(i => { i.disabled = full && !i.checked; }); };
  limit();
  dlg.addEventListener("change", limit);
  dlg.addEventListener("submit", e => {
    e.preventDefault();
    const picked = new FormData(e.target).getAll("k");
    pfSave({ featured: [...[...on].filter(k => picked.includes(k)), ...picked.filter(k => !on.has(k))] });
    dlg.psDone = () => rerenderProfile("#profile [data-ps='pick'], #profile .ps-feat .ps-link");
    dlg.psClose();
    window.vvToast?.("Đã lưu bài nổi bật.", "success");
  });
}

// ---------- Sự kiện ----------
document.addEventListener("input", e => { if (e.target.id === "pf-q") psFilter({ q: e.target.value }, "#pf-q", true); });
document.addEventListener("change", e => {
  const t = e.target;
  if (t.id === "pf-field") psFilter({ field: t.value }, "#pf-field");
  if (t.id === "pf-sort") psFilter({ sort: t.value }, "#pf-sort");
  if (t.dataset.psHide) psHide(t.dataset.psHide, `#profile [data-ps-hide="${CSS.escape(t.dataset.psHide)}"]`);
});
function psHide(key, focus) {
  if (!window.hubX) return;
  const on = hubX.toggleHidden(key), shared = !!(typeof readAccount === "function" ? readAccount() : null)?.shareId;
  rerenderProfile(focus);
  window.vvToast?.(on ? `Đã ẩn bài này khỏi hồ sơ công khai.${shared ? " Bấm “Liên kết chia sẻ” rồi “Cập nhật nội dung” để áp dụng cho liên kết đã gửi." : ""}` : "Đã bỏ ẩn. Bài đã nộp và đạt ít nhất 1 tiêu chí sẽ hiện trên hồ sơ công khai.", "success");
}
document.addEventListener("keydown", e => {
  const btn = e.target.closest?.("#profile .ps-more");
  if (btn && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); const o = psOpenMenu(); if (o && o !== btn) psToggleMenu(o, false); psToggleMenu(btn, true, e.key === "ArrowUp" ? "last" : "first"); return; }
  const open = psOpenMenu();
  if (!open) return;
  if (e.key === "Escape") { e.preventDefault(); psToggleMenu(open, false); open.focus(); return; }
  if (e.key === "Tab") { psToggleMenu(open, false); open.focus(); return; }
  const list = e.target.closest?.(".ps-menu-list");
  if (!list) return;
  const all = [...list.children], i = all.indexOf(e.target);
  const to = { ArrowDown: (i + 1) % all.length, ArrowUp: (i - 1 + all.length) % all.length, Home: 0, End: all.length - 1 }[e.key];
  if (to != null) { e.preventDefault(); all[to].focus(); }
});
document.addEventListener("click", e => {
  const t = e.target, more = t.closest("#profile .ps-more"), open = psOpenMenu();
  if (open && open !== more) { psToggleMenu(open, false); if (t.closest(".ps-menu-list")) open.focus({ preventScroll: true }); }
  if (more) { psToggleMenu(more, more !== open); return; }
  // Hộp thoại "Xem bản trong liên kết" cũng có nút data-pf, nên không giới hạn trong #profile.
  const d = sel => t.closest(sel);
  const st = d("[data-pf-status]");
  if (st) { psSetLoc(st.dataset.pfStatus); psFilter({ status: st.dataset.pfStatus, all: false, allCards: false }, `[data-pf-status="${st.dataset.pfStatus}"]`); return; }
  if (d("[data-pf-reset]")) { psSetLoc("all"); psFilter({ q: "", field: "", status: "all" }, '[data-pf-status="all"]'); return; }
  const a = d("[data-ps]")?.dataset.ps;
  if (a) {
    if (a === "all" || a === "cards") {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const i = a === "all" ? PS_ROWS : PS_CARDS;
      if (a === "all") pfState.all = true; else pfState.allCards = true;
      rerenderProfile("body");
      // Đưa focus tới bài đầu tiên vừa hiện thêm.
      document.querySelectorAll(a === "all" ? "#profile .ps-row .ps-btn" : "#profile .ps-done .ps-done-foot button")[a === "all" ? i : 0]?.focus({ preventScroll: true });
      psSay(document.querySelector("#profile .ps-foot")?.textContent ?? "");
    }
    if (a === "less") { pfState.all = false; rerenderProfile('#profile [data-ps="all"]'); document.querySelector("#ps-work")?.scrollIntoView({ block: "start" }); }
    if (a === "tools") { pfState.tools = !pfState.tools; rerenderProfile(pfState.tools ? "#pf-q" : '#profile [data-ps="tools"]'); }
    if (a === "exp") { pfState.exp = !pfState.exp; rerenderProfile('#profile [data-ps="exp"]'); }
    if (a === "bio") { pfState.bio = !pfState.bio; rerenderProfile('#profile [data-ps="bio"]'); }
    if (a === "pick") psPick();
    if (a === "fit") { const list = getSimulationProgress().started; psDialog("Chi tiết hợp nghề", `<div class="hub-page ps-fitfull">${fitHtml(list)}${workPreferenceHtml(list)}</div>`, "hx-wide").addEventListener("click", ev => { if (ev.target.closest("a")) ev.currentTarget.psClose(); }); }
    return;
  }
  const rv = d("[data-ps-review]");
  if (rv) { psReview(rv.dataset.psReview, rv.dataset.v, rv.dataset.crit); return; }
  const rate = d("[data-ps-rate]");
  if (rate) { psRate(rate.dataset.psRate); return; }
  const hide = d("[data-pf-hide]");
  if (hide) { psHide(hide.dataset.pfHide, psMenuBtn(hide.dataset.pfHide)); return; }
  const fav = d("[data-pf-fav]");
  if (fav) {
    const k = fav.dataset.pfFav, list = pfPrefs().favorites, on = !list.includes(k);
    pfSave({ favorites: on ? [...list, k] : list.filter(x => x !== k) });
    window.vvToast?.(on ? "Đã đánh dấu yêu thích." : "Đã bỏ yêu thích.", "success", 2200);
    rerenderProfile(psMenuBtn(k)); return;
  }
  const feat = d("[data-pf-feat]");
  if (feat) {
    const k = feat.dataset.pfFeat, list = featuredItems().map(psKeyOf), on = !list.includes(k);
    if (on && list.length >= FEATURED_MAX) { window.vvToast?.(`Đã đủ ${FEATURED_MAX} bài nổi bật. Bỏ ghim một bài trước khi thêm bài mới.`, "info"); return; }
    pfSave({ featured: on ? [...list, k] : list.filter(x => x !== k) });
    window.vvToast?.(on ? "Đã ghim vào Bài nổi bật." : "Đã bỏ khỏi Bài nổi bật.", "success", 2200);
    rerenderProfile(`#profile .ps-done [data-pf-feat="${CSS.escape(k)}"], ${psMenuBtn(k)}`); return;
  }
  const mv = d("[data-pf-move]");
  if (mv) {
    const k = mv.dataset.pfMove, list = featuredItems().map(psKeyOf), i = list.indexOf(k), j = i + Number(mv.dataset.dir);
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    pfSave({ featured: list });
    rerenderProfile(psMenuBtn("feat-" + k)); return;
  }
  const det = d("[data-pf-detail]");
  if (det && window.hubX) {
    const x = psByKey(det.dataset.pfDetail), pr = x && profileSnapshot().projects.find(p => p.detail && p.title === x.role.role_name);
    if (pr) hubX.openDeliverable(pr); else window.vvToast?.("Bài này đang ẩn khỏi hồ sơ công khai nên người xem không mở được.", "info");
    return;
  }
  const skill = d("[data-pf-skill]");
  if (skill && window.hubX) {
    const src = hubX.shownSkills(getSimulationProgress().passed).find(y => y.skill === skill.dataset.pfSkill)?.src;
    if (src) hubX.openDeliverable({ title: src.x.role.role_name, caseName: `Bản ${src.v.version}`, company: `Đạt tiêu chí “${src.criterion}”`, pass: src.v.score.pass, total: src.v.score.total, detail: hubX.detailOf(src.v.sub) });
    return;
  }
  const proof = d("[data-pf-proof]");
  if (proof && window.vv) { pfProof(proof.dataset.pfProof); return; }
  const pf = d("[data-pf]")?.dataset.pf;
  if (pf && window.vv) {
    if (pf === "preview") pfPreview();
    if (pf === "share") pfShare();
    if (pf === "cv") vv.cv.preview();
    if (pf === "pdf") psPdf();
  }
});
// Xuất PDF: in đúng bản nhà tuyển dụng thấy (không có bài đang làm, bài đã ẩn, email), in xong trả lại trang.
function psPdf() {
  window.vvToast?.("Chọn “Lưu dưới dạng PDF” trong hộp in để xuất hồ sơ.", "info", 5000);
  setTimeout(() => {
    pfState.print = true; rerenderProfile("body");
    addEventListener("afterprint", () => { pfState.print = false; rerenderProfile(psMenuBtn("profile")); }, { once: true });
    print();
  }, 300);
}
