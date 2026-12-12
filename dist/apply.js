// Trang Ứng tuyển (#/ung-tuyen), đề xuất của Nhi trong sheet nghiên cứu đối thủ (07/12):
// · jd    Đối chiếu JD thật với CV và bài mô phỏng, chỉ ra việc cần luyện (Job Readiness Check)
// · cv    Góp ý CV và viết gạch đầu dòng từ bài đã làm, người dùng duyệt trước khi dùng (Smart CV Builder)
// · luyen Ba vòng tuyển dụng giả lập: test ngắn → mô phỏng → phỏng vấn về bài làm (Recruitment Assessment Center)
// · don   Theo dõi đơn ứng tuyển kèm việc nên làm theo từng trạng thái (Job Application Tracker)
// Nạp TRƯỚC app.js; dùng playableMissions, workspacePath, readJSON, escape, proofCandidate… của hub.js / app.js khi được gọi.
// Đơn ứng tuyển và kết quả lưu ở "vaoviec-user-apply" (đồng bộ theo tài khoản). JD và CV đang nhập chỉ ở sessionStorage, đóng tab là mất.
const applyPage = (() => {
  const KEY = "vaoviec-user-apply", DRAFT = "vaoviec-apply-draft";
  const TABS = [["jd", "Đối chiếu JD"], ["cv", "CV từ bài làm"], ["luyen", "Luyện vòng tuyển dụng"], ["don", "Theo dõi đơn"]];
  const STATUS = ["Quan tâm", "Đang chuẩn bị", "Đã nộp", "Bài test / case", "Phỏng vấn", "Nhận offer", "Không đạt"];
  const data = () => ({ tab: "jd", apps: [], bullets: [], cvs: [], match: null, cv: null, track: { mission: "", tests: [], cur: null }, ...(readJSON(KEY) ?? {}) });
  const put = patch => { try { localStorage.setItem(KEY, JSON.stringify({ ...data(), ...patch, updatedAt: Date.now() })); } catch { /* trình duyệt chặn lưu */ } };
  const draft = (() => { try { return { jd: "", cv: "", target: "", consent: false, ...(JSON.parse(sessionStorage.getItem(DRAFT)) ?? {}) }; } catch { return { jd: "", cv: "", target: "", consent: false }; } })();
  const saveDraft = () => { try { sessionStorage.setItem(DRAFT, JSON.stringify(draft)); } catch { /* bỏ qua */ } };
  const ui = { busy: "", error: "", edit: null, lastTest: null, reqs: null };
  const el = () => document.querySelector("#apply");
  const redact = t => t.replace(/[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+/g, "[email]").replace(/(?:\+?84|0)(?:[ .()-]{0,2}\d){8,10}(?!\d)/g, "[số điện thoại]");
  const copy = (text, msg) => navigator.clipboard?.writeText(text).then(() => window.vvToast?.(msg, "success"), () => window.vvToast?.("Trình duyệt chặn sao chép. Bạn bôi đen và chép tay nhé.", "error"));
  const missionBy = id => playableMissions().find(x => x.id === id);

  // ---------- Minh chứng từ bài đã làm ----------
  const bestOf = x => [...x.info.past, ...x.info.versions].filter(v => v.score && v.sub).sort((a, b) => b.score.pass - a.score.pass || b.at - a.at)[0];
  function evidence() {
    return playableMissions().map(x => ({ x, v: bestOf(x) })).filter(e => e.v).map(({ x, v }) => ({
      mission: x.id, pass: v.score.pass, eligible: v.score.pass >= 2 && v.score.effort !== "Làm cho có",
      skills: v.score.criteria.filter(c => c.ok).map(c => SKILL_MAP[x.id]?.[c.id]).filter(Boolean),
      excerpt: hubX.sections(v.sub).map(([n, t]) => `${n}: ${t}`).join(" · ").replace(/\s+/g, " ").slice(0, 900)
    }));
  }
  function evidenceLine() {
    const ev = evidence(), ok = ev.filter(e => e.eligible).length;
    return ev.length ? `Sẽ dùng kết quả ${ev.length} bài mô phỏng của bạn${ok < ev.length ? ` (${ok} bài đủ điều kiện đưa vào CV, từ 2/4 tiêu chí)` : ""}.` : `Bạn chưa có bài mô phỏng nào được chấm. Vẫn dùng được với CV, nhưng phần minh chứng sẽ mỏng.`;
  }

  async function ask(step, body) {
    ui.busy = step; ui.error = ""; render();
    try {
      const res = await fetch("/api/career", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ step, evidence: evidence(), ...body }) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "Không kết nối được. Thử lại sau ít phút.");
      put(step === "match" ? { match: { ...out, at: Date.now() } } : { cv: { ...out, at: Date.now() } });
    } catch (e) { ui.error = e instanceof TypeError ? "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại." : e.message; }
    ui.busy = "";
    if (location.hash.startsWith("#/ung-tuyen")) { render(); el().querySelector(ui.error ? ".ap-error" : ".ap-result")?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
  }
  async function readDoc(file, into) {
    const what = into === "jd" ? "JD" : "CV";
    if (file.size > 3 * 1024 * 1024) return window.vvToast?.("File lớn hơn 3 MB.", "error");
    try {
      let text;
      if (/\.pdf$/i.test(file.name)) {
        const pdf = await import("/workspace/talent-acquisition-assets/pdfjs/pdf.min.mjs");
        pdf.GlobalWorkerOptions.workerSrc = "/workspace/talent-acquisition-assets/pdfjs/pdf.worker.min.mjs";
        const doc = await pdf.getDocument({ data: await file.arrayBuffer() }).promise, pages = [];
        for (let n = 1; n <= Math.min(doc.numPages, 5); n++) pages.push((await (await doc.getPage(n)).getTextContent()).items.map(i => i.str + (i.hasEOL ? "\n" : "")).join(""));
        text = pages.join("\n");
      } else text = await file.text();
      text = redact(text).trim().slice(0, into === "jd" ? 8000 : 10000);
      if (text.length < 40) return window.vvToast?.("Không đọc được chữ trong file (có thể là ảnh quét). Bạn dán nội dung vào ô nhé.", "error", 5000);
      draft[into] = text; saveDraft(); render();
      window.vvToast?.(`Đã đọc ${what}. Email và số điện thoại đã được che.`, "success");
    } catch { window.vvToast?.(`Không đọc được file này. Bạn dán nội dung ${what} vào ô nhé.`, "error"); }
  }

  // ---------- Khối dùng chung ----------
  const errorBox = () => ui.error ? `<p class="ap-error" role="alert">${escape(ui.error)}</p>` : "";
  const cvField = note => `<div class="ap-field"><label for="ap-cv">Nội dung CV <small>${note}</small></label>
      <textarea id="ap-cv" data-ap-draft="cv" rows="6" maxlength="10000" placeholder="Dán nội dung CV vào đây">${escape(draft.cv)}</textarea>
      <label class="ap-file">Hoặc chọn file PDF / TXT <input type="file" accept=".pdf,.txt" data-ap-file="cv"></label></div>
    <label class="ap-check"><input type="checkbox" data-ap-draft="consent"${draft.consent ? " checked" : ""}><span>Tôi đồng ý gửi nội dung trên và trích đoạn bài mô phỏng tới dịch vụ AI (Google Gemini) để phân tích. Email và số điện thoại được che trước khi gửi. Máy chủ VAOVIEC. không lưu CV và JD gốc; kết quả phân tích được lưu cùng hồ sơ của bạn.</span></label>`;
  const skeleton = text => `<div role="status"><p class="vv-skeleton-label">${text}</p><div class="vv-skeleton" aria-hidden="true"><i></i><i></i><i class="card"></i></div></div>`;
  function missionLinks(list) {
    return list.map(m => ({ m, x: missionBy(m.id) })).filter(r => r.x).map(({ m, x }) => {
      const v = bestOf(x);
      return `<li><a href="${escape(workspacePath(x.mission, x.role))}"><strong>${escape(x.role.role_name)}</strong></a> <span class="ap-tag ${v?.score.pass >= 2 ? "ok" : ""}">${v ? `Đã làm · ${v.score.pass}/${v.score.total} tiêu chí Đạt` : "Chưa làm"}</span><p>${escape(m.why)}</p></li>`;
    }).join("");
  }

  // ---------- Đối chiếu JD ----------
  // Chưa có JD thật: dựng yêu cầu chung của nghề từ Career Map, người dùng sửa được trước khi gửi.
  const jdOf = x => `${x.role_name} (${x.role_name_vi})\n${x.role_description}\n\nCông việc:\n${x.daily_tasks.map(t => "- " + t).join("\n")}\n\nYêu cầu:\n${x.required_skills.map(t => "- " + t).join("\n")}\n\nCông cụ thường dùng: ${x.common_tools.join(", ")}`;
  const reqEditor = () => `<form class="ap-form ap-reqedit" data-ap-form="reqs"><h3>Sửa yêu cầu AI đọc sai</h3>
      ${ui.reqs.map((q, i) => `<div class="ap-reqrow"><input data-ap-req="${i}" maxlength="240" value="${escape(q.text)}" aria-label="Yêu cầu ${i + 1}"><select data-ap-reqtype="${i}" aria-label="Mức của yêu cầu ${i + 1}">${["Bắt buộc", "Ưu tiên"].map(t => `<option${t === q.type ? " selected" : ""}>${t}</option>`).join("")}</select><button type="button" class="hub-link" data-ap="req-del" data-id="${i}">Bỏ</button></div>`).join("")}
      <div class="ap-actions"><button class="hub-btn" ${ui.busy ? "disabled" : ""}>Đối chiếu lại</button>${ui.reqs.length < 10 ? '<button type="button" class="vv-btn vv-btn-ghost" data-ap="req-add">Thêm yêu cầu</button>' : ""}<button type="button" class="hub-link" data-ap="req-cancel">Huỷ</button></div></form>`;
  function jdView(d) {
    const m = d.match, tone = { "Có minh chứng": "ok", "Cần luyện thêm": "warn", "Cần bổ sung minh chứng": "warn", "Chưa có minh chứng": "err" };
    const newer = m && playableMissions().some(x => x.info.lastSubmittedAt > m.at);
    return `<form class="ap-form" data-ap-form="match">
      <h2>Bạn đã có minh chứng cho yêu cầu nào?</h2>
      <p>Dán một tin tuyển dụng thật, tải file JD, hoặc chọn nghề để dùng yêu cầu chung. Từng yêu cầu được đối chiếu với CV và bài mô phỏng của bạn, rồi gợi ý bài nên luyện.</p>
      <div class="ap-field"><label for="ap-trole">Chưa có JD? Chọn nghề</label><select id="ap-trole" data-ap-target-role><option value="">Chọn một nghề</option>${[...roles].sort((a, b) => a.role_name.localeCompare(b.role_name)).map(x => `<option value="${escape(x.role_slug)}">${escape(x.role_name)}</option>`).join("")}</select></div>
      <div class="ap-field"><label for="ap-jd">Mô tả công việc (JD)</label><textarea id="ap-jd" data-ap-draft="jd" rows="8" maxlength="8000" placeholder="Dán phần mô tả và yêu cầu trong tin tuyển dụng">${escape(draft.jd)}</textarea><label class="ap-file">Hoặc chọn file PDF / TXT <input type="file" accept=".pdf,.txt" data-ap-file="jd"></label></div>
      ${cvField("(không bắt buộc)")}
      <p class="ap-hint">${evidenceLine()}</p>${errorBox()}
      <button class="hub-btn" ${ui.busy ? "disabled" : ""}>${ui.busy ? "Đang đối chiếu…" : "Đối chiếu"}</button></form>
      ${ui.busy === "match" ? skeleton("Đang đọc JD và tìm minh chứng… thường mất 5–20 giây.") : m ? `<section class="ap-result" aria-label="Kết quả đối chiếu">
        <h2>${escape(m.role || "Kết quả đối chiếu")}</h2><p class="ap-hint">Đối chiếu lúc ${escape(fullDate(m.at))}</p>
        ${newer ? '<p class="ap-note">Bạn đã nộp thêm bài sau lần đối chiếu này. Dán lại JD và bấm Đối chiếu để cập nhật.</p>' : ""}
        <p>${escape(m.summary)}</p>
        ${ui.reqs ? reqEditor() : ""}<ul class="ap-req"${ui.reqs ? " hidden" : ""}>${m.requirements.map(r => `<li><div><strong>${escape(r.text)}</strong> <small>${escape(r.type)}</small><p>${escape(r.why)}</p></div><span class="ap-tag ${tone[r.status] ?? ""}">${escape(r.status)}</span></li>`).join("")}</ul>
        ${ui.reqs ? "" : '<button type="button" class="hub-link" data-ap="req-edit">AI đọc sai yêu cầu? Sửa lại</button>'}
        ${m.missions.length ? `<h3>Nên luyện trước khi nộp</h3><ul class="ap-missions">${missionLinks(m.missions)}</ul>` : ""}
        ${m.no_mission_note ? `<h3>VAOVIEC. chưa có mô phỏng cho phần này</h3><p>${escape(m.no_mission_note)}</p>` : ""}
        <div class="ap-actions"><button type="button" class="vv-btn vv-btn-ghost" data-ap="track-jd">Lưu vào Theo dõi đơn</button><button type="button" class="vv-btn vv-btn-ghost" data-ap="to-cv">Chuẩn bị CV cho vị trí này</button><a class="vv-btn vv-btn-ghost" href="#/luyen-tap?tab=phongvan">Luyện phỏng vấn theo JD này</a></div>
        <p class="ap-hint">Kết quả do AI tổng hợp, chỉ để chuẩn bị, không dự đoán bạn có được nhận hay không.</p></section>` : ""}`;
  }

  // ---------- CV từ bài làm ----------
  function cvView(d) {
    const c = d.cv, proofs = (typeof readAccount === "function" ? readAccount() : null)?.proofs ?? {};
    return `<form class="ap-form" data-ap-form="cv">
      <h2>Biến bài đã làm thành nội dung CV</h2>
      <p>AI góp ý CV theo vị trí bạn nhắm tới và viết gạch đầu dòng từ bài mô phỏng đã đạt. Bạn duyệt từng dòng trước khi dùng.</p>
      <div class="ap-field"><label for="ap-target">Vị trí mục tiêu hoặc JD</label><textarea id="ap-target" data-ap-draft="target" rows="3" maxlength="8000" placeholder="Ví dụ: Thực tập sinh Phân tích dữ liệu">${escape(draft.target)}</textarea></div>
      ${cvField("(chưa có CV thì để trống)")}
      <p class="ap-hint">${evidenceLine()}</p>${errorBox()}
      <button class="hub-btn" ${ui.busy ? "disabled" : ""}>${ui.busy ? "Đang phân tích…" : "Góp ý CV"}</button></form>
      ${ui.busy === "cv" ? skeleton("Đang đọc CV và bài làm… thường mất 5–20 giây.") : c ? `<section class="ap-result" aria-label="Góp ý CV">
        ${c.bullets.length ? `<h2>Gạch đầu dòng từ bài của bạn</h2><p class="ap-hint">Sửa cho đúng lời bạn rồi bấm Duyệt. Chỉ dòng đã duyệt mới vào bản nháp CV.</p>
        <ul class="ap-bullets">${c.bullets.map((b, i) => { const x = missionBy(b.mission), on = d.bullets.some(y => y.from === `${c.at}-${i}`); const proof = x && proofs[x.mission.storageKey]; return `<li><label for="ap-b${i}">${escape(x?.role.role_name ?? "")}</label><textarea id="ap-b${i}" rows="2" maxlength="300" data-ap-bullet="${i}" ${on ? "disabled" : ""}>${escape(on ? d.bullets.find(y => y.from === `${c.at}-${i}`).text : b.text)}</textarea><div>${proof ? `<a class="hub-link" href="/minh-chung?id=${encodeURIComponent(proof)}" target="_blank" rel="noopener">Link minh chứng</a>` : '<a class="hub-link" href="#/ho-so">Tạo link minh chứng trong Hồ sơ</a>'}<button type="button" class="vv-btn ${on ? "vv-btn-ghost" : "vv-btn-primary"}" data-ap="${on ? "bullet-off" : "bullet-on"}" data-id="${i}">${on ? "Bỏ duyệt" : "Duyệt"}</button></div></li>`; }).join("")}</ul>` : ""}
        ${c.advice.length ? `<h2>Nên sửa trong CV</h2><ol class="ap-advice">${c.advice.map(a => `<li><q>${escape(a.where)}</q><p>${escape(a.issue)}</p><p><strong>Sửa:</strong> ${escape(a.fix)}</p></li>`).join("")}</ol>` : ""}
        ${c.keywords_have.length ? `<h3>Từ khoá đã có</h3><p class="ap-chips">${c.keywords_have.map(k => `<span class="ap-tag ok">${escape(k)}</span>`).join("")}</p>` : ""}
        ${c.keywords_missing.length ? `<h3>Từ khoá chưa thấy</h3><p class="ap-chips">${c.keywords_missing.map(k => `<span class="ap-tag">${escape(k)}</span>`).join("")}</p><p class="ap-hint">Chỉ thêm khi bạn thật sự có kỹ năng đó.</p>` : ""}
        ${c.missions.length ? `<h3>Làm thêm để có minh chứng</h3><ul class="ap-missions">${missionLinks(c.missions)}</ul>` : ""}</section>` : ""}
      <section class="ap-result"><h2>Bản nháp CV</h2><p>${d.bullets.length ? `${d.bullets.length} dòng đã duyệt.` : "Chưa có dòng nào được duyệt."} Bản nháp lấy thêm tên, trường, kỹ năng từ Hồ sơ của bạn.</p><div class="ap-actions"><button type="button" class="hub-btn" data-ap="draft">Mở bản nháp</button></div>
        ${d.cvs.length ? `<h3>Các bản đã lưu</h3><ul class="ap-missions">${d.cvs.slice().reverse().map(v => { const a = d.apps.find(x => x.id === v.app); return `<li><strong>${escape(v.name)}</strong><p>Lưu ${escape(fullDate(v.at))}${a ? ` · dùng cho ${escape(a.role)}, ${escape(a.company)}` : ""}</p><button type="button" class="hub-link" data-ap="cv-open" data-id="${v.id}">Mở</button><button type="button" class="hub-link" data-ap="cv-del" data-id="${v.id}">Xoá</button></li>`; }).join("")}</ul>` : ""}</section>`;
  }
  // Bản CV lưu dạng HTML đơn giản: chỉ giữ các thẻ trình bày, bỏ mọi thuộc tính.
  function cleanCv(html) {
    const doc = new DOMParser().parseFromString(html, "text/html"), ok = new Set(["H1", "H2", "H3", "P", "UL", "OL", "LI", "STRONG", "B", "EM", "I", "U", "BR", "DIV", "SPAN"]);
    doc.querySelectorAll("script, style, iframe, object, template, svg, math").forEach(n => n.remove());
    for (const n of [...doc.body.querySelectorAll("*")].reverse()) { if (!ok.has(n.tagName)) n.replaceWith(...n.childNodes); else for (const a of [...n.attributes]) n.removeAttribute(a.name); }
    return doc.body.innerHTML.slice(0, 20000);
  }
  function openDraft(saved) {
    const d = data(), p = window.vv ? vv.profile() : {}, name = (window.vv && vv.displayName()) || "[Họ và tên]";
    const groups = Map.groupBy ? Map.groupBy(d.bullets, b => b.mission) : d.bullets.reduce((m, b) => m.set(b.mission, [...(m.get(b.mission) ?? []), b]), new Map());
    const proofs = (typeof readAccount === "function" ? readAccount() : null)?.proofs ?? {};
    const html = saved ? cleanCv(saved.html) : `<h1>${escape(name)}</h1><p>[Email] · [Số điện thoại]${p.links?.linkedin ? ` · ${escape(p.links.linkedin)}` : ""}</p>
      ${p.bio ? `<h2>Giới thiệu</h2><p>${escape(p.bio)}</p>` : ""}
      <h2>Học vấn</h2><p>${escape([p.university || "[Trường]", p.major || "[Chuyên ngành]", p.cohort].filter(Boolean).join(" · "))}</p>
      <h2>Kinh nghiệm và hoạt động</h2><p>[Điền việc làm thêm, câu lạc bộ, dự án ở trường]</p>
      ${groups.size ? `<h2>Dự án mô phỏng nghề nghiệp</h2>${[...groups].map(([id, list]) => { const x = missionBy(id), proof = x && proofs[x.mission.storageKey]; return `<p><strong>${escape(x?.role.role_name ?? "")}</strong> · ${escape(x?.mission.caseName ?? "")} (mô phỏng trên VAOVIEC.)</p><ul>${list.map(b => `<li>${escape(b.text)}</li>`).join("")}${proof ? `<li>Minh chứng: ${escape(location.origin)}/minh-chung?id=${escape(proof)}</li>` : ""}</ul>`; }).join("")}` : ""}
      ${p.skills?.length ? `<h2>Kỹ năng</h2><p>${p.skills.map(escape).join(", ")}</p>` : ""}`;
    const dlg = document.createElement("dialog");
    dlg.className = "vv-dialog hx-dialog hx-wide";
    dlg.innerHTML = `<div class="vv-dialog-body"><header class="vv-dialog-head"><h2>Bản nháp CV</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng">×</button></header><div class="hx-body"><p class="hub-meta">Bấm vào chữ để sửa. Lưu thành một bản riêng cho từng nơi ứng tuyển. Bản lưu nằm trong tài khoản của bạn.</p>
      <div class="ap-cvmeta"><label>Tên bản CV<input data-cv-name maxlength="80" value="${escape(saved?.name ?? `CV ${d.match?.role || "mới"}`.slice(0, 80))}"></label><label>Dùng cho đơn<select data-cv-app><option value="">Chưa gắn</option>${d.apps.map(a => `<option value="${a.id}"${a.id === saved?.app ? " selected" : ""}>${escape(a.role)} · ${escape(a.company)}</option>`).join("")}</select></label></div><div class="ap-cv" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Nội dung CV">${html}</div></div><footer class="vv-dialog-foot"><button type="button" class="vv-btn vv-btn-ghost" data-copy>Sao chép</button><button type="button" class="vv-btn vv-btn-ghost" data-print>In / lưu PDF</button><button type="button" class="vv-btn vv-btn-primary" data-save>${saved ? "Lưu thay đổi" : "Lưu bản CV"}</button></footer></div>`;
    document.body.append(dlg);
    const box = dlg.querySelector(".ap-cv"), close = () => { dlg.close(); dlg.remove(); };
    dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
    dlg.addEventListener("click", e => {
      if (e.target.closest("[data-x]")) close();
      if (e.target.closest("[data-save]")) {
        const now = data(), rec = { id: saved?.id ?? "c" + Date.now(), name: dlg.querySelector("[data-cv-name]").value.trim() || "CV", app: dlg.querySelector("[data-cv-app]").value, html: cleanCv(box.innerHTML), at: Date.now() };
        if (!saved && now.cvs.length >= 10) return window.vvToast?.("Đã có 10 bản CV. Xoá bớt một bản cũ trước khi lưu.", "error");
        put({ cvs: saved ? now.cvs.map(c => c.id === rec.id ? rec : c) : [...now.cvs, rec], apps: now.apps.map(a => rec.app && a.id === rec.app ? { ...a, cvId: rec.id } : a) });
        close(); render(); window.vvToast?.("Đã lưu bản CV.", "success");
      }
      if (e.target.closest("[data-copy]")) copy(box.innerText, "Đã sao chép CV.");
      if (e.target.closest("[data-print]")) {
        const f = document.createElement("iframe");
        f.style.cssText = "position:fixed;width:0;height:0;border:0";
        document.body.append(f);
        f.contentDocument.write(`<!doctype html><html lang="vi"><meta charset="utf-8"><title>CV</title><style>@page{margin:18mm}body{font:11pt/1.5 "Be Vietnam Pro","Segoe UI",Arial,sans-serif;color:#111}h1{font-size:20pt;margin:0}h2{font-size:12pt;margin:14pt 0 4pt;border-bottom:1px solid #999}p{margin:3pt 0}ul{margin:3pt 0;padding-left:16pt}</style>${box.innerHTML}</html>`);
        f.contentDocument.close();
        f.contentWindow.focus(); f.contentWindow.print();
        setTimeout(() => f.remove(), 60000);
      }
    });
    dlg.showModal();
  }

  // ---------- Luyện vòng tuyển dụng ----------
  const T = () => RECRUIT_TEST;
  const testScore = t => Object.values(t.by).reduce((a, b) => a + b, 0);
  function finishTest(late) {
    const { track } = data(), cur = track.cur;
    if (!cur) return;
    const by = { logic: 0, num: 0, sjt: 0 };
    T().sets[cur.set].forEach(([g, , , ok], i) => { if (cur.answers[i] === ok) by[g]++; });
    put({ track: { ...track, cur: null, tests: [...track.tests, { set: cur.set, at: Date.now(), by, answers: cur.answers, late }].slice(-10) } });
    ui.lastTest = true; render(); scrollTo({ top: 0 });
  }
  function testView(cur) {
    const left = cur.end - Date.now();
    return `<form class="ap-form" data-ap-form="test"><div class="ap-testbar"><h2>Vòng 1: Test ngắn</h2><strong data-ap-left>${clock(left)}</strong></div>
      <p>9 câu, ${T().minutes} phút. Hết giờ bài tự nộp.</p>
      ${T().sets[cur.set].map(([g, q, opts], i) => `<fieldset><legend><small>${T().groups[g]}</small>Câu ${i + 1}. ${escape(q)}</legend>${opts.map((o, k) => `<label class="ap-check"><input type="radio" name="q${i}" value="${k}" data-ap-q="${i}"${cur.answers[i] === k ? " checked" : ""}><span>${escape(o)}</span></label>`).join("")}</fieldset>`).join("")}
      <div class="ap-actions"><button class="hub-btn">Nộp bài test</button><button type="button" class="hub-link" data-ap="test-quit">Bỏ lượt này</button></div></form>`;
  }
  const clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
  setInterval(() => {
    const out = document.querySelector("[data-ap-left]");
    if (!out || el().hidden) return;
    const cur = data().track.cur;
    if (!cur) return;
    const left = cur.end - Date.now();
    out.textContent = clock(left);
    if (left <= 0) finishTest(true);
  }, 1000);
  function trackView(d) {
    const t = d.track;
    if (t.cur) return testView(t.cur);
    // Talent Acquisition chưa có phần "Sếp hỏi lại" nên chưa ghép được vòng 3.
    const options = playableMissions().filter(x => x.id !== "MISSION_001"), x = options.find(o => o.id === t.mission);
    const last = t.tests.at(-1), st = x && readJSON(x.mission.storageKey), v = x && bestOf(x);
    const iv = st?.interview?.status === "done" ? st.interview.result?.items ?? [] : null;
    const ivOk = iv?.filter(i => i.verdict !== "Chưa thuyết phục").length;
    const nextSet = last?.set === "A" ? "B" : "A";
    const round = (n, title, state, ok, text, action) => `<li class="ap-round"><div><h3>Vòng ${n}: ${title}</h3><p>${text}</p></div><span class="ap-tag ${ok ? "ok" : state ? "warn" : ""}">${state || "Chưa làm"}</span>${action}</li>`;
    const weak = last && Object.entries(last.by).sort((a, b) => a[1] - b[1])[0];
    const review = last ? `<details class="ap-review"${ui.lastTest ? " open" : ""}><summary>Xem đáp án và giải thích lần gần nhất (${testScore(last)}/9${last.late ? ", hết giờ" : ""})</summary>
      <p>${Object.entries(last.by).map(([g, n]) => `${T().groups[g]}: ${n}/3`).join(" · ")}</p>
      ${weak[1] < 3 ? `<p><strong>Nên luyện:</strong> ${{ logic: "viết các điều kiện ra giấy trước khi nhìn phương án.", num: "xác định kỳ gốc và đơn vị trước khi tính. Mô phỏng Data Analysis và FP&A luyện đúng kỹ năng này.", sjt: "hỏi “ai cần biết gì, khi nào” trước khi chọn cách xử lý. Chế độ Thử sức có các tình huống tương tự." }[weak[0]]}</p>` : ""}
      <ol>${T().sets[last.set].map(([, q, opts, ok, why], i) => `<li><strong>${escape(q)}</strong><p class="${last.answers[i] === ok ? "ap-right" : "ap-wrong"}">${last.answers[i] === ok ? "Đúng" : "Chưa đúng"} · bạn chọn: ${escape(opts[last.answers[i]] ?? "bỏ trống")}</p>${last.answers[i] === ok ? "" : `<p>Đáp án: ${escape(opts[ok])}</p>`}<p>${escape(why)}</p></li>`).join("")}</ol></details>` : "";
    ui.lastTest = false;
    return `<section class="ap-form"><h2>Thử trọn một quy trình tuyển dụng</h2>
      <p>Ba vòng giả lập cho một vị trí. Làm lần lượt, hoặc chỉ luyện vòng bạn thấy yếu. Đây là quy trình luyện tập chung, không phải đề của doanh nghiệp cụ thể.</p>
      <div class="ap-field"><label for="ap-role">Vị trí ứng tuyển giả lập</label><select id="ap-role" class="vv-select" data-ap-role><option value="">Chọn vị trí</option>${options.map(o => `<option value="${o.id}"${o.id === t.mission ? " selected" : ""}>${escape(o.role.role_name)}</option>`).join("")}</select></div>
      <ol class="ap-rounds">
        ${round(1, "Test ngắn", last && `${testScore(last)}/9 câu đúng`, last && testScore(last) >= 6, "Logic, đọc số liệu và tình huống công sở. 9 câu, 12 phút.", `<button type="button" class="${last ? "vv-btn vv-btn-ghost" : "hub-btn"}" data-ap="test" data-id="${nextSet}">${last ? "Làm đề tương đương" : "Bắt đầu test"}</button>`)}
        ${round(2, "Case chuyên môn", v && `${v.score.pass}/${v.score.total} tiêu chí Đạt`, v?.score.pass >= 2, x ? `${escape(x.mission.caseName)}. Chọn chế độ Thử sức để có hạn chót như thi thật.` : "Chọn vị trí ở trên để mở case.", x ? `<a class="${v ? "vv-btn vv-btn-ghost" : "hub-btn"}" href="${escape(workspacePath(x.mission, x.role))}${x.info.status === "submitted" ? "#result" : ""}">${x.info.status === "new" ? "Làm case" : x.info.status === "progress" ? "Làm tiếp" : "Xem và sửa bài"}</a>` : "")}
        ${round(3, "Phỏng vấn về bài làm", iv && `${ivOk}/3 câu từ Tạm được trở lên`, ivOk >= 2, "Quản lý trong case hỏi 3 câu về chính bài bạn nộp, trả lời bằng văn bản.", st?.submission?.ai?.status === "done" ? `<a class="${iv ? "vv-btn vv-btn-ghost" : "hub-btn"}" href="${escape(workspacePath(x.mission, x.role))}#interview">${iv ? "Xem lại" : "Vào phỏng vấn"}</a>` : '<span class="ap-hint">Mở khi case có kết quả chấm.</span>')}
      </ol>${review}
      <p class="ap-hint">Muốn được hỏi theo JD và đào sâu theo câu trả lời: <a class="hub-link" href="#/luyen-tap?tab=phongvan">Phỏng vấn theo JD</a>.</p>
      <p class="ap-hint">Vòng hồ sơ: dùng <button type="button" class="hub-link" data-ap-tab="jd">Đối chiếu JD</button> và <button type="button" class="hub-link" data-ap-tab="cv">CV từ bài làm</button>.</p></section>`;
  }

  // ---------- Theo dõi đơn ----------
  const dayLeft = s => { if (!s) return null; const [y, m, d] = s.split("-").map(Number), n = new Date(); return Math.round((new Date(y, m - 1, d) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };
  const FOLLOW = {
    "Đã nộp": a => `Kính gửi bộ phận Tuyển dụng ${a.company},\n\nEm đã gửi hồ sơ ứng tuyển vị trí ${a.role} và rất mong được trao đổi thêm. Anh/chị cho em hỏi hồ sơ của em đang ở bước nào ạ?\n\nEm cảm ơn anh/chị.\n[Họ tên] · [Số điện thoại]`,
    "Phỏng vấn": a => `Kính gửi anh/chị,\n\nEm cảm ơn anh/chị đã dành thời gian trao đổi về vị trí ${a.role} tại ${a.company}. Điều em ấn tượng nhất là [một chi tiết trong buổi phỏng vấn]. Em vẫn rất quan tâm tới vị trí này và sẵn sàng bổ sung thông tin nếu cần.\n\nEm cảm ơn anh/chị.\n[Họ tên]`
  };
  function nextAction(a) {
    const go = (tab, label) => `<button type="button" class="hub-link" data-ap="use-app" data-id="${a.id}" data-to="${tab}">${label}</button>`;
    const mail = label => `<button type="button" class="hub-link" data-ap="mail" data-id="${a.id}">${label}</button>`;
    return {
      "Quan tâm": `Xem mình đã có minh chứng cho yêu cầu nào. ${go("jd", "Đối chiếu JD")}`,
      "Đang chuẩn bị": `Chỉnh CV theo đúng vị trí rồi nộp trước hạn. ${go("cv", "Chuẩn bị CV")}`,
      "Đã nộp": `Sau 7 ngày chưa có tin thì hỏi lại một lần. ${mail("Sao chép email hỏi thăm")}`,
      "Bài test / case": `Luyện test ngắn và một case có hạn chót. ${go("luyen", "Vào luyện")}`,
      "Phỏng vấn": `Tập kể lại bài đã làm, gửi email cảm ơn trong 24 giờ. <a class="hub-link" href="#/luyen-tap?tab=phongvan&don=${a.id}">Luyện phỏng vấn</a> ${mail("Sao chép email cảm ơn")}`,
      "Nhận offer": "Kiểm tra lương, thời gian thử việc, giờ làm và hạn trả lời trước khi nhận.",
      "Không đạt": `Ghi lại câu hỏi bạn thấy khó, rồi luyện đúng phần đó. ${go("luyen", "Luyện vòng yếu")}`
    }[a.status] ?? "";
  }
  function appForm(a) {
    return `<form class="ap-form" data-ap-form="app"><h2>${a.id ? "Sửa đơn ứng tuyển" : "Thêm đơn ứng tuyển"}</h2>
      <div class="ap-grid"><label>Công ty<input name="company" required maxlength="80" value="${escape(a.company ?? "")}"></label><label>Vị trí<input name="role" required maxlength="120" value="${escape(a.role ?? "")}"></label>
      <label>Trạng thái<select name="status">${STATUS.map(s => `<option${s === a.status ? " selected" : ""}>${s}</option>`).join("")}</select></label><label>Hạn gần nhất<input type="date" name="deadline" value="${escape(a.deadline ?? "")}"></label>
      <label>Lịch phỏng vấn<input type="datetime-local" name="interview" value="${escape(a.interview ?? "")}"></label><label>Bản CV đã dùng<select name="cvId"><option value="">Chưa chọn</option>${data().cvs.map(c => `<option value="${c.id}"${c.id === a.cvId ? " selected" : ""}>${escape(c.name)}</option>`).join("")}</select></label></div>
      <label>Link tin tuyển dụng<input name="link" type="url" maxlength="400" placeholder="https://" value="${escape(a.link ?? "")}"></label>
      <label>JD (lưu lại vì tin có thể bị gỡ)<textarea name="jd" rows="4" maxlength="6000">${escape(a.jd ?? "")}</textarea></label>
      <label>Ghi chú<textarea name="note" rows="2" maxlength="600">${escape(a.note ?? "")}</textarea></label>
      <div class="ap-actions"><button class="hub-btn">Lưu</button><button type="button" class="vv-btn vv-btn-ghost" data-ap="app-cancel">Huỷ</button>${a.id ? `<button type="button" class="hub-link" data-ap="app-del" data-id="${a.id}">Xoá đơn này</button>` : ""}</div></form>`;
  }
  function appsView(d) {
    if (ui.edit) return appForm(ui.edit);
    const closed = a => ["Nhận offer", "Không đạt"].includes(a.status);
    const list = d.apps.slice().sort((a, b) => closed(a) - closed(b) || (a.deadline || "9999").localeCompare(b.deadline || "9999"));
    const due = a => { const n = closed(a) ? null : dayLeft(a.deadline); return n == null ? "" : `<span class="ap-tag ${n < 0 ? "err" : n <= 3 ? "warn" : ""}">${n < 0 ? `Quá hạn ${-n} ngày` : n === 0 ? "Hạn hôm nay" : `Còn ${n} ngày`}</span>`; };
    return `<section class="ap-form"><div class="ap-testbar"><h2>Đơn ứng tuyển của bạn</h2><button type="button" class="hub-btn" data-ap="app-new">Thêm đơn</button></div>
      ${list.length ? `<ul class="ap-apps">${list.map(a => `<li><div class="ap-app-head"><div><h3>${escape(a.role)}</h3><p>${escape(a.company)}${/^https?:\/\//i.test(a.link ?? "") ? ` · <a href="${escape(a.link)}" target="_blank" rel="noopener noreferrer">Tin tuyển dụng</a>` : ""}</p></div>${due(a)}
        <select class="vv-select" data-ap-status="${a.id}" aria-label="Trạng thái ${escape(a.role)} tại ${escape(a.company)}">${STATUS.map(s => `<option${s === a.status ? " selected" : ""}>${s}</option>`).join("")}</select></div>
        <p><strong>Việc tiếp theo:</strong> ${nextAction(a)}</p>${a.interview || a.cvId ? `<p class="ap-hint">${[a.interview && `Phỏng vấn: ${escape(new Date(a.interview).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" }))}`, d.cvs.find(c => c.id === a.cvId) && `CV: ${escape(d.cvs.find(c => c.id === a.cvId).name)}`].filter(Boolean).join(" · ")}</p>` : ""}${a.note ? `<p class="ap-hint">${escape(a.note)}</p>` : ""}<button type="button" class="hub-link" data-ap="app-edit" data-id="${a.id}">Sửa</button></li>`).join("")}</ul>`
        : '<div class="vv-empty"><strong>Chưa có đơn nào.</strong><span>Lưu tin tuyển dụng bạn quan tâm để nhớ hạn nộp, giữ lại JD và biết việc nên làm ở từng vòng.</span></div>'}</section>`;
  }

  // ---------- Vẽ trang và sự kiện ----------
  function render() {
    const d = data(), root = el();
    root.innerHTML = `<div class="hub-hero"><h1>Chuẩn bị ứng tuyển</h1><p class="hub-lead">Dùng chính bài mô phỏng bạn đã làm để chuẩn bị CV, bài test và phỏng vấn.</p></div>
      <div class="vv-seg ap-tabs" role="group" aria-label="Công cụ ứng tuyển">${TABS.map(([k, l]) => `<button type="button" data-ap-tab="${k}" aria-pressed="${d.tab === k}">${l}</button>`).join("")}</div>
      <div class="ap-body">${{ jd: jdView, cv: cvView, luyen: trackView, don: appsView }[d.tab]?.(d) ?? jdView(d)}</div>`;
  }
  const go = tab => { ui.error = ""; ui.edit = null; put({ tab }); render(); };
  function bind(root) {
    root.addEventListener("input", e => {
      const k = e.target.dataset.apDraft, q = e.target.dataset;
      if (q.apReq) ui.reqs[q.apReq].text = e.target.value;
      if (q.apReqtype) ui.reqs[q.apReqtype].type = e.target.value;
      if (k) { draft[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value; saveDraft(); }
    });
    root.addEventListener("change", e => {
      const t = e.target, d = data();
      if (t.matches("[data-ap-file]") && t.files[0]) readDoc(t.files[0], t.dataset.apFile);
      if (t.matches("[data-ap-target-role]") && t.value) { draft.jd = jdOf(roles.find(x => x.role_slug === t.value)); saveDraft(); render(); root.querySelector("#ap-jd").focus(); }
      if (t.matches("[data-ap-role]")) { put({ track: { ...d.track, mission: t.value } }); render(); root.querySelector("[data-ap-role]").focus(); }
      if (t.dataset.apQ) { d.track.cur.answers[t.dataset.apQ] = +t.value; put({ track: d.track }); }
      if (t.dataset.apStatus) { put({ apps: d.apps.map(a => a.id === t.dataset.apStatus ? { ...a, status: t.value } : a) }); render(); root.querySelector(`[data-ap-status="${t.dataset.apStatus}"]`)?.focus(); }
    });
    root.addEventListener("submit", e => {
      e.preventDefault();
      const kind = e.target.dataset.apForm;
      if (kind === "match" || kind === "cv") {
        if (ui.busy) return;
        if (!draft.consent) { ui.error = "Tích ô đồng ý gửi nội dung cho AI trước khi tiếp tục."; return render(); }
        return ask(kind, kind === "match" ? { jd: redact(draft.jd), cv: redact(draft.cv) } : { target: redact(draft.target), cv: redact(draft.cv) });
      }
      if (kind === "reqs") {
        const list = ui.reqs.filter(q => q.text.trim().length > 3), m = data().match;
        if (ui.busy || !list.length) return;
        if (!draft.consent) { ui.error = "Tích ô đồng ý gửi nội dung cho AI trước khi tiếp tục."; return render(); }
        ui.reqs = null;
        return ask("match", { jd: redact(draft.jd), role: m.role, cv: redact(draft.cv), requirements: list });
      }
      if (kind === "test") return finishTest(false);
      if (kind === "app") {
        const f = Object.fromEntries(new FormData(e.target)), d = data(), id = ui.edit.id ?? "a" + Date.now();
        put({ apps: ui.edit.id ? d.apps.map(a => a.id === id ? { ...a, ...f } : a) : [...d.apps, { id, ...f }].slice(-60) });
        ui.edit = null; render();
        window.vvToast?.("Đã lưu đơn ứng tuyển.", "success");
      }
    });
    root.addEventListener("click", async e => {
      const tab = e.target.closest("[data-ap-tab]");
      if (tab) return go(tab.dataset.apTab);
      const b = e.target.closest("[data-ap]");
      if (!b) return;
      const { ap, id, to } = b.dataset, d = data(), app = d.apps.find(a => a.id === id);
      if (ap === "track-jd") { go("don"); ui.edit = { role: d.match?.role, jd: draft.jd, status: "Quan tâm" }; render(); }
      if (ap === "to-cv") { draft.target = draft.jd || d.match?.role || ""; saveDraft(); go("cv"); }
      if (ap === "use-app") { draft.jd = app.jd || ""; draft.target = app.jd || app.role; saveDraft(); go(to); }
      if (ap === "mail") copy(FOLLOW[app.status](app), "Đã sao chép email. Điền phần trong ngoặc vuông trước khi gửi.");
      if (ap === "bullet-on") { const text = root.querySelector(`[data-ap-bullet="${id}"]`).value.trim(); if (text) { put({ bullets: [...d.bullets, { from: `${d.cv.at}-${id}`, mission: d.cv.bullets[id].mission, text }].slice(-20) }); render(); } }
      if (ap === "bullet-off") { put({ bullets: d.bullets.filter(x => x.from !== `${d.cv.at}-${id}`) }); render(); }
      if (ap === "req-edit") { ui.reqs = d.match.requirements.map(({ text, type }) => ({ text, type })); render(); root.querySelector("[data-ap-req]")?.focus(); }
      if (ap === "req-cancel") { ui.reqs = null; render(); }
      if (ap === "req-del") { ui.reqs.splice(+id, 1); render(); }
      if (ap === "req-add") { ui.reqs.push({ text: "", type: "Bắt buộc" }); render(); [...root.querySelectorAll("[data-ap-req]")].at(-1).focus(); }
      if (ap === "cv-open") openDraft(d.cvs.find(c => c.id === id));
      if (ap === "cv-del" && await window.vvConfirm({ title: "Xoá bản CV này?", message: d.cvs.find(c => c.id === id).name, confirmLabel: "Xoá", tone: "danger" })) { put({ cvs: data().cvs.filter(c => c.id !== id) }); render(); }
      if (ap === "draft") openDraft();
      if (ap === "test") { put({ track: { ...d.track, cur: { set: id, end: Date.now() + T().minutes * 60000, answers: {} } } }); render(); scrollTo({ top: 0 }); }
      if (ap === "test-quit") { put({ track: { ...d.track, cur: null } }); render(); }
      if (ap === "app-new") { ui.edit = { status: STATUS[0] }; render(); root.querySelector('[name="company"]').focus(); }
      if (ap === "app-edit") { ui.edit = app; render(); }
      if (ap === "app-cancel") { ui.edit = null; render(); }
      if (ap === "app-del" && await window.vvConfirm({ title: "Xoá đơn này?", message: `${app.role} · ${app.company}`, confirmLabel: "Xoá", tone: "danger" })) { put({ apps: data().apps.filter(a => a.id !== id) }); ui.edit = null; render(); }
    });
  }
  let bound = false;
  return { render: () => {
    if (!bound) { bound = true; bind(el()); }
    const tab = new URLSearchParams(location.hash.split("?")[1] ?? "").get("tab");
    if (tab) { if (TABS.some(t => t[0] === tab)) put({ tab }); history.replaceState(null, "", "#/ung-tuyen"); }
    render();
  } };
})();
