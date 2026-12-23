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

// Hình minh hoạ nhỏ cho từng case: khung cửa sổ ứng dụng + nội dung đặc trưng của nghề.
const ILLUS = {
  MISSION_001: c => `${[28, 78, 128].map((x, i) => `<g transform="translate(${x} 40)"><rect width="44" height="56" rx="7" fill="${i === 1 ? c.soft : "#fff"}" stroke="${i === 1 ? c.hue : "#d5e1f2"}" stroke-width="${i === 1 ? 2 : 1.2}"/><circle cx="22" cy="18" r="8" fill="${i === 1 ? c.hue : "#c9d7ec"}"/><rect x="10" y="32" width="24" height="4" rx="2" fill="#c9d7ec"/><rect x="13" y="40" width="18" height="4" rx="2" fill="#dde7f5"/></g>`).join("")}<circle cx="122" cy="94" r="9" fill="${c.hue}"/><path d="m117.5 94 3 3 5.5-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  MISSION_002: c => `<rect x="44" y="34" width="112" height="72" rx="9" fill="#fff" stroke="#d5e1f2"/><circle cx="60" cy="49" r="7" fill="${c.hue}"/><rect x="72" y="45" width="40" height="4" rx="2" fill="#c9d7ec"/><rect x="72" y="52" width="26" height="3" rx="1.5" fill="#dde7f5"/><rect x="54" y="63" width="92" height="26" rx="5" fill="${c.soft}"/><path d="M84 76h32M84 70h20" stroke="${c.hue}" stroke-width="3" stroke-linecap="round" opacity=".55"/><path d="M62 98c0-3 3-5 5-3 2-2 5 0 5 3 0 3-5 6-5 6s-5-3-5-6Z" fill="#e2557a"/><text x="140" y="100" font-size="8" font-weight="800" fill="${c.hue}" text-anchor="end" font-family="system-ui">EVP</text>`,
  MISSION_003: c => `<rect x="34" y="40" width="82" height="58" rx="8" fill="#fff" stroke="#d5e1f2"/><path d="m36 44 39 28 39-28" fill="none" stroke="${c.hue}" stroke-width="2.4" stroke-linejoin="round"/><rect x="118" y="58" width="48" height="40" rx="5" fill="${c.hue}"/><rect x="114" y="50" width="56" height="12" rx="3" fill="${c.hue}" opacity=".85"/><rect x="138" y="50" width="8" height="48" fill="#fff" opacity=".9"/><path d="M142 50c-8-12-18-6-12 0M142 50c8-12 18-6 12 0" fill="none" stroke="${c.hue}" stroke-width="2.4" stroke-linecap="round"/>`,
  MISSION_004: c => `<rect x="70" y="26" width="60" height="84" rx="11" fill="#fff" stroke="#d5e1f2"/><rect x="77" y="36" width="46" height="34" rx="6" fill="${c.soft}"/><path d="M92 46h16l-2 16H94Z" fill="${c.hue}" opacity=".85"/><rect x="95" y="42" width="10" height="4" rx="2" fill="${c.hue}"/><circle cx="100" cy="53" r="9" fill="#fff" opacity=".0"/><rect x="78" y="77" width="44" height="4" rx="2" fill="#c9d7ec"/><rect x="78" y="85" width="30" height="4" rx="2" fill="#dde7f5"/><circle cx="148" cy="52" r="13" fill="${c.hue}"/><path d="m145 46 9 6-9 6Z" fill="#fff"/><path d="M40 70c6-6 12-6 18 0" stroke="${c.hue}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".5"/><path d="M36 80c9-9 19-9 28 0" stroke="${c.hue}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".3"/>`,
  MISSION_005: c => `<rect x="34" y="30" width="132" height="78" rx="9" fill="#fff" stroke="#d5e1f2"/>${[[52, 46], [72, 50], [92, 40], [112, 66], [132, 58]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="13" height="${96 - y}" rx="3" fill="${i === 3 ? "#e2557a" : c.hue}" opacity="${i === 3 ? 1 : .35 + i * .12}"/>`).join("")}<path d="M48 96h108" stroke="#c9d7ec" stroke-width="1.5"/><circle cx="146" cy="44" r="12" fill="none" stroke="${c.hue}" stroke-width="3"/><path d="m155 53 8 8" stroke="${c.hue}" stroke-width="3.4" stroke-linecap="round"/>`,
  MISSION_006: c => `<rect x="30" y="32" width="96" height="74" rx="8" fill="#fff" stroke="#d5e1f2"/>${[46, 60, 74, 88].map((y, i) => `<rect x="40" y="${y - 3}" width="40" height="5" rx="2.5" fill="#c9d7ec"/><text x="116" y="${y + 2}" font-size="9" font-weight="800" text-anchor="end" fill="${i === 1 || i === 3 ? "#d6455d" : c.hue}" font-family="system-ui">${["+90", "−115", "+60", "−120"][i]}</text>`).join("")}<circle cx="150" cy="70" r="22" fill="${c.soft}"/><path d="M150 70V48a22 22 0 0 1 21 28Z" fill="${c.hue}"/><path d="M150 70l21 6a22 22 0 0 1-12 14Z" fill="${c.hue}" opacity=".55"/>`,
  MISSION_007: c => `<rect x="30" y="28" width="140" height="80" rx="9" fill="#fff" stroke="#d5e1f2"/>${[[48,62,74,52,80,1],[64,56,70,50,76,1],[80,64,78,58,84,0],[96,50,64,44,70,1],[112,46,58,40,62,1],[128,52,62,46,68,0]].map(([x,o,cl,hi,lo,up])=>`<path d="M${x} ${hi}V${lo}" stroke="${up?c.hue:"#d6455d"}" stroke-width="1.6"/><rect x="${x-4}" y="${Math.min(o,cl)}" width="8" height="${Math.abs(cl-o)||2}" rx="1.5" fill="${up?c.hue:"#d6455d"}"/>`).join("")}<path d="M40 92 70 84 96 88 124 74 150 70" fill="none" stroke="${c.hue}" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/><circle cx="152" cy="94" r="12" fill="#fff" stroke="${c.hue}" stroke-width="3"/><path d="m161 103 7 7" stroke="${c.hue}" stroke-width="3.4" stroke-linecap="round"/><text x="152" y="98" font-size="9" font-weight="800" text-anchor="middle" fill="${c.hue}" font-family="system-ui">P/E</text>`,
  // 008 Mua hàng: 3 báo giá, một bản được chọn.
  MISSION_008: c => `${[30, 78, 126].map((x, i) => `<g transform="translate(${x} 34)"><rect width="44" height="66" rx="7" fill="#fff" stroke="${i === 0 ? c.hue : "#d5e1f2"}" stroke-width="${i === 0 ? 2 : 1.2}"/><rect x="8" y="10" width="28" height="5" rx="2.5" fill="#c9d7ec"/><rect x="8" y="21" width="20" height="4" rx="2" fill="#dde7f5"/><rect x="8" y="30" width="24" height="4" rx="2" fill="#dde7f5"/><text x="22" y="54" font-size="9" font-weight="800" text-anchor="middle" fill="${i === 0 ? c.hue : "#8a9bb5"}" font-family="system-ui">${["948", "984", "927"][i]}</text></g>`).join("")}<circle cx="70" cy="34" r="9" fill="${c.hue}"/><path d="m66 34 3 3 5-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  // 009 Performance Marketing: cột "nền tảng báo" so với "đơn thật".
  MISSION_009: c => `<rect x="30" y="28" width="140" height="80" rx="9" fill="#fff" stroke="#d5e1f2"/>${[[50, 90, 36], [92, 78, 72], [134, 38, 30]].map(([x, a, b]) => `<rect x="${x}" y="${96 - a * .6}" width="12" height="${a * .6}" rx="3" fill="#c9d7ec"/><rect x="${x + 14}" y="${96 - b * .6}" width="12" height="${b * .6}" rx="3" fill="${c.hue}"/>`).join("")}<path d="M42 96h116" stroke="#c9d7ec" stroke-width="1.5"/><path d="M42 72h116" stroke="#e2557a" stroke-width="1.2" stroke-dasharray="4 3"/>`,
  // 010 Vận hành TMĐT: lưới sản phẩm, một thẻ cảnh báo giá.
  MISSION_010: c => `${[0, 1, 2, 3, 4, 5].map(i => { const x = 34 + (i % 3) * 46, y = 30 + Math.floor(i / 3) * 40; return `<g transform="translate(${x} ${y})"><rect width="40" height="34" rx="6" fill="#fff" stroke="${i === 2 ? "#e2557a" : "#d5e1f2"}" stroke-width="${i === 2 ? 2 : 1.2}"/><rect x="6" y="6" width="28" height="13" rx="3" fill="${i === 2 ? "#fde6ec" : c.soft}"/><rect x="6" y="23" width="18" height="4" rx="2" fill="${i === 2 ? "#e2557a" : c.hue}" opacity=".8"/></g>`; }).join("")}<circle cx="148" cy="30" r="8" fill="#e2557a"/><path d="M148 26v5M148 34v.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
  // 011 Tín dụng: tờ trình và đồng hồ rủi ro.
  MISSION_011: c => `<rect x="34" y="26" width="70" height="84" rx="8" fill="#fff" stroke="#d5e1f2"/>${[40, 50, 60, 70, 80].map((y, i) => `<rect x="44" y="${y}" width="${[44, 50, 36, 48, 30][i]}" height="4" rx="2" fill="${i === 0 ? c.hue : "#dde7f5"}"/>`).join("")}<g transform="translate(138 74)"><path d="M-26 0a26 26 0 0 1 52 0" fill="none" stroke="#dde7f5" stroke-width="8"/><path d="M-26 0a26 26 0 0 1 40-21.9" fill="none" stroke="${c.hue}" stroke-width="8"/><path d="M14-22a26 26 0 0 1 12 22" fill="none" stroke="#e2557a" stroke-width="8"/><path d="M0 0 16-14" stroke="#33415c" stroke-width="2.5" stroke-linecap="round"/><circle r="4" fill="#33415c"/></g>`,
  // 012 Business Analyst: sơ đồ quy trình và user story.
  MISSION_012: c => `${[[30, 36], [86, 36], [142, 36]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="${i === 2 ? 30 : 40}" height="24" rx="6" fill="${i === 1 ? c.soft : "#fff"}" stroke="${i === 1 ? c.hue : "#d5e1f2"}" stroke-width="${i === 1 ? 2 : 1.2}"/>`).join("")}<path d="M72 48h12M128 48h12" stroke="${c.hue}" stroke-width="2" marker-end="none"/><path d="m80 44 4 4-4 4M136 44 140 48l-4 4" fill="none" stroke="${c.hue}" stroke-width="2"/><rect x="44" y="72" width="112" height="36" rx="7" fill="#fff" stroke="#d5e1f2"/><rect x="54" y="80" width="60" height="5" rx="2.5" fill="${c.hue}"/><rect x="54" y="90" width="88" height="4" rx="2" fill="#dde7f5"/><rect x="54" y="98" width="70" height="4" rx="2" fill="#dde7f5"/>`
};
function illus(mission, id) {
  const c = toneOf(id);
  return `<svg class="hub-illus" viewBox="0 0 200 130" aria-hidden="true" focusable="false">
    <rect width="200" height="130" rx="16" fill="${c.soft}"/>
    <circle cx="176" cy="18" r="34" fill="${c.hue}" opacity=".08"/><circle cx="18" cy="122" r="28" fill="${c.hue}" opacity=".07"/>
    <g>${(ILLUS[id] ?? ILLUS.MISSION_001)(c)}</g>
  </svg>`;
}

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
const chip = (text, tone) => `<span class="hub-chip"${tone ? ` style="--tone:${tone.hue};--tone-soft:${tone.soft}"` : ""}>${escape(text)}</span>`;
function progressBar(info) {
  const p = info.progress;
  const pct = p ? Math.round(p.done / p.total * 100) : 8;
  const text = p ? `Bước ${Math.min(p.done + 1, p.total)}/${p.total} · Tiếp theo: ${p.label}` : "Đã bắt đầu";
  return `<div class="hub-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Tiến độ ${pct}%"><i style="width:${pct}%"></i></div>
    <p class="hub-step">${escape(text)}</p>`;
}
function scoreBadge(score, size = "") {
  if (!score) return `<span class="hub-score pending ${size}" title="Chưa có kết quả AI">…</span>`;
  const full = score.pass === score.total;
  return `<span class="hub-score ${full ? "full" : score.pass >= 2 ? "mid" : "low"} ${size}" style="--p:${score.pass / score.total}" aria-label="${score.pass}/${score.total} tiêu chí Đạt"><b>${score.pass}</b><small>/${score.total}</small></span>`;
}

// ---------- #/workspace ----------
// Nâng cấp 19/11: tìm kiếm, lọc theo trạng thái / lĩnh vực / yêu thích, xem dạng lưới hoặc danh sách,
// hoạt động gần đây và gợi ý nhiệm vụ liên quan. Luồng làm nhiệm vụ không đổi.
const hubState = { q: "", status: "all", field: "", mode: "", view: (() => { try { return localStorage.getItem("vaoviec-hub-view") || "grid"; } catch { return "grid"; } })() };
const favM = () => window.vv?.fav("mission");
const starBtn = (id, name) => {
  const on = favM()?.has(id);
  return `<button type="button" class="vv-icon-btn sm hub-star${on ? " on" : ""}" data-fav-mission="${escape(id)}" aria-pressed="${!!on}" aria-label="${on ? "Bỏ yêu thích" : "Yêu thích"} ${escape(name)}">${window.vv ? vv.icon(vv.I.star) : "★"}</button>`;
};
function matchItem(x, q) {
  if (!q) return true;
  const hay = normalize([x.role.role_name, x.role.role_name_vi, x.mission.company, x.mission.caseName, x.tone.label, x.mission.description].join(" "));
  return normalize(q).split(" ").every(w => hay.includes(w));
}
function activityLog(items) {
  const ev = [];
  const attempts = readJSON("vaoviec-user-attempts")?.items ?? {};
  for (const x of items) {
    const url = workspacePath(x.mission, x.role);
    for (const v of [...x.info.past, ...x.info.versions]) {
      if (v.at) ev.push({ at: v.at, ic: "trophy", text: `Nộp bản ${v.version} · <strong>${escape(x.role.role_name)}</strong>`, sub: v.score ? `${v.score.pass}/${v.score.total} tiêu chí Đạt` : v.pending ? "AI đang chấm" : "", url: v.past ? "#/ho-so" : url + "#result=" + encodeURIComponent(v.id) });
    }
    if (x.info.status === "progress" && x.info.updatedAt) ev.push({ at: x.info.updatedAt, ic: "laptop", text: `Làm tiếp <strong>${escape(x.role.role_name)}</strong>`, sub: x.info.progress?.label ? "Tiếp theo: " + x.info.progress.label : "", url });
  }
  for (const a of Object.values(attempts)) {
    const x = items.find(i => i.id === a.mission);
    if (x && a.start) ev.push({ at: a.start, ic: "play", text: `Bắt đầu <strong>${escape(x.role.role_name)}</strong>`, sub: "", url: workspacePath(x.mission, x.role) });
  }
  return ev.sort((a, b) => b.at - a.at).slice(0, 8);
}
function suggestions(items) {
  const tried = items.filter(x => x.info.status !== "new" || x.info.everSubmitted);
  const fields = new Set(tried.map(x => x.role.industry_id));
  const related = new Set(tried.flatMap(x => x.role.related_role_ids));
  return items.filter(x => !tried.includes(x)).map(x => {
    const reason = related.has(x.role.role_id) ? "Liên quan nghề bạn đã thử" : fields.has(x.role.industry_id) ? `Cùng lĩnh vực ${x.tone.label}` : tried.length ? "Mở rộng sang lĩnh vực mới" : "Bắt đầu nhanh trong 15–20 phút";
    const rank = related.has(x.role.role_id) ? 0 : fields.has(x.role.industry_id) ? 1 : 2;
    return { ...x, reason, rank };
  }).sort((a, b) => a.rank - b.rank).slice(0, 3);
}
// Số phiên bản: bấm để so sánh khi có từ 2 bản (hub-extras.js).
function versionsBadge(id, info) {
  const n = info.versions.length + info.pastVersions;
  return n >= 2 && window.hubX ? `<button type="button" class="hub-vbadge" data-hub-diff="${escape(id)}" aria-haspopup="dialog">${n} phiên bản · so sánh</button>` : `${n} phiên bản`;
}
// Gợi ý cải thiện khi bài chưa đạt nửa số tiêu chí: lấy từ phần Gợi ý của tiêu chí chưa đạt.
function coachLine(info) {
  const sc = info.latest;
  const tip = sc && sc.pass <= sc.total / 2 && window.hubX ? hubX.coachTip(sc) : "";
  return tip ? `<p class="hub-coach"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg><span><strong>Nên sửa trước:</strong> ${escape(tip.length > 170 ? tip.slice(0, 167).trimEnd() + "…" : tip)}</span></p>` : "";
}
function renderHub() {
  if (window.vvLibrary?.render()) return;
  const hub = document.querySelector("#hub");
  const all = playableMissions();
  const s = hubState;
  const fav = favM();
  // Thẻ "Đang làm" đã lưu trữ: không tính vào Đang làm, gom vào mục Đã lưu trữ ở cuối (hubX trong hub-extras.js).
  const archived = x => x.info.status === "progress" && !!window.hubX?.isArchived(x.id, x.info);
  const pass = x => matchItem(x, s.q) && (!s.field || x.role.industry_id === s.field) && (!s.mode || x.info.mode === s.mode) &&
    (s.status === "all" || (s.status === "fav" ? fav?.has(x.id) : s.status === "progress" ? x.info.status === "progress" && !archived(x) : s.status === "submitted" ? x.info.status === "submitted" : x.info.status === "new"));
  const items = all.filter(pass);
  const shelved = items.filter(archived).sort((a, b) => b.info.updatedAt - a.info.updatedAt);
  const active = items.filter(x => x.info.status === "progress" && !archived(x)).sort((a, b) => b.info.updatedAt - a.info.updatedAt);
  const done = items.filter(x => x.info.status === "submitted").sort((a, b) => b.info.updatedAt - a.info.updatedAt);
  const fresh = items.filter(x => x.info.status === "new");
  const counts = { all: all.length, progress: all.filter(x => x.info.status === "progress" && !archived(x)).length, submitted: all.filter(x => x.info.status === "submitted").length, new: all.filter(x => x.info.status === "new").length, fav: all.filter(x => fav?.has(x.id)).length };
  const filtered = !!(s.q || s.field || s.mode || s.status !== "all");
  const activeCard = ({ id, mission, role, info, tone }) => `
    <article class="hub-card hub-active" style="--tone:${tone.hue};--tone-soft:${tone.soft}">
      <a class="hub-art" href="${escape(workspacePath(mission, role))}" tabindex="-1" aria-hidden="true">${illus(mission, id)}</a>
      <div class="hub-body">
        <div class="hub-chips">${chip(tone.label, tone)}${info.mode ? chip("Chế độ " + MODE_LABELS[info.mode]) : ""}${starBtn(id, role.role_name)}</div>
        <h3><a href="${escape(workspacePath(mission, role))}">${escape(role.role_name)}</a></h3>
        <p class="hub-sub">${escape(mission.company)} · ${escape(mission.caseName)}</p>
        ${progressBar(info)}
        ${info.updatedAt ? `<p class="hub-meta">Cập nhật ${ago(info.updatedAt)}</p>` : ""}
      </div>
      <div class="hub-side">
        <a class="hub-btn" href="${escape(workspacePath(mission, role))}">Tiếp tục <span aria-hidden="true">→</span></a>
        ${restartButton(mission, role)}
        <button type="button" class="restart-link hub-archive-btn" data-hub-archive="${escape(id)}" data-name="${escape(role.role_name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v3H4zM6 10v9h12v-9M10 14h4"/></svg>Ẩn / Lưu trữ</button>
      </div>
    </article>`;
  const shelvedCard = ({ id, mission, role, info, tone }) => `
    <li class="hub-shelf-item" style="--tone:${tone.hue};--tone-soft:${tone.soft}"><i aria-hidden="true"></i>
      <span><strong>${escape(role.role_name)}</strong><small>${escape(mission.caseName)}${info.progress ? ` · Bước ${Math.min(info.progress.done + 1, info.progress.total)}/${info.progress.total}` : ""}</small></span>
      <button type="button" class="hub-link" data-hub-unarchive="${escape(id)}">Bỏ lưu trữ</button>
      <a class="hub-link" href="${escape(workspacePath(mission, role))}">Làm tiếp →</a></li>`;
  const doneCard = ({ id, mission, role, info, tone }) => `
    <article class="hub-card hub-done" style="--tone:${tone.hue};--tone-soft:${tone.soft}">
      ${scoreBadge(info.latest)}
      <div class="hub-body">
        <div class="hub-chips">${chip(tone.label, tone)}${starBtn(id, role.role_name)}</div>
        <h3><a href="${escape(workspacePath(mission, role))}#result">${escape(role.role_name)}</a></h3>
        <p class="hub-sub">${escape(mission.caseName)}</p>
        <p class="hub-meta">${versionsBadge(id, info)} · nộp lần cuối ${escape(fullDate(info.lastSubmittedAt || info.updatedAt))}</p>
        ${coachLine(info)}
      </div>
      <div class="hub-actions"><a class="hub-btn" href="${escape(workspacePath(mission, role))}#result">Xem kết quả</a><a class="hub-link" href="${escape(workspacePath(mission, role))}">Sửa & nộp lại</a>${info.latest ? `<a class="hub-link" href="#/hanh-trinh?m=${escape(role.mission_id)}">Năng lực được cập nhật</a>` : ""}${restartButton(mission, role)}</div>
    </article>`;
  const freshCard = ({ id, mission, role, tone }) => `
    <article class="hub-card hub-fresh" style="--tone:${tone.hue};--tone-soft:${tone.soft}">
      <a class="hub-fresh-link" href="${escape(workspacePath(mission, role))}">
        ${illus(mission, id)}
        <div class="hub-chips">${chip(tone.label, tone)}<span class="hub-time">⏱ ${escape(mission.duration)}</span></div>
        <h3>${escape(role.role_name)}</h3>
        <p>${escape(mission.description)}</p>
        <span class="hub-start">Bắt đầu mô phỏng <span aria-hidden="true">→</span></span>
      </a>
      ${starBtn(id, role.role_name).replace("hub-star", "hub-star hub-star-float")}
    </article>`;
  const log = activityLog(all);
  const sugg = suggestions(all);
  const fields = [...new Set(all.map(x => x.role.industry_id))];
  hub.innerHTML = `
    <div class="hub-hero">
      <p class="hub-eyebrow">Workspace</p>
      <h1>Bàn làm việc của bạn</h1>
      <p class="hub-lead">Tiếp tục các mô phỏng đang làm dở, xem lại kết quả hoặc thử sức với một nghề mới. <a class="hub-link" href="#/ung-tuyen">Chuẩn bị ứng tuyển</a></p>
      ${(a => a ? `<a class="hub-today" href="${escape(a.url)}"><small>Nên làm tiếp</small><strong>${escape(a.title)}</strong><span>${escape(a.why)}</span></a>` : "")(practice.actions()[0])}
      <p><a class="hub-link" href="#/luyen-tap">Xem việc nên làm hôm nay và kế hoạch tuần</a> · <a class="hub-link" href="#/workspace?tab=thu-vien">Thư viện bài làm của tôi</a></p>
      <ul class="hub-stats" aria-label="Tổng quan">
        <li><b>${counts.progress}</b><span>đang làm</span></li>
        <li><b>${counts.submitted}</b><span>đã nộp</span></li>
        <li><b>${counts.new}</b><span>chưa thử</span></li>
      </ul>
    </div>
    <div class="vv-toolbar hub-toolbar">
      <label class="vv-field">${window.vv ? vv.icon(vv.I.search) : ""}<span class="vv-sr">Tìm nhiệm vụ</span><input id="hub-q" type="search" placeholder="Tìm nhiệm vụ, công ty, nghề…" value="${escape(s.q)}"></label>
      <div class="vv-seg" role="group" aria-label="Lọc theo trạng thái">${[["all", "Tất cả"], ["progress", "Đang làm"], ["submitted", "Đã nộp"], ["new", "Chưa thử"], ["fav", "Yêu thích"]].map(([k, l]) => `<button type="button" data-hub-status="${k}" aria-pressed="${s.status === k}">${l}<b>${counts[k]}</b></button>`).join("")}</div>
      <select class="vv-select" id="hub-field" aria-label="Lọc theo lĩnh vực"><option value="">Mọi lĩnh vực</option>${fields.map(f => `<option value="${f}"${s.field === f ? " selected" : ""}>${escape(INDUSTRY_TONES[f]?.label ?? f)}</option>`).join("")}</select>
      <select class="vv-select" id="hub-mode" aria-label="Lọc theo chế độ"><option value="">Mọi chế độ</option>${Object.entries(MODE_LABELS).map(([k, l]) => `<option value="${k}"${s.mode === k ? " selected" : ""}>${l}</option>`).join("")}</select>
      <span class="vv-grow"></span>
      <div class="vv-seg hub-view" role="group" aria-label="Kiểu hiển thị"><button type="button" data-hub-view="grid" aria-pressed="${s.view === "grid"}" aria-label="Dạng lưới">${window.vv ? vv.icon('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>') : "▦"}</button><button type="button" data-hub-view="list" aria-pressed="${s.view === "list"}" aria-label="Dạng danh sách">${window.vv ? vv.icon('<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>') : "☰"}</button></div>
    </div>
    <div class="hub-sections ${s.view === "list" && innerWidth > 640 ? "is-list" : ""}">
    ${!items.length ? `<div class="vv-empty hub-empty"><strong>Không có nhiệm vụ nào khớp bộ lọc.</strong><span>${s.status === "fav" && !counts.fav ? "Bấm biểu tượng ☆ trên thẻ nhiệm vụ để thêm vào Yêu thích." : "Thử bỏ bớt bộ lọc hoặc đổi từ khoá."}</span><button type="button" class="hub-btn" data-hub-reset>Xoá bộ lọc</button></div>` : ""}
    ${(!filtered || active.length) && items.length ? `<section class="hub-section" aria-labelledby="hub-active">
      <h2 id="hub-active">Đang thực hiện <span class="hub-count">${active.length}</span></h2>
      ${active.length ? `<div class="hub-list">${active.map(activeCard).join("")}</div>` : `
        <div class="vv-empty hub-empty"><strong>Bạn chưa có mô phỏng nào đang làm dở.</strong><span>${done.length ? "Mọi mô phỏng đã bắt đầu đều đã nộp. Thử thêm một nghề mới bên dưới nhé." : "Chọn một mô phỏng bên dưới, mỗi nhiệm vụ chỉ mất 15–20 phút."}</span></div>`}
    </section>` : ""}
    ${done.length ? `<section class="hub-section" aria-labelledby="hub-done">
      <h2 id="hub-done">Đã nộp <span class="hub-count">${done.length}</span><a class="hub-more" href="#/ho-so">Xem hồ sơ trải nghiệm →</a></h2>
      <div class="hub-grid two">${done.map(doneCard).join("")}</div>
    </section>` : ""}
    ${shelved.length ? `<details class="hub-section hub-shelf"${s.status === "progress" ? " open" : ""}>
      <summary><h2>Đã lưu trữ <span class="hub-count">${shelved.length}</span></h2><span class="hub-meta">Ẩn khỏi Đang làm, dữ liệu vẫn giữ nguyên. Làm tiếp sẽ tự hiện lại.</span></summary>
      <ul class="hub-shelf-list">${shelved.map(shelvedCard).join("")}</ul>
    </details>` : ""}
    ${fresh.length && !s.mode ? `<section class="hub-section" aria-labelledby="hub-fresh">
      <h2 id="hub-fresh">Mô phỏng có thể thử <span class="hub-count">${fresh.length}</span></h2>
      <div class="hub-grid">${fresh.map(freshCard).join("")}</div>
    </section>` : ""}
    </div>
    <div class="hub-aside-row">
      <section class="hub-panel" aria-labelledby="hub-log"><h2 id="hub-log">Hoạt động gần đây</h2>
        ${log.length ? `<ol class="hub-log">${log.map(e => `<li><a href="${escape(e.url)}"><span class="hub-log-ic">${window.vv ? vv.icon(vv.I[e.ic]) : ""}</span><span><span>${e.text}</span>${e.sub ? `<small>${escape(e.sub)}</small>` : ""}</span><time>${ago(e.at)}</time></a></li>`).join("")}</ol>` : `<p class="hub-meta">Chưa có hoạt động nào. Bắt đầu một mô phỏng để thấy lịch sử ở đây.</p>`}
      </section>
      ${sugg.length ? `<section class="hub-panel" aria-labelledby="hub-sugg"><h2 id="hub-sugg">Gợi ý cho bạn</h2>
        <div class="hub-sugg">${sugg.map(x => `<a href="${escape(workspacePath(x.mission, x.role))}" style="--tone:${x.tone.hue};--tone-soft:${x.tone.soft}"><i aria-hidden="true"></i><span><strong>${escape(x.role.role_name)}</strong><small>${escape(x.reason)} · ${escape(x.mission.duration)}</small></span><span aria-hidden="true">→</span></a>`).join("")}</div>
      </section>` : ""}
    </div>
    <p class="hub-foot"><a class="text-link" href="#/career-map?playable">Khám phá thêm nghề trên Bản đồ nghề →</a></p>`;
}
function rerenderHub(focusSel) {
  const y = scrollY;
  const caret = document.activeElement?.id === "hub-q" ? document.activeElement.selectionEnd : null;
  renderHub();
  scrollTo(0, y);
  const el = document.querySelector(focusSel);
  if (el) { el.focus({ preventScroll: true }); if (caret != null && el.setSelectionRange) el.setSelectionRange(caret, caret); }
}
document.addEventListener("input", e => {
  if (e.target.id === "hub-q") { hubState.q = e.target.value; rerenderHub("#hub-q"); }
});
document.addEventListener("change", e => {
  if (e.target.id === "hub-field") { hubState.field = e.target.value; rerenderHub("#hub-field"); }
  if (e.target.id === "hub-mode") { hubState.mode = e.target.value; rerenderHub("#hub-mode"); }
});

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
  // Workspace: lọc, chế độ xem, yêu thích.
  const hs = event.target.closest("[data-hub-status]");
  if (hs) { hubState.status = hs.dataset.hubStatus; rerenderHub(`[data-hub-status="${hs.dataset.hubStatus}"]`); return; }
  const hv = event.target.closest("[data-hub-view]");
  if (hv) { hubState.view = hv.dataset.hubView; try { localStorage.setItem("vaoviec-hub-view", hubState.view); } catch {} rerenderHub(`[data-hub-view="${hubState.view}"]`); return; }
  if (event.target.closest("[data-hub-reset]")) { Object.assign(hubState, { q: "", status: "all", field: "", mode: "" }); rerenderHub("#hub-q"); return; }
  // Lưu trữ / bỏ lưu trữ thẻ đang làm; so sánh phiên bản (hub-extras.js).
  const arc = event.target.closest("[data-hub-archive]");
  if (arc && window.hubX) { hubX.setArchived(arc.dataset.hubArchive, true); rerenderHub("#hub-q"); window.vvToast?.(`Đã lưu trữ ${arc.dataset.name}. Xem lại ở mục Đã lưu trữ cuối trang.`, "success"); return; }
  const unarc = event.target.closest("[data-hub-unarchive]");
  if (unarc && window.hubX) { hubX.setArchived(unarc.dataset.hubUnarchive, false); rerenderHub("#hub-active"); return; }
  const diff = event.target.closest("[data-hub-diff]");
  if (diff && window.hubX) {
    const x = playableMissions().find(m => m.id === diff.dataset.hubDiff);
    if (x) hubX.openDiff(x.role.role_name, [...x.info.past, ...x.info.versions]);
    return;
  }
  const fm = event.target.closest("[data-fav-mission]");
  if (fm && window.vv) {
    const on = vv.fav("mission").toggle(fm.dataset.favMission);
    window.vvToast?.(on ? "Đã thêm vào nhiệm vụ yêu thích." : "Đã bỏ khỏi yêu thích.", "success", 2200);
    if (location.hash === "#/workspace") rerenderHub(`[data-fav-mission="${CSS.escape(fm.dataset.favMission)}"]`);
    return;
  }
  // Làm lại từ đầu (Career Map, trang Workspace, Hồ sơ): xác nhận ở đây, Workspace nhận #restart và bắt đầu lượt mới.
  const restart = event.target.closest("[data-restart]");
  if (restart) {
    const go = () => { location.href = restart.dataset.restart + "#restart"; };
    const ask = window.vvConfirm
      ? window.vvConfirm({ title: "Làm lại từ đầu?", message: `Bài đang làm của ${restart.dataset.name} sẽ được xoá để bạn bắt đầu lại từ đầu. Các bản đã nộp vẫn được giữ trong Hồ sơ trải nghiệm.`, confirmLabel: "Làm lại từ đầu", tone: "danger" })
      : Promise.resolve(confirm("Làm lại từ đầu? Các bản đã nộp vẫn được giữ trong Hồ sơ trải nghiệm."));
    ask.then(ok => { if (ok) go(); });
  }
});

// Đăng nhập/đăng xuất/sửa hồ sơ/đồng bộ: vẽ lại trang đang mở.
const redrawOpenPage = () => { if (location.hash.split("?")[0] === "#/ho-so") rerenderProfile("body"); if (location.hash === "#/workspace") rerenderHub("body"); };
addEventListener("vaoviec:account", redrawOpenPage);
addEventListener("vaoviec:profile", redrawOpenPage);
