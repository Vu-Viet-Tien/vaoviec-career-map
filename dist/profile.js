// Hồ sơ #/ho-so: thẻ nhân viên, ba điểm mạnh, hai tab (thiết kế 28/12, docs/redesign-ho-so).
// Nạp SAU hub.js và profile-data.js: dùng getSimulationProgress, featuredItems, publicItems, profileSnapshot, pfShare… của hub.js,
// psData của profile-data.js; flows (matching.js) và escape, readJSON, workspacePath (app.js) được dùng khi vẽ trang.
// URL: ?muc=chi-ban|hop-nghe|hoan-thien mở tab "Chỉ bạn thấy" · ?muc=tong-quan|noi-bat|hanh-trinh cuộn tới mục ở tab "Mọi người thấy"
//      ?muc=bai-lam (kèm ?loc=) chuyển sang Workspace · ?xem=nha-tuyen-dung bản nhà tuyển dụng thấy.
// Bản nhà tuyển dụng lấy tên, ảnh, giới thiệu, kỹ năng, liên kết từ profileSnapshot(), đúng dữ liệu của trang chia sẻ thật.

const PS_MUC = { "tong-quan": ["pub", ""], "noi-bat": ["pub", "#hs-work"], "hanh-trinh": ["pub", "#hs-exp"], "ky-nang": ["pub", "#hs-comp"], "chi-ban": ["me", ""], "hop-nghe": ["me", "#hs-fit"], "hoan-thien": ["me", "#hs-todo"] };
const PS_LOC = { "dang-lam": "dang-lam", "da-nop": "da-nop", "yeu-thich": "yeu-thich" };
const PS_COMP_MAX = 4;
const pfState = { print: false, comp: new Set() };
const PS_IC = {
  more: '<svg class="ps-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/></svg>',
  ok: '<svg class="ps-i ok" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  camera: '<svg class="ps-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  edit: '<svg class="ps-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>'
};
const PS_LINKS = { linkedin: "LinkedIn", github: "GitHub", portfolio: "Portfolio" };
const psArrow = '<span aria-hidden="true">→</span>';
const psQuery = () => new URLSearchParams(location.hash.split("?")[1] ?? "");
const psRecruiter = () => pfState.print || psQuery().get("xem") === "nha-tuyen-dung";
const psTab = () => PS_MUC[psQuery().get("muc")]?.[0] ?? "pub";
const psKeyOf = x => x.mission.storageKey;
const psByKey = key => getSimulationProgress().started.find(x => psKeyOf(x) === key);
const psAccount = () => typeof readAccount === "function" ? readAccount() : null;
const psHidden = x => !!window.hubX?.isHidden(psKeyOf(x));
const psImg = (x, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="/nghe/${escape(x.role.role_id)}.webp" alt="" width="768" height="512" loading="lazy" decoding="async">`;
const psHead = (id, title, note = "", link = "") => `<div class="hs-h"><h2 id="${id}" tabindex="-1">${title}</h2>${note ? `<span>${note}</span>` : ""}${link}</div>`;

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

// ---------- Dữ liệu ----------
// Bài người ngoài thấy: cùng bộ lọc publicItems() với trang chia sẻ, giữ lại bài đạt chuẩn. Bài ghim đứng trước.
function psPassedPublic(sim) {
  const list = publicItems(sim.started).filter(x => isPassed(x.info)), pins = featuredItems(sim.started);
  const at = x => { const i = pins.indexOf(x); return i < 0 ? 9 : i; };
  return list.sort((a, b) => at(a) - at(b) || bestVersion(b.info).score.pass - bestVersion(a.info).score.pass || b.info.lastSubmittedAt - a.info.lastSubmittedAt);
}
// Chưa có bài đạt: ba bài gần đạt nhất, chỉ chủ hồ sơ thấy.
function psNearest(sim) {
  const near = x => { const b = bestVersion(x.info), p = x.info.progress; return (b ? 10 + b.score.pass : x.info.everSubmitted ? 9 : 0) + (p ? p.done / p.total : 0); };
  return sim.started.filter(x => !isPassed(x.info) && !psHidden(x)).sort((a, b) => near(b) - near(a) || b.info.updatedAt - a.info.updatedAt).slice(0, FEATURED_MAX);
}
const psJourneyData = () => window.flows?.journeyData() ?? { rows: [], strengths: [], inferred: [], hasBasis: false };

// ---------- Đầu trang ----------
function psBadge(d, pub) {
  const name = d.name || (pub ? "Người dùng VAOVIEC" : "Tên của bạn"), study = [d.major, d.cohort].filter(Boolean).join(", ");
  const av = window.vv ? vv.avatarHTML() : "";
  return `<div class="hs-badge"><section class="hs-card" aria-label="Thẻ hồ sơ">
      <div class="hs-cover"${d.cover ? ` style="background-image:url('${escape(d.cover)}')"` : ""}><i aria-hidden="true"></i>${pub ? "" : `<button type="button" class="hs-ic l" data-vv="edit-profile" data-section="info" aria-label="Sửa thông tin trên thẻ" title="Sửa thông tin">${PS_IC.edit}</button><button type="button" class="hs-ic r" data-vv="edit-profile" data-section="photo" aria-label="${d.cover ? "Đổi ảnh bìa" : "Thêm ảnh bìa"}" title="${d.cover ? "Đổi ảnh bìa" : "Thêm ảnh bìa"}">${PS_IC.camera}</button>`}</div>
      ${pub ? `<span class="hs-av">${av}</span>` : `<button type="button" class="hs-av" data-vv="edit-profile" data-section="photo" aria-label="Đổi ảnh đại diện">${av}</button>`}
      <p class="hs-name${name.length > 22 ? " long" : ""}">${escape(name)}</p>
      ${study || d.university ? `<p class="hs-study">${[study, d.university].filter(Boolean).map(escape).join("<br>")}</p>` : pub ? "" : '<button type="button" class="hs-add" data-vv="edit-profile" data-section="info">Thêm trường và chuyên ngành</button>'}
      <div class="hs-foot" aria-hidden="true"><img src="/vaoviec-logo.png" alt="" width="1200" height="390"><span></span></div>
    </section></div>`;
}
const psStrength = (o, pub) => `<li><b${o.n ? "" : ' class="w"'}>${o.n ? `${escape(o.n)}${o.u ? `<i>${escape(o.u)}</i>` : ""}` : escape(o.d)}</b>${o.n && o.d ? `<span>${escape(pub ? hideContacts(o.d) : o.d)}</span>` : ""}</li>`;
function psStrengths(rows, pub) {
  const saved = psData.valid(pfPrefs().strengths, rows);
  if (saved.length) return `<ul class="hs-strong">${saved.map(o => psStrength(o, pub)).join("")}</ul><p class="hs-self">Thông tin tự khai${pub ? "" : ' <button type="button" class="hs-text" data-ps="strengths">Đổi điểm mạnh</button>'}</p>`;
  if (pub || !rows.length) return "";
  // Đã chọn trước đó nhưng để trống, hoặc không có mục nào kèm con số: chỉ còn nút chọn, không gợi ý lại.
  const sug = pfPrefs().strengths ? [] : psData.suggest(rows);
  if (!sug.length) return '<p class="hs-self"><button type="button" class="hs-text" data-ps="strengths">Chọn tối đa ba điểm mạnh để hiện ở đây</button></p>';
  return `<div class="hs-sug pf-noprint"><p><strong>Gợi ý từ hồ sơ của bạn.</strong> Chưa ai thấy phần này cho tới khi bạn đồng ý.</p><ul class="hs-strong">${sug.map(o => psStrength(o)).join("")}</ul>
    <div class="hs-go"><button type="button" class="hs-btn pri sm" data-ps="strengths-ok">${sug.length > 1 ? `Dùng ${sug.length} mục này` : "Dùng mục này"}</button><button type="button" class="hs-btn sm" data-ps="strengths">Sửa hoặc chọn mục khác</button></div></div>`;
}
function psTop(d, rows, pub) {
  const first = d.name.trim().split(/\s+/).at(-1), bio = (d.bio ?? "").trim();
  const links = Object.entries(PS_LINKS).filter(([k]) => d.links?.[k]);
  return `<section class="hs-top"><div class="hs-bg pf-noprint" aria-hidden="true"></div><div class="hs-in hs-hero">${psBadge(d, pub)}
    <div class="hs-lead"><h1 tabindex="-1">${first || !pub ? `Hồ sơ <em>của ${escape(first || "bạn")}.</em>` : "Hồ sơ trải nghiệm."}</h1>
      ${bio ? `<p class="hs-bio">${escape(bio)}${pub ? "" : ' <button type="button" class="hs-text pf-noprint" data-vv="edit-profile" data-section="bio">Sửa</button>'}</p>` : pub ? "" : '<button type="button" class="hs-text big" data-vv="edit-profile" data-section="bio">Viết 1–2 câu giới thiệu</button>'}
      ${d.seek?.status ? `<p class="hs-seek"><strong>${escape(d.seek.status)}</strong>${d.seek.roles ? ` · ${escape(d.seek.roles)}` : ""}</p>` : ""}
      ${links.length ? `<p class="hs-links">${links.map(([k, l]) => `<a href="${escape(d.links[k])}" target="_blank" rel="noopener noreferrer nofollow">${l}</a>`).join("")}</p>` : ""}
      ${psStrengths(rows, pub)}
      ${pub ? "" : `<div class="hs-go pf-noprint"><button type="button" class="hs-btn pri" data-pf="share">${psAccount()?.shareId ? "Liên kết chia sẻ" : "Chia sẻ hồ sơ"}</button><a class="hs-btn" href="#/ho-so?xem=nha-tuyen-dung">Xem như nhà tuyển dụng</a><button type="button" class="hs-btn" data-pf="pdf">Tải PDF</button></div>`}
    </div></div></section>`;
}
function psBar(tab) {
  const on = !!window.flows?.shareOn(), t = (k, muc, l) => `<button type="button" data-ps-tab="${muc}" aria-pressed="${tab === k}">${l}</button>`;
  return `<div class="hs-bar pf-noprint"><div class="hs-tabs" role="group" aria-label="Phần hồ sơ">${t("pub", "tong-quan", "Mọi người thấy")}${t("me", "chi-ban", "Chỉ bạn thấy")}</div>
    ${window.flows ? `<div class="hs-share"><button type="button" class="hs-sw" role="switch" aria-checked="${on}" data-ps="partner">Cho nhà tuyển dụng đối tác xem<i aria-hidden="true"></i></button><a href="#/dieu-khoan?muc=chia-se">Họ thấy những gì?</a></div>` : ""}</div>`;
}

// ---------- Tab "Mọi người thấy" ----------
function psFrame(x, i, n, pub) {
  const { info, role, mission } = x, k = escape(psKeyOf(x)), b = bestVersion(info), pass = isPassed(info), p = info.progress;
  const pinned = featuredItems().some(y => psKeyOf(y) === psKeyOf(x));
  const tag = b && (pass || info.everSubmitted) ? `Đạt ${b.score.pass}/${b.score.total}` : p ? `Bước ${Math.min(p.done + 1, p.total)}/${p.total}` : info.everSubmitted ? "Chưa có điểm" : "Đã bắt đầu";
  const menu = pass && !pub ? psMenu(`Thêm thao tác cho ${role.role_name}`, [
    { label: "Ghim lên đầu", attrs: `data-pf-feat="${k}"`, checked: pinned },
    pinned && i > 0 && { label: "Đưa lên trước", attrs: `data-pf-move="${k}" data-dir="-1"` }, pinned && i < n - 1 && { label: "Đưa ra sau", attrs: `data-pf-move="${k}" data-dir="1"` },
    pinned && window.hubX && b.sub && { label: "Xem như người xem hồ sơ", attrs: `data-pf-detail="${k}"` },
    proofCandidate(x) && { label: psAccount()?.proofs?.[psKeyOf(x)] ? "Link minh chứng" : "Tạo link minh chứng", attrs: `data-pf-proof="${k}"` },
    { label: "Ẩn khỏi hồ sơ", attrs: `data-pf-hide="${k}"` }], psKeyOf(x)) : "";
  const act = pub ? (pinned && b.sub && window.hubX ? `<button type="button" class="hs-btn sm pf-noprint" data-pf-detail="${k}">Xem bài nộp</button>` : "")
    : `<a class="hs-btn sm pf-noprint" href="${escape(workspacePath(mission, role))}" aria-label="${pass ? "Mở bài" : info.status === "submitted" ? "Sửa bài" : "Làm tiếp"}: ${escape(mission.caseName)}">${pass ? "Mở bài" : info.status === "submitted" ? "Sửa bài" : "Làm tiếp"}</a>`;
  return `<li class="hs-frame${pass ? "" : " off"}"><div class="hs-ph">${psImg(x)}<span>${tag}</span></div><h3>${escape(mission.caseName)}</h3><p>${escape(role.role_name)}</p>${act || menu ? `<div class="hs-fa">${act}${menu}</div>` : ""}</li>`;
}
function psWall(sim, passed, pub) {
  if (pub && !passed.length) return "";
  const list = passed.length ? passed.slice(0, FEATURED_MAX) : psNearest(sim), rest = passed.slice(FEATURED_MAX);
  const inLink = passed.length ? 0 : publicItems(list).length;
  const note = pub ? "" : passed.length ? "AI của VAOVIEC chấm bài mô phỏng, không phải chứng chỉ." : list.length ? `Nhà tuyển dụng chưa thấy phần này. Bài đạt từ 2/4 tiêu chí sẽ hiện.${inLink ? " Riêng liên kết chia sẻ vẫn gồm bài đã đạt 1/4." : ""}` : "";
  return `<section aria-labelledby="hs-work">${psHead("hs-work", "Bài làm nổi bật", pub ? "AI của VAOVIEC chấm bài mô phỏng, không phải chứng chỉ." : note, !pub && sim.passed.length > 1 ? '<button type="button" class="hs-more pf-noprint" data-ps="pick">Chọn bài nổi bật</button>' : "")}
    ${list.length ? `<ul class="hs-wall">${list.map((x, i) => psFrame(x, i, featuredItems().length, pub)).join("")}</ul>`
      : '<div class="hs-none"><p>Làm một bài 15–20 phút. Bài đạt từ 2/4 tiêu chí sẽ treo ở đây.</p><a class="hs-btn pri sm" href="#/trai-nghiem">Chọn bài đầu tiên</a></div>'}
    ${rest.length ? `<p class="hs-rest"><b>Bài đạt khác:</b> ${rest.map(x => { const b = bestVersion(x.info); return `${escape(x.mission.caseName)} (${escape(x.role.role_name)}, ${b.score.pass}/${b.score.total})`; }).join("; ")}</p>` : ""}
    ${pub || !psAccount()?.id ? "" : '<div class="hs-posts pf-noprint" data-cd-featured></div>'}</section>`;
}
function psExperience(j, pub) {
  const clean = pub ? hideContacts : String, edit = "#/career-matching?buoc=info";
  if (!j.rows.length && !j.strengths.length) return pub ? "" : `<section class="pf-noprint" aria-labelledby="hs-exp">${psHead("hs-exp", "Kinh nghiệm và thành tích")}<div class="hs-none"><p>Thêm CV hoặc kể vài trải nghiệm để phần này hiện lên.</p><a class="hs-btn pri sm" href="${edit}">Thêm kinh nghiệm</a></div></section>`;
  const item = r => { const s = psData.split(r); return s.whole ? `<li class="w">${escape(clean(s.detail))}</li>` : `<li><b>${escape(clean(s.title))}</b>${escape(clean(s.detail))}</li>`; };
  return `<section aria-labelledby="hs-exp">${psHead("hs-exp", "Kinh nghiệm và thành tích", "Tự khai", pub ? "" : `<a class="hs-more pf-noprint" href="${edit}">Chỉnh sửa</a>`)}
    <div class="hs-exp">${psData.columns(j.rows).map(([l, rows]) => `<div><h3>${l}</h3><ul>${rows.map(item).join("")}</ul></div>`).join("")}</div>
    ${j.strengths.length ? `<p class="hs-rest"><b>Thế mạnh tự nhận:</b> ${j.strengths.map(escape).join(", ")}</p>` : ""}</section>`;
}
function psCompetence(j, sim, passed, skills, pub) {
  const shown = window.hubX ? hubX.shownSkills(passed) : [], groups = psData.competencies(j.inferred, shown);
  const own = skills?.length ? `<p class="hs-rest"><b>Kỹ năng tự khai:</b> ${skills.map(escape).join(", ")}</p>` : "";
  if (!groups.length && !own && pub) return "";
  const row = c => `<li><span>${escape(c.name)}</span>${c.proof ? pub ? `<em>${PS_IC.ok}Đã kiểm chứng<small>${escape([...c.proof.missions].join(", "))}</small></em>` : `<button type="button" class="hs-ok" data-pf-skill="${escape(c.proof.skill)}" aria-label="${escape(c.name)}, đã kiểm chứng. Mở bài làm">${PS_IC.ok}Đã kiểm chứng</button>` : ""}</li>`;
  const col = g => {
    const open = pub || pfState.comp.has(g.id), list = open ? g.items : g.items.slice(0, PS_COMP_MAX), more = g.items.length - PS_COMP_MAX;
    return `<div><h3>${g.label}</h3><ul id="hs-c-${g.id}">${list.map(row).join("")}</ul>${more > 0 && !pub ? `<button type="button" class="hs-text" data-ps-comp="${g.id}" aria-expanded="${open}" aria-controls="hs-c-${g.id}">${open ? "Thu gọn" : `Xem thêm ${more}`}</button>` : ""}</div>`;
  };
  return `<section aria-labelledby="hs-comp">${psHead("hs-comp", "Năng lực", j.inferred.length ? `AI gợi ý từ thông tin tự khai, chưa kiểm chứng${shown.length ? ", trừ mục có dấu Đã kiểm chứng" : ""}` : shown.length ? "Từ bài mô phỏng AI đã chấm, không phải chứng chỉ" : "")}
    ${groups.length ? `<div class="hs-comp">${groups.map(col).join("")}</div>` : own ? "" : `<div class="hs-none"><p>Năng lực được gợi ý sau khi bạn thêm kinh nghiệm hoặc nộp một bài đạt.</p></div>`}${own}
    ${pub ? "" : psVerify(groups, sim)}</section>`;
}
// Gợi ý một bài liên quan tới một năng lực chưa kiểm chứng trong danh sách.
function psVerify(groups, sim) {
  const open = groups.flatMap(g => g.items).filter(c => !c.proof), of = s => window.mapX?.groupsOf(s) ?? [];
  let best = null;
  for (const c of open) for (const x of sim.list) {
    if (isPassed(x.info) || !x.role.mission_id) continue;
    const need = x.role.required_skills ?? [], key = psData.norm(c.name), gs = of(c.name);
    const exact = need.some(s => psData.norm(s).includes(key)), near = need.filter(s => of(s).some(g => gs.includes(g))).length / Math.max(1, need.length);
    if (!exact && !near) continue;
    const score = (exact ? 2 : 0) + near + (x.info.status === "progress" ? .6 : x.info.status === "submitted" ? .4 : 0);
    if (!best || score > best.score) best = { c, x, score };
  }
  if (!best) return "";
  const { c, x } = best, st = x.info.status;
  return `<div class="hs-verify pf-noprint"><p>Kiểm chứng ${escape(c.name)} bằng bài ${escape(x.role.role_name)}</p><a class="hs-btn gold" href="${st === "new" ? "#/trai-nghiem/" + escape(x.role.role_slug) : escape(workspacePath(x.mission, x.role))}">${st === "new" ? "Thử bài này" : st === "submitted" ? "Sửa bài" : "Làm tiếp"}</a></div>`;
}

