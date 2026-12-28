// Trang Workspace (#/workspace) và Hồ sơ trải nghiệm (#/ho-so) — feedback 16–17/11.
// Nạp TRƯỚC app.js; dùng missions, roles, missionInfo, missionActions, workspacePath, escape của app.js khi được gọi.
// Mọi dữ liệu đọc từ localStorage của từng Workspace, không có số liệu giả.

// Tên và màu 6 lĩnh vực: nguồn DUY NHẤT của cả app (app.js industryTabs, matching.js, progress.js, community.js, support.js đều đọc từ đây).
// dot: màu chấm lĩnh vực, biến --vv-cat-* trong ds.css (đổi theo chế độ tối).
const INDUSTRY_TONES = {
  HR: { hue: "#2f6fe0", soft: "#e8f0fe", label: "Nhân sự", dot: "var(--vv-cat-hr)" },
  MKT: { hue: "#d4467e", soft: "#fdeaf2", label: "Marketing", dot: "var(--vv-cat-marketing)" },
  FIN: { hue: "#0f9a6a", soft: "#e2f6ee", label: "Tài chính & Ngân hàng", dot: "var(--vv-cat-fin)" },
  OPS: { hue: "#d9821a", soft: "#fdf1e1", label: "Kinh doanh & Vận hành", dot: "var(--vv-cat-ops)" },
  SC: { hue: "#7a5bd1", soft: "#efeafc", label: "Chuỗi cung ứng", dot: "var(--vv-cat-sc)" },
  DATA: { hue: "#0c95ad", soft: "#e0f5f8", label: "Dữ liệu", dot: "var(--vv-cat-data)" }
};
const INTEREST_LEVELS = ["Rất hứng thú", "Khá hứng thú", "Muốn tìm hiểu thêm", "Chưa phù hợp với mình"];
const MODE_LABELS = { guided: "Làm quen", self: "Thử sức" };

