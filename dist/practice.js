// Trang Luyện tập (#/luyen-tap), các mục 4, 5, 6, 7, 8, 14, 17, 20, 22 trong tab "tính năng" của sheet nghiên cứu (11/12):
// · homnay   Hôm nay nên làm gì + kế hoạch tuần (quy tắc rõ ràng, không dùng AI)
// · ngan     Bài luyện 5–10 phút, có đề tương đương để thử lại
// · giaotiep Nhập vai trao đổi công việc với AI, xem lại và nhận xét
// · phongvan Phỏng vấn theo JD và dự án, hỏi đào sâu theo câu trả lời
// · chuyen   Câu chuyện phỏng vấn theo STAR
// · nhatky   Nhật ký chọn nghề
// Nạp SAU practice-data.js, TRƯỚC app.js. Dữ liệu ở "vaoviec-user-practice" (đồng bộ theo tài khoản). Link mở thẳng: #/luyen-tap?tab=ngan&bai=kpi
const practice = (() => {
  const KEY = "vaoviec-user-practice";
  const TABS = [["homnay", "Hôm nay"], ["ngan", "Bài ngắn"], ["giaotiep", "Giao tiếp"], ["phongvan", "Phỏng vấn"], ["case", "Case & nhóm"], ["chuyen", "Câu chuyện"], ["nhatky", "Nhật ký nghề"]];
  const MAXT = { scene: 6, interview: 6, case: 8, group: 8 };
  const EMPTY = { tab: "homnay", goal: "", hours: 3, plan: null, drills: [], chats: [], live: null, stories: [], journal: [], handoff: {}, notesDone: [] };
  const data = () => ({ ...EMPTY, ...(readJSON(KEY) ?? {}) });
  const put = patch => { try { localStorage.setItem(KEY, JSON.stringify({ ...data(), ...patch, updatedAt: Date.now() })); } catch { window.vvToast?.("Trình duyệt không cho lưu thêm dữ liệu.", "error"); } };
  const ui = { drill: null, variant: 0, answer: "", busy: "", error: "", story: null, journal: null, open: null, draft: "" };
  const el = () => document.querySelector("#practice");
  const id = () => "p" + Date.now() + Math.random().toString(36).slice(2, 6);
  const day = ts => new Date(ts).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
  const best = x => [...x.info.past, ...x.info.versions].filter(v => v.score && v.sub).sort((a, b) => b.score.pass - a.score.pass || b.at - a.at)[0];
  const drillBy = k => PRACTICE.drills.find(d => d.id === k);
  const link = (tab, extra = "") => `#/luyen-tap?tab=${tab}${extra}`;
  const goalRole = d => roles.find(r => r.role_slug === d.goal);

  async function api(step, body) {
    const res = await fetch("/api/career", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ step, ...body }) }).catch(() => { throw new Error("Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại."); });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(out.error || "Không kết nối được. Thử lại sau ít phút.");
    return out;
  }
  const errorBox = () => ui.error ? `<p class="ap-error" role="alert">${escape(ui.error)}</p>` : "";
  const AI_NOTE = '<p class="ap-hint">Câu trả lời được gửi tới dịch vụ AI (Google Gemini) để phản hồi. Đừng ghi thông tin riêng của bạn hay người khác. Nội dung chỉ lưu trong tài khoản của bạn.</p>';

  // ---------- Hôm nay nên làm gì ----------
  // Danh sách việc theo thứ tự ưu tiên. Mỗi việc nói rõ vì sao xuất hiện và dẫn thẳng tới chỗ làm.
  const dayLeft = s => { if (!s) return null; const t = new Date(s.length > 10 ? s : s + "T00:00"), n = new Date(); return Math.round((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };
  const soon = n => n === 0 ? "hôm nay" : n === 1 ? "ngày mai" : `còn ${n} ngày`;
  function actions(d = data()) {
    const out = [], items = playableMissions(), apply = readJSON("vaoviec-user-apply") ?? {}, goal = goalRole(d);
    const add = (key, title, why, mins, output, url) => { if (!out.some(a => a.key === key)) out.push({ key, title, why, mins, output, url }); };
    for (const a of apply.apps ?? []) {
      if (["Nhận offer", "Không đạt"].includes(a.status)) continue;
      const iv = dayLeft(a.interview), dl = dayLeft(a.deadline);
      if (iv != null && iv >= 0 && iv <= 7) add("iv" + a.id, `Luyện phỏng vấn ${a.role} (${a.company})`, `Lịch phỏng vấn ${soon(iv)}.`, 20, "Một buổi phỏng vấn thử có nhận xét", link("phongvan", `&don=${a.id}`));
      if (["Quan tâm", "Đang chuẩn bị"].includes(a.status) && dl != null && dl >= 0 && dl <= 7) add("app" + a.id, `Chuẩn bị hồ sơ ${a.role} (${a.company})`, `Hạn nộp ${soon(dl)}.`, 30, "CV theo vị trí, sẵn sàng nộp", "#/ung-tuyen?tab=don");
    }
    for (const x of items.filter(x => x.info.status === "progress").sort((a, b) => b.info.updatedAt - a.info.updatedAt).slice(0, 1))
      add("run" + x.id, `Làm tiếp mô phỏng ${x.role.role_name}`, `Bạn đang dở${x.info.progress?.label ? ` ở bước “${x.info.progress.label}”` : ""}.`, 15, "Bài nộp có nhận xét", workspacePath(x.mission, x.role));
    if (!goal) add("goal", "Chọn nghề mục tiêu", "Có mục tiêu thì gợi ý mới sát với bạn.", 2, "Mục tiêu và số giờ mỗi tuần", link("homnay", "&sua=1"));
    for (const x of items) {
      const miss = x.info.latest?.criteria.filter(c => !c.ok) ?? [];
      if (!miss.length) continue;
      const skill = SKILL_MAP[x.id]?.[miss[0].id], dr = drillBy(PRACTICE.skillDrill[skill]);
      if (dr && !d.drills.some(r => r.id === dr.id && r.at > x.info.lastSubmittedAt && good(r))) add("dr" + dr.id, `Luyện nhanh: ${dr.name.toLowerCase()}`, `Tiêu chí “${miss[0].title}” trong bài ${x.role.role_name} chưa đạt.`, dr.mins, "Một câu trả lời được nhận xét", link("ngan", `&bai=${dr.id}`));
      add("fix" + x.id, `Sửa bài ${x.role.role_name} và nộp lại`, `Còn ${miss.length} tiêu chí cần bổ sung.`, 15, "Phiên bản mới, thấy được phần đã cải thiện", workspacePath(x.mission, x.role) + "#result");
    }
    if (goal) {
      const x = items.find(i => i.role.role_slug === goal.role_slug);
      if (x && !x.info.everSubmitted && x.info.status === "new") add("goalrun", `Làm mô phỏng ${goal.role_name}`, "Đây là nghề mục tiêu của bạn và bạn chưa thử.", 20, "Bài nộp đầu tiên cho nghề mục tiêu", workspacePath(x.mission, x.role));
      if (!x) for (const y of items.filter(i => goal.related_role_ids.includes(i.role.role_id) && !i.info.everSubmitted && i.info.status === "new").slice(0, 1)) add("near" + y.id, `Làm mô phỏng ${y.role.role_name}`, `${goal.role_name} chưa có mô phỏng. Đây là nghề liên quan gần nhất.`, 20, "Bài nộp có nhận xét", workspacePath(y.mission, y.role));
    }
    for (const m of apply.match?.missions ?? []) {
      const x = items.find(i => i.id === m.id);
      if (x && !x.info.everSubmitted && x.info.status === "new") add("jd" + m.id, `Làm mô phỏng ${x.role.role_name}`, `JD ${apply.match.role || "bạn đã đối chiếu"} cần phần này: ${m.why}`, 20, "Minh chứng cho yêu cầu trong JD", workspacePath(x.mission, x.role));
    }
    const proofs = (typeof readAccount === "function" ? readAccount() : null)?.proofs ?? {};
    const ready = items.filter(x => proofCandidate(x) && !proofs[x.mission.storageKey]);
    if (ready.length) add("proof", `Tạo link minh chứng bài ${ready[0].role.role_name}`, "Bài đã đạt từ 2 tiêu chí, dùng được trong CV.", 3, "Link gửi kèm CV", "#/ho-so");
    for (const x of items.filter(x => x.info.everSubmitted)) {
      const f = readJSON(x.mission.storageKey + "-interest") ?? {};
      if (!f.level) { add("fit" + x.id, `Nhìn lại bài ${x.role.role_name}`, "Bạn chưa ghi cảm nhận, nên chưa biết phần việc nào hợp với mình.", 2, "Nhóm việc bạn thích", workspacePath(x.mission, x.role) + "#result"); break; }
    }
    const hard = items.map(x => readJSON(x.mission.storageKey + "-interest")?.hard).find(Boolean), hd = drillBy(PRACTICE.taskDrill[hard]);
    if (hd && !d.drills.some(r => r.id === hd.id)) add("dr" + hd.id, `Luyện nhanh: ${hd.name.toLowerCase()}`, "Bạn từng chọn đây là phần khó nhất.", hd.mins, "Một câu trả lời được nhận xét", link("ngan", `&bai=${hd.id}`));
    // Việc nền để lấp kế hoạch tuần khi chưa có gì gấp.
    const sc = PRACTICE.scenes.find(s => !d.chats.some(c => c.ref === s.id));
    if (sc) add("sc" + sc.id, `Tập trao đổi: ${sc.name.toLowerCase()}`, "Bạn chưa thử tình huống này.", 10, "Bản ghi trao đổi có nhận xét", link("giaotiep"));
    if (d.stories.length < 3 && items.some(x => x.info.everSubmitted)) add("story", "Viết một câu chuyện phỏng vấn", `Bạn có ${d.stories.length}/3 câu chuyện nên chuẩn bị sẵn.`, 15, "Câu chuyện theo STAR", link("chuyen"));
    for (const x of suggestions(items).slice(0, 2)) add("try" + x.id, `Thử mô phỏng ${x.role.role_name}`, x.reason + ".", 20, "Bài nộp có nhận xét", workspacePath(x.mission, x.role));
    const nd = PRACTICE.drills.find(r => !d.drills.some(y => y.id === r.id));
    if (nd) add("dr" + nd.id, `Luyện nhanh: ${nd.name.toLowerCase()}`, "Bạn chưa thử bài này.", nd.mins, "Một câu trả lời được nhận xét", link("ngan", `&bai=${nd.id}`));
    return out;
  }
  const good = r => r.review?.checks.filter(c => c.level === "Đạt").length >= 2;
  // Xếp việc vào tuần cho vừa số giờ đã chọn. Giữ lại việc người dùng tự thêm và chưa xong.
  function makePlan(d) {
    let left = d.hours * 60;
    const own = (d.plan?.items ?? []).filter(i => i.own && !i.done), items = own.map(i => (left -= i.mins, i));
    for (const a of actions(d)) if (a.key !== "goal" && a.mins <= left) { items.push({ id: id(), ...a, done: false }); left -= a.mins; }
    return { at: Date.now(), items };
  }
  const goalForm = d => `<form class="ap-form" data-pr-form="goal"><h2>Mục tiêu của bạn</h2>
      <div class="ap-grid"><label>Nghề mục tiêu<select name="goal" required><option value="">Chọn một nghề</option>${[...industries].map(([k, n]) => `<optgroup label="${escape(n)}">${roles.filter(r => r.industry_id === k).map(r => `<option value="${escape(r.role_slug)}"${r.role_slug === d.goal ? " selected" : ""}>${escape(r.role_name)}${isPlayable(r) ? " (có mô phỏng)" : ""}</option>`).join("")}</optgroup>`).join("")}</select></label>
      <label>Thời gian mỗi tuần<select name="hours">${[1, 2, 3, 5, 8].map(h => `<option value="${h}"${h === +d.hours ? " selected" : ""}>${h} giờ</option>`).join("")}</select></label></div>
      <div class="ap-actions"><button class="hub-btn">Lưu và lập kế hoạch</button>${d.goal ? '<button type="button" class="vv-btn vv-btn-ghost" data-pr="goal-cancel">Huỷ</button>' : ""}</div></form>`;
  function todayView(d) {
    const goal = goalRole(d), list = actions(d).filter(a => a.key !== "goal").slice(0, 3), p = d.plan, apply = readJSON("vaoviec-user-apply") ?? {};
    const next = (apply.apps ?? []).filter(a => !["Nhận offer", "Không đạt"].includes(a.status)).flatMap(a => [[a.interview, "Phỏng vấn"], [a.deadline, "Hạn"]].filter(([t]) => t && dayLeft(t) >= 0).map(([t, k]) => ({ t, k, a }))).sort((x, y) => x.t.localeCompare(y.t))[0];
    const ready = playableMissions().filter(proofCandidate);
    const done = p?.items.filter(i => i.done).length ?? 0, mins = p?.items.reduce((n, i) => n + i.mins, 0) ?? 0;
    return `${window.vvProgress?.roadmapHtml() ?? ""}${!goal || ui.open === "goal" ? goalForm(d) : `<div class="pr-goal"><p>Nghề mục tiêu: <a href="${escape(rolePath(goal))}"><strong>${escape(goal.role_name)}</strong></a> · ${d.hours} giờ mỗi tuần</p><button type="button" class="hub-link" data-pr="goal-edit">Đổi</button></div>`}
      <section class="pr-block"><h2>Ba việc nên làm tiếp</h2>
        <ol class="pr-next">${list.map(a => `<li><div><strong>${escape(a.title)}</strong><p>${escape(a.why)}</p></div><a class="hub-btn" href="${escape(a.url)}">Làm ngay<small>${a.mins} phút</small></a></li>`).join("")}</ol></section>
      <div class="pr-facts"><div><h3>Mốc gần nhất</h3>${next ? `<p><strong>${next.k} ${escape(next.a.role)}</strong>, ${escape(next.a.company)}: ${soon(dayLeft(next.t))}</p>` : '<p>Chưa có mốc nào. Lưu đơn ứng tuyển để được nhắc.</p>'}<a class="hub-link" href="#/ung-tuyen?tab=don">Theo dõi đơn</a></div>
        <div><h3>Bài có thể đưa vào hồ sơ</h3>${ready.length ? `<p>${ready.map(x => escape(x.role.role_name)).join(", ")}</p>` : "<p>Chưa có. Cần một bài đạt từ 2/4 tiêu chí.</p>"}<a class="hub-link" href="#/ho-so">Mở Hồ sơ</a></div></div>
      ${goal ? `<section class="ap-form pr-plan"><div class="ap-testbar"><h2>Kế hoạch tuần</h2><button type="button" class="vv-btn vv-btn-ghost" data-pr="plan-new">${p ? "Lập lại theo kết quả mới" : "Lập kế hoạch"}</button></div>
        ${p ? `<p class="ap-hint">Lập ngày ${day(p.at)} · xong ${done}/${p.items.length} việc · tổng ${mins} phút trên ${d.hours * 60} phút bạn dành ra.${Date.now() - p.at > 7 * 864e5 ? " Kế hoạch đã quá một tuần, nên lập lại." : ""}</p>
        <ul class="pr-list">${p.items.map(i => `<li class="${i.done ? "done" : ""}"><label class="ap-check"><input type="checkbox" data-pr-done="${i.id}"${i.done ? " checked" : ""}><span><strong>${escape(i.title)}</strong>${i.why ? `<small>${escape(i.why)}</small>` : ""}${i.output ? `<small>Kết quả cần có: ${escape(i.output)}</small>` : ""}</span></label><span class="pr-mins"><input type="number" min="1" max="600" value="${i.mins}" data-pr-mins="${i.id}" aria-label="Số phút cho ${escape(i.title)}"> phút</span>${i.url ? `<a class="hub-link" href="${escape(i.url)}">Mở</a>` : ""}<button type="button" class="hub-link" data-pr="plan-del" data-id="${i.id}" aria-label="Bỏ ${escape(i.title)}">Bỏ</button></li>`).join("")}</ul>
        <form class="pr-add" data-pr-form="own"><label class="vv-sr" for="pr-own">Việc tự thêm</label><input id="pr-own" name="title" required maxlength="120" placeholder="Tự thêm một việc, ví dụ: hỏi anh khoá trên về thực tập"><button class="vv-btn vv-btn-ghost">Thêm</button></form>` : "<p>Kế hoạch lấy từ kết quả bài làm, JD bạn đã đối chiếu và thời gian bạn có. Bạn sửa được từng việc.</p>"}</section>` : ""}`;
  }

  // ---------- Bài ngắn ----------
  const tone = { "Đạt": "ok", "Gần đạt": "warn", "Chưa đạt": "err", "Tốt": "ok", "Tạm được": "warn", "Cần luyện": "err" };
  const tableHtml = t => `<div class="pr-scroll"><table class="pr-table"><thead><tr>${t[0].map(c => `<th scope="col">${escape(c)}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${escape(c)}</td>` : `<th scope="row">${escape(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  function drillView(d) {
    const dr = drillBy(ui.drill);
    if (!dr) return `<section class="pr-block"><h2>Luyện một việc trong 5–10 phút</h2><p>Đọc gợi ý ngắn, làm một đề nhỏ, nhận xét theo ba điểm rồi thử lại với đề tương đương.</p>
      <ul class="pr-rows">${PRACTICE.drills.map(x => { const runs = d.drills.filter(r => r.id === x.id), last = runs.at(-1); return `<li><div><h3>${escape(x.name)}</h3><p>${last ? `Làm ${runs.length} lần. Lần gần nhất ${day(last.at)}: ${last.review.checks.filter(c => c.level === "Đạt").length}/3 điểm đạt.` : "Chưa làm."}</p></div><span>${x.mins} phút</span><button type="button" class="${last ? "vv-btn vv-btn-ghost" : "hub-btn"}" data-pr="drill" data-id="${x.id}">${last ? "Làm lại" : "Bắt đầu"}</button></li>`; }).join("")}</ul></section>`;
    const v = dr.v[ui.variant], last = d.drills.filter(r => r.id === dr.id && r.variant === ui.variant).at(-1), shown = ui.open === "result" ? last : null;
    const prev = d.drills.filter(r => r.id === dr.id).at(-2);
    return `<form class="ap-form" data-pr-form="drill"><button type="button" class="hub-link" data-pr="drill-back">Tất cả bài ngắn</button>
      <h2>${escape(dr.name)}</h2>
      <details class="pr-guide"${d.drills.some(r => r.id === dr.id) ? "" : " open"}><summary>Đọc trước khi làm</summary><ul>${dr.guide.map(g => `<li>${escape(g)}</li>`).join("")}</ul></details>
      <h3>Đề ${ui.variant ? "B" : "A"}</h3><p>${escape(v.scene)}</p>${v.table ? tableHtml(v.table) : ""}
      <label for="pr-answer">${escape(v.ask)}</label><textarea id="pr-answer" data-pr-answer rows="8" maxlength="2500" ${ui.busy ? "disabled" : ""}>${escape(ui.answer)}</textarea>
      <p class="ap-hint">Sẽ được nhận xét về: ${dr.checks.map(c => c.toLowerCase()).map(escape).join("; ")}.</p>${AI_NOTE}${errorBox()}
      <div class="ap-actions"><button class="hub-btn" ${ui.busy ? "disabled" : ""}>${ui.busy ? "Đang nhận xét…" : shown ? "Nhận xét lại" : "Gửi"}</button></div></form>
      ${shown ? `<section class="ap-result" id="pr-result"><h2>Nhận xét</h2>
        <ul class="ap-req">${shown.review.checks.map((c, i) => `<li><div><strong>${escape(dr.checks[i])}</strong><p>${escape(c.comment)}</p></div><span class="ap-tag ${tone[c.level]}">${escape(c.level)}</span></li>`).join("")}</ul>
        <h3>Sửa trước</h3><p>${escape(shown.review.fix)}</p>${shown.review.rewrite ? `<h3>Thử viết lại một câu</h3><blockquote class="pr-quote">${escape(shown.review.rewrite)}</blockquote>` : ""}
        ${prev ? `<p class="ap-hint">Lần trước đạt ${prev.review.checks.filter(c => c.level === "Đạt").length}/3 điểm, lần này ${shown.review.checks.filter(c => c.level === "Đạt").length}/3.</p>` : ""}
        <div class="ap-actions"><button type="button" class="hub-btn" data-pr="drill-swap">Thử đề tương đương</button><a class="vv-btn vv-btn-ghost" href="${link("homnay")}">Về Hôm nay</a></div></section>` : ""}`;
  }
  const openDrill = (k, variant = 0) => Object.assign(ui, { drill: k, variant, answer: "", error: "", open: null });
  async function sendDrill() {
    const { drill, variant, answer } = ui;
    if (ui.busy) return;
    ui.busy = "drill"; ui.error = ""; render();
    try {
      const review = await api("drill", { id: drill, variant, answer });
      put({ drills: [...data().drills, { id: drill, variant, at: Date.now(), answer, review }].slice(-24) });
      const p = data().plan;
      if (p && good({ review })) put({ plan: { ...p, items: p.items.map(i => i.key === "dr" + drill ? { ...i, done: true } : i) } });
      if (ui.drill === drill && ui.variant === variant) ui.open = "result";
    } catch (e) { ui.error = e.message; }
    ui.busy = ""; redraw(ui.error ? ".ap-error" : "#pr-result");
  }

  // ---------- Trao đổi với AI: dùng chung cho Giao tiếp và Phỏng vấn ----------
  // live: { id, kind: scene | interview, ref, title, jd, mission, turns: [{ me, name, text }], done }
  const evidenceFor = mid => { const x = playableMissions().find(i => i.id === mid), v = x && best(x); return v ? [{ mission: mid, pass: v.score.pass, eligible: v.score.pass >= 2, skills: v.score.criteria.filter(c => c.ok).map(c => SKILL_MAP[mid]?.[c.id]).filter(Boolean), excerpt: hubX.sections(v.sub).map(([n, t]) => `${n}: ${t}`).join(" · ").replace(/\s+/g, " ").slice(0, 900) }] : []; };
  const chatBody = c => ({ kind: c.kind, id: c.ref, jd: c.jd ?? "", evidence: c.mission ? evidenceFor(c.mission) : [], turns: c.turns });
  const bubbles = turns => turns.map(t => `<li class="${t.me ? "me" : ""}"><small>${t.me ? "Bạn" : escape(t.name)}</small><p>${escape(t.text)}</p></li>`).join("");
  function liveView(c) {
    const s = c.kind === "scene" && PRACTICE.scenes.find(x => x.id === c.ref), k = (c.kind === "case" || c.kind === "group") && PRACTICE.cases.find(x => x.id === c.ref), mine = c.turns.filter(t => t.me).length;
    return `<section class="ap-form pr-chat"><div class="ap-testbar"><h2>${escape(c.title)}</h2><button type="button" class="hub-link" data-pr="chat-quit">Bỏ buổi này</button></div>
      ${s ? `<p>${escape(s.brief)}</p><p><strong>Mục tiêu:</strong> ${escape(s.goal)}.</p>` : k ? `<p>${escape(k.brief)}</p><p class="ap-hint">${c.kind === "group" ? "Bạn thảo luận cùng Khoa và Ngân (AI). Nhóm cần thống nhất một đề xuất. Sau buổi, người đánh giá nhận xét phần của bạn." : "Hỏi để làm rõ đề và lấy số liệu, trình bày cách chia vấn đề, tính toán rồi đưa đề xuất."} Tối đa ${MAXT[c.kind]} lượt.</p>` : `<p>Trả lời như đang ngồi trước người phỏng vấn. Tối đa 6 câu hỏi, câu sau dựa trên câu bạn vừa trả lời.</p>`}
      <ol class="pr-log" aria-live="polite">${bubbles(c.turns)}${ui.busy === "chat" ? '<li><small>Đang trả lời…</small><p class="vv-skeleton"><i></i></p></li>' : ""}</ol>${errorBox()}
      ${c.done ? `<p class="ap-note">Cuộc trao đổi đã kết thúc.</p>` : c.turns.length ? `<form data-pr-form="chat"><label for="pr-say">Câu trả lời của bạn <small>(lượt ${mine + 1}/${MAXT[c.kind] ?? 6})</small></label><textarea id="pr-say" rows="3" maxlength="1500" data-pr-say ${ui.busy ? "disabled" : ""}>${escape(ui.draft)}</textarea><div class="ap-actions"><button class="hub-btn" ${ui.busy ? "disabled" : ""}>Gửi</button></div></form>` : ui.busy ? "" : '<button type="button" class="hub-btn" data-pr="chat-retry">Thử lại</button>'}
      ${mine >= 2 ? `<div class="ap-actions"><button type="button" class="${c.done ? "hub-btn" : "vv-btn vv-btn-ghost"}" data-pr="chat-end" ${ui.busy ? "disabled" : ""}>${ui.busy === "review" ? "Đang nhận xét…" : "Kết thúc và xem nhận xét"}</button></div>` : ""}${AI_NOTE}</section>`;
  }
  const chatResult = c => `<section class="ap-form"><button type="button" class="hub-link" data-pr="chat-close">Quay lại</button><h2>${escape(c.title)}</h2><p class="ap-hint">${escape(fullDate(c.at))}</p><p>${escape(c.review.summary)}</p>
      <ul class="ap-req">${c.review.items.map(i => `<li><div><strong>${escape(i.title)}</strong>${i.quote ? `<blockquote class="pr-quote">${escape(i.quote)}</blockquote>` : ""}<p>${escape(i.comment)}</p>${i.better ? `<p><strong>Có thể nói:</strong> ${escape(i.better)}</p>` : ""}</div><span class="ap-tag ${tone[i.level]}">${escape(i.level)}</span></li>`).join("")}</ul>
      <h3>Lần sau nên tập</h3><p>${escape(c.review.next)}</p>${(c.kind === "case" || c.kind === "group") && PRACTICE.cases.find(x => x.id === c.ref) ? `<details class="pr-guide"><summary>Xem hướng giải mẫu</summary><p>${escape(PRACTICE.cases.find(x => x.id === c.ref).sample)}</p></details>` : ""}
      <details class="pr-guide"><summary>Xem lại toàn bộ trao đổi</summary><ol class="pr-log">${bubbles(c.turns)}</ol></details>
      <div class="ap-actions"><button type="button" class="hub-btn" data-pr="chat-again" data-id="${c.id}">Trả lời lại từ đầu</button><button type="button" class="vv-btn vv-btn-ghost" data-pr="chat-copy" data-id="${c.id}">Sao chép bản ghi</button><button type="button" class="hub-link" data-pr="chat-del" data-id="${c.id}">Xoá buổi này</button></div></section>`;
  function history(d, kind) {
    const list = d.chats.filter(c => c.kind === kind).slice().reverse();
    return list.length ? `<section class="pr-block"><h2>Các buổi đã luyện</h2><ul class="pr-rows">${list.map(c => `<li><div><h3>${escape(c.title)}</h3><p>${day(c.at)} · ${c.review.items.filter(i => i.level === "Tốt").length}/${c.review.items.length} mục Tốt</p></div><button type="button" class="vv-btn vv-btn-ghost" data-pr="chat-open" data-id="${c.id}">Xem lại</button></li>`).join("")}</ul></section>` : "";
  }
  function chatTab(d, kind) {
    const past = d.chats.find(c => c.id === ui.open && c.kind === kind);
    if (past) return chatResult(past);
    if (d.live?.kind === kind) return liveView(d.live);
    if (kind === "scene") return `<section class="pr-block"><h2>Tập trao đổi như ở chỗ làm</h2><p>AI đóng vai quản lý, khách hàng, đồng nghiệp. Bạn có tối đa 6 lượt để đạt mục tiêu, rồi xem nhận xét kèm câu bạn đã nói.</p>
      <ul class="pr-rows">${PRACTICE.scenes.map(s => `<li><div><h3>${escape(s.name)}</h3><p>${escape(s.who)}. Mục tiêu: ${escape(s.goal[0].toLowerCase() + s.goal.slice(1))}.</p></div><button type="button" class="${d.chats.some(c => c.ref === s.id) ? "vv-btn vv-btn-ghost" : "hub-btn"}" data-pr="scene" data-id="${s.id}">${d.chats.some(c => c.ref === s.id) ? "Tập lại" : "Bắt đầu"}</button></li>`).join("")}</ul></section>${history(d, kind)}`;
    const draft = (() => { try { return JSON.parse(sessionStorage.getItem("vaoviec-apply-draft")) ?? {}; } catch { return {}; } })();
    const done = playableMissions().filter(best);
    return `<form class="ap-form" data-pr-form="interview"><h2>Phỏng vấn theo JD và bài bạn đã làm</h2><p>Người phỏng vấn hỏi về chuyên môn, tình huống và quyết định trong dự án, đào sâu theo câu trả lời của bạn.</p>
      <label>Vị trí hoặc JD<textarea name="jd" rows="5" required minlength="3" maxlength="6000" placeholder="Ví dụ: Thực tập sinh Phân tích dữ liệu, hoặc dán cả JD">${escape(ui.jd ?? (draft.jd || draft.target || goalRole(d)?.role_name || ""))}</textarea></label>
      <label>Dự án muốn trình bày<select name="mission"><option value="">Không dùng dự án</option>${done.map((x, i) => `<option value="${x.id}"${i ? "" : " selected"}>${escape(x.role.role_name)} · ${best(x).score.pass}/${best(x).score.total} tiêu chí Đạt</option>`).join("")}</select></label>
      ${done.length ? "" : '<p class="ap-hint">Bạn chưa có bài nào được chấm. Vẫn phỏng vấn được theo JD.</p>'}${errorBox()}<div class="ap-actions"><button class="hub-btn">Bắt đầu phỏng vấn</button></div></form>${history(d, kind)}`;
  }
  function caseTab(d) {
    const past = d.chats.find(c => c.id === ui.open && (c.kind === "case" || c.kind === "group"));
    if (past) return chatResult(past);
    if (d.live?.kind === "case" || d.live?.kind === "group") return liveView(d.live);
    return `<section class="pr-block"><h2>Case phỏng vấn và thảo luận nhóm</h2><p>Hai vòng hay gặp khi tuyển Management Trainee và vị trí phân tích. <strong>Case 1-1</strong>: AI là người phỏng vấn, chỉ đưa số liệu khi bạn hỏi đúng. <strong>Thảo luận nhóm</strong>: AI đóng hai ứng viên khác, sau đó người đánh giá nhận xét cách bạn đóng góp và dẫn dắt.</p>
      <div class="ap-actions"><button type="button" class="hub-btn" data-pr="case-random">Bốc ngẫu nhiên một case</button><a class="vv-btn vv-btn-ghost" href="#/luyen-tap/aptitude">Test năng lực</a><a class="vv-btn vv-btn-ghost" href="#/luyen-tap/cau-hoi">Câu hỏi phỏng vấn</a></div>
      <ul class="pr-rows">${PRACTICE.cases.map(k => `<li><div><h3>${escape(k.name)}</h3><p><span class="hub-pill">${escape(k.type)}</span> ${escape(k.brief)}</p></div><div class="pr-case-acts"><button type="button" class="hub-btn" data-pr="case" data-id="${k.id}">Case 1-1</button><button type="button" class="vv-btn vv-btn-ghost" data-pr="group" data-id="${k.id}">Thảo luận nhóm</button></div></li>`).join("")}</ul></section>
      ${history(d, "case")}${history(d, "group").replace("Các buổi đã luyện", "Các buổi thảo luận nhóm")}`;
  }
  function startCase(k, kind) {
    const c = PRACTICE.cases.find(x => x.id === k);
    if (!c) return;
    ui.open = null; ui.draft = ""; ui.error = "";
    put({ live: { id: id(), kind, ref: k, title: `${kind === "group" ? "Thảo luận nhóm" : "Case 1-1"}: ${c.name}`, turns: [], done: false } });
    scrollTo({ top: 0 }); aiTurn();
  }
  const opener = s => s.open.split("||").map(t => { const m = t.trim().match(/^([^:]{2,12}): (.+)$/s); return m && s.id === "nhom" ? { name: m[1], text: m[2] } : { name: s.who.split(" · ")[0], text: t.trim() }; });
  function startScene(k) {
    const s = PRACTICE.scenes.find(x => x.id === k);
    ui.open = null; ui.draft = ""; ui.error = "";
    put({ live: { id: id(), kind: "scene", ref: k, title: s.name, turns: opener(s), done: false } });
    render(); scrollTo({ top: 0 }); el().querySelector("#pr-say")?.focus({ preventScroll: true });
  }
  async function aiTurn() {
    const c = data().live;
    if (!c || ui.busy) return;
    ui.busy = "chat"; ui.error = ""; render();
    try {
      const out = await api("chat", chatBody(c)), now = data().live;
      if (now?.id === c.id) put({ live: { ...now, turns: [...now.turns, ...out.lines], done: out.done } });
    } catch (e) {
      ui.error = e.message;
      // Trả câu vừa gõ về ô nhập để gửi lại.
      const now = data().live;
      if (now?.id === c.id && now.turns.at(-1)?.me) { ui.draft = now.turns.at(-1).text; put({ live: { ...now, turns: now.turns.slice(0, -1) } }); }
    }
    ui.busy = ""; render(); el().querySelector("#pr-say")?.focus();
  }
  async function endChat() {
    const c = data().live;
    if (!c || ui.busy) return;
    ui.busy = "review"; ui.error = ""; render();
    try {
      const review = await api("chat_review", chatBody(c));
      if (data().live?.id === c.id) { put({ live: null, chats: [...data().chats, { ...c, at: Date.now(), review }].slice(-12) }); ui.open = c.id; }
    } catch (e) { ui.error = e.message; }
    ui.busy = ""; render(); if (!ui.error) scrollTo({ top: 0 });
  }

  // ---------- Câu chuyện phỏng vấn ----------
  const STAR = [["s", "Tình huống", "Bối cảnh ngắn gọn: ở đâu, vấn đề gì"], ["t", "Nhiệm vụ", "Bạn chịu trách nhiệm phần nào"], ["a", "Hành động", "Bạn đã làm gì, vì sao chọn cách đó"], ["r", "Kết quả", "Kết quả và điều bạn học được"]];
  function storyForm(s) {
    const done = playableMissions().filter(best);
    return `<form class="ap-form" data-pr-form="story"><h2>${s.id ? "Sửa câu chuyện" : "Thêm câu chuyện"}</h2>
      ${done.length && !s.id ? `<label>Lấy ý từ bài mô phỏng<select data-pr-from><option value="">Tự viết từ dự án lớp, CLB, việc làm thêm…</option>${done.map(x => `<option value="${x.id}"${x.id === s.mission ? " selected" : ""}>${escape(x.role.role_name)}</option>`).join("")}</select></label>` : ""}
      <div class="ap-grid"><label>Tên câu chuyện<input name="title" required maxlength="100" value="${escape(s.title ?? "")}"></label><label>Dùng cho kiểu câu hỏi<select name="type">${PRACTICE.storyTypes.map(t => `<option${t === s.type ? " selected" : ""}>${t}</option>`).join("")}</select></label></div>
      ${STAR.map(([k, l, p]) => `<label>${l}<textarea name="${k}" rows="3" maxlength="900" placeholder="${p}">${escape(s[k] ?? "")}</textarea></label>`).join("")}
      <label>Bằng chứng<input name="proof" maxlength="300" placeholder="Link bài, ảnh, tên người xác nhận" value="${escape(s.proof ?? "")}"></label>
      ${s.mission ? '<p class="ap-hint">Câu chuyện lấy từ bài mô phỏng. Khi kể, nói rõ đây là dự án mô phỏng.</p>' : ""}
      <div class="ap-actions"><button class="hub-btn">Lưu</button><button type="button" class="vv-btn vv-btn-ghost" data-pr="story-cancel">Huỷ</button>${s.id ? `<button type="button" class="hub-link" data-pr="story-del" data-id="${s.id}">Xoá</button>` : ""}</div></form>`;
  }
  function fromMission(mid) {
    const x = playableMissions().find(i => i.id === mid), v = x && best(x);
    if (!v) return {};
    const p = v.sub.payload ?? {}, iv = readJSON(x.mission.storageKey)?.interview, clip = t => String(t ?? "").slice(0, 900), proof = (typeof readAccount === "function" ? readAccount() : null)?.proofs?.[x.mission.storageKey];
    return { mission: mid, title: `${x.role.role_name}: ${x.mission.caseName}`.slice(0, 100), type: "Ra quyết định", s: clip(`Dự án mô phỏng trên VAOVIEC., vai ${x.role.role_name} tại ${x.mission.company}. ${x.mission.description}`), t: clip(x.mission.deliverable),
      a: clip([(p.pillars ?? []).map(k => `${k.label}: ${k.evidence}`).join("\n"), p.recommendation ?? v.sub.recommendation].filter(Boolean).join("\n\n")), r: clip(`Bài được đánh giá ${v.score.pass}/${v.score.total} tiêu chí Đạt. Điều mình học được: `), proof: proof ? `${location.origin}/minh-chung?id=${proof}` : "", tell: clip(iv?.result?.star_answer) };
  }
  function storyView(d) {
    if (ui.story) return storyForm(ui.story);
    const count = t => d.stories.filter(s => s.type === t);
    return `<section class="pr-block"><div class="ap-testbar"><h2>Câu chuyện của bạn</h2><button type="button" class="hub-btn" data-pr="story-new">Thêm câu chuyện</button></div>
      <p>Chuẩn bị sẵn vài câu chuyện thật, kể được trong một phút. Lấy từ bài mô phỏng, dự án lớp, câu lạc bộ hoặc việc đã làm.</p>
      ${d.stories.length ? `<ul class="pr-rows">${d.stories.map(s => { const miss = STAR.filter(([k]) => (s[k] ?? "").trim().length < 15).map(([, l]) => l.toLowerCase()); return `<li><div><h3>${escape(s.title)}</h3><p>${escape(s.type)}${s.mission ? " · Dự án mô phỏng" : ""}${miss.length ? ` · Còn mỏng: ${miss.join(", ")}` : ""}</p></div><button type="button" class="hub-link" data-pr="story-copy" data-id="${s.id}">Sao chép</button><button type="button" class="vv-btn vv-btn-ghost" data-pr="story-edit" data-id="${s.id}">Mở</button></li>`; }).join("")}</ul>` : ""}</section>
      <section class="pr-block"><h2>Câu hỏi hay gặp</h2><ul class="pr-rows">${PRACTICE.questions.map(([q, t]) => { const m = count(t); return `<li><div><h3>${escape(q)}</h3><p>${m.length ? `Nên kể: ${m.map(s => `<button type="button" class="hub-link" data-pr="story-edit" data-id="${s.id}">${escape(s.title)}</button>`).join(" ")}` : `Chưa có câu chuyện kiểu “${t.toLowerCase()}”.`}</p></div>${m.length ? "" : `<button type="button" class="vv-btn vv-btn-ghost" data-pr="story-new" data-id="${escape(t)}">Viết</button>`}</li>`; }).join("")}</ul></section>`;
  }

  // ---------- Nhật ký chọn nghề ----------
  const FEEL = ["Ưu tiên theo đuổi", "Đang cân nhắc", "Tạm gác lại"];
  function journalView(d) {
    const groups = new Map();
    for (const j of d.journal) groups.set(j.role, [...(groups.get(j.role) ?? []), j]);
    const j = ui.journal ?? {}, opts = [...roles].sort((a, b) => isPlayable(b) - isPlayable(a) || a.role_name.localeCompare(b.role_name));
    const rows = [...groups].map(([slug, list]) => ({ role: roles.find(r => r.role_slug === slug), list: list.sort((a, b) => b.at - a.at) })).filter(r => r.role).sort((a, b) => FEEL.indexOf(a.list[0].feel) - FEEL.indexOf(b.list[0].feel));
    return `<form class="ap-form" data-pr-form="journal"><h2>Ghi lại suy nghĩ về một nghề</h2><p>Mỗi lần đổi ý, ghi thêm một dòng. Vài tháng sau bạn sẽ thấy điều gì thật sự quan trọng với mình.</p>
      <div class="ap-grid"><label>Nghề<select name="role" required><option value="">Chọn nghề</option>${opts.map(r => `<option value="${escape(r.role_slug)}"${r.role_slug === j.role ? " selected" : ""}>${escape(r.role_name)}</option>`).join("")}</select></label><label>Hiện tại bạn<select name="feel">${FEEL.map(f => `<option${f === j.feel ? " selected" : ""}>${f}</option>`).join("")}</select></label></div>
      <label>Điều mình thích<textarea name="like" rows="2" maxlength="400"></textarea></label><label>Điều mình thấy khó<textarea name="hard" rows="2" maxlength="400"></textarea></label>
      <label>Câu hỏi còn băn khoăn<textarea name="ask" rows="2" maxlength="400"></textarea></label><label>Vì sao bạn chọn như trên<textarea name="why" rows="2" maxlength="400" required></textarea></label>
      <div class="ap-actions"><button class="hub-btn">Lưu</button></div></form>
      ${rows.length ? `<section class="pr-block"><div class="ap-testbar"><h2>Các nghề bạn đang nghĩ tới</h2>${rows.length > 1 ? `<button type="button" class="vv-btn vv-btn-ghost" data-pr="compare">So sánh ${Math.min(rows.length, 3)} nghề đầu</button>` : ""}</div>
        ${rows.map(({ role, list }) => `<article class="pr-role"><h3><a href="${escape(rolePath(role))}">${escape(role.role_name)}</a> <span class="ap-tag">${escape(list[0].feel)}</span></h3><ol>${list.map((e, i) => `<li><time>${new Date(e.at).toLocaleDateString("vi-VN")}</time><div>${list[i + 1] && list[i + 1].feel !== e.feel ? `<p><strong>Đổi ý:</strong> từ “${escape(list[i + 1].feel)}” sang “${escape(e.feel)}”.</p>` : ""}<p>${escape(e.why)}</p>${[["like", "Thích"], ["hard", "Khó"], ["ask", "Băn khoăn"]].filter(([k]) => e[k]).map(([k, l]) => `<p><strong>${l}:</strong> ${escape(e[k])}</p>`).join("")}<button type="button" class="hub-link" data-pr="journal-del" data-id="${e.id}">Xoá dòng này</button></div></li>`).join("")}</ol></article>`).join("")}</section>` : ""}`;
  }
  // Dòng "Trải nghiệm của bạn" trong bảng so sánh nghề (app.js).
  function roleNote(role) {
    const x = playableMissions().find(i => i.role.role_slug === role.role_slug), v = x && best(x), lv = x?.info.interest, j = data().journal.filter(e => e.role === role.role_slug).sort((a, b) => b.at - a.at)[0];
    return [v && `Đã làm mô phỏng, ${v.score.pass}/${v.score.total} tiêu chí Đạt`, lv, j && `${j.feel}: ${j.why}`].filter(Boolean).map(escape).join("<br>") || '<span class="ct-none">Chưa thử</span>';
  }

  // ---------- Vẽ và sự kiện ----------
  function readRoute() {
    const q = new URLSearchParams(location.hash.split("?")[1] ?? "");
    if (![...q].length) return;
    const tab = q.get("tab"), bai = q.get("bai"), don = q.get("don"), skill = SKILL_MAP[q.get("m")]?.[q.get("c")];
    if (TABS.some(t => t[0] === tab)) { put({ tab }); Object.assign(ui, { drill: null, open: null, error: "", story: null }); }
    const k = drillBy(bai)?.id ?? PRACTICE.skillDrill[skill];
    if (tab === "ngan" && k) openDrill(k, data().drills.filter(r => r.id === k).at(-1)?.variant === 0 ? 1 : 0);
    if (don) { const a = readJSON("vaoviec-user-apply")?.apps?.find(x => x.id === don); if (a) ui.jd = a.jd || a.role; }
    if (q.get("sua")) ui.open = "goal";
    history_.replaceState(null, "", "#/luyen-tap");
  }
  const history_ = window.history;
  function render() {
    const d = data();
    el().innerHTML = `<div class="hub-hero"><h1>Luyện tập</h1><p class="hub-lead">Biết hôm nay nên làm gì, rồi luyện đúng phần còn yếu trong vài phút.</p></div>
      <div class="vv-seg ap-tabs" role="group" aria-label="Phần luyện tập">${TABS.map(([k, l]) => `<button type="button" data-pr-tab="${k}" aria-pressed="${d.tab === k}">${l}</button>`).join("")}</div>
      <div class="ap-body">${({ homnay: todayView, ngan: drillView, giaotiep: x => chatTab(x, "scene"), phongvan: x => chatTab(x, "interview"), case: caseTab, chuyen: storyView, nhatky: journalView }[d.tab] ?? todayView)(d)}</div>`;
  }
  function redraw(sel) { if (!location.hash.startsWith("#/luyen-tap")) return; render(); el().querySelector(sel)?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
  const copy = (t, m) => navigator.clipboard?.writeText(t).then(() => window.vvToast?.(m, "success"), () => window.vvToast?.("Trình duyệt chặn sao chép.", "error"));
  const planEdit = (pid, f) => { const p = data().plan; put({ plan: { ...p, items: p.items.map(i => i.id === pid ? { ...i, ...f } : i) } }); };
  function bind(root) {
    root.addEventListener("input", e => {
      if (e.target.matches("[data-pr-answer]")) ui.answer = e.target.value;
      if (e.target.matches("[data-pr-say]")) ui.draft = e.target.value;
    });
    root.addEventListener("change", e => {
      const t = e.target;
      if (t.dataset.prDone) { planEdit(t.dataset.prDone, { done: t.checked }); const k = t.dataset.prDone; render(); root.querySelector(`[data-pr-done="${k}"]`)?.focus(); }
      if (t.dataset.prMins) { planEdit(t.dataset.prMins, { mins: Math.max(1, Math.min(600, +t.value || 10)) }); render(); }
      if (t.matches("[data-pr-from]")) { ui.story = t.value ? fromMission(t.value) : {}; render(); }
    });
    root.addEventListener("submit", e => {
      e.preventDefault();
      const kind = e.target.dataset.prForm, f = Object.fromEntries(new FormData(e.target)), d = data();
      if (kind === "goal") { put({ goal: f.goal, hours: +f.hours }); ui.open = null; put({ plan: makePlan(data()) }); render(); }
      if (kind === "own" && f.title.trim()) { put({ plan: { ...d.plan, items: [...d.plan.items, { id: id(), title: f.title.trim(), mins: 15, own: true, done: false }] } }); render(); root.querySelector("#pr-own").focus(); }
      if (kind === "drill") sendDrill();
      if (kind === "chat" && ui.draft.trim() && d.live && !ui.busy) { put({ live: { ...d.live, turns: [...d.live.turns, { me: true, text: ui.draft.trim() }] } }); ui.draft = ""; aiTurn(); }
      if (kind === "interview") { const x = playableMissions().find(i => i.id === f.mission); ui.draft = ""; ui.open = null; ui.jd = f.jd; put({ live: { id: id(), kind: "interview", ref: "jd", title: `Phỏng vấn: ${f.jd.trim().split("\n")[0].slice(0, 60)}${x && !f.jd.trim().startsWith(x.role.role_name) ? ` · ${x.role.role_name}` : ""}`, jd: f.jd, mission: f.mission, turns: [], done: false } }); aiTurn(); }
      if (kind === "story") { const s = { ...ui.story, ...f, id: ui.story.id ?? id(), at: Date.now() }; put({ stories: ui.story.id ? d.stories.map(x => x.id === s.id ? s : x) : [...d.stories, s].slice(-20) }); ui.story = null; render(); window.vvToast?.("Đã lưu câu chuyện.", "success"); }
      if (kind === "journal") { put({ journal: [...d.journal, { id: id(), at: Date.now(), ...f }].slice(-80) }); ui.journal = null; render(); window.vvToast?.("Đã lưu vào nhật ký.", "success"); }
    });
    root.addEventListener("click", async e => {
      const tab = e.target.closest("[data-pr-tab]");
      if (tab) { put({ tab: tab.dataset.prTab }); Object.assign(ui, { drill: null, open: null, error: "", story: null }); render(); root.querySelector(`[data-pr-tab="${tab.dataset.prTab}"]`).focus(); return; }
      const b = e.target.closest("[data-pr]");
      if (!b) return;
      const { pr, id: k } = b.dataset, d = data(), chat = d.chats.find(c => c.id === k), story = d.stories.find(s => s.id === k);
      const sure = (title, message) => window.vvConfirm({ title, message, confirmLabel: "Xoá", tone: "danger" });
      if (pr === "goal-edit") { ui.open = "goal"; render(); }
      if (pr === "goal-cancel") { ui.open = null; render(); }
      if (pr === "plan-new") { put({ plan: makePlan(d) }); render(); }
      if (pr === "plan-del") { put({ plan: { ...d.plan, items: d.plan.items.filter(i => i.id !== k) } }); render(); }
      if (pr === "drill") { openDrill(k, d.drills.filter(r => r.id === k).at(-1)?.variant === 0 ? 1 : 0); render(); scrollTo({ top: 0 }); }
      if (pr === "drill-back") { ui.drill = null; render(); }
      if (pr === "drill-swap") { openDrill(ui.drill, ui.variant ? 0 : 1); render(); scrollTo({ top: 0 }); }
      if (pr === "scene") startScene(k);
      if (pr === "case" || pr === "group") startCase(k, pr);
      if (pr === "case-random") startCase(PRACTICE.cases[Math.floor(Math.random() * PRACTICE.cases.length)].id, "case");
      if (pr === "chat-retry") aiTurn();
      if (pr === "chat-end") endChat();
      if (pr === "chat-quit" && await sure("Bỏ buổi này?", "Nội dung đang trao đổi sẽ bị xoá.")) { put({ live: null }); ui.error = ""; render(); }
      if (pr === "chat-open") { ui.open = k; render(); scrollTo({ top: 0 }); }
      if (pr === "chat-close") { ui.open = null; render(); }
      if (pr === "chat-again") { if (chat.kind === "scene") startScene(chat.ref); else if (chat.kind === "case" || chat.kind === "group") startCase(chat.ref, chat.kind); else { ui.open = null; ui.draft = ""; put({ live: { id: id(), kind: "interview", ref: "jd", title: chat.title, jd: chat.jd, mission: chat.mission, turns: [], done: false } }); aiTurn(); } }
      if (pr === "chat-copy") copy(chat.turns.map(t => `${t.me ? "Tôi" : t.name}: ${t.text}`).join("\n\n"), "Đã sao chép bản ghi.");
      if (pr === "chat-del" && await sure("Xoá buổi này?", chat.title)) { put({ chats: data().chats.filter(c => c.id !== k) }); ui.open = null; render(); }
      if (pr === "story-new") { ui.story = k ? { type: k } : {}; render(); }
      if (pr === "story-edit") { ui.story = story; render(); scrollTo({ top: 0 }); }
      if (pr === "story-cancel") { ui.story = null; render(); }
      if (pr === "story-copy") copy(STAR.map(([f, l]) => `${l}: ${story[f] ?? ""}`).join("\n\n"), "Đã sao chép câu chuyện.");
      if (pr === "story-del" && await sure("Xoá câu chuyện này?", story.title)) { put({ stories: data().stories.filter(s => s.id !== k) }); ui.story = null; render(); }
      if (pr === "journal-del" && await sure("Xoá dòng nhật ký này?", "Không khôi phục được.")) { put({ journal: data().journal.filter(j => j.id !== k) }); render(); }
      if (pr === "compare") { const order = [...root.querySelectorAll(".pr-role h3 a")].map(a => roles.find(r => rolePath(r) === a.getAttribute("href"))?.role_slug).filter(Boolean); writeCompare(order.slice(0, 3)); openCompare(); }
    });
  }
  let bound = false;
  return { render: () => { if (typeof recruitPrep !== "undefined" && recruitPrep.render()) return; if (!bound) { bound = true; bind(el()); } readRoute(); render(); }, actions, roleNote, data, put };
})();