// ---------- Tab "Chỉ bạn thấy" ----------
function psTodo(sim, comp) {
  if (!comp) return "";
  const miss = new Map(comp.missing.map(m => [m.id, m])), cont = sim.progress[0] ?? sim.submitted[0];
  const step = (id, label) => miss.has(id) && `<li><button type="button" data-vv="complete-profile" data-step="${id === "name" ? "study" : id}">${label}</button></li>`;
  const todo = [
    step("bio", "Viết giới thiệu bản thân"),
    !sim.passed.length && `<li><a href="${cont ? escape(workspacePath(cont.mission, cont.role)) : "#/trai-nghiem"}">Nộp một bài đạt chuẩn</a></li>`,
    sim.passed.length > 0 && !featuredItems(sim.started).length && '<li><button type="button" data-ps="pick">Chọn bài nổi bật</button></li>',
    step("name", "Thêm tên hiển thị"), step("study", "Thêm trường và chuyên ngành"), step("cohort", "Thêm khoá học"), step("avatar", "Thêm ảnh đại diện"), step("skills", "Thêm ít nhất 3 kỹ năng"), step("links", "Thêm liên kết LinkedIn, GitHub hoặc Portfolio"), step("cv", "Tải CV lên")
  ].filter(Boolean);
  return `<section class="hs-pane" aria-labelledby="hs-todo"><div class="hs-pct"><div class="hs-ring" style="--p:${comp.pct}%" role="img" aria-label="Hồ sơ hoàn thiện ${comp.pct} phần trăm">${comp.pct}%</div><h2 id="hs-todo" tabindex="-1">${todo.length ? "Việc tiếp theo cho hồ sơ" : "Hồ sơ đã đủ mọi mục"}</h2></div>
    ${todo.length ? `<ul class="hs-go-list">${todo.slice(0, 3).join("")}</ul>` : ""}
    ${comp.missing.length > 1 ? `<button type="button" class="hs-text" data-vv="complete-profile">Điền lần lượt ${comp.missing.length} mục còn thiếu</button>` : ""}</section>`;
}
function psFit(sim) {
  const list = sim.started, rated = list.filter(x => INTEREST_Y[x.info.interest] != null).length;
  const detail = rated >= 2 || list.some(x => interestOf(x).tasks || interestOf(x).liked?.length);
  const pics = [...list, ...sim.untried].slice(0, 3);
  return `<section class="hs-pane hs-fit" aria-labelledby="hs-fit"><div class="hs-pics" aria-hidden="true">${pics.map(x => psImg(x)).join("")}</div><div class="hs-fit-t"><h2 id="hs-fit" tabindex="-1">${list.length ? "Bạn thích nghề nào sau khi làm thử?" : "Thử một nghề để biết mình thích gì"}</h2>
    ${list.length ? `<p>${rated}/${list.length} bài đã đánh giá</p><div class="hs-go"><button type="button" class="hs-btn gold" data-ps="rate">${rated < list.length ? "Đánh giá nhanh" : "Xem lại đánh giá"}</button>${detail ? '<button type="button" class="hs-text" data-ps="fit">Xem nghề hợp với bạn</button>' : ""}</div>` : '<div class="hs-go"><a class="hs-btn gold" href="#/trai-nghiem">Chọn nghề</a></div>'}</div></section>`;
}
function psSubmitted(sim) {
  const list = sim.started.filter(x => x.info.everSubmitted).sort((a, b) => b.info.lastSubmittedAt - a.info.lastSubmittedAt);
  return `<section class="hs-pane" aria-labelledby="hs-sent"><h2 id="hs-sent" tabindex="-1">Bài đã nộp</h2>${list.length ? `<ul class="hs-sent">${list.map(x => { const b = bestVersion(x.info), k = escape(psKeyOf(x)); return `<li>${psImg(x)}<div><a href="${escape(workspacePath(x.mission, x.role))}">${escape(x.mission.caseName)}</a><span>${escape(x.role.role_name)} · ${b ? `Đạt ${b.score.pass}/${b.score.total} tiêu chí` : "Chưa có điểm"}</span></div>
      <label><input type="checkbox" data-ps-hide="${k}"${psHidden(x) ? " checked" : ""}>Ẩn khỏi hồ sơ<span class="vv-sr">: ${escape(x.mission.caseName)}</span></label></li>`; }).join("")}</ul>` : '<p class="hs-dim">Bài bạn nộp sẽ hiện ở đây để chọn ẩn hay hiện.</p>'}</section>`;
}
const psUse = p => `<section class="hs-pane" aria-labelledby="hs-use"><h2 id="hs-use">Dùng hồ sơ này</h2><ul class="hs-go-list"><li><a href="#/ung-tuyen?tab=cv">Tạo CV từ bài làm</a></li><li><a href="#/ung-tuyen?tab=jd">Đối chiếu với một JD</a></li><li><a href="#/thong-ke">Thống kê và mục tiêu</a></li>${p.cv ? `<li><button type="button" data-pf="cv">Xem CV đã tải: ${escape(p.cv.name)}</button></li>` : ""}</ul></section>`;

