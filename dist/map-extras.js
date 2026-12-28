// Bổ sung cho Career Map (app.js) — chỉ thêm, không đổi cây nghề, tìm kiếm hay lọc kỹ năng cũ:
// · Khối "Mức lương & thị trường" + "Ngành học gợi ý" (market-data.js; chưa có số liệu thì ghi Đang cập nhật).
// · Badge "Phù hợp X% kỹ năng lõi": so nhóm kỹ năng của nghề (skill-groups.js) với kỹ năng từ mô phỏng
//   bạn đã làm tốt (đạt từ 2 tiêu chí) và kỹ năng tự khai trong Hồ sơ.
// · Nút "+ Đề xuất làm mô phỏng cho nghề này" + số lượt (dùng chung qua /api/vote) cho nghề chưa có mô phỏng.
// · Lọc theo Công cụ thường dùng và Ngành học gợi ý.
// · "Gợi ý nghề phù hợp trong 2 phút": 4 câu hỏi → 3 nghề, đánh dấu trên cây nghề.
const mapX = (() => {
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const norm = v => String(v ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/\s+/g, " ").trim();
  const roleList = () => (typeof careerData !== "undefined" ? careerData.roles : []);
  const M = typeof MARKET_DATA !== "undefined" ? MARKET_DATA : { roles: {}, majorsByIndustry: {}, majorsByRole: {} };
  const G = typeof SKILL_GROUPS !== "undefined" ? SKILL_GROUPS : [];

  // ---------- Nhóm kỹ năng ----------
  const hasWord = (text, kw) => new RegExp(`(^|[^a-z0-9])${kw.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}([^a-z0-9]|$)`).test(text);
  const groupCache = new Map();
  function groupsOf(skill) {
    const k = norm(skill);
    if (!groupCache.has(k)) groupCache.set(k, G.filter(([, , kws]) => kws.some(kw => hasWord(k, kw))).map(g => g[0]));
    return groupCache.get(k);
  }
  const groupName = id => G.find(g => g[0] === id)?.[1] ?? id;

  // Kỹ năng người dùng: nghề có mô phỏng đã làm tốt (bản tốt nhất đạt ≥ 2 tiêu chí) + kỹ năng tự khai trong Hồ sơ.
  function userGroups() {
    const groups = new Set(), from = [];
    if (typeof missions !== "undefined" && typeof missionInfo === "function") {
      for (const role of roleList()) {
        const mission = role.mission_id && missions[role.mission_id];
        if (!mission) continue;
        const info = missionInfo(mission);
        const best = Math.max(0, ...[...info.past, ...info.versions].map(v => v.score?.pass ?? 0));
        if (best >= 2) { role.required_skills.forEach(s => groupsOf(s).forEach(g => groups.add(g))); from.push(role.role_name); }
      }
    }
    const own = window.vv?.profile?.().skills ?? [];
    own.forEach(s => groupsOf(s).forEach(g => groups.add(g)));
    return { groups, from, own: own.length };
  }
  function match(role) {
    const u = userGroups();
    if (!u.groups.size) return null;
    const skills = role.required_skills;
    const ok = skills.filter(s => groupsOf(s).some(g => u.groups.has(g)));
    return { pct: skills.length ? Math.round(ok.length / skills.length * 100) : 0, ok: new Set(ok), u };
  }
  function matchBadge(role) {
    const m = match(role);
    if (!m) return "";
    const why = `Ước tính theo nhóm kỹ năng: ${m.ok.size}/${role.required_skills.length} kỹ năng lõi gần với ${[m.u.from.length ? `mô phỏng bạn đã làm tốt (${m.u.from.join(", ")})` : "", m.u.own ? "kỹ năng trong Hồ sơ" : ""].filter(Boolean).join(" và ")}.`;
    return `<span class="badge match ${m.pct >= 50 ? "hi" : ""}" title="${esc(why)}">Phù hợp ${m.pct}% kỹ năng lõi</span>`;
  }
  const skillMatched = (role, skill) => !!match(role)?.ok.has(skill);
  function matchHint(role) {
    const m = match(role);
    if (m) return `<p class="ref-note mx-match-note">✓ là kỹ năng gần với những gì bạn đã thể hiện. Đây là ước tính theo nhóm kỹ năng, không phải đánh giá năng lực.</p>`;
    return `<p class="ref-note mx-match-note">Hoàn thành một mô phỏng hoặc thêm kỹ năng vào <a href="#/ho-so">Hồ sơ</a> để xem mức phù hợp kỹ năng với nghề này.</p>`;
  }

  // ---------- Thị trường & ngành học ----------
  const majorsOf = role => M.majorsByRole?.[role.role_slug] ?? M.majorsByIndustry?.[role.industry_id] ?? [];
  function marketHtml(role) {
    const d = M.roles?.[role.role_slug];
    const s = d?.salary ?? {};
    const levels = [["intern", "Intern"], ["fresher", "Fresher"], ["junior", "Junior"]].filter(([k]) => s[k]);
    const majors = majorsOf(role);
    return `<h3>Mức lương &amp; thị trường</h3>
      ${levels.length || d?.demand ? `<div class="mx-market">
        ${levels.length ? `<dl class="mx-salary">${levels.map(([k, l]) => `<div><dt>${l}</dt><dd>${esc(s[k])}</dd></div>`).join("")}</dl>` : ""}
        ${d?.demand ? `<p class="mx-demand">Nhu cầu tuyển dụng tại Việt Nam: <span class="mx-level lv-${esc(norm(d.demand).replace(/\s+/g, "-"))}">${esc(d.demand)}</span></p>` : ""}
        ${d?.source ? `<p class="ref-note">Nguồn: ${d.sourceUrl ? `<a href="${esc(d.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(d.source)}</a>` : esc(d.source)}${d.updated ? ` · cập nhật ${esc(d.updated)}` : ""}. Mức lương thay đổi theo doanh nghiệp, khu vực và năng lực.</p>` : ""}
      </div>` : `<p class="ref-note mx-pending">Đang cập nhật dải lương tham khảo (Intern / Fresher / Junior) và mức nhu cầu tuyển dụng tại Việt Nam. VAOVIEC. chỉ hiển thị khi có nguồn khảo sát rõ ràng.</p>`}
      ${majors.length ? `<p class="mx-majors-label">Ngành học gợi ý</p><div class="chips mx-majors">${majors.map(m => `<button type="button" class="mx-major" data-mx-major="${esc(m)}" title="Lọc các nghề gợi ý cho ngành này">${esc(m)}</button>`).join("")}</div>
        <p class="ref-note">Gợi ý chung theo lĩnh vực, không phải yêu cầu bắt buộc: nhiều doanh nghiệp nhận ứng viên trái ngành.</p>` : ""}`;
  }

  // ---------- Bình chọn làm mô phỏng ----------
  const VOTED_KEY = "vaoviec-user-votes";
  const voted = () => { try { return JSON.parse(localStorage.getItem(VOTED_KEY)) ?? []; } catch { return []; } };
  const counts = new Map();
  const anon = () => { try { return localStorage.getItem("vaoviec-anon-id") || ""; } catch { return ""; } };
  function voteHtml(role) {
    const on = voted().includes(role.role_slug);
    const n = counts.get(role.role_slug);
    return `<div class="mx-vote">
      <h3>Chưa có mô phỏng cho nghề này</h3>
      <p>Muốn thử làm ${esc(role.role_name)}? Đề xuất để nhóm VAOVIEC. ưu tiên xây mô phỏng tiếp theo.</p>
      <div class="mx-vote-row"><button type="button" class="mx-vote-btn${on ? " on" : ""}" data-mx-vote="${esc(role.role_slug)}" aria-pressed="${on}" ${on ? "disabled" : ""}>${on ? "✓ Bạn đã đề xuất" : "+ Đề xuất làm mô phỏng cho nghề này"}</button>
      <span class="mx-vote-count" data-mx-count="${esc(role.role_slug)}" aria-live="polite">${n == null ? "" : `${n} lượt đề xuất`}</span></div>
    </div>`;
  }
  async function loadCount(slug) {
    if (counts.has(slug)) return;
    try {
      const r = await fetch("/api/vote?role=" + encodeURIComponent(slug), { cache: "no-store" });
      if (!r.ok) return;
      counts.set(slug, (await r.json()).count ?? 0);
      paintCount(slug);
    } catch { /* ngoại tuyến: chỉ không hiện số */ }
  }
  function paintCount(slug) { document.querySelectorAll(`[data-mx-count="${CSS.escape(slug)}"]`).forEach(el => { el.textContent = `${counts.get(slug)} lượt đề xuất`; }); }
  async function vote(btn) {
    const slug = btn.dataset.mxVote;
    btn.disabled = true;
    try {
      const r = await fetch("/api/vote", { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify({ role: slug, anon_id: anon() || window.vvNewId?.() || String(Date.now()) }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error);
      try { localStorage.setItem(VOTED_KEY, JSON.stringify([...new Set([...voted(), slug])])); } catch { /* bỏ qua */ }
      counts.set(slug, d.count ?? (counts.get(slug) ?? 0) + 1);
      btn.classList.add("on"); btn.setAttribute("aria-pressed", "true"); btn.textContent = "✓ Bạn đã đề xuất";
      paintCount(slug);
      window.vvToast?.("Cảm ơn bạn! Nhóm VAOVIEC. sẽ ưu tiên những nghề được đề xuất nhiều.", "success");
    } catch {
      btn.disabled = false;
      window.vvToast?.("Chưa gửi được đề xuất. Kiểm tra mạng rồi thử lại.", "error");
    }
  }

  // ---------- Bộ lọc Công cụ & Ngành học ----------
  // Gom tên công cụ (viết khác nhau giữa các nghề) thành nhóm dễ chọn.
  const TOOLS = [
    ["Excel", /excel|microsoft office/], ["Google Sheets", /google sheets/], ["SQL", /\bsql\b/], ["Python / R", /python|\br\b/],
    ["Power BI / BI", /power bi|\bbi\b|tableau|looker/], ["PowerPoint", /powerpoint|microsoft office/], ["Canva", /canva/],
    ["CRM", /\bcrm\b|salesforce|hubspot/], ["ERP", /\berp\b|\bsap\b/], ["Phần mềm nhân sự (ATS/HRM)", /\bats\b|\bhrm\b|\bhris\b|workday|successfactors/],
    ["Google Analytics", /ga4|google analytics/], ["Nền tảng quảng cáo / mạng xã hội", /tiktok|meta|facebook|google ads|capcut/], ["Jira / quản lý dự án", /jira|servicenow|trello|asana/]
  ];
  const toolsOf = role => TOOLS.filter(([, re]) => role.common_tools.some(t => re.test(norm(t)))).map(([n]) => n);
  const state = { tool: "", major: "", compass: null, mine: false };
  function fillFilters() {
    const toolSel = document.querySelector("#tool-filter"), majorSel = document.querySelector("#major-filter");
    if (toolSel && toolSel.options.length <= 1) {
      const n = name => roleList().filter(r => toolsOf(r).includes(name)).length;
      toolSel.innerHTML = `<option value="">Mọi công cụ</option>` + TOOLS.map(([name]) => [name, n(name)]).filter(([, c]) => c).map(([name, c]) => `<option value="${esc(name)}">${esc(name)} (${c})</option>`).join("");
    }
    if (majorSel && majorSel.options.length <= 1) {
      const all = [...new Set(roleList().flatMap(majorsOf))].sort((a, b) => a.localeCompare(b, "vi"));
      majorSel.innerHTML = `<option value="">Mọi ngành học</option>` + all.map(m => `<option value="${esc(m)}">${esc(m)}</option>`).join("");
    }
    if (toolSel) toolSel.value = state.tool;
    if (majorSel) majorSel.value = state.major;
  }
  const pass = role => (!state.tool || toolsOf(role).includes(state.tool)) && (!state.major || majorsOf(role).includes(state.major)) && (!state.compass || state.compass.includes(role.role_id)) && (!state.mine || !!window.flows?.tierOf(role));
  const active = () => !!(state.tool || state.major || state.compass || state.mine);
  const label = () => [state.mine ? "trong Career Map của bạn" : "", state.compass ? "gợi ý cho bạn" : "", state.tool ? `dùng ${state.tool}` : "", state.major ? `gợi ý cho ngành ${state.major}` : ""].filter(Boolean).join(", ");
  function reset() { state.tool = ""; state.major = ""; state.compass = null; state.mine = false; fillFilters(); }
  const mine = () => state.mine;
  const setMine = v => { state.mine = !!v; };
  const isPick = role => !!state.compass?.includes(role.role_id);

  // ---------- Gợi ý nghề phù hợp trong 2 phút ----------
  // Mỗi lựa chọn cộng điểm cho lĩnh vực (ind) và nhóm kỹ năng (grp); nghề được điểm theo lĩnh vực + nhóm kỹ năng lõi.
  const QUIZ = [
    { q: "Bạn thích làm việc với điều gì nhất?", a: [
      ["Con người: trò chuyện, hỗ trợ, kết nối", { ind: { HR: 3, OPS: 1 }, grp: { people: 2, comms: 2, sales: 1 } }],
      ["Con số: tính toán, so sánh, tìm quy luật", { ind: { FIN: 2, DATA: 3 }, grp: { data: 3, finance: 2 } }],
      ["Ý tưởng: nội dung, hình ảnh, thông điệp", { ind: { MKT: 3 }, grp: { marketing: 3, writing: 2 } }],
      ["Hàng hoá & quy trình: làm mọi thứ chạy trơn tru", { ind: { SC: 3, OPS: 2 }, grp: { supply: 3, process: 2 } }]] },
    { q: "Việc nào bạn có thể làm hàng giờ mà không chán?", a: [
      ["Thuyết phục, đàm phán, chốt được thoả thuận", { ind: { OPS: 2 }, grp: { sales: 3, comms: 2 } }],
      ["Đào sâu dữ liệu để tìm nguyên nhân", { ind: { DATA: 2, FIN: 1 }, grp: { data: 2, research: 3 } }],
      ["Viết và trình bày cho người khác hiểu", { ind: { MKT: 1, HR: 1 }, grp: { writing: 3, comms: 1 } }],
      ["Lên kế hoạch, sắp xếp, theo dõi tiến độ", { ind: { SC: 1, OPS: 1 }, grp: { process: 3, product: 1 } }]] },
    { q: "Công cụ bạn tự tin nhất lúc này?", a: [
      ["Excel / Google Sheets", { tool: ["Excel", "Google Sheets"], grp: { data: 1, finance: 1 } }],
      ["SQL hoặc Python", { tool: ["SQL", "Python / R"], ind: { DATA: 2 }, grp: { data: 2 } }],
      ["Canva, mạng xã hội, công cụ nội dung", { tool: ["Canva", "Nền tảng quảng cáo / mạng xã hội"], ind: { MKT: 2 }, grp: { marketing: 1 } }],
      ["Chưa rành công cụ nào, mình học nhanh", {}]] },
    { q: "Công việc đầu tiên bạn mong muốn có điều gì?", a: [
      ["Rõ quy trình, chính xác, ổn định", { ind: { FIN: 1 }, grp: { risk: 3, finance: 1, process: 1 } }],
      ["Nhịp nhanh, nhiều thử nghiệm", { ind: { MKT: 1, DATA: 1 }, grp: { marketing: 1, product: 2, data: 1 } }],
      ["Gặp gỡ nhiều người, nhiều tương tác", { ind: { HR: 1, OPS: 1 }, grp: { sales: 2, people: 1, comms: 1 } }],
      ["Hiểu sâu về tiền, đầu tư, doanh nghiệp", { ind: { FIN: 3 }, grp: { finance: 3, research: 1 } }]] }
  ];
  function scoreRoles(answers) {
    const ind = {}, grp = {}, tools = new Set();
    answers.forEach((ai, qi) => { const w = QUIZ[qi].a[ai]?.[1] ?? {}; for (const [k, v] of Object.entries(w.ind ?? {})) ind[k] = (ind[k] ?? 0) + v; for (const [k, v] of Object.entries(w.grp ?? {})) grp[k] = (grp[k] ?? 0) + v; (w.tool ?? []).forEach(t => tools.add(t)); });
    return roleList().map(role => {
      const gs = role.required_skills.map(groupsOf);
      const skillScore = gs.reduce((sum, g) => sum + Math.max(0, ...g.map(x => grp[x] ?? 0)), 0) / Math.max(1, gs.length);
      const toolScore = toolsOf(role).some(t => tools.has(t)) ? 1 : 0;
      const playable = role.simulation_status === "available" ? 0.3 : 0;
      return { role, score: (ind[role.industry_id] ?? 0) * 1.2 + skillScore * 1.5 + toolScore + playable };
    }).sort((a, b) => b.score - a.score);
  }
  function openCompass() {
    const answers = [];
    const dlg = document.createElement("dialog");
    dlg.className = "vv-dialog mx-compass";
    dlg.setAttribute("aria-labelledby", "mx-compass-title");
    document.body.append(dlg);
    const close = () => { dlg.close(); dlg.remove(); document.querySelector("#compass-open")?.focus(); };
    const paint = () => {
      const i = answers.length;
      const head = `<header class="vv-dialog-head"><h2 id="mx-compass-title">Gợi ý nghề phù hợp</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng">${window.vv ? vv.icon(vv.I.close) : "×"}</button></header>`;
      if (i < QUIZ.length) {
        dlg.innerHTML = `<div class="vv-dialog-body">${head}<div class="mx-cbody">
          <div class="mx-steps" aria-hidden="true">${QUIZ.map((_, k) => `<i class="${k < i ? "done" : k === i ? "on" : ""}"></i>`).join("")}</div>
          <p class="mx-qnum">Câu ${i + 1}/${QUIZ.length}</p>
          <fieldset><legend class="mx-q">${esc(QUIZ[i].q)}</legend>
          <div class="mx-opts">${QUIZ[i].a.map(([t], k) => `<button type="button" class="mx-opt" data-mx-ans="${k}">${esc(t)}</button>`).join("")}</div></fieldset>
          ${i ? `<button type="button" class="vv-btn vv-btn-text" data-mx-back>← Câu trước</button>` : ""}
        </div></div>`;
        dlg.querySelector(".mx-opt")?.focus();
        return;
      }
      const top = scoreRoles(answers).slice(0, 3);
      dlg.innerHTML = `<div class="vv-dialog-body">${head}<div class="mx-cbody">
        <p class="mx-qnum">Kết quả</p><h3 class="mx-q">3 nghề nên xem trước</h3>
        <ol class="mx-results">${top.map(({ role }) => `<li><a href="#/roles/${esc(role.role_slug)}" data-mx-go><strong>${esc(role.role_name)}</strong><span>${esc(role.role_name_vi)} · ${esc(role.industry_group)}${role.simulation_status === "available" ? " · Có mô phỏng" : ""}</span></a></li>`).join("")}</ol>
        <p class="ref-note">Gợi ý nhanh chỉ dựa trên sở thích. Thêm ngành học và trải nghiệm (hoặc CV) ở <strong>Nghề hợp với bạn</strong> để thấy nghề hợp nhất, nghề gần, nghề có thể vươn tới và năng lực bạn đã có. Câu trả lời ở đây được điền sẵn.</p>
        <div class="mx-cactions"><button type="button" class="vv-btn vv-btn-ghost" data-mx-again>Làm lại</button><button type="button" class="vv-btn vv-btn-ghost" data-mx-show="${top.map(x => x.role.role_id).join(",")}">Đánh dấu 3 nghề trên bản đồ</button><button type="button" class="vv-btn vv-btn-primary" data-mx-full>Phân tích đầy đủ →</button></div>
      </div></div>`;
      dlg.querySelector("[data-mx-show]").focus();
    };
    dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
    dlg.addEventListener("click", e => {
      if (e.target === dlg || e.target.closest("[data-x]")) return close();
      const a = e.target.closest("[data-mx-ans]");
      if (a) { answers.push(Number(a.dataset.mxAns)); return paint(); }
      if (e.target.closest("[data-mx-back]")) { answers.pop(); return paint(); }
      if (e.target.closest("[data-mx-again]")) { answers.length = 0; return paint(); }
      const show = e.target.closest("[data-mx-show]");
      if (show) { state.compass = show.dataset.mxShow.split(","); dlg.close(); dlg.remove(); if (location.hash !== "#/career-map") location.hash = "#/career-map"; else if (typeof renderTree === "function") renderTree(); document.querySelector("#tree")?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (e.target.closest("[data-mx-go]")) { dlg.close(); dlg.remove(); }
      // Gộp với Flow 1: câu 1, 2, 4 có cùng thứ tự lựa chọn với LIKES, WORK, ENV trong matching.js.
      if (e.target.closest("[data-mx-full]")) { window.flows?.prefill(answers); dlg.close(); dlg.remove(); location.hash = "#/career-matching"; }
    });
    paint();
    dlg.showModal();
  }

  // ---------- Sự kiện ----------
  document.addEventListener("click", e => {
    const v = e.target.closest("[data-mx-vote]");
    if (v) return vote(v);
    const mj = e.target.closest("[data-mx-major]");
    if (mj) { state.major = mj.dataset.mxMajor; fillFilters(); if (typeof renderTree === "function") renderTree(); document.querySelector("#major-filter")?.scrollIntoView({ block: "nearest" }); return; }
    if (e.target.closest("#compass-open")) openCompass();
    if (e.target.closest("#mine-filter")) { state.mine = !state.mine; if (typeof renderTree === "function") renderTree(); }
  });
  document.addEventListener("change", e => {
    if (e.target.id === "tool-filter") { state.tool = e.target.value; if (typeof renderTree === "function") renderTree(); }
    if (e.target.id === "major-filter") { state.major = e.target.value; if (typeof renderTree === "function") renderTree(); }
  });

  return { marketHtml, matchBadge, matchHint, skillMatched, voteHtml, loadCount, pass, active, label, reset, isPick, mine, setMine, fillFilters, groupsOf, groupName, scoreRoles };
})();
window.mapX = mapX;
