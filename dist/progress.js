// Tiến độ và động lực (Phase 3, roadmap 12/12/2026).
// · Hoạt động hợp nhất: suy ra từ dữ liệu sẵn có (bài nộp mô phỏng, bài ngắn, hội thoại AI, câu chuyện, nhật ký, aptitude),
//   cộng với nhật ký riêng "vaoviec-user-activity" cho việc không tự để lại dấu (tick mục tiêu…). Không cần backend mới.
// · Chuỗi ngày + hàng 7 ngày T2–CN (trang chủ), mục tiêu có hạn chót ("vaoviec-user-goals"),
//   lộ trình theo nghề mục tiêu và tháng nộp đơn ("vaoviec-user-roadmap", hiện trong tab Hôm nay của #/luyen-tap),
//   trang #/thong-ke (thống kê + lịch sử hoạt động + mục tiêu).
// Mọi khoá "vaoviec-user-*" được site-header.js đồng bộ theo tài khoản.
const vvProgress = (() => {
  const GOALS = "vaoviec-user-goals", ROADMAP = "vaoviec-user-roadmap", LOG = "vaoviec-user-activity";
  const CATS = { "mo-phong": "Mô phỏng", cv: "CV", "phong-van": "Phỏng vấn", doc: "Đọc", khac: "Khác" };
  const TYPES = { mission: "Nộp mô phỏng", drill: "Bài ngắn", chat: "Hội thoại AI", story: "Câu chuyện STAR", journal: "Nhật ký nghề", aptitude: "Bài test", goal: "Mục tiêu", community: "Cộng đồng" };
  const IND = { HR: "Nhân sự", MKT: "Marketing", FIN: "Tài chính", OPS: "Kinh doanh & Vận hành", SC: "Chuỗi cung ứng", DATA: "Dữ liệu" };
  const st = window.vvStore;
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const put = (k, v) => st.set(k, { ...v, updatedAt: Date.now() });
  const ui = { type: "", shown: 20, cat: "", goalOpen: false, rmOpen: false };
  const pad = n => String(n).padStart(2, "0");
  const dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const startOfDay = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const fmt = t => new Date(t).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
  const id = () => "g" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

  // ---------- Hoạt động ----------
  function log(type, label, href = "") {
    st.update(LOG, v => ({ items: [...(v?.items ?? []), { type, label, href, at: Date.now() }].slice(-200), updatedAt: Date.now() }), {});
  }
  function events() {
    const out = [];
    if (typeof playableMissions === "function") for (const x of playableMissions()) {
      for (const v of [...x.info.past, ...x.info.versions]) if (v.at) out.push({ type: "mission", at: v.at, label: `${x.role.role_name}: nộp bản ${v.version}${v.score ? ` · đạt ${v.score.pass}/${v.score.criteria.length} tiêu chí` : ""}`, href: workspacePath(x.mission, x.role) + "#result", ind: x.role.industry_id, score: v.score, mins: v === x.info.versions.at(-1) && typeof minutesOf === "function" ? minutesOf(x.mission) : 0, mission: x.mission });
    }
    const p = st.get("vaoviec-user-practice", {}) ?? {};
    const drillName = k => (typeof PRACTICE !== "undefined" ? PRACTICE.drills.find(d => d.id === k)?.name : "") || "Bài ngắn";
    for (const d of p.drills ?? []) out.push({ type: "drill", at: d.at, label: drillName(d.id), href: `#/luyen-tap?tab=ngan&bai=${encodeURIComponent(d.id)}`, mins: 10 });
    for (const c of p.chats ?? []) out.push({ type: "chat", at: c.at, label: c.kind === "interview" ? "Phỏng vấn với AI" : "Hội thoại công việc với AI", href: "#/luyen-tap?tab=" + (c.kind === "interview" ? "phongvan" : "giaotiep"), mins: 12 });
    for (const s of p.stories ?? []) out.push({ type: "story", at: s.at, label: `Câu chuyện: ${s.title || s.situation?.slice(0, 40) || "STAR"}`, href: "#/luyen-tap?tab=chuyen", mins: 10 });
    for (const j of p.journal ?? []) out.push({ type: "journal", at: j.at, label: "Viết nhật ký nghề", href: "#/luyen-tap?tab=nhatky", mins: 5 });
    for (const a of st.get("vaoviec-user-aptitude", {})?.attempts ?? []) out.push({ type: "aptitude", at: a.at, label: `Bài test ${a.title ?? a.type}: ${a.score}/${a.total}`, href: "#/luyen-tap/aptitude", mins: Math.round((a.secs ?? 0) / 60) });
    for (const l of st.get(LOG, {})?.items ?? []) out.push({ ...l, mins: 0 });
    return out.filter(e => e.at > 0).sort((a, b) => b.at - a.at);
  }
  function streak(evs = events()) {
    const days = new Set(evs.map(e => dayKey(e.at)));
    let cur = 0, t = startOfDay(Date.now());
    if (!days.has(dayKey(t))) t -= 864e5; // hôm nay chưa làm thì chuỗi vẫn tính tới hôm qua
    while (days.has(dayKey(t))) { cur++; t -= 864e5; }
    const sorted = [...days].sort(), best = sorted.reduce((acc, d, i) => {
      const run = i && (new Date(d) - new Date(sorted[i - 1])) / 864e5 === 1 ? acc.run + 1 : 1;
      return { run, best: Math.max(acc.best, run) };
    }, { run: 0, best: 0 }).best;
    return { cur, best, today: days.has(dayKey(Date.now())), days };
  }
  function weekHtml(s = streak()) {
    const now = new Date(), mon = startOfDay(now - ((now.getDay() + 6) % 7) * 864e5);
    const names = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
    return `<ol class="vp-week" aria-label="Hoạt động tuần này">${names.map((n, i) => {
      const t = mon + i * 864e5, on = s.days.has(dayKey(t)), today = dayKey(t) === dayKey(Date.now());
      return `<li class="${on ? "on" : ""}${today ? " today" : ""}"><span>${n}</span><i aria-hidden="true">${on ? "✓" : ""}</i><span class="vv-sr">${on ? "có luyện tập" : "chưa luyện"}${today ? ", hôm nay" : ""}</span></li>`;
    }).join("")}</ol>`;
  }

  // ---------- Mục tiêu ----------
  const goals = () => st.get(GOALS, {})?.items ?? [];
  const dueIn = g => g.due ? Math.round((startOfDay(new Date(g.due + "T00:00")) - startOfDay(Date.now())) / 864e5) : null;
  const dueText = n => n == null ? "Không hạn" : n < 0 ? `Quá hạn ${-n} ngày` : n === 0 ? "Hạn hôm nay" : n === 1 ? "Hạn ngày mai" : `Còn ${n} ngày`;
  const nextGoal = () => goals().filter(g => !g.done).sort((a, b) => (dueIn(a) ?? 1e9) - (dueIn(b) ?? 1e9))[0];
  function goalsHtml() {
    const list = goals().filter(g => !ui.cat || g.cat === ui.cat).sort((a, b) => a.done - b.done || (dueIn(a) ?? 1e9) - (dueIn(b) ?? 1e9));
    const today = dayKey(Date.now());
    return `<section class="hub-section vp-goals" aria-labelledby="vp-goals-h" id="muc-tieu">
      <div class="vp-head"><h2 id="vp-goals-h">Mục tiêu của bạn</h2><button type="button" class="hub-btn" data-vp="goal-open" aria-expanded="${ui.goalOpen}">+ Thêm mục tiêu</button></div>
      ${ui.goalOpen ? `<form class="vp-goalform" data-vp-form="goal">
        <label>Việc cần xong<input name="text" required maxlength="140" placeholder="Ví dụ: Nộp lại bài Data Analysis đạt 3/4"></label>
        <label>Loại<select name="cat">${Object.entries(CATS).map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select></label>
        <label>Hạn chót<input name="due" type="date" min="${today}"></label>
        <span class="vp-formbtns"><button type="button" class="hub-link" data-vp="goal-close">Huỷ</button><button class="hub-btn">Lưu</button></span></form>` : ""}
      <div class="vv-seg vp-cats" role="group" aria-label="Lọc theo loại"><button type="button" data-vp-cat="" aria-pressed="${!ui.cat}">Tất cả</button>${Object.entries(CATS).map(([k, l]) => `<button type="button" data-vp-cat="${k}" aria-pressed="${ui.cat === k}">${l}</button>`).join("")}</div>
      ${list.length ? `<ul class="vp-goallist">${list.map(g => { const n = dueIn(g); return `<li class="${g.done ? "done" : ""}${!g.done && n != null && n < 0 ? " late" : ""}">
        <label class="ap-check"><input type="checkbox" data-vp-done="${esc(g.id)}"${g.done ? " checked" : ""}><span><strong>${esc(g.text)}</strong><small>${CATS[g.cat] ?? "Khác"} · ${g.done ? `Xong ${fmt(g.doneAt ?? g.at)}` : dueText(n)}</small></span></label>
        <button type="button" class="hub-link" data-vp-del="${esc(g.id)}" aria-label="Xoá mục tiêu ${esc(g.text)}">Xoá</button></li>`; }).join("")}</ul>`
        : `<div class="vv-empty hub-empty"><strong>${ui.cat ? "Chưa có mục tiêu loại này." : "Chưa có mục tiêu nào."}</strong><span>Đặt một việc cụ thể có hạn chót, ví dụ "Viết 2 câu chuyện STAR trước thứ Sáu".</span></div>`}
    </section>`;
  }

  // ---------- Lộ trình theo hạn nộp đơn ----------
  const monthOptions = () => Array.from({ length: 15 }, (_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + i + 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; });
  const monthLabel = m => { const [y, mo] = m.split("-"); return `tháng ${Number(mo)}/${y}`; };
  function counts() {
    const evs = events(), p = st.get("vaoviec-user-practice", {}) ?? {};
    const rm = st.get(ROADMAP, {}), role = typeof roles !== "undefined" ? roles.find(r => r.role_slug === rm?.role) : null;
    const mission = role?.mission_id && typeof missions !== "undefined" ? missions[role.mission_id] : null;
    const info = mission ? missionInfo(mission) : null;
    const bestPass = info ? Math.max(0, ...[...info.past, ...info.versions].map(v => v.score?.pass ?? 0)) : 0;
    const sameInd = evs.filter(e => e.type === "mission" && role && e.ind === role.industry_id);
    return {
      matching: !!st.get("vaoviec-user-matching", {})?.analysis, recent: (st.get("vaoviec-user-recent", {})?.items ?? st.get("vaoviec-user-recent", [])).length ?? 0,
      missionsInd: new Set(sameInd.map(e => e.mission?.storageKey)).size, bestPass, hasMission: !!mission,
      drills: (p.drills ?? []).length, stories: (p.stories ?? []).length, interviews: (p.chats ?? []).filter(c => c.kind === "interview").length,
      aptitude: (st.get("vaoviec-user-aptitude", {})?.attempts ?? []).length,
      completion: window.vv?.completion?.()?.pct ?? 0, apps: (st.get("vaoviec-user-apply", {})?.apps ?? []).length,
      tests: (st.get("vaoviec-user-apply", {})?.track?.tests ?? []).length
    };
  }
  function stages(rm) {
    const start = rm.at ?? Date.now(), end = new Date(rm.month + "-01T00:00").getTime();
    const span = Math.max(30 * 864e5, end - start), cut = [0, .2, .6, .8, 1].map(f => start + span * f);
    const c = counts();
    const S = [
      ["Khám phá", "Hiểu nghề và chọn đúng hướng.", [["Hoàn thành Career Matching", +c.matching, 1, "#/career-matching"], ["Xem chi tiết 5 nghề trong Career Map", Math.min(c.recent, 5), 5, "#/career-map"]]],
      ["Thực hành", "Làm mô phỏng và luyện kỹ năng lõi.", [[c.hasMission ? "Mô phỏng của nghề mục tiêu đạt từ 3/4 tiêu chí" : "Nộp 2 mô phỏng cùng lĩnh vực", c.hasMission ? Math.min(c.bestPass, 3) : Math.min(c.missionsInd, 2), c.hasMission ? 3 : 2, "#/workspace"], ["Làm 6 bài ngắn", Math.min(c.drills, 6), 6, "#/luyen-tap?tab=ngan"]]],
      ["Hoàn thiện hồ sơ", "Biến bài làm thành minh chứng.", [["Viết 3 câu chuyện STAR", Math.min(c.stories, 3), 3, "#/luyen-tap?tab=chuyen"], ["Hồ sơ hoàn thiện từ 80%", Math.min(c.completion, 80), 80, "#/ho-so"]]],
      ["Luyện vòng tuyển dụng", "Quen với bài test và phỏng vấn.", [["Làm 3 bộ test năng lực", Math.min(c.aptitude, 3), 3, "#/luyen-tap/aptitude"], ["2 buổi phỏng vấn với AI", Math.min(c.interviews, 2), 2, "#/luyen-tap?tab=phongvan"], ["Lưu đơn ứng tuyển đầu tiên", Math.min(c.apps, 1), 1, "#/ung-tuyen?tab=don"]]]
    ];
    return S.map(([name, why, tasks], i) => ({ name, why, tasks, from: cut[i], to: cut[i + 1], now: Date.now() >= cut[i] && Date.now() < cut[i + 1], done: tasks.every(t => t[1] >= t[2]) }));
  }
  function roadmapHtml() {
    const rm = st.get(ROADMAP, null), list = typeof roles !== "undefined" ? [...roles].sort((a, b) => a.role_name.localeCompare(b.role_name)) : [];
    const goalSlug = st.get("vaoviec-user-practice", {})?.goal ?? "";
    if (!rm?.month || ui.rmOpen) return `<section class="pr-block vp-roadmap" aria-labelledby="vp-rm-h"><h2 id="vp-rm-h">Lộ trình đến ngày nộp đơn</h2>
      <p>Chọn nghề mục tiêu và tháng bạn định nộp đơn. Thời gian còn lại được chia thành 4 chặng, mỗi chặng có việc cụ thể và chỉ tiêu đếm được.</p>
      <form class="vp-rmform" data-vp-form="roadmap"><label>Nghề mục tiêu<select name="role" required><option value="">Chọn nghề</option>${list.map(r => `<option value="${esc(r.role_slug)}"${(rm?.role ?? goalSlug) === r.role_slug ? " selected" : ""}>${esc(r.role_name)}</option>`).join("")}</select></label>
        <label>Tháng định nộp đơn<select name="month" required>${monthOptions().map(m => `<option value="${m}"${rm?.month === m ? " selected" : ""}>${monthLabel(m)}</option>`).join("")}</select></label>
        <span class="vp-formbtns">${rm?.month ? '<button type="button" class="hub-link" data-vp="rm-close">Huỷ</button>' : ""}<button class="hub-btn">Lập lộ trình</button></span></form></section>`;
    const role = list.find(r => r.role_slug === rm.role), S = stages(rm), left = Math.ceil((new Date(rm.month + "-01T00:00") - Date.now()) / 864e5);
    return `<section class="pr-block vp-roadmap" aria-labelledby="vp-rm-h"><div class="vp-head"><h2 id="vp-rm-h">Lộ trình: ${esc(role?.role_name ?? rm.role)}</h2><button type="button" class="hub-link" data-vp="rm-edit">Đổi nghề hoặc tháng</button></div>
      <p class="ap-hint">Nộp đơn ${monthLabel(rm.month)} · ${left > 0 ? `còn ${left} ngày` : "đã tới tháng nộp đơn"}</p>
      <ol class="vp-stages">${S.map((s, i) => `<li class="${s.now ? "now" : ""}${s.done ? " done" : ""}"><div class="vp-stagehead"><span class="vp-num" aria-hidden="true">${s.done ? "✓" : i + 1}</span><div><h3>${s.name}${s.now ? ' <span class="hub-pill warn">Chặng hiện tại</span>' : ""}</h3><small>${fmt(s.from)} – ${fmt(s.to)} · ${s.why}</small></div></div>
        <ul>${s.tasks.map(([t, have, need, href]) => `<li><a href="${href}">${esc(t)}</a><span class="vp-bar" role="progressbar" aria-label="${esc(t)}" aria-valuemin="0" aria-valuemax="${need}" aria-valuenow="${have}"><i style="width:${Math.round(have / need * 100)}%"></i></span><small>${need === 80 ? `${have}%` : `${have}/${need}`}</small></li>`).join("")}</ul></li>`).join("")}</ol></section>`;
  }

  // ---------- Trang chủ ----------
  function paintHome() {
    const slot = document.querySelector("#home-progress");
    if (!slot) return;
    const evs = events(), signed = !!st.get("vaoviec-account")?.id;
    if (!signed && !evs.length) { slot.hidden = true; return; }
    const s = streak(evs), g = nextGoal();
    slot.hidden = false;
    slot.innerHTML = `<div class="vp-homecard"><div class="vp-streak"><strong>${s.cur}</strong><span>ngày liên tiếp${s.best > s.cur ? ` · kỷ lục ${s.best}` : s.cur ? " · kỷ lục của bạn" : ""}</span></div>
      ${weekHtml(s)}
      <div class="vp-hometip">${s.today ? "Hôm nay bạn đã luyện tập. Giữ nhịp nhé!" : s.cur ? "Làm một bài ngắn 10 phút hôm nay để giữ chuỗi." : "Bắt đầu chuỗi bằng một bài ngắn 10 phút."}</div>
      <div class="vp-homegoal">${g ? `<span>Mục tiêu gần nhất</span><strong>${esc(g.text)}</strong><small>${dueText(dueIn(g))}</small>` : "<span>Chưa có mục tiêu có hạn chót.</span>"}</div>
      <div class="vp-homelinks"><a class="hub-btn" href="#/luyen-tap">${s.today ? "Luyện thêm" : "Luyện 10 phút"}</a><a class="hub-link" href="#/thong-ke">Thống kê và mục tiêu</a></div></div>`;
  }

  // ---------- Trang #/thong-ke ----------
  const weekStart = t => { const d = startOfDay(t); return d - ((new Date(d).getDay() + 6) % 7) * 864e5; };
  function lineChart(points) {
    if (points.length < 2) return `<p class="ap-hint">Cần ít nhất 2 lần nộp có kết quả AI để vẽ biểu đồ.</p>`;
    const W = 560, H = 180, P = 28, xs = (i) => P + i * (W - 2 * P) / (points.length - 1), ys = v => H - P - v * (H - 2 * P);
    const path = points.map((p, i) => `${i ? "L" : "M"}${xs(i).toFixed(1)} ${ys(p.v).toFixed(1)}`).join(" ");
    return `<figure class="vp-chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tỷ lệ tiêu chí đạt qua ${points.length} lần nộp, từ ${Math.round(points[0].v * 100)}% đến ${Math.round(points.at(-1).v * 100)}%">
      ${[0, .5, 1].map(v => `<line x1="${P}" x2="${W - P}" y1="${ys(v)}" y2="${ys(v)}" class="vp-grid"/><text x="4" y="${ys(v) + 4}" class="vp-axis">${v * 100}%</text>`).join("")}
      <path d="${path}" class="vp-line"/>${points.map((p, i) => `<circle cx="${xs(i)}" cy="${ys(p.v)}" r="4" class="vp-dot"><title>${esc(p.label)}: ${Math.round(p.v * 100)}%</title></circle>`).join("")}
    </svg><figcaption>Mỗi điểm là một lần nộp có kết quả AI, theo thời gian. Rê chuột lên điểm để xem chi tiết.</figcaption></figure>`;
  }
  function bars(rows, unit = "") {
    const max = Math.max(1, ...rows.map(r => r[1]));
    return `<ul class="vp-bars">${rows.map(([l, v]) => `<li><span>${esc(l)}</span><span class="vp-bar" aria-hidden="true"><i style="width:${Math.round(v / max * 100)}%"></i></span><b>${v}${unit}</b></li>`).join("")}</ul>`;
  }
  function render() {
    const el = document.querySelector("#stats");
    const evs = events(), s = streak(evs), subs = evs.filter(e => e.type === "mission");
    const byInd = Object.entries(IND).map(([k, l]) => [l, subs.filter(e => e.ind === k).length]).filter(r => r[1]);
    const scored = subs.filter(e => e.score).sort((a, b) => a.at - b.at);
    const points = scored.map(e => ({ v: e.score.pass / Math.max(1, e.score.criteria.length), label: e.label }));
    const miss = new Map();
    scored.forEach(e => e.score.criteria.forEach(c => { const m = miss.get(c.title) ?? { n: 0, fail: 0 }; m.n++; if (!c.ok) m.fail++; miss.set(c.title, m); }));
    const weak = [...miss.entries()].filter(([, m]) => m.fail).sort((a, b) => b[1].fail / b[1].n - a[1].fail / a[1].n || b[1].fail - a[1].fail).slice(0, 4);
    const w0 = weekStart(Date.now()), weeks = Array.from({ length: 8 }, (_, i) => w0 - (7 - i) * 7 * 864e5);
    const perWeek = weeks.map(w => [`${new Date(w).getDate()}/${new Date(w).getMonth() + 1}`, evs.filter(e => e.at >= w && e.at < w + 7 * 864e5).reduce((n, e) => n + (e.mins || 0), 0)]);
    const types = [...new Set(evs.map(e => e.type))];
    const hist = evs.filter(e => !ui.type || e.type === ui.type);
    el.innerHTML = `<div class="hub-hero"><p class="cm-eyebrow">THỐNG KÊ</p><h1>Tiến độ luyện tập của bạn</h1><p class="hub-lead">Tính từ bài bạn đã nộp và những gì bạn luyện trên trình duyệt này (đồng bộ nếu đã đăng nhập).</p></div>
      <ul class="hub-stats vp-kpis"><li><b>${s.cur}</b><span>ngày liên tiếp</span></li><li><b>${s.best}</b><span>chuỗi dài nhất</span></li><li><b>${subs.length}</b><span>lần nộp mô phỏng</span></li><li><b>${evs.length}</b><span>hoạt động</span></li></ul>
      <section class="hub-section"><h2>Tuần này</h2>${weekHtml(s)}</section>
      ${evs.length ? `<div class="vp-grid2">
        <section class="hub-section"><h2>Bài nộp theo lĩnh vực</h2>${byInd.length ? bars(byInd, " bài") : '<p class="ap-hint">Chưa nộp mô phỏng nào.</p>'}</section>
        <section class="hub-section"><h2>Thời gian luyện mỗi tuần</h2>${bars(perWeek, " phút")}<p class="ap-hint">Ước tính: thời gian làm mô phỏng đo thật; bài ngắn, hội thoại và câu chuyện tính theo thời lượng trung bình.</p></section></div>
      <section class="hub-section"><h2>Tỷ lệ tiêu chí đạt theo thời gian</h2>${lineChart(points)}</section>
      <section class="hub-section"><h2>Tiêu chí hay trượt nhất</h2>${weak.length ? `<ol class="vp-weak">${weak.map(([t, m]) => `<li><strong>${esc(t)}</strong><span>chưa đạt ${m.fail}/${m.n} lần</span></li>`).join("")}</ol><a class="hub-link" href="#/luyen-tap?tab=ngan">Luyện riêng bằng bài ngắn</a>` : '<p class="ap-hint">Chưa có tiêu chí nào trượt. Tuyệt!</p>'}</section>`
        : `<div class="vv-empty hub-empty"><strong>Chưa có hoạt động nào để thống kê.</strong><span>Làm một mô phỏng hoặc một bài ngắn 10 phút, số liệu sẽ xuất hiện ở đây.</span><a class="hub-btn" href="#/workspace">Chọn một mô phỏng</a></div>`}
      ${goalsHtml()}
      <section class="hub-section" aria-labelledby="vp-hist-h" id="lich-su"><h2 id="vp-hist-h">Lịch sử hoạt động</h2>
        ${types.length > 1 ? `<div class="vv-seg vp-cats" role="group" aria-label="Lọc hoạt động"><button type="button" data-vp-type="" aria-pressed="${!ui.type}">Tất cả</button>${types.map(t => `<button type="button" data-vp-type="${t}" aria-pressed="${ui.type === t}">${TYPES[t] ?? t}</button>`).join("")}</div>` : ""}
        ${hist.length ? `<ol class="vp-hist">${hist.slice(0, ui.shown).map(e => `<li><time datetime="${new Date(e.at).toISOString()}">${fmt(e.at)}</time><span class="hub-pill">${TYPES[e.type] ?? e.type}</span>${e.href ? `<a href="${esc(e.href)}">${esc(e.label)}</a>` : `<span>${esc(e.label)}</span>`}</li>`).join("")}</ol>${hist.length > ui.shown ? '<button type="button" class="vv-btn vv-btn-ghost" data-vp="more">Xem thêm</button>' : ""}`
          : '<p class="ap-hint">Chưa có hoạt động nào.</p>'}
      </section>`;
  }

  // ---------- Sự kiện (dùng chung cho #/thong-ke, tab Hôm nay và trang chủ) ----------
  const repaint = () => { if (location.hash.startsWith("#/thong-ke")) render(); if (location.hash.startsWith("#/luyen-tap")) if (typeof practice !== "undefined") practice.render(); paintHome(); };
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-vp],[data-vp-cat],[data-vp-type],[data-vp-del]");
    if (!t) return;
    const a = t.dataset.vp;
    if (a === "goal-open") { ui.goalOpen = !ui.goalOpen; repaint(); document.querySelector('[data-vp-form="goal"] input')?.focus(); }
    if (a === "goal-close") { ui.goalOpen = false; repaint(); }
    if (a === "rm-edit") { ui.rmOpen = true; repaint(); }
    if (a === "rm-close") { ui.rmOpen = false; repaint(); }
    if (a === "more") { ui.shown += 20; repaint(); }
    if (t.dataset.vpCat !== undefined) { ui.cat = t.dataset.vpCat; repaint(); document.querySelector(`[data-vp-cat="${ui.cat}"]`)?.focus(); }
    if (t.dataset.vpType !== undefined) { ui.type = t.dataset.vpType; ui.shown = 20; repaint(); document.querySelector(`[data-vp-type="${ui.type}"]`)?.focus(); }
    if (t.dataset.vpDel) { put(GOALS, { items: goals().filter(g => g.id !== t.dataset.vpDel) }); repaint(); }
  });
  document.addEventListener("change", e => {
    const t = e.target.closest("[data-vp-done]");
    if (!t) return;
    const g = goals().find(x => x.id === t.dataset.vpDone);
    put(GOALS, { items: goals().map(x => x.id === g.id ? { ...x, done: t.checked, doneAt: t.checked ? Date.now() : null } : x) });
    if (t.checked) { log("goal", `Hoàn thành mục tiêu: ${g.text}`, "#/thong-ke#muc-tieu"); window.vvToast?.("Xong một mục tiêu. Tốt lắm!", "success"); }
    repaint();
  });
  document.addEventListener("submit", e => {
    const f = e.target.closest("[data-vp-form]");
    if (!f) return;
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    if (f.dataset.vpForm === "goal") {
      const text = String(d.text).trim();
      if (!text) return;
      put(GOALS, { items: [...goals(), { id: id(), text: text.slice(0, 140), cat: CATS[d.cat] ? d.cat : "khac", due: d.due || "", done: false, at: Date.now() }].slice(-60) });
      ui.goalOpen = false; window.vvToast?.("Đã thêm mục tiêu.", "success");
    }
    if (f.dataset.vpForm === "roadmap") { put(ROADMAP, { role: d.role, month: d.month, at: Date.now() }); ui.rmOpen = false; window.vvToast?.("Đã lập lộ trình.", "success"); }
    repaint();
  });

  // Phase 7: thông báo mục tiêu sắp tới hạn / quá hạn và nhắc giữ chuỗi ngày (mỗi loại tối đa một lần mỗi ngày, id cố định nên không lặp).
  function notifyScan() {
    const n = window.vv?.notifs;
    if (!n) return;
    const today = dayKey(Date.now()), added = [];
    for (const g of goals().filter(x => !x.done && x.due)) {
      const d = dueIn(g);
      if (d === 1 || d === 0) added.push(n.add({ id: `goal-due-${g.id}-${g.due}`, cat: "goal", at: Date.now(), title: d ? "Mục tiêu tới hạn ngày mai" : "Mục tiêu tới hạn hôm nay", body: g.text, url: "/#/thong-ke" }));
      else if (d < 0 && d >= -3) added.push(n.add({ id: `goal-late-${g.id}-${g.due}`, cat: "goal", at: Date.now(), title: "Mục tiêu đã quá hạn", body: `${g.text}. Dời hạn hoặc đánh dấu xong để danh sách gọn hơn.`, url: "/#/thong-ke" }));
    }
    const s = streak();
    if (s.cur >= 2 && !s.today && new Date().getHours() >= 17) added.push(n.add({ id: `streak-${today}`, cat: "goal", at: Date.now(), title: `Giữ chuỗi ${s.cur} ngày`, body: "Hôm nay bạn chưa luyện. Một bài ngắn 5 phút là đủ để giữ chuỗi.", url: "/#/luyen-tap?tab=ngan" }));
    if (added.some(Boolean)) window.vv?.refreshBell?.();
  }
  setTimeout(() => { try { notifyScan(); } catch { /* không chặn trang */ } }, 1500);

  return { events, streak, weekHtml, goals, nextGoal, dueIn, roadmapHtml, paintHome, render, log, notifyScan };
})();
window.vvProgress = vvProgress;