// ---------- Trang ----------
// Nói rõ chỗ bản xem trước khác liên kết chia sẻ thật, để không ai hiểu nhầm mình đã gửi gì.
function psViewing(sim, j) {
  const extra = [psData.valid(pfPrefs().strengths, j.rows).length && "điểm mạnh", (j.rows.length || j.strengths.length) && "Kinh nghiệm", j.inferred.length && "Năng lực AI gợi ý"].filter(Boolean);
  const weak = publicItems(sim.started).filter(x => !isPassed(x.info)).length;
  const say = [extra.length && `Liên kết chia sẻ hiện chưa gồm ${extra.join(", ").replace(/, ([^,]*)$/, " và $1")}.`, weak && `Liên kết vẫn gồm ${weak} bài mới đạt 1/4, muốn bỏ thì chọn Ẩn khỏi hồ sơ.`].filter(Boolean).join(" ");
  return `<div class="hs-view pf-noprint" role="status"><div class="hs-in"><p><strong>Đây là những gì nhà tuyển dụng thấy.</strong>${say ? `<span>${say}</span>` : ""}</p><button type="button" class="hs-text" data-pf="preview">Xem bản trong liên kết</button><a class="hs-btn" href="#/ho-so" data-ps-exit>Thoát</a></div></div>`;
}
let psSeen = "";
function renderProfile() {
  const page = document.querySelector("#profile"), qs = psQuery(), pub = psRecruiter();
  if (qs.get("muc") === "bai-lam" && !pub) { const t = PS_LOC[qs.get("loc")]; location.replace("#/workspace" + (t ? "?tab=" + t : "")); return; }
  const sim = getSimulationProgress(), j = psJourneyData(), passed = psPassedPublic(sim), tab = pub ? "pub" : psTab();
  const p = window.vv ? vv.profile() : {}, acc = psAccount();
  // Người ngoài: đúng dữ liệu của trang chia sẻ. Chủ hồ sơ: dữ liệu đang có.
  const d = pub ? profileSnapshot() : { ...p, name: (window.vv ? vv.displayName() : acc?.name) || "", university: p.university || acc?.school || "", seek: pfPrefs().seek };
  psMenuId = 0;
  page.classList.add("hs");
  page.classList.toggle("is-public", pub);
  page.innerHTML = `${pub ? psViewing(sim, j) : ""}${psTop(d, j.rows, pub)}
    <div class="hs-main"><div class="hs-in">${pub ? "" : psBar(tab)}
      ${tab === "me" ? `<div class="hs-me">${psTodo(sim, window.vv?.completion())}${psFit(sim)}${psSubmitted(sim)}${psUse(p)}</div>`
        : `${psWall(sim, passed, pub)}${psExperience(j, pub)}${psCompetence(j, sim, passed, d.skills, pub)}`}
      ${pub || acc?.id ? "" : '<p class="hs-guest pf-noprint">Hồ sơ đang chỉ lưu trên trình duyệt này. <button type="button" class="hs-text" data-account="login">Đăng nhập</button> để giữ bài làm khi đổi máy.</p>'}</div></div>`;
  if (!pub) window.vvCommunity?.mountFeatured(page);
  // VaVi ở trang này mặc đồ của nghề tuyển dụng (nova-assistant.js).
  if (window.vvDesk?.page !== page) { window.vvDesk = { page, role: "HR_001" }; dispatchEvent(new Event("vv:desk")); }
  if (psSeen !== location.hash) { psSeen = location.hash; psGoTo(qs.get("muc")); }
}
// Cuộn tới mục của ?muc= sau khi router đã vẽ và đưa trang về đầu. Dùng setTimeout để vẫn chạy khi tab ở nền.
function psGoTo(muc) {
  const sel = PS_MUC[muc]?.[1];
  if (!sel) return;
  setTimeout(() => {
    const el = document.querySelector("#profile " + sel);
    el?.scrollIntoView({ block: "start", behavior: "instant" });
    el?.focus({ preventScroll: true });
  }, 60);
}
addEventListener("hashchange", () => {
  if (location.hash.split("?")[0] === "#/ho-so") return;
  psSeen = "";
  if (window.vvDesk?.page) { window.vvDesk = null; dispatchEvent(new Event("vv:desk")); }
});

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
function psRate() {
  const sim = getSimulationProgress();
  const open = sim.started.filter(x => INTEREST_Y[x.info.interest] == null);
  // Bài đã nộp trước, vì đã làm hết nên dễ đánh giá nhất.
  const list = (open.length ? open : sim.started).sort((a, b) => (b.info.status === "submitted") - (a.info.status === "submitted"));
  if (!list.length) return;
  let i = 0, saved = 0;
  const dlg = psDialog("Đánh giá nhanh", "");
  dlg.psDone = () => { rerenderProfile('#profile [data-ps="rate"]'); if (saved) window.vvToast?.(`Đã lưu ${saved} đánh giá.`, "success"); };
  const paint = () => {
    const x = list[i], cur = interestOf(x).level ?? "", last = i === list.length - 1;
    dlg.querySelector(".ps-dlg").innerHTML = `<form><p class="ps-sub" aria-live="polite">Bài ${i + 1}/${list.length}</p><span class="ps-bar" aria-hidden="true"><i style="width:${Math.round((i + 1) / list.length * 100)}%"></i></span>
      <p class="ps-rate-t"><strong>${escape(x.role.role_name)}</strong><span class="ps-sub">${escape(x.mission.caseName)}</span></p>
      <fieldset><legend>Bạn thấy công việc này thế nào?</legend>${INTEREST_LEVELS.map(l => `<label class="ps-opt"><input type="radio" name="level" value="${escape(l)}"${l === cur ? " checked" : ""}>${escape(l)}</label>`).join("")}</fieldset>
      <div class="ps-dlg-foot">${cur ? '<button type="button" class="ps-link sm" data-clear>Bỏ đánh giá</button>' : ""}${i ? '<button type="button" class="ps-btn ghost sm" data-back>Quay lại</button>' : ""}<button type="button" class="ps-btn ghost sm" data-skip>Bỏ qua</button><button class="ps-btn sm">${last ? "Lưu" : "Lưu và tiếp tục"}</button></div></form>`;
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
    dlg.psDone = () => rerenderProfile("#profile [data-ps='pick'], #hs-work");
    dlg.psClose();
    window.vvToast?.("Đã lưu bài nổi bật.", "success");
  });
}
// Chọn ba điểm mạnh: mỗi dòng là một mục đã khai, con số giữ nguyên văn. Lưu trong tuỳ chọn hồ sơ, không vào liên kết chia sẻ.
const psSaveStrengths = list => { pfSave({ strengths: list.map(({ src, n, u, d }) => ({ src, n, u, d })) }); };
function psStrengthDialog() {
  const rows = psJourneyData().rows, opts = psData.strengthOptions(rows).sort((a, b) => a.rank - b.rank);
  const saved = psData.valid(pfPrefs().strengths, rows), start = pfPrefs().strengths ? saved : psData.suggest(rows);
  const same = (a, b) => a.src === b.src && a.n === b.n && a.u === b.u;
  const list = [...start, ...opts.filter(o => !start.some(s => same(s, o)))];
  const dlg = psDialog("Ba điểm mạnh", list.length ? `<form><p class="ps-sub">Chọn tối đa ${FEATURED_MAX} mục từ kinh nghiệm bạn đã khai. Con số giữ đúng như bạn viết, bạn sửa được dòng mô tả.</p>
    <fieldset><legend class="vv-sr">Điểm mạnh</legend>${list.map((o, i) => `<div class="hs-opt"><label class="ps-opt"><input type="checkbox" name="i" value="${i}"${i < start.length ? " checked" : ""}><b>${escape(o.n ? o.n + o.u : o.d)}</b>${o.n ? `<span>${escape(o.d)}</span>` : ""}</label>${o.n ? `<label class="hs-desc">Dòng mô tả<input type="text" name="d${i}" maxlength="90" value="${escape(o.d.slice(0, 90))}"></label>` : ""}</div>`).join("")}</fieldset>
    <p class="ps-note err" role="alert" hidden></p>
    <div class="ps-dlg-foot"><button type="button" class="ps-btn ghost sm" data-x>Huỷ</button><button class="ps-btn sm">Hiện trên hồ sơ</button></div></form>` : '<p>Chưa có mục kinh nghiệm nào để chọn. Thêm CV hoặc vài trải nghiệm trước.</p><div class="ps-dlg-foot"><a class="ps-btn sm" href="#/career-matching?buoc=info">Thêm kinh nghiệm</a></div>');
  dlg.addEventListener("click", e => { if (e.target.closest("a")) dlg.psClose(); });
  const limit = () => { const all = [...dlg.querySelectorAll('[name="i"]')], full = all.filter(i => i.checked).length >= FEATURED_MAX; all.forEach(i => { i.disabled = full && !i.checked; }); };
  limit();
  dlg.addEventListener("change", limit);
  dlg.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target), picked = f.getAll("i").map(i => ({ ...list[i], d: list[i].n ? String(f.get("d" + i)).trim() || list[i].d : list[i].d }));
    const bad = picked.find(o => !psData.honest(o.d, rows.find(r => r.text === o.src)));
    if (bad) { const m = dlg.querySelector("[role=alert]"); m.hidden = false; m.textContent = `Dòng mô tả của “${bad.n}${bad.u}” có con số không nằm trong mục bạn đã khai. Sửa lại dòng này hoặc cập nhật kinh nghiệm trước.`; return; }
    psSaveStrengths(picked);
    dlg.psDone = () => rerenderProfile('#profile [data-ps="strengths"]');
    dlg.psClose();
    window.vvToast?.(picked.length ? "Đã lưu điểm mạnh." : "Đã bỏ phần điểm mạnh.", "success");
  });
}
// Công tắc nhà tuyển dụng đối tác: cùng dữ liệu với công tắc ở các trang khác. Lần đầu bật phải xem trước phạm vi rồi xác nhận.
// Công tắc ở Bản đồ nghề (matching.js) dùng chung hộp này, truyền apply riêng để vẽ lại chỗ của nó.
function psPartner(apply = on => { flows.setShare(on); rerenderProfile('#profile [data-ps="partner"]'); }) {
  if (flows.shareOn()) return apply(false);
  if (flows.shareChosen()) return apply(true);
  const p = window.vv ? vv.profile() : {}, rows = psJourneyData().rows.length, roles = pfPrefs().seek?.roles;
  const see = [["Tên hiển thị", window.vv?.displayName() || "chưa có"], ["Ngành và trường", [p.major, p.university].filter(Boolean).join(", ") || "chưa có"], ["Kinh nghiệm bạn đã khai", rows ? `${rows} mục` : "chưa có"], ["Vị trí quan tâm", roles || "chưa có"]];
  const dlg = psDialog("Cho nhà tuyển dụng đối tác xem", `<p>Doanh nghiệp đối tác đã được VAOVIEC xác minh sẽ xem được:</p><dl class="hs-see">${see.map(([a, b]) => `<div><dt>${a}</dt><dd>${escape(b)}</dd></div>`).join("")}</dl>
    <p>Không gồm email, số điện thoại, bài vừa làm và điểm AI. Bạn tắt được bất cứ lúc nào. <a class="ps-link" href="#/dieu-khoan?muc=chia-se">Đọc quy định chia sẻ</a></p>
    <div class="ps-dlg-foot"><button type="button" class="ps-btn ghost sm" data-x>Để sau</button><button type="button" class="ps-btn sm" data-yes>Bật chia sẻ</button></div>`);
  dlg.querySelector("[data-yes]").focus();
  dlg.addEventListener("click", e => { if (e.target.closest("a")) dlg.psClose(); if (e.target.closest("[data-yes]")) { dlg.psClose(); apply(true); } });
}