function roleOfMission(id) { return roles.find(r => r.mission_id === id && r.simulation_status === "available"); }
function toneOf(id) { return INDUSTRY_TONES[roleOfMission(id)?.industry_id] ?? INDUSTRY_TONES.HR; }
function playableMissions() {
  return Object.entries(missions).map(([id, mission]) => {
    const role = roleOfMission(id);
    return role ? { id, mission, role, info: missionInfo(mission), tone: toneOf(id) } : null;
  }).filter(Boolean);
}
// Tiến độ bài mô phỏng: MỘT nguồn duy nhất cho Trang chủ, Thử công việc, Workspace và Đối chiếu JD (20/12).
// status: "new" (Chưa làm) · "progress" (Đang làm) · "submitted" (Đã nộp). Danh sách đã sắp bài làm gần nhất lên trước.
const SIM_STATUS = { new: ["new", "Chưa làm"], progress: ["progress", "Đang làm"], submitted: ["done", "Đã nộp"] };
function getSimulationProgress() {
  const list = playableMissions();
  const recent = st => list.filter(x => x.info.status === st).sort((a, b) => b.info.updatedAt - a.info.updatedAt);
  const progress = recent("progress"), submitted = recent("submitted");
  const byMission = new Map(list.map(x => [x.id, x]));
  const started = [...progress, ...submitted].sort((a, b) => b.info.updatedAt - a.info.updatedAt);
  return {
    list, progress, submitted, started,
    untried: list.filter(x => x.info.status === "new"),
    // "Bài đã nộp" (submitted) đếm theo bài. "Phiên bản đã nộp" (versions) đếm mọi lần nộp, kể cả của bài đang làm lại.
    versions: started.reduce((n, x) => n + x.info.versions.length + x.info.pastVersions, 0),
    passed: started.filter(x => isPassed(x.info)),
    fields: new Set(started.map(x => x.role.industry_id)),
    of: id => byMission.get(id) ?? null,
    statusOf: id => byMission.get(id)?.info.status ?? "new"
  };
}
// Bản tốt nhất của một bài, và chuẩn "đạt": từ 2/4 tiêu chí, không bị đánh giá "Làm cho có" (cùng chuẩn với link minh chứng và CV).
const bestVersion = info => [...info.past, ...info.versions].filter(v => v.score).sort((a, b) => b.score.pass - a.score.pass || b.at - a.at)[0] ?? null;
const passedVersion = v => !!v?.score && v.score.pass >= 2 && v.score.effort !== "Làm cho có";
const isPassed = info => [...info.past, ...info.versions].some(passedVersion);
function ago(ts) {
  if (!ts) return "";
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return "vừa xong";
  if (m < 60) return `${m} phút trước`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} giờ trước`;
  const d = Math.round(h / 24);
  if (d === 1) return "hôm qua";
  if (d < 7) return `${d} ngày trước`;
  return new Date(ts).toLocaleDateString("vi-VN");
}
// ---------- Dùng chung với trang Workspace (desk.js), Hồ sơ và Luyện tập ----------
function matchItem(x, q) {
  if (!q) return true;
  const hay = normalize([x.role.role_name, x.role.role_name_vi, x.mission.company, x.mission.caseName, x.tone.label, x.mission.description].join(" "));
  return normalize(q).split(" ").every(w => hay.includes(w));
}
// Bài chưa thử, bài gần với nghề đã thử đứng trước.
function rankFresh(items) {
  const tried = items.filter(x => x.info.status !== "new" || x.info.everSubmitted);
  const fields = new Set(tried.map(x => x.role.industry_id));
  const related = new Set(tried.flatMap(x => x.role.related_role_ids));
  return items.filter(x => !tried.includes(x)).map(x => {
    const reason = related.has(x.role.role_id) ? "Liên quan nghề bạn đã thử" : fields.has(x.role.industry_id) ? `Cùng lĩnh vực ${x.tone.label}` : tried.length ? "Mở rộng sang lĩnh vực mới" : "Bắt đầu nhanh trong 15–20 phút";
    const rank = related.has(x.role.role_id) ? 0 : fields.has(x.role.industry_id) ? 1 : 2;
    return { ...x, reason, rank };
  }).sort((a, b) => a.rank - b.rank);
}
const suggestions = items => rankFresh(items).slice(0, 3);

// ---------- Hồ sơ trải nghiệm: dữ liệu và hộp thoại dùng chung ----------
// Trang #/ho-so vẽ ở profile.js (thiết kế lại 23/12, docs/redesign-ho-so).
const fullDate = ts => ts ? new Date(ts).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" }) : "";
const restartButton = (mission, role, cls = "restart-link") => `<button type="button" class="${cls}" data-restart="${escape(workspacePath(mission, role))}" data-name="${escape(role.role_name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4.5h4.5"/></svg>Làm lại từ đầu</button>`;
const pfPrefs = () => window.vv ? vv.portfolio.get() : { favorites: [], featured: [] };
function pfSave(patch) { if (!window.vv) return; vv.portfolio.set({ ...pfPrefs(), ...patch }); }
function minutesOf(mission) {
  const st = readJSON(mission.storageKey);
  const id = st?.submission?.attemptId ?? st?.history?.at(-1)?.attemptId ?? st?.attemptId;
  return id && window.vv ? vv.duration(id) : 0;
}

// Bài nổi bật: tối đa 3 bài đạt chuẩn, theo thứ tự người dùng xếp.
const FEATURED_MAX = 3;
function featuredItems(list = playableMissions()) {
  return pfPrefs().featured.map(k => list.find(x => x.mission.storageKey === k)).filter(x => x && isPassed(x.info)).slice(0, FEATURED_MAX);
}
// Người xem ngoài chỉ thấy bài đã nộp, có ít nhất 1 tiêu chí Đạt và không bị người dùng ẩn (hub-extras.js). Bản đang làm lại không bao giờ hiện.
function publicItems(list = playableMissions()) {
  return list.filter(x => x.info.everSubmitted && (bestVersion(x.info)?.score.pass ?? 0) > 0 && !window.hubX?.isHidden(x.mission.storageKey));
}
// Bỏ email và số điện thoại khỏi chữ người dùng tự nhập trước khi hiện cho người xem ngoài.
const hideContacts = text => String(text ?? "").replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "[đã ẩn email]").replace(/(?<![\d.,/])(?:\+?84|0)(?:[\s.-]?\d){8,10}(?!\d)/g, "[đã ẩn số điện thoại]");

// Ảnh chụp hồ sơ để xem như người khác / chia sẻ công khai / in: chỉ gồm thông tin người dùng đã nhập và bài đã nộp.
function profileSnapshot() {
  const p = window.vv ? vv.profile() : {};
  const prefs = pfPrefs();
  const best = x => bestVersion(x.info);
  const items = publicItems();
  const featured = featuredItems().map(x => x.mission.storageKey);
  const versions = items.reduce((n, x) => n + x.info.versions.length + x.info.pastVersions, 0);
  const order = x => { const i = featured.indexOf(x.mission.storageKey); return i < 0 ? 999 : i; };
  const projects = items.sort((a, b) => order(a) - order(b) || b.info.lastSubmittedAt - a.info.lastSubmittedAt).map(x => {
    const v = best(x);
    return { title: x.role.role_name, company: x.mission.company, caseName: x.mission.caseName, field: x.tone.label, pass: v?.score.pass ?? 0, total: v?.score.total ?? 0, summary: v && v.score.effort !== "Làm cho có" ? v.score.summary : "", versions: x.info.versions.length + x.info.pastVersions, at: x.info.lastSubmittedAt, minutes: minutesOf(x.mission), featured: featured.includes(x.mission.storageKey),
      ...(featured.includes(x.mission.storageKey) && v?.sub && window.hubX ? { detail: hubX.detailOf(v.sub) } : {}) };
  });
  return { name: window.vv ? vv.displayName() : "", avatar: window.vv ? vv.avatarSrc() : "", cover: p.cover ?? "", bio: hideContacts(p.bio), university: p.university ?? "", major: p.major ?? "", cohort: p.cohort ?? "", skills: p.skills ?? [], links: p.links ?? {}, seek: prefs.seek ?? null, days: prefs.shareDays ?? 0, stats: { submitted: items.length, fields: new Set(items.map(x => x.role.industry_id)).size, versions }, projects, shown: window.hubX ? hubX.shownSkills(items).map(({ skill, missions }) => ({ skill, missions })) : [] };
}

// ---------- Thẻ "Hợp nghề" (đề xuất 2): hứng thú × làm tốt ----------
// Trục ngang: tỉ lệ tiêu chí Đạt của bản tốt nhất. Trục dọc: mức hứng thú người dùng tự chọn (ở cuối bài hoặc trên thẻ hồ sơ).
// "liked" = loại việc người dùng thích nhất (chọn ở hộp kết quả trong Workspace) → gợi ý nghề có loại việc tương tự.
const INTEREST_Y = { "Rất hứng thú": 1, "Khá hứng thú": 0.68, "Muốn tìm hiểu thêm": 0.36, "Chưa phù hợp với mình": 0.04 };
const WORK_TYPE_LABELS = { data: "đọc & phân tích dữ liệu", pick: "chọn ưu tiên có căn cứ", write: "viết nội dung, email, báo cáo", plan: "lên kế hoạch & chọn chỉ số", advise: "đưa khuyến nghị, thuyết phục" };
// Mô phỏng nào dùng nhiều loại việc nào (theo đề và rubric từng case). Sửa khi thêm case mới.
const WORK_TYPE_MISSIONS = {
  data: ["MISSION_005", "MISSION_006", "MISSION_009", "MISSION_011", "MISSION_007", "MISSION_010"],
  pick: ["MISSION_003", "MISSION_008", "MISSION_012", "MISSION_001", "MISSION_002"],
  write: ["MISSION_004", "MISSION_002", "MISSION_003", "MISSION_001", "MISSION_007"],
  plan: ["MISSION_009", "MISSION_010", "MISSION_012", "MISSION_004", "MISSION_006"],
  advise: ["MISSION_003", "MISSION_008", "MISSION_011", "MISSION_006", "MISSION_012"]
};
const interestOf = x => readJSON(x.mission.storageKey + "-interest") ?? {};
// Chấm trên biểu đồ thích × làm tốt: bài đã có điểm và đã chọn mức hứng thú.
const fitDots = items => items.map(x => ({ x, b: bestVersion(x.info), f: interestOf(x) })).filter(d => d.b && INTEREST_Y[d.f.level] != null);
// Gợi ý nghề tiếp theo: chưa thử; cộng điểm khi cùng loại việc người dùng thích, cùng lĩnh vực với nghề hứng thú cao; trừ điểm khi cùng lĩnh vực với nghề "chưa phù hợp".
function fitSuggestions(items) {
  const rated = items.filter(x => interestOf(x).level || interestOf(x).liked?.length), liked = {};
  for (const x of rated) for (const t of interestOf(x).liked ?? []) liked[t] = (liked[t] ?? 0) + 1;
  const hot = new Set(rated.filter(x => (INTEREST_Y[interestOf(x).level] ?? 0) >= 0.68).map(x => x.role.industry_id));
  const cold = new Set(rated.filter(x => interestOf(x).level === "Chưa phù hợp với mình").map(x => x.role.industry_id));
  return playableMissions().filter(x => x.info.status === "new").map(x => {
    let score = 0; const why = [];
    for (const [t, n] of Object.entries(liked)) if (WORK_TYPE_MISSIONS[t]?.includes(x.id)) { score += 2 * n; why.push(WORK_TYPE_LABELS[t]); }
    if (hot.has(x.role.industry_id)) { score += 2; why.push(`cùng lĩnh vực ${INDUSTRY_TONES[x.role.industry_id]?.label ?? ""} bạn hứng thú`); }
    if (cold.has(x.role.industry_id)) score -= 3;
    return { x, score, why };
  }).filter(r => r.score > 0).sort((a, b) => b.score - a.score);
}
function fitHtml(items) {
  const fitOf = interestOf, dots = fitDots(items);
  const rated = items.filter(x => fitOf(x).level || fitOf(x).liked?.length);
  if (!rated.length) return "";
  const liked = {};
  for (const x of rated) for (const t of fitOf(x).liked ?? []) liked[t] = (liked[t] ?? 0) + 1;
  const untried = playableMissions().filter(x => x.info.status === "new");
  const scored = fitSuggestions(items).slice(0, 2);
  // Câu chốt: so nghề "thích × làm tốt" cao nhất với nghề thấp nhất.
  const val = d => d.b.score.pass / d.b.score.total + INTEREST_Y[d.f.level];
  const sorted = dots.slice().sort((a, b) => val(b) - val(a));
  let verdict = "";
  if (sorted.length >= 2 && val(sorted[0]) - val(sorted.at(-1)) >= 0.3) verdict = `Đến giờ, bạn vừa làm tốt vừa thích <strong>${escape(sorted[0].x.role.role_name)}</strong> hơn <strong>${escape(sorted.at(-1).x.role.role_name)}</strong>.`;
  else if (sorted.length === 1) verdict = `Mới có 1 nghề đủ dữ liệu. Thử thêm 1–2 nghề nữa để so sánh.`;
  else if (sorted.length >= 2) verdict = `Các nghề bạn đã thử đang khá ngang nhau. Thử thêm nghề khác lĩnh vực để thấy rõ khác biệt.`;
  const quad = (px, py) => py >= 0.5 ? (px >= 0.5 ? "Thích & làm tốt" : "Thích, cần luyện thêm") : (px >= 0.5 ? "Làm được, chưa thích" : "Có thể chưa hợp");
  return `<section class="hub-section pf-fit" aria-labelledby="pf-fit-h"><h2 id="pf-fit-h">Hợp nghề <span class="hub-count">${dots.length}</span></h2>
    <p class="hub-meta">Mỗi chấm là một nghề bạn đã thử. Ngang: số tiêu chí Đạt ở bản tốt nhất. Dọc: mức hứng thú bạn tự chọn. Đây là gợi ý để khám phá, không phải kết luận về năng lực.</p>
    ${verdict ? `<p class="pf-fit-verdict">${verdict}</p>` : ""}
    <div class="pf-fit-wrap">
      ${dots.length ? `<div class="pf-fit-grid" role="img" aria-label="Ma trận hứng thú và kết quả của ${dots.length} nghề">
        <span class="q q1">Thích, cần luyện thêm</span><span class="q q2">Thích &amp; làm tốt</span><span class="q q3">Có thể chưa hợp</span><span class="q q4">Làm được, chưa thích</span>
        ${dots.map(d => { const px = d.b.score.pass / d.b.score.total, py = INTEREST_Y[d.f.level], t = toneOf(d.x.id); return `<a class="dot" href="#/roles/${escape(d.x.role.role_slug)}" style="left:${(6 + px * 88).toFixed(1)}%;bottom:${(6 + py * 88).toFixed(1)}%;--tone:${t.hue}" title="${escape(d.x.role.role_name)}: ${d.b.score.pass}/${d.b.score.total} tiêu chí Đạt · ${escape(d.f.level)} · ${quad(px, py)}"><i></i><span>${escape(d.x.role.role_name)}</span></a>`; }).join("")}
        <span class="ax ax-x">Làm tốt →</span><span class="ax ax-y">Thích →</span>
      </div>` : `<p class="hub-meta">Chọn mức hứng thú cho một bài đã có kết quả để thấy ma trận.</p>`}
      <div class="pf-fit-next">
        <h3>Nên thử tiếp</h3>
        ${scored.length ? scored.map(r => `<a class="pf-fit-sug" href="${escape(workspacePath(r.x.mission, r.x.role))}" style="--tone:${toneOf(r.x.id).hue}"><strong>${escape(r.x.role.role_name)}</strong><small>Vì bạn thích ${escape([...new Set(r.why)].slice(0, 2).join(" và "))}</small></a>`).join("")
          : `<p class="hub-meta">${untried.length ? "Chọn “Phần nào bạn thích nhất?” ở cuối một bài làm để nhận gợi ý." : "Bạn đã thử hết các mô phỏng hiện có. Tuyệt!"}</p>`}
        ${Object.keys(liked).length ? `<p class="hub-meta">Bạn thích nhất: ${Object.entries(liked).sort((a, b) => b[1] - a[1]).map(([t]) => escape(WORK_TYPE_LABELS[t] ?? t)).join(", ")}.</p>` : ""}
      </div>
    </div></section>`;
}

// ---------- Nhóm việc bạn hợp (Work Preference Profile, đề xuất của Hà Anh 07/12) ----------
// Thích: trung bình lựa chọn Thích / Bình thường / Không thích theo từng việc. Làm tốt: tỷ lệ tiêu chí tương ứng "Đạt" ở bản tốt nhất.
const WORK_TYPE_CRITERIA = { data: "C1", pick: "C1", write: "C2", plan: "C3", advise: "C4" };
const TA_CRITERIA = { write: "C1", pick: "C2", data: "C3", advise: "C4" };
// Nhóm kỹ năng (skill-groups.js) gần với từng loại việc, để gợi ý thêm nghề chưa có mô phỏng.
const WORK_TYPE_SKILLS = { data: ["data"], pick: ["research"], write: ["writing"], plan: ["process"], advise: ["comms"] };
function workPreferenceHtml(items) {
  const rows = Object.keys(WORK_TYPE_LABELS).map(id => {
    const likes = [], passes = [];
    for (const x of items) {
      const f = readJSON(x.mission.storageKey + "-interest") ?? {}, v = (f.tasks ?? Object.fromEntries((f.liked ?? []).map(t => [t, 1])))[id];
      if (v == null) continue;
      likes.push(v);
      const best = [...x.info.past, ...x.info.versions].filter(b => b.score).sort((a, b) => b.score.pass - a.score.pass || b.at - a.at)[0];
      const i = Number((x.id === "MISSION_001" ? TA_CRITERIA : WORK_TYPE_CRITERIA)[id]?.slice(1)) - 1;
      if (best?.score.criteria[i]) passes.push(best.score.criteria[i].ok ? 1 : 0);
    }
    const avg = l => l.reduce((a, b) => a + b, 0) / l.length;
    return { id, n: likes.length, like: likes.length ? (avg(likes) + 1) / 2 : null, good: passes.length ? avg(passes) : null };
  }).filter(r => r.n);
  if (!rows.length) return "";
  rows.sort((a, b) => b.like - a.like || (b.good ?? 0) - (a.good ?? 0));
  const names = list => list.map(r => `<strong>${escape(WORK_TYPE_LABELS[r.id])}</strong>`).join(", ");
  const both = rows.filter(r => r.like > .5 && r.good >= .5), train = rows.filter(r => r.like > .5 && r.good != null && r.good < .5), able = rows.filter(r => r.like < .5 && r.good >= .5);
  const insights = [both.length && `Bạn vừa thích vừa làm tốt: ${names(both)}.`, train.length && `Bạn thích nhưng cần luyện thêm: ${names(train)}.`, able.length && `Bạn làm được nhưng không hứng thú: ${names(able)}.`].filter(Boolean);
  const keys = new Set(rows.filter(r => r.like > .5).slice(0, 2).flatMap(r => WORK_TYPE_SKILLS[r.id]));
  const avoid = new Set(rows.filter(r => r.like < .5).flatMap(r => WORK_TYPE_SKILLS[r.id]).filter(k => !keys.has(k)));
  const wordsOf = set => SKILL_GROUPS.filter(g => set.has(g[0])).flatMap(g => g[2]);
  const words = wordsOf(keys), bad = wordsOf(avoid);
  const share = (r, list) => r.required_skills.filter(k => list.some(w => normalize(k).includes(w))).length / (r.required_skills.length || 1);
  const triedIds = new Set(items.map(x => x.role.role_id)), fields = new Set(items.map(x => x.role.industry_id));
  const ideas = words.length ? roles.filter(r => !triedIds.has(r.role_id)).map(r => ({ r, n: share(r, words) - share(r, bad) + (fields.has(r.industry_id) ? .1 : 0) })).filter(o => o.n >= .4).sort((a, b) => b.n - a.n).slice(0, 4) : [];
  const total = Math.max(...rows.map(r => r.n));
  return `<section class="hub-section" aria-labelledby="pf-wp"><h2 id="pf-wp">Nhóm việc bạn hợp</h2>
    <p class="hub-meta">Tổng hợp cảm nhận của bạn về từng phần việc và kết quả chấm, từ ${total} mô phỏng.${total < 3 ? " Thử thêm vài nghề khác nhau để thấy xu hướng rõ hơn." : ""} Chỉ là gợi ý khám phá, không phải kết luận về năng lực.</p>
    ${insights.map(t => `<p class="pf-fit-verdict">${t}</p>`).join("")}
    <ul class="wp-list">${rows.map(r => { const label = WORK_TYPE_LABELS[r.id]; return `<li><strong>${escape(label[0].toUpperCase() + label.slice(1))}</strong><div>Thích ${Math.round(r.like * 100)}%<span class="wp-bar like"><i style="width:${r.like * 100}%"></i></span></div><div>${r.good == null ? "Chưa có kết quả chấm" : `Tiêu chí Đạt ${Math.round(r.good * 100)}%<span class="wp-bar"><i style="width:${r.good * 100}%"></i></span>`}</div></li>`; }).join("")}</ul>
    ${ideas.length ? `<h3>Nghề có nhiều phần việc bạn thích</h3><p class="wp-roles">${ideas.map(({ r }) => `<a class="cm-role" href="#/roles/${escape(r.role_slug)}">${escape(r.role_name)}${r.simulation_status === "available" ? " <small>Có mô phỏng</small>" : ""}</a>`).join("")}</p>` : ""}</section>`;
}

// ---------- Link minh chứng (đề xuất 4a) ----------
// Một trang gọn cho MỘT bài làm (bản tốt nhất, đạt ≥2 tiêu chí, không bị đánh giá "Làm cho có"): tóm tắt đề, bài nộp,
// kết quả từng tiêu chí, thời gian, chế độ, kèm mã QR để dán vào CV. Cần đăng nhập vì link lưu trên máy chủ.
function proofCandidate(x) {
  const all = [...x.info.past, ...x.info.versions].filter(v => v.score && v.sub && !v.past);
  const v = all.sort((a, b) => b.score.pass - a.score.pass || b.at - a.at)[0];
  return v && v.score.pass >= 2 && v.score.effort !== "Làm cho có" ? v : null;
}
// Các bản đủ điều kiện tạo link. opts: { version, hide: [tên phần không chia sẻ], feedback, ask, days }, nhớ theo từng bài ở vaoviec-user-portfolio.
const proofVersions = x => x.info.versions.filter(v => v.score && v.sub && v.score.pass >= 2 && v.score.effort !== "Làm cho có");
const proofOpts = key => ({ version: "", hide: [], feedback: true, ask: "", days: 0, ...(pfPrefs().proofOpts?.[key] ?? {}) });
function proofSnapshot(x, v) {
  const d = window.hubX ? hubX.detailOf(v.sub) : { sections: [], criteria: [], summary: "" };
  const o = proofOpts(x.mission.storageKey);
  const st = readJSON(x.mission.storageKey);
  const mode = st?.mode ?? v.sub?.payload?.mode ?? "";
  return {
    title: x.role.role_name, company: x.mission.company, caseName: x.mission.caseName, field: x.tone.label,
    brief: x.mission.description ?? "", deliverable: x.mission.deliverable ?? "",
    mode, minutes: minutesOf(x.mission), at: v.at, version: v.version, revised: v.version > 1,
    pass: v.score.pass, total: v.score.total, effort: v.score.effort, summary: o.feedback ? v.score.summary : "",
    criteria: d.criteria.map(c => ({ title: c.title, ok: c.ok, comment: o.feedback ? c.comment : "" })), sections: d.sections.filter(([n]) => !o.hide.includes(n)),
    history: x.info.versions.filter(y => y.score && y.at <= v.at).map(y => ({ version: y.version, pass: y.score.pass, total: y.score.total, at: y.at })),
    skills: d.criteria.filter(c => c.ok && SKILL_MAP[x.id]?.[c.id]).map(c => [SKILL_MAP[x.id][c.id], c.title]),
    ask: o.ask, days: o.days
  };
}
// Ngày hết hạn của link đang chia sẻ (máy chủ tự xoá khi hết hạn; bấm Cập nhật để mở lại đúng link cũ).
const expiryHtml = at => at ? `<p class="vv-hint">${at > Date.now() ? `Link hết hạn ngày ${new Date(at).toLocaleDateString("vi-VN")}.` : "<strong>Link đã hết hạn.</strong> Bấm “Cập nhật” để mở lại."}</p>` : "";
async function pfProof(key) {
  const x = playableMissions().find(y => y.mission.storageKey === key);
  let v = x && (proofVersions(x).find(y => y.id === proofOpts(key).version) ?? proofCandidate(x));
  if (!v) return;
  const account = typeof readAccount === "function" ? readAccount() : null;
  if (!account?.id) {
    window.vvToast?.("Đăng nhập để tạo link minh chứng (link được lưu trên tài khoản).", "info");
    document.querySelector('[data-account="login"]')?.click();
    return;
  }
  const post = (action, body) => fetch("/api/auth?action=" + action, { method: "POST", credentials: "same-origin", headers: { "x-vaoviec": "1", "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify(body) }).then(async r => { const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || "Không kết nối được máy chủ."); return d; });
  const dlg = document.createElement("dialog");
  dlg.className = "vv-dialog";
  const DAYS = [[0, "Không hết hạn"], [7, "7 ngày"], [30, "30 ngày"], [90, "90 ngày"]];
  const saveOpts = patch => pfSave({ proofOpts: { ...(pfPrefs().proofOpts ?? {}), [key]: { ...proofOpts(key), ...patch } } });
  const optsHtml = () => {
    const o = proofOpts(key), names = window.hubX ? hubX.detailOf(v.sub).sections.map(([n]) => n) : [];
    return `<fieldset class="pf-opts"><legend>Chọn phần chia sẻ</legend>
      <div class="pf-opts-row"><label>Phiên bản<select data-opt="version">${proofVersions(x).slice().reverse().map(y => `<option value="${escape(y.id)}"${y.id === v.id ? " selected" : ""}>Bản ${y.version} · ${y.score.pass}/${y.score.total} tiêu chí Đạt</option>`).join("")}</select></label>
      <label>Thời hạn<select data-opt="days">${DAYS.map(([n, l]) => `<option value="${n}"${n === +o.days ? " selected" : ""}>${l}</option>`).join("")}</select></label></div>
      ${names.map(n => `<label class="pf-opt"><input type="checkbox" data-opt-sec="${escape(n)}"${o.hide.includes(n) ? "" : " checked"}> ${escape(n)}</label>`).join("")}
      <label class="pf-opt"><input type="checkbox" data-opt="feedback"${o.feedback ? " checked" : ""}> Nhận xét chi tiết của AI</label>
      <label>Muốn nhờ người xem góp ý điều gì? <small>(để trống thì không nhận góp ý)</small><input data-opt="ask" maxlength="300" value="${escape(o.ask)}" placeholder="Ví dụ: cách em chọn chỉ số đã hợp lý chưa?"></label></fieldset>`;
  };
  let notes = null;
  const notesHtml = () => {
    if (!notes?.length) return "";
    const done = practice.data().notesDone;
    return `<section class="pf-notes"><h3>Góp ý nhận được (${notes.filter(n => !done.includes(n.id)).length} chưa xử lý)</h3><ul>${notes.map(n => `<li class="${done.includes(n.id) ? "done" : ""}"><p><strong>${escape(n.name)}</strong>${n.job ? ` · ${escape(n.job)}` : ""}${n.part ? ` · về “${escape(n.part)}”` : ""}</p><p>${escape(n.text)}</p><label class="pf-opt"><input type="checkbox" data-note="${escape(n.id)}"${done.includes(n.id) ? " checked" : ""}> Đã xử lý</label></li>`).join("")}</ul></section>`;
  };
  const loadNotes = id => id && fetch("/api/auth?action=proof-notes&key=" + encodeURIComponent(key), { credentials: "same-origin", cache: "no-store" }).then(r => r.ok ? r.json() : null).then(d => { if (d) { notes = d.items; const slot = dlg.querySelector(".pf-notes-slot"); if (slot) slot.innerHTML = notesHtml(); } }).catch(() => {});
  const paint = id => {
    const url = id ? `${location.origin}/minh-chung?id=${id}` : "";
    let qr = "";
    try { qr = id && window.vvQR ? vvQR.svg(url, { size: 156, label: "Mã QR mở link minh chứng" }) : ""; } catch { qr = ""; }
    dlg.innerHTML = `<div class="vv-dialog-body"><header class="vv-dialog-head"><h2>Link minh chứng · ${escape(x.role.role_name)}</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng">${vv.icon(vv.I.close)}</button></header>
      <div class="pf-share-body">${id ? `<div class="pf-proof-row">${qr ? `<div class="pf-proof-qr">${qr}</div>` : ""}<div>
          <p>Gửi link này kèm CV hoặc dán mã QR vào CV. Người xem thấy: tóm tắt đề, <strong>bài bạn đã nộp (bản ${v.version})</strong>, kết quả từng tiêu chí, thời gian làm và chế độ. Không có email, CV hay các bài khác.</p>
          <div class="pf-share-url"><input readonly value="${escape(url)}" aria-label="Link minh chứng"><button type="button" class="vv-btn vv-btn-primary" data-act="copy">${vv.icon(vv.I.link)} Sao chép</button></div>
          <p class="vv-hint">Nội dung chụp tại lúc bấm. Nộp bản tốt hơn thì bấm “Cập nhật” (link giữ nguyên).</p>${expiryHtml(proofOpts(key).expiresAt)}</div></div>`
        : `<p>Tạo một trang gọn cho bài <strong>${escape(x.role.role_name)}</strong> (bản ${v.version}, ${v.score.pass}/${v.score.total} tiêu chí Đạt) để nhà tuyển dụng đọc trong 1 phút: đề bài, bài nộp, kết quả theo tiêu chí. Trang ghi rõ đây là <strong>bài mô phỏng</strong>, không phải kinh nghiệm làm việc thật.</p>`}${optsHtml()}${id ? `<p class="vv-hint">Đổi lựa chọn xong, bấm “Cập nhật” để người xem thấy bản mới.</p>` : ""}<div class="pf-notes-slot">${notesHtml()}</div></div>
      <p class="vv-error" role="alert" hidden></p>
      <footer class="vv-dialog-foot">${id ? `<button type="button" class="vv-btn vv-btn-text danger" data-act="off">Tắt link</button><span></span>${qr ? `<button type="button" class="vv-btn vv-btn-ghost" data-act="qr">Tải mã QR</button>` : ""}<a class="vv-btn vv-btn-ghost" href="${escape(url)}" target="_blank" rel="noopener">Mở trang</a><button type="button" class="vv-btn vv-btn-primary" data-act="publish">Cập nhật</button>`
        : `<span></span><button type="button" class="vv-btn vv-btn-ghost" data-x>Để sau</button><button type="button" class="vv-btn vv-btn-primary" data-act="publish">Tạo link minh chứng</button>`}</footer></div>`;
  };
  paint(account.proofs?.[key]);
  loadNotes(account.proofs?.[key]);
  dlg.addEventListener("change", e => {
    const t = e.target, o = proofOpts(key);
    if (t.dataset.optSec) saveOpts({ hide: t.checked ? o.hide.filter(n => n !== t.dataset.optSec) : [...o.hide, t.dataset.optSec] });
    if (t.dataset.opt) saveOpts({ [t.dataset.opt]: t.type === "checkbox" ? t.checked : t.dataset.opt === "days" ? +t.value : t.value.trim() });
    if (t.dataset.opt === "version") { v = proofVersions(x).find(y => y.id === t.value) ?? v; paint(readAccount()?.proofs?.[key]); }
    if (t.dataset.note) { const list = practice.data().notesDone.filter(n => n !== t.dataset.note); practice.put({ notesDone: t.checked ? [...list, t.dataset.note].slice(-200) : list }); dlg.querySelector(".pf-notes-slot").innerHTML = notesHtml(); }
  });
  document.body.append(dlg);
  const close = () => { dlg.close(); dlg.remove(); rerenderProfile("body"); };
  const fail = m => { const e = dlg.querySelector(".vv-error"); e.hidden = false; e.textContent = m; };
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.addEventListener("click", async e => {
    if (e.target.closest("[data-x]")) return close();
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (!act) return;
    if (act === "copy") return vv.copy(dlg.querySelector("input").value, "Đã sao chép link minh chứng.");
    if (act === "qr") {
      const blob = new Blob([dlg.querySelector(".vv-qr").outerHTML.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')], { type: "image/svg+xml" });
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `minh-chung-${x.role.role_slug}.svg` });
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      return;
    }
    const btn = e.target.closest("button");
    btn.disabled = true; btn.classList.add("is-busy");
    try {
      if (act === "publish") {
        const d = await post("proof", { key, snapshot: proofSnapshot(x, v) });
        const acc = readAccount(); writeAccount({ ...acc, proofs: { ...(acc.proofs ?? {}), [key]: d.proofId } });
        saveOpts({ expiresAt: d.expiresAt });
        paint(d.proofId);
        window.vvToast?.("Đã cập nhật link minh chứng.", "success");
      }
      if (act === "off") {
        const ok = await window.vvConfirm({ title: "Tắt link minh chứng?", message: "Ai đang giữ link này sẽ không mở được nữa. Bạn có thể tạo lại sau (link mới).", confirmLabel: "Tắt link", tone: "danger" });
        if (!ok) { btn.disabled = false; btn.classList.remove("is-busy"); return; }
        await post("proof-off", { key });
        const acc = readAccount(); const proofs = { ...(acc.proofs ?? {}) }; delete proofs[key]; writeAccount({ ...acc, proofs });
        paint("");
        window.vvToast?.("Đã tắt link minh chứng.", "success");
      }
    } catch (ex) { fail(ex.message); btn.disabled = false; btn.classList.remove("is-busy"); }
  });
  dlg.showModal();
}

async function pfShare() {
  const account = typeof readAccount === "function" ? readAccount() : null;
  if (!account?.id) {
    window.vvToast?.("Đăng nhập để tạo liên kết hồ sơ công khai.", "info");
    document.querySelector('[data-account="login"]')?.click();
    return;
  }
  const post = (action, body) => fetch("/api/auth?action=" + action, { method: "POST", credentials: "same-origin", headers: { "x-vaoviec": "1", "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify(body) }).then(async r => { const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || "Không kết nối được máy chủ."); return d; });
  const dlg = document.createElement("dialog");
  dlg.className = "vv-dialog";
  const paint = shareId => {
    const url = shareId ? `${location.origin}/ho-so-cong-khai?id=${shareId}` : "";
    dlg.innerHTML = `<div class="vv-dialog-body"><header class="vv-dialog-head"><h2>${vv.icon(vv.I.share)} Chia sẻ hồ sơ</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng">${vv.icon(vv.I.close)}</button></header>
      <div class="pf-share-body">${shareId ? `<p>Ai có liên kết này đều xem được hồ sơ công khai của bạn: ảnh, giới thiệu, kỹ năng, liên kết và các bài đã nộp kèm kết quả; riêng bài nổi bật hiện cả nội dung bài nộp và nhận xét AI. Bài bạn ẩn hoặc chưa đạt tiêu chí nào không hiện. <strong>Không gồm email và CV.</strong></p>
        <div class="pf-share-url"><input readonly value="${escape(url)}" aria-label="Liên kết công khai"><button type="button" class="vv-btn vv-btn-primary" data-act="copy">${vv.icon(vv.I.link)} Sao chép</button></div>
        <p class="vv-hint">Liên kết hiển thị hồ sơ tại thời điểm bấm “Cập nhật”. Sửa hồ sơ xong, bấm “Cập nhật nội dung” để người xem thấy bản mới.</p>${expiryHtml(pfPrefs().shareExpires)}`
        : `<p>Tạo một liên kết để gửi hồ sơ thực hành cho nhà tuyển dụng, giảng viên hoặc bạn bè. Liên kết chỉ hiện những gì bạn thấy trong phần xem trước (bài nổi bật hiện cả nội dung bài nộp), <strong>không gồm email và CV</strong>.</p>`}
      <fieldset class="pf-opts"><legend>Dành cho nhà tuyển dụng</legend><div class="pf-opts-row"><label>Trạng thái<select data-seek="status"><option value="">Không hiện</option>${["Đang tìm thực tập", "Đang tìm việc", "Sẵn sàng trao đổi", "Hiện không tìm cơ hội"].map(t => `<option${t === pfPrefs().seek?.status ? " selected" : ""}>${t}</option>`).join("")}</select></label>
      <label>Thời hạn liên kết<select data-seek="days">${[[0, "Không hết hạn"], [7, "7 ngày"], [30, "30 ngày"], [90, "90 ngày"]].map(([n, l]) => `<option value="${n}"${n === +(pfPrefs().shareDays ?? 0) ? " selected" : ""}>${l}</option>`).join("")}</select></label></div>
      <label>Vị trí quan tâm<input data-seek="roles" maxlength="160" value="${escape(pfPrefs().seek?.roles ?? "")}" placeholder="Ví dụ: Thực tập sinh Phân tích dữ liệu, Hà Nội"></label>
      <p class="vv-hint">Khi đã có việc, đổi trạng thái hoặc tắt chia sẻ. <button type="button" class="hub-linkbtn" data-act="preview">Xem trước người khác thấy gì</button></p></fieldset></div>
      <p class="vv-error" role="alert" hidden></p>
      <footer class="vv-dialog-foot">${shareId ? `<button type="button" class="vv-btn vv-btn-text danger" data-act="off">Tắt chia sẻ</button><span></span><a class="vv-btn vv-btn-ghost" href="${escape(url)}" target="_blank" rel="noopener">Mở trang công khai</a><button type="button" class="vv-btn vv-btn-primary" data-act="publish">Cập nhật nội dung</button>`
        : `<span></span><button type="button" class="vv-btn vv-btn-ghost" data-x>Để sau</button><button type="button" class="vv-btn vv-btn-primary" data-act="publish">Tạo liên kết công khai</button>`}</footer></div>`;
  };
  paint(account.shareId);
  dlg.addEventListener("change", e => {
    const k = e.target.dataset.seek, seek = { status: "", roles: "", ...(pfPrefs().seek ?? {}) };
    if (k === "days") pfSave({ shareDays: +e.target.value });
    else if (k) pfSave({ seek: { ...seek, [k]: e.target.value.trim() } });
  });
  document.body.append(dlg);
  const close = () => { dlg.close(); dlg.remove(); };
  const fail = m => { const e = dlg.querySelector(".vv-error"); e.hidden = false; e.textContent = m; };
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.addEventListener("click", async e => {
    if (e.target.closest("[data-x]")) return close();
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (!act) return;
    const btn = e.target.closest("button");
    if (act === "copy") return vv.copy(dlg.querySelector("input").value, "Đã sao chép liên kết hồ sơ.");
    if (act === "preview") { close(); return pfPreview(); }
    btn.disabled = true; btn.classList.add("is-busy");
    try {
      if (act === "publish") {
        const d = await post("share", { snapshot: profileSnapshot() });
        const acc = readAccount(); writeAccount({ ...acc, shareId: d.shareId }); refreshAccount();
        pfSave({ shareExpires: d.expiresAt });
        paint(d.shareId);
        window.vvToast?.("Đã cập nhật hồ sơ công khai.", "success");
      }
      if (act === "off") {
        const ok = await window.vvConfirm({ title: "Tắt chia sẻ hồ sơ?", message: "Liên kết hiện tại sẽ ngừng hoạt động. Bạn có thể tạo liên kết mới sau.", confirmLabel: "Tắt chia sẻ", tone: "danger" });
        if (!ok) { btn.disabled = false; btn.classList.remove("is-busy"); return; }
        await post("share-off", {});
        const acc = readAccount(); delete acc.shareId; writeAccount(acc); refreshAccount();
        paint("");
        window.vvToast?.("Đã tắt chia sẻ hồ sơ.", "success");
      }
    } catch (ex) { fail(ex.message); btn.disabled = false; btn.classList.remove("is-busy"); }
  });
  dlg.showModal();
}
function pfPreview() {
  const dlg = document.createElement("dialog");
  dlg.className = "vv-dialog vv-preview";
  dlg.innerHTML = `<div class="vv-dialog-body"><header class="vv-dialog-head"><h2>Bản hiện trong liên kết chia sẻ</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng">${vv.icon(vv.I.close)}</button></header>
    <div class="vv-dialog-scroll"><p class="pp-note">Đây là cách người khác thấy hồ sơ khi bạn chia sẻ liên kết công khai. Email và CV không hiển thị.</p>${vv.publicCard(profileSnapshot())}</div>
    <footer class="vv-dialog-foot"><button type="button" class="vv-btn vv-btn-ghost" data-vv="edit-profile" data-section="info">Chỉnh sửa hồ sơ</button><button type="button" class="vv-btn vv-btn-primary" data-x>Đóng</button></footer></div>`;
  document.body.append(dlg);
  const close = () => { dlg.close(); dlg.remove(); };
  dlg.addEventListener("click", e => { if (e.target.closest("[data-x], [data-vv]")) close(); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.showModal();
}

document.addEventListener("click", event => {
  const diff = event.target.closest("[data-hub-diff]");
  if (diff && window.hubX) {
    const x = playableMissions().find(m => m.id === diff.dataset.hubDiff);
    if (x) hubX.openDiff(x.role.role_name, [...x.info.past, ...x.info.versions]);
    return;
  }
  // Làm lại từ đầu (Career Map, trang Workspace, Hồ sơ): xác nhận ở đây, Workspace nhận #restart và bắt đầu lượt mới.
  const restart = event.target.closest("[data-restart]");
  if (restart) {
    const go = () => { location.href = restart.dataset.restart + "#restart"; };
    const ask = window.vvConfirm
      ? window.vvConfirm({ title: "Làm lại từ đầu?", message: restart.dataset.lose || `Bài đang làm của ${restart.dataset.name} sẽ được xoá để bạn bắt đầu lại từ đầu. Các bản đã nộp vẫn được giữ trong Hồ sơ trải nghiệm.`, confirmLabel: "Làm lại từ đầu", tone: "danger" })
      : Promise.resolve(confirm("Làm lại từ đầu? Các bản đã nộp vẫn được giữ trong Hồ sơ trải nghiệm."));
    ask.then(ok => { if (ok) go(); });
  }
});

// Đăng nhập/đăng xuất/sửa hồ sơ/đồng bộ: vẽ lại trang đang mở.
const redrawOpenPage = () => { if (location.hash.split("?")[0] === "#/ho-so") rerenderProfile("body"); if (/^#\/workspace(\?|$)/.test(location.hash)) renderHub(); };
addEventListener("vaoviec:account", redrawOpenPage);
addEventListener("vaoviec:profile", redrawOpenPage);
