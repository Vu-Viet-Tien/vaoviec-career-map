// Trang Workspace (#/workspace) và Hồ sơ trải nghiệm (#/ho-so) — feedback 16–17/11.
// Nạp TRƯỚC app.js; dùng missions, roles, missionInfo, missionActions, workspacePath, escape của app.js khi được gọi.
// Mọi dữ liệu đọc từ localStorage của từng Workspace, không có số liệu giả.

const INDUSTRY_TONES = {
  HR: { hue: "#2f6fe0", soft: "#e8f0fe", label: "Nhân sự" },
  MKT: { hue: "#d4467e", soft: "#fdeaf2", label: "Marketing" },
  FIN: { hue: "#0f9a6a", soft: "#e2f6ee", label: "Tài chính" },
  OPS: { hue: "#d9821a", soft: "#fdf1e1", label: "Kinh doanh & Vận hành" },
  SC: { hue: "#7a5bd1", soft: "#efeafc", label: "Chuỗi cung ứng" },
  DATA: { hue: "#0c95ad", soft: "#e0f5f8", label: "Dữ liệu" }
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
  return {
    list, progress, submitted,
    started: [...progress, ...submitted].sort((a, b) => b.info.updatedAt - a.info.updatedAt),
    of: id => byMission.get(id) ?? null,
    statusOf: id => byMission.get(id)?.info.status ?? "new"
  };
}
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
    <p class="hub-foot"><a class="text-link" href="#/career-map?playable">Khám phá thêm nghề trên Career Map →</a></p>`;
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
  if (e.target.id === "pf-q") { pfState.q = e.target.value; rerenderProfile("#pf-q", true); }
});
document.addEventListener("change", e => {
  if (e.target.id === "hub-field") { hubState.field = e.target.value; rerenderHub("#hub-field"); }
  if (e.target.id === "hub-mode") { hubState.mode = e.target.value; rerenderHub("#hub-mode"); }
  if (e.target.id === "pf-field") { pfState.field = e.target.value; rerenderProfile("#pf-field"); }
  if (e.target.id === "pf-sort") { pfState.sort = e.target.value; rerenderProfile("#pf-sort"); }
});

// ---------- #/ho-so ----------
// Feedback 18/11: đếm "đã nộp" theo mọi lượt chơi; bỏ ô tiêu chí Đạt; bấm phiên bản xem được chi tiết;
// mô phỏng đang làm xếp trên, đã nộp xếp dưới kèm ngày giờ nộp cuối; có Làm lại từ đầu ở mọi thẻ.
// Nâng cấp 19/11: hồ sơ cá nhân (ảnh, bìa, giới thiệu, kỹ năng, liên kết, CV), mức hoàn thiện,
// dự án nổi bật (sắp xếp được), yêu thích, tìm / lọc / sắp xếp bài làm, xem như người khác, xuất PDF, chia sẻ công khai.
const pickedVersion = {};
const pfState = { q: "", field: "", status: "all", sort: "recent" };
const fullDate = ts => ts ? new Date(ts).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" }) : "";
const restartButton = (mission, role, cls = "restart-link") => `<button type="button" class="${cls}" data-restart="${escape(workspacePath(mission, role))}" data-name="${escape(role.role_name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4.5h4.5"/></svg>Làm lại từ đầu</button>`;
const pfPrefs = () => window.vv ? vv.portfolio.get() : { favorites: [], featured: [] };
function pfSave(patch) { if (!window.vv) return; vv.portfolio.set({ ...pfPrefs(), ...patch }); }
function minutesOf(mission) {
  const st = readJSON(mission.storageKey);
  const id = st?.submission?.attemptId ?? st?.history?.at(-1)?.attemptId ?? st?.attemptId;
  return id && window.vv ? vv.duration(id) : 0;
}

function versionDetail(v, url) {
  const s = v.score;
  const head = `<p class="pf-vhead"><strong>${v.past ? `Lượt trước · ` : ""}Bản ${v.version}</strong><span>Nộp lúc ${escape(fullDate(v.at))}${v.mode ? ` · Chế độ ${escape(MODE_LABELS[v.mode] ?? v.mode)}` : ""}</span></p>`;
  if (v.pending) return `${head}<p class="hub-meta">AI đang chấm bản này. Mở Workspace để xem khi có kết quả.</p>`;
  if (!s) return `${head}<p class="hub-meta">Bản này chưa có kết quả AI${v.past ? "." : ". Mở trong Workspace để chấm lại."}</p>${v.past ? "" : `<a class="hub-link" href="${escape(url)}#result=${encodeURIComponent(v.id)}">Mở trong Workspace →</a>`}`;
  return `${head}
    <ul class="pf-criteria">${s.criteria.map(c => `<li class="${c.ok ? "ok" : "no"}"><span aria-hidden="true">${c.ok ? "✓" : "!"}</span>${escape(c.title)}<span class="sr-only">: ${c.ok ? "Đạt" : "Cần bổ sung"}</span></li>`).join("")}</ul>
    ${s.summary ? `<p class="pf-summary">${escape(s.summary)}</p>` : ""}
    ${s.priority && s.pass < s.total ? `<p class="pf-priority"><strong>Ưu tiên sửa:</strong> ${escape(s.priority)}</p>` : ""}
    <p class="pf-vfoot">${s.effort ? `<span>Mức độ đầu tư: <strong>${escape(s.effort)}</strong></span>` : ""}${v.past ? "" : `<a class="hub-link" href="${escape(url)}#result=${encodeURIComponent(v.id)}">Mở nhận xét đầy đủ →</a>`}</p>`;
}

// Ảnh chụp hồ sơ để xem như người khác / chia sẻ công khai / in: chỉ gồm thông tin người dùng đã nhập và bài đã nộp.
function profileSnapshot() {
  const p = window.vv ? vv.profile() : {};
  const prefs = pfPrefs();
  const best = x => { const all = [...x.info.past, ...x.info.versions].filter(v => v.score); return all.sort((a, b) => b.score.pass - a.score.pass || b.at - a.at)[0]; };
  // Người xem ngoài chỉ thấy bài đã nộp, có ít nhất 1 tiêu chí Đạt và không bị người dùng ẩn (hub-extras.js).
  const items = playableMissions().filter(x => x.info.everSubmitted && (best(x)?.score.pass ?? 0) > 0 && !window.hubX?.isHidden(x.mission.storageKey));
  const versions = items.reduce((n, x) => n + x.info.versions.length + x.info.pastVersions, 0);
  const order = x => { const i = prefs.featured.indexOf(x.mission.storageKey); return i < 0 ? 999 : i; };
  const projects = items.sort((a, b) => order(a) - order(b) || b.info.lastSubmittedAt - a.info.lastSubmittedAt).map(x => {
    const v = best(x);
    return { title: x.role.role_name, company: x.mission.company, caseName: x.mission.caseName, field: x.tone.label, pass: v?.score.pass ?? 0, total: v?.score.total ?? 0, summary: v?.score.summary ?? "", versions: x.info.versions.length + x.info.pastVersions, at: x.info.lastSubmittedAt, minutes: minutesOf(x.mission), featured: prefs.featured.includes(x.mission.storageKey),
      ...(prefs.featured.includes(x.mission.storageKey) && v?.sub && window.hubX ? { detail: hubX.detailOf(v.sub) } : {}) };
  });
  return { name: window.vv ? vv.displayName() : "", avatar: window.vv ? vv.avatarSrc() : "", cover: p.cover ?? "", bio: p.bio ?? "", university: p.university ?? "", major: p.major ?? "", cohort: p.cohort ?? "", skills: p.skills ?? [], links: p.links ?? {}, seek: prefs.seek ?? null, days: prefs.shareDays ?? 0, stats: { submitted: items.length, fields: new Set(items.map(x => x.role.industry_id)).size, versions }, projects, shown: window.hubX ? hubX.shownSkills(items).map(({ skill, missions }) => ({ skill, missions })) : [] };
}

function renderProfile() {
  const page = document.querySelector("#profile");
  const items = playableMissions();
  const tried = items.filter(x => x.info.status !== "new" || x.info.everSubmitted);
  const everSubmitted = items.filter(x => x.info.everSubmitted);
  const versions = items.reduce((n, x) => n + x.info.versions.length + x.info.pastVersions, 0);
  const fields = new Set(tried.map(x => x.role.industry_id));
  const account = typeof readAccount === "function" ? readAccount() : null;
  const prefs = pfPrefs();
  const vvOk = !!window.vv;
  const p = vvOk ? vv.profile() : {};
  const name = vvOk ? vv.displayName() : account?.name?.trim();
  const comp = vvOk ? vv.completion() : null;

  const card = ({ id, mission, role, info, tone }, featured = false, idx = 0, total = 0) => {
    const url = workspacePath(mission, role);
    const all = [...info.past, ...info.versions].sort((a, b) => a.at - b.at);
    const chosen = all.find(v => v.id === pickedVersion[mission.storageKey]) ?? all.at(-1);
    const status = info.status === "progress"
      ? `<span class="hub-pill warn">${info.everSubmitted ? "Đang làm lại" : "Đang làm"}</span>`
      : `<span class="hub-pill ok">Đã nộp</span>`;
    const mins = minutesOf(mission);
    const when = info.lastSubmittedAt
      ? `<p class="pf-when"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>Nộp lần cuối ${escape(fullDate(info.lastSubmittedAt))}${mins ? ` · làm trong ${mins} phút` : ""}</p>`
      : info.updatedAt ? `<p class="pf-when">Cập nhật ${ago(info.updatedAt)}</p>` : "";
    const key = mission.storageKey;
    const isFav = prefs.favorites.includes(key), isFeat = prefs.featured.includes(key);
    const isPriv = !!window.hubX?.isHidden(key);
    const noPass = info.everSubmitted && !all.some(v => v.score?.pass > 0);
    return `<article class="pf-card${isFeat ? " is-featured" : ""}${isPriv ? " is-private" : ""}" style="--tone:${tone.hue};--tone-soft:${tone.soft}">
      <div class="pf-head">
        ${illus(mission, id)}
        <div class="pf-title">
          <div class="hub-chips">${isFeat ? `<span class="hub-pill feat">${vvOk ? vv.icon(vv.I.star) : ""}Nổi bật</span>` : ""}${isPriv ? `<span class="hub-pill">Ẩn khỏi công khai</span>` : noPass ? `<span class="hub-pill" title="Bài chưa đạt tiêu chí nào nên không hiện với người xem ngoài">Chưa hiện công khai</span>` : ""}${chip(tone.label, tone)}${status}${info.mode ? chip("Chế độ " + MODE_LABELS[info.mode]) : ""}</div>
          <h3>${escape(role.role_name)}</h3>
          <p class="hub-sub">${escape(mission.company)} · ${escape(mission.caseName)}</p>
          ${when}
        </div>
        ${chosen ? scoreBadge(chosen.score, "lg") : ""}
      </div>
      <div class="pf-tools pf-noprint">
        <button type="button" class="pf-tool${isFav ? " on" : ""}" data-pf-fav="${escape(key)}" aria-pressed="${isFav}">${vvOk ? vv.icon(vv.I.star) : ""}${isFav ? "Đã yêu thích" : "Yêu thích"}</button>
        ${info.everSubmitted ? `<button type="button" class="pf-tool${isFeat ? " on" : ""}" data-pf-feat="${escape(key)}" aria-pressed="${isFeat}">${vvOk ? vv.icon(vv.I.pin) : ""}${isFeat ? "Bỏ nổi bật" : "Đánh dấu nổi bật"}</button>` : ""}
        ${info.everSubmitted && window.hubX ? `<button type="button" class="pf-tool${isPriv ? " on" : ""}" data-pf-hide="${escape(key)}" aria-pressed="${isPriv}"><svg viewBox="0 0 24 24" aria-hidden="true" class="pf-eye"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.4 5.2A9.6 9.6 0 0 1 12 5c5 0 8.5 4.5 9.5 7a13 13 0 0 1-2.7 3.8M6.2 6.2C4.3 7.6 3 9.6 2.5 12c1 2.5 4.5 7 9.5 7a9.4 9.4 0 0 0 4.6-1.2"/></svg>${isPriv ? "Hiện trên hồ sơ công khai" : "Ẩn khỏi hồ sơ công khai"}</button>` : ""}
        ${featured && total > 1 ? `<span class="pf-order"><button type="button" class="vv-icon-btn sm" data-pf-move="${escape(key)}" data-dir="-1" ${idx === 0 ? "disabled" : ""} aria-label="Đưa ${escape(role.role_name)} lên trên">${vvOk ? vv.icon(vv.I.up) : "↑"}</button><button type="button" class="vv-icon-btn sm" data-pf-move="${escape(key)}" data-dir="1" ${idx === total - 1 ? "disabled" : ""} aria-label="Đưa ${escape(role.role_name)} xuống dưới">${vvOk ? vv.icon(vv.I.down) : "↓"}</button></span>` : ""}
      </div>
      ${info.status === "progress" ? progressBar(info) : ""}
      ${all.length ? `<div class="pf-vblock">
        <p class="pf-vtitle">${info.status === "progress" ? "Các bản đã nộp trước đó" : "Lịch sử phiên bản"} <span>· bấm để xem</span></p>
        <div class="pf-versions" role="group" aria-label="Chọn phiên bản để xem">${all.map(v => `<button type="button" class="pf-version${v.past ? " past" : ""}" aria-pressed="${v === chosen}" data-pick-version="${escape(v.id)}" data-key="${escape(key)}">${v.past ? "Lượt trước · " : ""}Bản ${v.version}<b>${v.score ? `${v.score.pass}/${v.score.total}` : v.pending ? "…" : "–"}</b></button>`).join("")}</div>
        <div class="pf-vdetail" aria-live="polite">${versionDetail(chosen, url)}</div>
      </div>` : ""}
      ${(() => { const iv = readJSON(mission.storageKey)?.interview; const t = iv?.status === "done" ? iv.result?.star_answer : ""; return t ? `<details class="pf-star"><summary>Câu trả lời phỏng vấn mẫu từ bài này</summary><p>${escape(t)}</p><button type="button" class="hub-link" data-pf-copy="${escape(t)}">Sao chép</button></details>` : ""; })()}
      <div class="pf-interest pf-noprint">
        <span>Bạn thấy công việc này thế nào?</span>
        <div role="radiogroup" aria-label="Mức độ hứng thú với ${escape(role.role_name)}">${INTEREST_LEVELS.map(level => `<button type="button" role="radio" aria-checked="${info.interest === level}" data-interest="${escape(level)}" data-key="${escape(key)}">${escape(level)}</button>`).join("")}</div>
      </div>
      <div class="pf-actions pf-noprint">
        ${info.status === "progress"
          ? `<a class="hub-btn" href="${escape(url)}">Tiếp tục <span aria-hidden="true">→</span></a>`
          : `<a class="hub-btn" href="${escape(url)}#result">Xem nhận xét chi tiết</a><a class="hub-link" href="${escape(url)}">Sửa & nộp lại</a>`}
        ${featured && chosen?.sub && window.hubX ? `<button type="button" class="hub-link pf-detail-btn" data-pf-detail="${escape(key)}">Xem bài nộp như người xem hồ sơ</button>` : ""}
        ${proofCandidate({ info }) ? `<button type="button" class="hub-link pf-proof-btn" data-pf-proof="${escape(key)}">${(typeof readAccount === "function" ? readAccount() : null)?.proofs?.[key] ? "Link minh chứng" : "Tạo link minh chứng"}</button>` : ""}
        <a class="hub-link" href="#/roles/${escape(role.role_slug)}">Về nghề này</a>
        ${restartButton(mission, role)}
      </div>
    </article>`;
  };

  // Phân cấp: Dự án nổi bật (thứ tự do người dùng chọn) → Bài làm (lọc / tìm / sắp xếp) → Nghề chưa thử.
  const featuredItems = prefs.featured.map(k => tried.find(x => x.mission.storageKey === k)).filter(Boolean);
  const scoreOf = x => (x.info.latest ? x.info.latest.pass / x.info.latest.total : -1);
  const s = pfState;
  const rest = tried.filter(x => !featuredItems.includes(x))
    .filter(x => matchItem(x, s.q) && (!s.field || x.role.industry_id === s.field) &&
      (s.status === "all" || (s.status === "fav" ? prefs.favorites.includes(x.mission.storageKey) : x.info.status === s.status)))
    .sort((a, b) => s.sort === "oldest" ? (a.info.lastSubmittedAt || a.info.updatedAt) - (b.info.lastSubmittedAt || b.info.updatedAt)
      : s.sort === "score" ? scoreOf(b) - scoreOf(a)
      : s.sort === "name" ? a.role.role_name.localeCompare(b.role.role_name, "vi")
      : (b.info.status === "progress") - (a.info.status === "progress") || Math.max(b.info.lastSubmittedAt, b.info.updatedAt) - Math.max(a.info.lastSubmittedAt, a.info.updatedAt));
  const counts = { all: tried.length - featuredItems.length, progress: tried.filter(x => !featuredItems.includes(x) && x.info.status === "progress").length, submitted: tried.filter(x => !featuredItems.includes(x) && x.info.status === "submitted").length, fav: tried.filter(x => !featuredItems.includes(x) && prefs.favorites.includes(x.mission.storageKey)).length };
  const untried = items.filter(x => !tried.includes(x));
  const headline = [p.major, p.university, p.cohort].filter(Boolean).join(" · ");
  const linkIcons = { linkedin: ["LinkedIn", '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>'], github: ["GitHub", '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.5 11.5 0 0 0-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'], portfolio: ["Portfolio", '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'] };
  const shareOn = !!account?.shareId;

  page.innerHTML = `
    <nav class="vv-crumbs pf-noprint" aria-label="Breadcrumb"><a href="/">Trang chủ</a><span aria-hidden="true">/</span><span aria-current="page">Hồ sơ trải nghiệm</span></nav>
    <section class="pp-card pf-identity" aria-label="Hồ sơ cá nhân">
      <div class="pp-cover"${p.cover ? ` style="background-image:url('${escape(p.cover)}')"` : ""}>
        <button type="button" class="pf-cover-btn pf-noprint" data-vv="edit-profile" data-section="photo">${vvOk ? vv.icon(vv.I.camera) : ""}${p.cover ? "Đổi ảnh bìa" : "Thêm ảnh bìa"}</button>
      </div>
      <div class="pp-main">
        <div class="pp-who">
          <button type="button" class="pf-avatar-btn" data-vv="edit-profile" data-section="photo" aria-label="Đổi ảnh đại diện">${vvOk ? vv.avatarHTML() : ""}<span class="pf-avatar-cam pf-noprint" aria-hidden="true">${vvOk ? vv.icon(vv.I.camera) : ""}</span></button>
          <div class="pp-id">
            <p class="hub-eyebrow">Hồ sơ trải nghiệm</p>
            <h1>${name ? escape(name) : "Hành trình thử nghề của bạn"}</h1>
            <p>${headline ? escape(headline) : `<button type="button" class="vv-btn vv-btn-text pf-noprint" data-vv="edit-profile" data-section="info">+ Thêm trường, chuyên ngành, khoá học</button>`}</p>
          </div>
          <div class="pf-id-actions pf-noprint">
            <button type="button" class="vv-btn vv-btn-primary" data-vv="edit-profile" data-section="info">Chỉnh sửa hồ sơ</button>
            <button type="button" class="vv-btn vv-btn-ghost" data-pf="preview">Xem như người khác</button>
            <button type="button" class="vv-btn vv-btn-ghost" data-pf="share">${vvOk ? vv.icon(vv.I.share) : ""}${shareOn ? "Liên kết công khai" : "Chia sẻ hồ sơ"}</button>
            <button type="button" class="vv-btn vv-btn-ghost" data-pf="pdf">Xuất PDF</button>
          </div>
        </div>
        ${p.bio ? `<p class="pp-bio">${escape(p.bio)}</p>` : `<p class="pp-bio pf-empty-line pf-noprint"><button type="button" class="vv-btn vv-btn-text" data-vv="edit-profile" data-section="bio">+ Viết vài câu giới thiệu bản thân</button></p>`}
        ${p.skills?.length ? `<div class="pp-skills" aria-label="Kỹ năng">${p.skills.map(x => `<span>${escape(x)}</span>`).join("")}</div>` : ""}
        <div class="pp-links">
          ${Object.entries(linkIcons).filter(([k]) => p.links?.[k]).map(([k, [l, ic]]) => `<a href="${escape(p.links[k])}" target="_blank" rel="noopener noreferrer">${vvOk ? vv.icon(ic) : ""}${l}</a>`).join("")}
          ${p.cv ? `<button type="button" class="pf-cv-chip" data-pf="cv">${vvOk ? vv.icon(vv.I.file) : ""}CV: ${escape(p.cv.name)}</button>` : ""}
        </div>
      </div>
    </section>
    ${comp && comp.pct < 100 ? `<section class="pf-complete pf-noprint" aria-labelledby="pf-comp">
      <div class="pf-comp-head"><h2 id="pf-comp">Hồ sơ hoàn thiện <b>${comp.pct}%</b></h2><button type="button" class="pf-comp-cta" data-vv="complete-profile">Hoàn thiện hồ sơ</button></div>
      <button type="button" class="pf-comp-bar" data-vv="complete-profile" aria-label="Hồ sơ hoàn thiện ${comp.pct}%. Mở các bước hoàn thiện hồ sơ"><i style="width:${comp.pct}%"></i></button>
    </section>` : comp ? `<p class="pf-sync on pf-noprint"><span>Hồ sơ đã hoàn thiện 100%. Tuyệt vời!</span></p>` : ""}
    ${account?.id
      ? `<p class="pf-sync on pf-noprint"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 14.5h9a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 5.3 8.6a3 3 0 0 0 .2 5.9z"/><path d="m7.6 11 1.7 1.7 3.2-3.4"/></svg><span>Hồ sơ đang lưu vào tài khoản <strong>${escape(account.email)}</strong>, mở lại được trên mọi thiết bị.</span></p>`
      : `<div class="pf-sync pf-noprint"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 14.5h9a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 5.3 8.6a3 3 0 0 0 .2 5.9z"/><path d="M10 9.2v4M8.2 11l1.8-1.8 1.8 1.8"/></svg><span><strong>Hồ sơ đang chỉ lưu trên trình duyệt này.</strong> Đăng nhập để giữ tiến độ, bài nộp và nhận xét khi đổi máy.</span><button type="button" class="pf-sync-btn" data-account="login">Đăng nhập</button></div>`}
    <ul class="pf-stats" aria-label="Tổng quan hồ sơ">
      <li><b>${everSubmitted.length}<small>/${items.length}</small></b><span>mô phỏng đã nộp</span></li>
      <li><b>${tried.filter(x => x.info.status === "progress").length}</b><span>đang làm dở</span></li>
      <li><b>${versions}</b><span>phiên bản đã nộp</span></li>
      <li><b>${fields.size}<small>/${Object.keys(INDUSTRY_TONES).length}</small></b><span>lĩnh vực đã thử</span></li>
    </ul>
    ${everSubmitted.length ? '<p class="pf-noprint"><a class="hub-link" href="#/ung-tuyen">Dùng bài đã làm để chuẩn bị ứng tuyển</a></p>' : ""}
    ${shownSkillsHtml(everSubmitted)}
    ${window.flows?.profileCard() ?? ""}
    ${fitHtml(tried)}
    ${workPreferenceHtml(tried)}
    ${tried.length ? "" : `<div class="vv-empty hub-empty"><strong>Portfolio của bạn đang trống.</strong><span>Hoàn thành một mô phỏng, kết quả và nhận xét sẽ tự xuất hiện ở đây.</span><a class="hub-btn" href="#/workspace">Chọn mô phỏng đầu tiên</a></div>`}
    ${featuredItems.length ? `<section class="hub-section pf-featured" aria-labelledby="pf-feat"><h2 id="pf-feat">Dự án nổi bật <span class="hub-count">${featuredItems.length}</span><span class="hub-meta pf-noprint">Dùng ↑ ↓ để sắp xếp thứ tự hiển thị khi chia sẻ.</span></h2><div class="pf-list">${featuredItems.map((x, i) => card(x, true, i, featuredItems.length)).join("")}</div></section>` : ""}
    ${tried.length > featuredItems.length ? `<section class="hub-section" aria-labelledby="pf-all"><h2 id="pf-all">${featuredItems.length ? "Bài làm khác" : "Bài làm gần đây"} <span class="hub-count">${rest.length}</span></h2>
      <div class="vv-toolbar pf-noprint">
        <label class="vv-field">${vvOk ? vv.icon(vv.I.search) : ""}<span class="vv-sr">Tìm bài làm</span><input id="pf-q" type="search" placeholder="Tìm bài làm…" value="${escape(s.q)}"></label>
        <div class="vv-seg" role="group" aria-label="Lọc trạng thái">${[["all", "Tất cả"], ["progress", "Đang làm"], ["submitted", "Đã nộp"], ["fav", "Yêu thích"]].map(([k, l]) => `<button type="button" data-pf-status="${k}" aria-pressed="${s.status === k}">${l}<b>${counts[k]}</b></button>`).join("")}</div>
        <select class="vv-select" id="pf-field" aria-label="Lọc theo lĩnh vực"><option value="">Mọi lĩnh vực</option>${[...fields].map(f => `<option value="${f}"${s.field === f ? " selected" : ""}>${escape(INDUSTRY_TONES[f]?.label ?? f)}</option>`).join("")}</select>
        <select class="vv-select" id="pf-sort" aria-label="Sắp xếp"><option value="recent"${s.sort === "recent" ? " selected" : ""}>Mới nhất</option><option value="oldest"${s.sort === "oldest" ? " selected" : ""}>Cũ nhất</option><option value="score"${s.sort === "score" ? " selected" : ""}>Điểm cao nhất</option><option value="name"${s.sort === "name" ? " selected" : ""}>Tên A–Z</option></select>
      </div>
      ${rest.length ? `<div class="pf-list">${rest.map(x => card(x)).join("")}</div>` : `<div class="vv-empty hub-empty"><strong>Không có bài làm khớp bộ lọc.</strong><span>${s.status === "fav" ? "Bấm “Yêu thích” trên thẻ bài làm để lưu vào đây." : "Thử đổi từ khoá hoặc bỏ bớt bộ lọc."}</span><button type="button" class="hub-btn" data-pf-reset>Xoá bộ lọc</button></div>`}
    </section>` : ""}
    ${untried.length ? `<section class="hub-section pf-noprint" aria-labelledby="pf-next"><h2 id="pf-next">Nghề bạn chưa thử</h2>
      <div class="pf-next">${untried.map(({ mission, role, tone }) => `<a href="${escape(workspacePath(mission, role))}" style="--tone:${tone.hue};--tone-soft:${tone.soft}"><i aria-hidden="true"></i><span><strong>${escape(role.role_name)}</strong><small>${escape(tone.label)} · ${escape(mission.duration)}</small></span><span aria-hidden="true">→</span></a>`).join("")}</div></section>` : ""}
    <p class="pf-note pf-noprint">${account?.id ? "Hồ sơ, ảnh và bài làm được lưu trên trình duyệt và đồng bộ với tài khoản." : "Hồ sơ được lưu trên trình duyệt này. Đổi máy hoặc xoá dữ liệu trình duyệt sẽ làm mất hồ sơ, trừ khi bạn đăng nhập."}</p>`;
}

// Kỹ năng đã thể hiện qua mô phỏng: từ tiêu chí đạt "Đạt" (skill-map.js). Không phải chứng chỉ.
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
function fitHtml(items) {
  const best = x => { const all = [...x.info.past, ...x.info.versions].filter(v => v.score); return all.sort((a, b) => b.score.pass - a.score.pass || b.at - a.at)[0]; };
  const fitOf = x => readJSON(x.mission.storageKey + "-interest") ?? {};
  const dots = items.map(x => ({ x, b: best(x), f: fitOf(x) })).filter(d => d.b && INTEREST_Y[d.f.level] != null);
  const rated = items.filter(x => fitOf(x).level || fitOf(x).liked?.length);
  if (!rated.length) {
    const done = items.filter(x => x.info.everSubmitted).length;
    if (!done) return "";
    return `<section class="hub-section pf-fit pf-noprint" aria-labelledby="pf-fit-h"><h2 id="pf-fit-h">Hợp nghề</h2>
      <p class="hub-meta">Chọn “Bạn thấy công việc này thế nào?” trên thẻ bài làm bên dưới (hoặc ở cuối mỗi bài), VAOVIEC sẽ so các nghề bạn đã thử theo hai trục <strong>thích</strong> và <strong>làm tốt</strong>, rồi gợi ý nghề nên thử tiếp.</p></section>`;
  }
  // Gợi ý nghề tiếp theo: chưa thử; cộng điểm khi cùng loại việc người dùng thích, cùng lĩnh vực với nghề hứng thú cao; trừ điểm khi cùng lĩnh vực với nghề "chưa phù hợp".
  const liked = {};
  for (const x of rated) for (const t of fitOf(x).liked ?? []) liked[t] = (liked[t] ?? 0) + 1;
  const hot = new Set(rated.filter(x => (INTEREST_Y[fitOf(x).level] ?? 0) >= 0.68).map(x => x.role.industry_id));
  const cold = new Set(rated.filter(x => fitOf(x).level === "Chưa phù hợp với mình").map(x => x.role.industry_id));
  const untried = playableMissions().filter(x => x.info.status === "new" && !x.info.everSubmitted);
  const scored = untried.map(x => {
    let score = 0; const why = [];
    for (const [t, n] of Object.entries(liked)) if (WORK_TYPE_MISSIONS[t]?.includes(x.id)) { score += 2 * n; why.push(WORK_TYPE_LABELS[t]); }
    if (hot.has(x.role.industry_id)) { score += 2; why.push(`cùng lĩnh vực ${INDUSTRY_TONES[x.role.industry_id]?.label ?? ""} bạn hứng thú`); }
    if (cold.has(x.role.industry_id)) score -= 3;
    return { x, score, why };
  }).filter(r => r.score > 0).sort((a, b) => b.score - a.score).slice(0, 2);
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

function shownSkillsHtml(items) {
  const list = window.hubX ? hubX.shownSkills(items) : [];
  if (!list.length) return "";
  const tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  return `<section class="hub-section pf-skills" aria-labelledby="pf-shown"><h2 id="pf-shown">Kỹ năng đã thể hiện qua mô phỏng <span class="hub-count">${list.length}</span></h2>
    <p class="hub-meta">Tổng hợp từ các tiêu chí bạn đạt “Đạt” trong bài mô phỏng do AI của VAOVIEC. đánh giá. Đây là kết quả luyện tập, không phải chứng chỉ.</p>
    <ul>${list.map(s => `<li title="${escape(s.missions.join(", "))}">${tick}${escape(s.skill)}${s.src ? ` <button type="button" data-pf-skill="${escape(s.skill)}" aria-label="Mở bài làm thể hiện ${escape(s.skill)}">${escape(s.src.x.role.role_name)}, bản ${s.src.v.version}</button>` : ""}${s.missions.length > 1 ? ` <small>· ${s.missions.length} mô phỏng</small>` : ""}</li>`).join("")}</ul></section>`;
}

// Vẽ lại hồ sơ mà không nhảy trang, rồi trả focus về đúng nút vừa bấm.
function rerenderProfile(selector, keepCaret = false) {
  const y = scrollY;
  const caret = keepCaret ? document.activeElement?.selectionEnd : null;
  renderProfile();
  scrollTo(0, y);
  const el = document.querySelector(selector);
  el?.focus({ preventScroll: true });
  if (caret != null && el?.setSelectionRange) el.setSelectionRange(caret, caret);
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
        : `<p>Tạo một liên kết để gửi hồ sơ thực hành cho nhà tuyển dụng, giảng viên hoặc bạn bè. Liên kết chỉ hiện những gì bạn thấy trong “Xem như người khác” (bài nổi bật hiện cả nội dung bài nộp), <strong>không gồm email và CV</strong>.</p>`}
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
  dlg.innerHTML = `<div class="vv-dialog-body"><header class="vv-dialog-head"><h2>Xem như người khác</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng">${vv.icon(vv.I.close)}</button></header>
    <div class="vv-dialog-scroll"><p class="pp-note">Đây là cách người khác thấy hồ sơ khi bạn chia sẻ liên kết công khai hoặc xuất PDF. Email và CV không hiển thị.</p>${vv.publicCard(profileSnapshot())}</div>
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
  // Hồ sơ: yêu thích, nổi bật, sắp xếp nổi bật, lọc, xem trước, chia sẻ, PDF, CV.
  const pfs = event.target.closest("[data-pf-status]");
  if (pfs) { pfState.status = pfs.dataset.pfStatus; rerenderProfile(`[data-pf-status="${pfs.dataset.pfStatus}"]`); return; }
  if (event.target.closest("[data-pf-reset]")) { Object.assign(pfState, { q: "", field: "", status: "all" }); rerenderProfile("#pf-q"); return; }
  const pfh = event.target.closest("[data-pf-hide]");
  if (pfh && window.hubX) {
    const on = hubX.toggleHidden(pfh.dataset.pfHide);
    rerenderProfile(`[data-pf-hide="${CSS.escape(pfh.dataset.pfHide)}"]`);
    window.vvToast?.(on ? "Đã ẩn bài này khỏi hồ sơ công khai. Nếu đã chia sẻ, bấm “Cập nhật nội dung” để áp dụng." : "Bài này sẽ hiện trên hồ sơ công khai.", "success");
    return;
  }
  const pfd = event.target.closest("[data-pf-detail]");
  if (pfd && window.hubX) {
    const x = playableMissions().find(m => m.mission.storageKey === pfd.dataset.pfDetail);
    const pr = x && profileSnapshot().projects.find(p => p.detail && p.title === x.role.role_name);
    if (pr) hubX.openDeliverable(pr); else window.vvToast?.("Bài này chưa hiện công khai (đang bị ẩn hoặc chưa đạt tiêu chí nào).", "info");
    return;
  }
  const pff = event.target.closest("[data-pf-fav]");
  if (pff) {
    const k = pff.dataset.pfFav, list = pfPrefs().favorites, on = !list.includes(k);
    pfSave({ favorites: on ? [...list, k] : list.filter(x => x !== k) });
    window.vvToast?.(on ? "Đã đánh dấu yêu thích." : "Đã bỏ yêu thích.", "success", 2200);
    rerenderProfile(`[data-pf-fav="${CSS.escape(k)}"]`); return;
  }
  const pft = event.target.closest("[data-pf-feat]");
  if (pft) {
    const k = pft.dataset.pfFeat, list = pfPrefs().featured, on = !list.includes(k);
    pfSave({ featured: on ? [...list, k] : list.filter(x => x !== k) });
    window.vvToast?.(on ? "Đã thêm vào Dự án nổi bật." : "Đã bỏ khỏi Dự án nổi bật.", "success", 2200);
    rerenderProfile(`[data-pf-feat="${CSS.escape(k)}"]`); return;
  }
  const mv = event.target.closest("[data-pf-move]");
  if (mv) {
    const k = mv.dataset.pfMove, list = [...pfPrefs().featured], i = list.indexOf(k), j = i + Number(mv.dataset.dir);
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    pfSave({ featured: list });
    rerenderProfile(`[data-pf-move="${CSS.escape(k)}"][data-dir="${mv.dataset.dir}"]`); return;
  }
  const copyBtn = event.target.closest("[data-pf-copy]");
  if (copyBtn) { navigator.clipboard?.writeText(copyBtn.dataset.pfCopy).then(() => window.vvToast?.("Đã sao chép câu trả lời mẫu.", "success")); return; }
  const skillBtn = event.target.closest("[data-pf-skill]");
  if (skillBtn && window.hubX) {
    const src = hubX.shownSkills(playableMissions().filter(x => x.info.everSubmitted)).find(s => s.skill === skillBtn.dataset.pfSkill)?.src;
    if (src) hubX.openDeliverable({ title: src.x.role.role_name, caseName: `Bản ${src.v.version}`, company: `Đạt tiêu chí “${src.criterion}”`, pass: src.v.score.pass, total: src.v.score.total, detail: hubX.detailOf(src.v.sub) });
    return;
  }
  const proofBtn = event.target.closest("[data-pf-proof]");
  if (proofBtn && window.vv) { pfProof(proofBtn.dataset.pfProof); return; }
  const pf = event.target.closest("[data-pf]");
  if (pf && window.vv) {
    const a = pf.dataset.pf;
    if (a === "preview") pfPreview();
    if (a === "share") pfShare();
    if (a === "cv") vv.cv.preview();
    if (a === "pdf") { window.vvToast?.("Chọn “Lưu dưới dạng PDF” trong hộp in để xuất hồ sơ.", "info", 5000); setTimeout(() => print(), 300); }
    return;
  }
  const pick = event.target.closest("#profile [data-pick-version]");
  if (pick) {
    pickedVersion[pick.dataset.key] = pick.dataset.pickVersion;
    rerenderProfile(`#profile [data-key="${CSS.escape(pick.dataset.key)}"][data-pick-version="${CSS.escape(pick.dataset.pickVersion)}"]`);
    return;
  }
  const btn = event.target.closest("#profile [data-interest]");
  if (btn) {
    const key = btn.dataset.key + "-interest";
    const level = btn.dataset.interest;
    const current = readJSON(key)?.level;
    try {
      // Giữ "liked" (loại việc thích nhất, chọn trong Workspace) khi đổi hoặc bỏ mức hứng thú.
      const { level: _old, ...rest } = readJSON(key) ?? {};
      const next = current === level ? rest : { ...rest, level, updatedAt: Date.now() };
      if (Object.keys(next).filter(k => k !== "updatedAt").length) localStorage.setItem(key, JSON.stringify(next)); else localStorage.removeItem(key);
    } catch { /* Trình duyệt chặn lưu. */ }
    rerenderProfile(`#profile [data-key="${CSS.escape(btn.dataset.key)}"][data-interest="${CSS.escape(level)}"]`);
    window.vvToast?.(current === level ? "Đã bỏ chọn mức hứng thú." : "Đã ghi nhận cảm nhận của bạn.", "success");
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
const redrawOpenPage = () => { if (location.hash === "#/ho-so") rerenderProfile("body"); if (location.hash === "#/workspace") rerenderHub("body"); };
addEventListener("vaoviec:account", redrawOpenPage);
addEventListener("vaoviec:profile", redrawOpenPage);