// ---------- Sự kiện ----------
document.addEventListener("change", e => { const k = e.target.dataset?.psHide; if (k) psHide(k, `#profile [data-ps-hide="${CSS.escape(k)}"]`); });
function psHide(key, focus) {
  if (!window.hubX) return;
  const on = hubX.toggleHidden(key), shared = !!psAccount()?.shareId;
  rerenderProfile(focus);
  window.vvToast?.(on ? `Đã ẩn bài này khỏi hồ sơ.${shared ? " Bấm “Liên kết chia sẻ” rồi “Cập nhật nội dung” để áp dụng cho liên kết đã gửi." : ""}` : "Đã bỏ ẩn. Bài đạt từ 2/4 tiêu chí sẽ hiện trên hồ sơ.", "success");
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
  const tab = d("[data-ps-tab]");
  if (tab) {
    const muc = tab.dataset.psTab;
    history.replaceState(history.state, "", muc === "chi-ban" ? "#/ho-so?muc=chi-ban" : "#/ho-so");
    psSeen = location.hash;
    rerenderProfile(`[data-ps-tab="${muc}"]`); return;
  }
  const comp = d("[data-ps-comp]");
  if (comp) { const id = comp.dataset.psComp; pfState.comp.delete(id) || pfState.comp.add(id); rerenderProfile(`[data-ps-comp="${id}"]`); return; }
  const a = d("[data-ps]")?.dataset.ps;
  if (a) {
    if (a === "pick") psPick();
    if (a === "rate") psRate();
    if (a === "partner") psPartner();
    if (a === "strengths") psStrengthDialog();
    if (a === "strengths-ok") { psSaveStrengths(psData.suggest(psJourneyData().rows)); rerenderProfile('#profile [data-ps="strengths"]'); window.vvToast?.("Đã hiện điểm mạnh trên hồ sơ.", "success"); }
    if (a === "fit") { const list = getSimulationProgress().started; psDialog("Nghề hợp với bạn", `<div class="hub-page ps-fitfull">${fitHtml(list)}${workPreferenceHtml(list)}</div>`, "hx-wide").addEventListener("click", ev => { if (ev.target.closest("a")) ev.currentTarget.psClose(); }); }
    return;
  }
  const hide = d("[data-pf-hide]");
  if (hide) { psHide(hide.dataset.pfHide, "#hs-work"); return; }
  const feat = d("[data-pf-feat]");
  if (feat) {
    const k = feat.dataset.pfFeat, list = featuredItems().map(psKeyOf), on = !list.includes(k);
    if (on && list.length >= FEATURED_MAX) { window.vvToast?.(`Đã đủ ${FEATURED_MAX} bài nổi bật. Bỏ ghim một bài trước khi thêm bài mới.`, "info"); return; }
    pfSave({ featured: on ? [...list, k] : list.filter(x => x !== k) });
    window.vvToast?.(on ? "Đã ghim vào Bài làm nổi bật." : "Đã bỏ ghim.", "success", 2200);
    rerenderProfile(psMenuBtn(k)); return;
  }
  const mv = d("[data-pf-move]");
  if (mv) {
    const k = mv.dataset.pfMove, list = featuredItems().map(psKeyOf), i = list.indexOf(k), j = i + Number(mv.dataset.dir);
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    pfSave({ featured: list });
    rerenderProfile(psMenuBtn(k)); return;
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
    addEventListener("afterprint", () => { pfState.print = false; rerenderProfile('#profile [data-pf="pdf"]'); }, { once: true });
    print();
  }, 300);
}
