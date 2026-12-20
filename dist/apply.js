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
  const draft = (() => { try { return { jd: "", cv: "", target: "", src: "paste", role: "", jdFile: "", cvFile: "", ...(JSON.parse(sessionStorage.getItem(DRAFT)) ?? {}) }; } catch { return { jd: "", cv: "", target: "" }; } })();
  const saveDraft = () => { try { sessionStorage.setItem(DRAFT, JSON.stringify(draft)); } catch { /* bỏ qua */ } };
  const ui = { busy: "", error: "", edit: null, lastTest: null, reqs: null, tools: [], filter: "all", jdErr: "", focusStep: false };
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
    return ev.length ? `Sẽ dùng kết quả ${ev.length} bài mô phỏng đã nộp của bạn.${ok < ev.length ? ` Trong đó ${ok} bài đạt từ 2 trên 4 tiêu chí trở lên, đủ để ghi vào CV.` : ""}` : `Bạn chưa có bài mô phỏng nào được chấm. Vẫn dùng được với CV, nhưng phần minh chứng sẽ mỏng.`;
  }

  async function ask(step, body, extra = {}) {
    ui.busy = step; ui.error = ""; render();
    let ok = false;
    try {
      const res = await fetch("/api/career", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ step, evidence: evidence(), ...body }) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "Không kết nối được. Thử lại sau ít phút.");
      const confirmed = !!body.requirements;
      // Lần xác nhận: công cụ và mục người dùng giữ/thêm là dữ liệu của trình duyệt, không gửi lại cho AI.
      put(step === "match" ? { match: { ...out, at: Date.now(), confirmed, tools: confirmed ? extra.tools ?? [] : out.tools ?? [], kept: extra.kept ?? [], ...(confirmed ? { confirmedAt: Date.now() } : {}) } } : { cv: { ...out, at: Date.now() } });
      if (step === "match") { ui.reqs = null; ui.role = null; ui.dirty = false; ui.reqEdit = null; ui.roleEdit = false; ui.toolAdd = false; ui.filter = "all"; }
      ok = true;
    } catch (e) { ui.error = e instanceof TypeError ? "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại." : e.message; }
    ui.busy = "";
    if (!location.hash.startsWith("#/ung-tuyen")) return;
    if (ok && step === "match") return toStep(body.requirements ? 3 : 2);
    render(); el().querySelector(ui.error ? ".ap-error" : ".ap-result")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  async function readDoc(file, into) {
    const what = into === "jd" ? "JD" : "CV";
    if (!/\.(pdf|txt)$/i.test(file.name)) return window.vvToast?.("Chỉ nhận file PDF hoặc TXT.", "error");
    if (file.size > 5 * 1024 * 1024) return window.vvToast?.("File lớn hơn 5 MB.", "error");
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
      if (!(await fill(into, text, what))) return;
      Object.assign(draft, { [into + "File"]: file.name, [into + "Sig"]: text }, into === "jd" ? { src: "paste", role: "" } : {});
      ui.jdErr = ""; saveDraft(); render();
      window.vvToast?.(`Đã đọc ${what} từ ${file.name}. Email và số điện thoại đã được che.`, "success");
    } catch { window.vvToast?.(`Không đọc được file này. Bạn dán nội dung ${what} vào ô nhé.`, "error"); }
  }

  // ---------- Khối dùng chung ----------
  const errorBox = () => ui.error ? `<p class="ap-error" role="alert">${escape(ui.error)}</p>` : "";
  const cvField = note => `<div class="ap-field"><label for="ap-cv">Nội dung CV <small>${note}</small></label>
      <textarea id="ap-cv" data-ap-draft="cv" rows="6" maxlength="10000" placeholder="Dán nội dung CV vào đây">${escape(draft.cv)}</textarea>
      <label class="ap-file">Hoặc chọn file PDF / TXT <input type="file" accept=".pdf,.txt" data-ap-file="cv"></label></div>
    <p class="ap-hint">Trước khi gửi, bạn sẽ xem lại dữ liệu và xác nhận. Email và số điện thoại được che; máy chủ VAOVIEC. không lưu CV và JD gốc.</p>`;
  const skeleton = text => `<div role="status"><p class="vv-skeleton-label">${text}</p><div class="vv-skeleton" aria-hidden="true"><i></i><i></i><i class="card"></i></div></div>`;
  function missionLinks(list) {
    return list.map(m => ({ m, x: missionBy(m.id) })).filter(r => r.x).map(({ m, x }) => {
      const p = progressOf(x);
      return `<li><a href="${escape(workspacePath(x.mission, x.role))}"><strong>${escape(x.role.role_name)}</strong></a> <span class="ap-tag ${p.tone}">${escape(p.label)}</span><p>${escape(m.why)}</p></li>`;
    }).join("");
  }

  // ---------- Đối chiếu JD: luồng 3 bước Nhập JD → Xác nhận yêu cầu → Kết quả (thiết kế lại 19/12/2026, docs/redesign-jd) ----------
  // Bước hiện tại nằm trên URL (#/ung-tuyen?buoc=1|2|3) để nút Back của trình duyệt quay lại bước trước.
  // Chưa có JD thật: dựng yêu cầu chung của nghề từ Career Map, người dùng sửa được trước khi gửi.
  const jdOf = x => `${x.role_name} (${x.role_name_vi})\n${x.role_description}\n\nCông việc:\n${x.daily_tasks.map(t => "- " + t).join("\n")}\n\nYêu cầu:\n${x.required_skills.map(t => "- " + t).join("\n")}\n\nCông cụ thường dùng: ${x.common_tools.join(", ")}`;
  const SAMPLE_JD = "Thực tập sinh Điều phối dự án CNTT (JD mẫu hư cấu)\nNhiệm vụ:\n- Cập nhật lịch, mốc tiến độ và trạng thái đầu việc\n- Tổ chức họp, ghi biên bản, theo dõi người phụ trách\n- Ghi nhận vấn đề, rủi ro và phụ thuộc giữa các nhóm\nYêu cầu:\n- Giao tiếp tốt, viết báo cáo rõ ràng\n- Biết Excel, ưu tiên đã dùng Jira hoặc Confluence";
  const labelOf = q => q.kind === "Nhiệm vụ" ? "Nhiệm vụ" : q.type === "Ưu tiên" ? "Ưu tiên" : "Yêu cầu";
  const cleanReq = ({ text, type, kind, quote }) => ({ text, type: type ?? "Bắt buộc", kind: kind ?? "Yêu cầu", quote: quote ?? "" });
  const nrm = s => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
  const fold = s => nrm(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const roleList = () => [...roles].sort((a, b) => a.role_name.localeCompare(b.role_name));
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const at = ts => { const t = new Date(ts); return `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")} · ${t.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })}`; };
  const I = {
    edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/></svg>',
    del: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
    upload: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
    mark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>'
  };
  // Trạng thái bài mô phỏng: MỘT nguồn duy nhất là missionInfo() (cùng nguồn với trang chủ và Career Map).
  function progressOf(x) {
    const s = x?.info.status, v = x && bestOf(x);
    if (s === "submitted" || (s !== "progress" && v)) return { key: "done", label: v ? `Đã nộp · ${v.score.pass}/${v.score.total} tiêu chí` : "Đã nộp", short: "Đã nộp", tone: "ok" };
    if (s === "progress") return { key: "doing", label: "Đang làm", short: "Đang làm", tone: "warn" };
    return { key: "new", label: "Chưa làm", short: "Chưa làm", tone: "" };
  }
  const isWarnStatus = s => s === "Chưa có minh chứng" || s === "Cần bổ sung minh chứng";

  // Bước đang xem: theo ?buoc=, nhưng không vượt quá bước đã mở được.
  function stepOf(d) {
    const m = d.match, max = !m ? 1 : m.confirmed ? 3 : 2;
    const q = +new URLSearchParams(location.hash.split("?")[1] ?? "").get("buoc");
    return q >= 1 && q <= 3 ? Math.min(q, max) : max;
  }
  function toStep(n, replace = false) {
    const h = "#/ung-tuyen?buoc=" + n;
    ui.focusStep = true; ui.jdErr = "";
    if (n === 2) { ui.reqs = null; ui.role = null; ui.reqEdit = null; ui.roleEdit = false; ui.toolAdd = false; }
    if (location.hash === h || replace) { if (location.hash !== h) history.replaceState(null, "", h); render(); }
    else location.hash = h; // hashchange → app.js vẽ lại trang → render()
  }
  // Sau khi đổi bước: cuộn về thanh tiến trình, đưa focus vào tiêu đề bước mới.
  function afterRender() {
    if (!ui.focusStep) return;
    ui.focusStep = false;
    requestAnimationFrame(() => {
      const bar = el().querySelector(".jd-progress"), h = el().querySelector("[data-step-h]");
      if (bar && bar.getBoundingClientRect().top < 64) bar.scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" });
      h?.focus({ preventScroll: true });
    });
  }

  const STEPS = [["Nhập JD", "Dán, tải file hoặc chọn nghề", "Sửa JD"], ["Xác nhận yêu cầu", "Sửa chỗ AI đọc sai", "Sửa yêu cầu"], ["Kết quả và kế hoạch", "Minh chứng, nhiệm vụ nên luyện", ""]];
  function progressHtml(step, d) {
    return `<ol class="jd-progress" aria-label="Tiến trình">${STEPS.map(([name, sub, edit], i) => {
      const n = i + 1, st = n < step ? "done" : n === step ? "cur" : "todo";
      const line = st === "done" ? `<a href="#/ung-tuyen?buoc=${n}" data-ap-step="${n}">${edit}</a>` : `<span>${n === 3 && st === "cur" && d.match ? `Xác nhận lúc ${at(d.match.confirmedAt ?? d.match.at)}` : sub}</span>`;
      return `<li class="jd-step ${st}"${st === "cur" ? ' aria-current="step"' : ""}><span class="jd-step-n" aria-hidden="true">${st === "done" ? I.check : n}</span><div><strong><span class="jd-step-of">Bước ${n}/3 · </span>${name}${st === "done" ? '<span class="sr-only"> (đã xong)</span>' : ""}</strong>${line}</div></li>`;
    }).join("")}</ol>`;
  }

  // ---------- Bước 1 ----------
  const drop = (into, big) => {
    const name = draft[into + "File"];
    return `<div class="jd-drop${big ? " big" : ""}" data-drop="${into}">
      <span class="jd-drop-ic">${I.upload}</span>
      <div><strong>${into === "jd" ? (big ? "Kéo thả file JD vào đây" : "Hoặc kéo thả file JD vào đây") : "Kéo thả file CV vào đây"}</strong><span>PDF hoặc TXT, tối đa 5 MB</span></div>
      <input type="file" id="jd-file-${into}" class="jd-file-in" accept=".pdf,.txt" data-ap-file="${into}"><label for="jd-file-${into}" class="jd-btn-outline">Chọn file</label>
      ${name ? `<p class="jd-chip-file">${I.file}<span>${escape(name)}</span><button type="button" data-ap="file-clear" data-id="${into}" aria-label="Bỏ chọn file ${escape(name)}">${I.x}</button></p>` : ""}</div>`;
  };
  const errFor = id => ui.jdErr ? `<p class="jd-err" id="${id}" role="alert">${escape(ui.jdErr)}</p>` : "";
  function comboHtml() {
    const r = draft.role && roles.find(x => x.role_slug === draft.role);
    if (r) return `<div class="jd-using"><div><span>Đang dùng yêu cầu chung của nghề</span><strong>${escape(r.role_name)}</strong><small>${escape(r.role_name_vi ?? "")}</small></div>
      <button type="button" class="jd-btn-ghost" data-ap="role-change">Đổi</button></div>
      <p class="jd-tip">Mẫu JD của nghề đã được đổ vào ô JD. <button type="button" class="jd-textbtn" data-ap-src="paste">Xem và sửa nội dung JD</button></p>`;
    return `<label for="jd-role-in">Chọn nghề</label>
      <div class="jd-combo"><input id="jd-role-in" type="text" role="combobox" aria-expanded="false" aria-controls="jd-role-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="Gõ để tìm, ví dụ: IT Project" aria-describedby="jd-role-tip${ui.jdErr ? " jd-err-role" : ""}">
        <ul id="jd-role-list" role="listbox" aria-label="Nghề" hidden></ul></div>
      <p class="jd-tip" id="jd-role-tip">Chỉ áp dụng khi bạn chọn hẳn một nghề (Enter hoặc bấm vào tên nghề). Ô JD đang có chữ thì sẽ hỏi trước khi ghi đè.</p>${errFor("jd-err-role")}`;
  }
  function panelHtml() {
    const src = draft.src || "paste";
    if (src === "file") return `${drop("jd", true)}${errFor("jd-err-file")}`;
    if (src === "role") return comboHtml();
    return `<label for="ap-jd">Nội dung mô tả công việc</label>
      <textarea id="ap-jd" data-ap-draft="jd" maxlength="8000" aria-describedby="jd-jd-tip${ui.jdErr ? " jd-err-jd" : ""}"${ui.jdErr ? ' aria-invalid="true"' : ""} placeholder="Ví dụ: Business Analyst Intern. Nhiệm vụ: làm rõ yêu cầu, mô tả quy trình, viết user story. Yêu cầu: tư duy phân tích, giao tiếp, biết SQL là lợi thế.">${escape(draft.jd)}</textarea>
      ${errFor("jd-err-jd")}
      <div class="jd-under" id="jd-jd-tip"><span>Mẹo: dán cả phần Nhiệm vụ và Yêu cầu để AI đọc đủ.</span><span data-jd-count>${draft.jd.length.toLocaleString("vi-VN")} ký tự</span></div>
      ${drop("jd", false)}`;
  }
  function evidenceCard() {
    const mine = playableMissions().filter(x => progressOf(x).key !== "new" || x.info.status === "progress").sort((a, b) => b.info.updatedAt - a.info.updatedAt);
    const sent = evidence().length;
    if (!mine.length) return `<div class="jd-ev"><strong>Bạn chưa làm bài mô phỏng nào</strong><p>Vẫn đối chiếu được với CV, nhưng phần minh chứng sẽ mỏng. <a href="#/trai-nghiem">Thử một mô phỏng</a></p></div>`;
    return `<div class="jd-ev"><strong>${sent ? `AI sẽ đối chiếu thêm với ${sent} bài mô phỏng đã nộp của bạn` : "Bài mô phỏng của bạn"}</strong>
      <ul>${mine.slice(0, 5).map(x => { const p = progressOf(x); return `<li><span>${escape(x.role.role_name)}</span><span class="jd-pill ${p.tone}">${p.short}</span></li>`; }).join("")}</ul>
      <p>AI chỉ đọc bài đã nộp; bài đang làm chưa được tính. Bài đạt từ 2 trên 4 tiêu chí trở lên mới nên ghi vào CV.</p></div>`;
  }
  function goalHtml(d) {
    const g = d.goal;
    if (!g?.role) return "";
    const done = g.reqs.filter(r => r.mission && missionBy(r.mission) && bestOf(missionBy(r.mission)));
    const next = g.reqs.find(r => r.mission && missionBy(r.mission) && !bestOf(missionBy(r.mission))) ?? g.reqs.find(r => !r.mission);
    return `<aside class="jd-goal" aria-label="JD mục tiêu đã lưu"><div><span class="jd-pill task">JD MỤC TIÊU</span><strong>${escape(g.role)}</strong>
      <p>${done.length ? `Đã luyện: ${escape(done.map(r => r.text).slice(0, 2).join(", "))}` : "Chưa luyện yêu cầu nào."}${next ? ` · Tiếp theo: ${escape(next.text)}` : ""}</p></div>
      <div class="jd-goal-act">${d.match?.role === g.role && d.match.confirmed ? '<button type="button" class="jd-btn-ghost" data-ap="goal-open">Tiếp tục chuẩn bị</button>' : ""}<button type="button" class="jd-textbtn" data-ap="goal-del">Bỏ mục tiêu</button></div></aside>`;
  }
  function step1(d) {
    const src = draft.src || "paste", TABS_SRC = [["paste", "Dán JD"], ["file", "Tải file"], ["role", "Chưa có JD? Chọn nghề"]];
    return `${goalHtml(d)}<section class="jd-card" aria-labelledby="jd-s1-h"><form data-ap-form="match" novalidate>
      <div class="jd-cols">
        <div class="jd-main">
          <h2 id="jd-s1-h" tabindex="-1" data-step-h>Bạn ứng tuyển vị trí nào?</h2>
          <div class="jd-src" role="tablist" aria-label="Nguồn JD">${TABS_SRC.map(([k, l]) => `<button type="button" role="tab" id="jd-tab-${k}" aria-controls="jd-panel" aria-selected="${src === k}" tabindex="${src === k ? 0 : -1}" data-ap-src="${k}">${l}</button>`).join("")}</div>
          <div class="jd-panel" id="jd-panel" role="tabpanel" aria-labelledby="jd-tab-${src}">${panelHtml()}</div>
        </div>
        <div class="jd-side">
          <div class="jd-side-head"><label for="ap-cv">CV của bạn</label><span class="jd-pill">Không bắt buộc</span></div>
          <textarea id="ap-cv" data-ap-draft="cv" maxlength="10000" placeholder="Dán nội dung CV để đối chiếu chính xác hơn">${escape(draft.cv)}</textarea>
          <div class="jd-cv-act"><input type="file" id="jd-file-cv" class="jd-file-in" accept=".pdf,.txt" data-ap-file="cv"><label for="jd-file-cv" class="jd-btn-soft">${I.upload}Tải file CV</label><button type="button" class="jd-btn-soft" data-ap="cv-graded">Dùng CV đã chấm</button></div>
          ${draft.cvFile ? `<p class="jd-chip-file">${I.file}<span>${escape(draft.cvFile)}</span><button type="button" data-ap="file-clear" data-id="cv" aria-label="Bỏ chọn file ${escape(draft.cvFile)}">${I.x}</button></p>` : ""}
          ${evidenceCard()}
          <p class="jd-privacy">${I.lock}<span>Email và số điện thoại được che trước khi gửi cho AI. Máy chủ VAOVIEC. không lưu CV và JD gốc.</span></p>
        </div>
      </div>
      ${ui.busy === "match" ? `<div class="jd-busy">${skeleton("Đang đọc JD và tìm minh chứng… thường mất 5–20 giây.")}</div>` : ""}
      ${errorBox()}
      <div class="jd-bar"><button type="button" class="jd-textbtn" data-ap="jd-sample">Dùng JD mẫu</button>
        <div><span class="jd-bar-note">Bước tiếp: bạn sẽ xem lại yêu cầu trước khi đối chiếu</span><button class="hub-btn jd-go" ${ui.busy ? "disabled" : ""}>${ui.busy === "match" ? "Đang phân tích…" : 'Phân tích JD <span aria-hidden="true">→</span>'}</button></div></div>
    </form></section>`;
  }

  // ---------- Bước 2 ----------
  function initReqs(m) {
    if (ui.reqs) return;
    const kept = new Set(m.kept ?? []), jd = nrm(draft.jd);
    ui.reqs = m.requirements.map(r => {
      const q = cleanReq(r), keep = kept.has(q.text);
      // Cờ "AI tự suy ra": không có câu gốc, hoặc câu gốc không tìm thấy trong JD đang có.
      // TODO(backend): khi /api/career trả cờ riêng cho mục suy ra, dùng cờ đó thay cho phép dò này.
      return { ...q, added: keep && !q.quote, inferred: !keep && (!q.quote || (!!jd && !jd.includes(nrm(q.quote).slice(0, 50)))) };
    });
    ui.tools = (m.tools ?? []).map(t => ({ name: t.name, type: t.type === "Ưu tiên" ? "Ưu tiên" : "Bắt buộc", mission: t.mission ?? "" }));
    ui.role ??= m.role ?? "";
    // Đã nộp thêm bài sau lần đối chiếu: xác nhận lại sẽ đối chiếu lại để cập nhật minh chứng.
    ui.dirty = playableMissions().some(x => x.info.lastSubmittedAt > m.at);
  }
  function itemHtml(q, i) {
    const t = escape(q.text);
    if (ui.reqEdit === i) return `<li class="jd-item editing"><form data-ap-form="req" data-i="${i}" class="jd-edit">
        <label for="jd-e-text">Nội dung</label><input id="jd-e-text" name="text" maxlength="240" value="${t}" required>
        <div class="jd-edit-row"><label>Loại<select name="kind">${["Nhiệm vụ", "Yêu cầu"].map(k => `<option${k === q.kind ? " selected" : ""}>${k}</option>`).join("")}</select></label>
          <label>Mức<select name="type">${["Bắt buộc", "Ưu tiên"].map(k => `<option${k === q.type ? " selected" : ""}>${k}</option>`).join("")}</select></label>
          <span class="jd-edit-btns"><button type="button" class="jd-btn-ghost" data-ap="req-cancel">Huỷ</button><button class="hub-btn">Lưu</button></span></div>
        <p class="jd-tip">Enter để lưu, Esc để huỷ.</p></form></li>`;
    const st = q.inferred ? '<span class="jd-item-st warn">AI tự suy ra, JD không ghi rõ: giữ hay xoá?</span>'
      : q.added || q.kept ? '<span class="jd-item-st">Bạn đã xác nhận</span>'
      : `<span class="jd-item-st ok">${I.check}Có trong JD${q.type === "Ưu tiên" ? " · ưu tiên" : ""}</span>`;
    return `<li class="jd-item${q.inferred ? " inferred" : ""}"${q.quote ? ` title="JD ghi: ${escape(q.quote)}"` : ""}><div><strong>${t}</strong>${st}</div>
      ${q.inferred ? `<button type="button" class="jd-keep" data-ap="req-keep" data-id="${i}" aria-label="Giữ: ${t}">Giữ</button>` : ""}
      <button type="button" class="jd-icon" data-ap="req-open" data-id="${i}" aria-label="Sửa: ${t}">${I.edit}</button>
      <button type="button" class="jd-icon" data-ap="req-del" data-id="${i}" aria-label="Xoá: ${t}">${I.del}</button></li>`;
  }
  function step2(d) {
    const m = d.match;
    initReqs(m);
    const idx = ui.reqs.map((q, i) => [q, i]), tasks = idx.filter(([q]) => q.kind === "Nhiệm vụ"), reqs = idx.filter(([q]) => q.kind !== "Nhiệm vụ");
    const decide = ui.reqs.filter(q => q.inferred).length, total = ui.reqs.filter(q => q.text.trim()).length + ui.tools.length;
    const group = (title, list, empty) => `<div class="jd-group"><h3>${title}</h3>${list.length ? `<ul class="jd-items">${list.map(([q, i]) => itemHtml(q, i)).join("")}</ul>` : `<p class="jd-tip">${empty}</p>`}</div>`;
    return `<section class="jd-card" aria-labelledby="jd-s2-h">
      <div class="jd-head">
        <div class="jd-head-main"><p class="jd-eyebrow">AI ĐỌC ĐƯỢC TỪ JD</p>
          ${ui.roleEdit ? `<form data-ap-form="role" class="jd-roleform"><label class="sr-only" for="ap-role">Tên vị trí</label><input id="ap-role" name="role" maxlength="120" value="${escape(ui.role)}"><button class="hub-btn">Lưu</button><button type="button" class="jd-btn-ghost" data-ap="role-cancel">Huỷ</button></form>`
            : `<div class="jd-title"><h2 id="jd-s2-h" tabindex="-1" data-step-h>${escape(ui.role || "Vị trí trong JD")}</h2><button type="button" class="jd-icon bordered" data-ap="role-edit" aria-label="Sửa tên vị trí">${I.edit}</button></div>`}
          <p>Chỉ giữ điều JD thực sự ghi. Sửa nhãn hoặc xoá mục đọc sai trước khi đối chiếu với hồ sơ của bạn.</p></div>
        <div class="jd-counts"><span class="task">${tasks.length} nhiệm vụ</span><span class="req">${reqs.length} yêu cầu</span><span class="tool">${ui.tools.length} công cụ</span></div>
      </div>
      <div class="jd-body2">
        ${group("Nhiệm vụ hằng ngày", tasks, "AI không thấy nhiệm vụ nào. Bấm Thêm nếu JD có ghi.")}
        ${group("Yêu cầu ứng viên", reqs, "AI không thấy yêu cầu nào. Bấm Thêm nếu JD có ghi.")}
        <div class="jd-group"><h3>Công cụ</h3><ul class="jd-tools">${ui.tools.map((t, i) => `<li class="jd-tool"><span>${escape(t.name)}</span>${t.type === "Ưu tiên" ? "<small>ưu tiên</small>" : ""}<button type="button" data-ap="tool-del" data-id="${i}" aria-label="Xoá công cụ ${escape(t.name)}">${I.x}</button></li>`).join("")}
          <li>${ui.toolAdd ? `<form data-ap-form="tool" class="jd-toolform"><label class="sr-only" for="jd-tool-in">Tên công cụ</label><input id="jd-tool-in" name="name" maxlength="60" placeholder="Ví dụ: Jira" required><label class="jd-toolpref"><input type="checkbox" name="pref"> ưu tiên</label><button class="hub-btn">Thêm</button><button type="button" class="jd-btn-ghost" data-ap="tool-cancel">Huỷ</button></form>`
            : ui.tools.length < 10 ? '<button type="button" class="jd-dashed pill" data-ap="tool-add">+ Thêm công cụ</button>' : ""}</li></ul></div>
        ${ui.reqs.length < 10 && ui.reqEdit == null ? '<button type="button" class="jd-dashed" data-ap="req-add">+ Thêm nhiệm vụ hoặc yêu cầu</button>' : ""}
      </div>
      ${ui.busy === "match" ? `<div class="jd-busy">${skeleton("Đang đối chiếu yêu cầu với CV và bài làm… thường mất 5–20 giây.")}</div>` : ""}
      ${errorBox()}
      <div class="jd-bar alt"><button type="button" class="jd-btn-ghost lg" data-ap-step="1"><span aria-hidden="true">←</span> Quay lại sửa JD</button>
        <div>${decide ? `<span class="jd-bar-warn">${decide} mục cần bạn quyết định</span>` : ""}<button type="button" class="hub-btn jd-go" data-ap="req-confirm" ${ui.busy || ui.reqEdit != null || ui.toolAdd || ui.roleEdit || !ui.reqs.length ? "disabled" : ""}>${ui.busy === "match" ? "Đang đối chiếu…" : `Xác nhận ${total} mục <span aria-hidden="true">→</span>`}</button></div></div>
    </section>`;
  }

  // ---------- Bước 3 ----------
  function nextMission(m) {
    const ids = [...m.missions.map(x => x.id), ...m.requirements.filter(r => r.status !== "Có minh chứng").map(r => r.mission)].filter(id => id && missionBy(id));
    const id = ids.find(i => progressOf(missionBy(i)).key !== "done") ?? ids[0];
    return id ? missionBy(id) : null;
  }
  function step3(d) {
    const m = d.match, purpose = d.jdPurpose === "learn" ? "learn" : "apply";
    const rank = r => purpose === "learn" ? (r.kind === "Nhiệm vụ" ? 0 : 1) : (r.type === "Bắt buộc" ? 0 : 2) + (r.status === "Có minh chứng" ? 1 : 0);
    const all = m.requirements.map((r, i) => ({ ...r, i })).sort((a, b) => rank(a) - rank(b) || a.i - b.i);
    const bucket = r => r.status === "Có minh chứng" ? "has" : r.status === "Chưa đánh giá được" ? "unknown" : "none";
    const cnt = { all: all.length, has: 0, none: 0, unknown: 0 };
    all.forEach(r => cnt[bucket(r)]++);
    const filter = cnt[ui.filter] ? ui.filter : "all", rows = all.filter(r => filter === "all" || bucket(r) === filter);
    const pct = cnt.all ? cnt.has / cnt.all : 0, C = 2 * Math.PI * 56;
    const headline = cnt.has === 0 ? "Bạn mới ở vạch xuất phát" : pct < .5 ? "Đã có nền, cần thêm minh chứng" : "Gần sẵn sàng";
    const x = nextMission(m), p = x && progressOf(x), trains = x ? m.requirements.filter(r => r.mission === x.id).map(r => r.text) : [];
    const noTask = [...m.requirements.filter(r => !(r.mission && missionBy(r.mission))).map(r => r.text), ...(m.tools ?? []).filter(t => !(t.mission && missionBy(t.mission))).map(t => t.name)];
    const newer = playableMissions().some(y => y.info.lastSubmittedAt > m.at);
    const saved = d.goal?.role && d.goal.role === m.role && d.goal.at >= m.at;
    const tone = { "Có minh chứng": "ok", "Cần bổ sung minh chứng": "warn", "Chưa có minh chứng": "err" };
    const where = r => { const y = r.mission && missionBy(r.mission); return y ? `<a href="${escape(workspacePath(y.mission, y.role))}">Mô phỏng ${escape(y.role.role_name)}</a><small>${progressOf(y).short}</small>` : '<span class="jd-muted">Chưa có bài luyện</span>'; };
    const fbtn = (k, l) => k === "all" || cnt[k] ? `<button type="button" data-ap="filter" data-id="${k}" aria-pressed="${filter === k}">${l} <b>${cnt[k]}</b></button>` : "";
    return `<div class="jd-s3">
      <div class="jd-s3-head"><h2 id="jd-s3-h" tabindex="-1" data-step-h>Kết quả cho <em>${escape(m.role || "vị trí trong JD")}</em></h2>
        <div class="jd-radio" role="radiogroup" aria-label="Mục tiêu">${[["learn", "Tôi muốn hiểu công việc"], ["apply", "Tôi muốn chuẩn bị ứng tuyển"]].map(([k, l]) => `<button type="button" role="radio" aria-checked="${purpose === k}" tabindex="${purpose === k ? 0 : -1}" data-ap="purpose" data-id="${k}">${l}</button>`).join("")}</div></div>
      ${newer ? '<p class="ap-note">Bạn đã nộp thêm bài sau lần đối chiếu này. Bấm "Sửa yêu cầu" trên thanh tiến trình rồi xác nhận lại để cập nhật minh chứng.</p>' : ""}
      <div class="jd-duo">
        <section class="jd-sum" aria-label="Tổng quan">
          <svg class="jd-ring" viewBox="0 0 132 132" role="img" aria-label="${cnt.has} trên ${cnt.all} yêu cầu có minh chứng"><circle cx="66" cy="66" r="56" class="bg"/>${cnt.has ? `<circle cx="66" cy="66" r="56" class="val" stroke-dasharray="${(pct * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 66 66)"/>` : ""}<text x="66" y="68" text-anchor="middle" class="big">${cnt.has}/${cnt.all}</text><text x="66" y="90" text-anchor="middle" class="small">có minh chứng</text></svg>
          <div><h3>${headline}</h3><p>${escape(m.summary || "")}</p>
            <p class="jd-counts sm"><span class="ok">${cnt.has} có minh chứng</span><span class="err">${cnt.none} chưa có</span><span class="tool">${cnt.unknown} chưa đánh giá được</span></p></div>
        </section>
        <section class="jd-nextcard" aria-label="Nên làm tiếp"><p class="jd-eyebrow">NÊN LÀM TIẾP</p>
          ${x ? `<h3>${escape(x.mission.caseName || x.role.role_name)}</h3>
            <p class="jd-nextmeta"><span>${escape(x.role.role_name)}</span><span class="st ${p.tone}">${p.label}</span>${x.mission.duration ? `<span>${escape(x.mission.duration)}</span>` : ""}</p>
            <p>${trains.length ? `Bài này luyện ${trains.length} yêu cầu của JD: ${escape(trains.slice(0, 3).join("; "))}${trains.length > 3 ? "…" : "."}` : escape(m.missions.find(y => y.id === x.id)?.why || "Bài mô phỏng gần nhất với các yêu cầu còn thiếu minh chứng.")}</p>
            <a class="jd-white-btn" href="${escape(workspacePath(x.mission, x.role))}${p.key === "done" ? "#result" : ""}">${p.key === "doing" ? "Tiếp tục mô phỏng" : p.key === "done" ? "Xem lại bài đã nộp" : "Bắt đầu mô phỏng"} <span aria-hidden="true">→</span></a>`
            : `<h3>Chưa có mô phỏng khớp JD này</h3><p>Xem các yêu cầu chưa có bài luyện bên dưới và tự luyện theo gợi ý.</p><a class="jd-white-btn" href="#/trai-nghiem">Xem các mô phỏng <span aria-hidden="true">→</span></a>`}
        </section>
      </div>
      <section class="jd-table-card" aria-labelledby="jd-tb-h">
        <div class="jd-table-head"><h3 id="jd-tb-h">Yêu cầu JD và minh chứng</h3><div class="jd-filters" role="group" aria-label="Lọc theo trạng thái">${fbtn("all", "Tất cả")}${fbtn("none", "Chưa có")}${fbtn("has", "Có minh chứng")}${fbtn("unknown", "Chưa đánh giá được")}</div></div>
        <div class="jd-scroll"><table class="jd-table"><thead><tr><th scope="col">Yêu cầu</th><th scope="col">Loại</th><th scope="col">Trạng thái</th><th scope="col">Luyện ở đâu</th></tr></thead><tbody>
          ${rows.map(r => `<tr><th scope="row">${escape(r.text)}${r.status === "Có minh chứng" && r.why ? `<details class="jd-proof"><summary>Xem minh chứng</summary><p>${escape(r.why)}</p></details>` : r.status === "Cần bổ sung minh chứng" && r.why ? `<small>${escape(r.why)}</small>` : ""}</th>
            <td data-label="Loại"><span class="jd-pill ${r.kind === "Nhiệm vụ" ? "task" : "req"}">${labelOf(r)}</span></td>
            <td data-label="Trạng thái"><span class="jd-pill ${tone[r.status] ?? "tool"}">${escape(r.status)}</span></td>
            <td data-label="Luyện ở đâu" class="jd-where">${where(r)}</td></tr>`).join("")}
        </tbody></table></div>
        ${cnt.none || cnt.unknown ? `<p class="jd-table-foot">${[cnt.none && "“Chưa có minh chứng”: không thấy thông tin trong CV và các bài mô phỏng đã làm.", cnt.unknown && "“Chưa đánh giá được” nghĩa là thiếu dữ liệu để kết luận, không có nghĩa bạn thiếu kỹ năng."].filter(Boolean).join(" ")}</p>` : ""}
      </section>
      ${noTask.length ? `<section class="jd-warn" aria-label="Chưa có bài luyện">${I.info}<div><h3>VAOVIEC. chưa có mô phỏng cho: ${escape(noTask.slice(0, 6).join(", "))}${noTask.length > 6 ? ` và ${noTask.length - 6} mục khác` : ""}</h3><p>${escape(m.no_mission_note || "Tự làm một bài tập nhỏ cho từng mục này (ví dụ dựng một bảng hoặc tài liệu mẫu cho dự án giả định) để có chuyện kể khi phỏng vấn.")}</p></div></section>` : ""}
      <section class="jd-next" aria-labelledby="jd-next-h"><h3 id="jd-next-h">Bước tiếp theo với JD này</h3>
        <div class="jd-next-grid">
          <button type="button" class="jd-feat main" data-ap="to-cv">${I.doc}<strong>Chuẩn bị CV cho vị trí này</strong><span>Viết lại kinh nghiệm theo đúng yêu cầu JD.</span></button>
          <a class="jd-feat" href="#/luyen-tap?tab=phongvan">${I.chat}<strong>Luyện phỏng vấn theo JD</strong><span>Tập trả lời phỏng vấn với AI trước khi nộp.</span></a>
          <button type="button" class="jd-feat" data-ap="track-jd">${I.list}<strong>Lưu vào Theo dõi đơn</strong><span>Theo dõi hạn nộp và trạng thái đơn.</span></button>
          <button type="button" class="jd-feat" data-ap="goal-save" ${saved ? 'aria-disabled="true"' : ""}>${I.mark}<strong>${saved ? "Đã lưu làm JD mục tiêu" : "Lưu làm JD mục tiêu"}</strong><span>Hiện ở đầu tab Đối chiếu JD để bạn theo dõi việc đã luyện.</span></button>
        </div></section>
      <p class="jd-foot">Kết quả do AI tổng hợp để bạn chuẩn bị, không dự đoán bạn có được nhận hay không.</p></div>`;
  }
  function jdView(d) {
    const s = stepOf(d);
    return s === 3 ? step3(d) : s === 2 ? step2(d) : step1(d);
  }
  function heroHtml(d) {
    const jd = d.tab === "jd";
    return `<section class="jd-hero"><div class="jd-hero-top"><div class="jd-hero-text"><p class="jd-eyebrow">CHUẨN BỊ ỨNG TUYỂN</p>
        <h1>${jd ? "Chuẩn bị theo <em>JD của bạn</em>" : "Chuẩn bị ứng tuyển"}</h1>
        <p class="jd-lead">${jd ? "Dán tin tuyển dụng, kiểm tra yêu cầu AI đọc được, rồi xem mình đã có minh chứng gì và nên luyện nhiệm vụ nào." : "Dùng chính bài mô phỏng bạn đã làm để chuẩn bị CV, bài test và phỏng vấn."}</p></div>
      <nav class="jd-tabs" aria-label="Công cụ ứng tuyển">${TABS.map(([k, l]) => `<a href="#/ung-tuyen?tab=${k}" data-ap-tab="${k}"${d.tab === k ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav></div>
      ${jd ? progressHtml(stepOf(d), d) : ""}</section>`;
  }

  // Ô chọn nghề có tìm kiếm (combobox): gõ chỉ lọc danh sách; chỉ áp dụng khi chọn hẳn bằng Enter hoặc bấm.
  const combo = { list: [], active: -1 };
  function comboFilter(input, open = true) {
    const q = fold(input.value), ul = el().querySelector("#jd-role-list");
    combo.list = roleList().filter(r => !q || fold(`${r.role_name} ${r.role_name_vi ?? ""} ${(r.search_aliases ?? []).join(" ")}`).includes(q)).slice(0, 60);
    combo.active = combo.list.length ? 0 : -1;
    ul.innerHTML = combo.list.length ? combo.list.map((r, i) => `<li role="option" id="jd-opt-${i}" data-i="${i}" aria-selected="${i === combo.active}">${escape(r.role_name)}${r.role_name_vi ? `<small>${escape(r.role_name_vi)}</small>` : ""}</li>`).join("") : '<li class="jd-none" aria-disabled="true">Không tìm thấy nghề phù hợp</li>';
    ul.hidden = !open; input.setAttribute("aria-expanded", String(open));
    comboActive(input);
  }
  function comboActive(input) {
    const ul = el().querySelector("#jd-role-list");
    ul.querySelectorAll("[role=option]").forEach(li => li.setAttribute("aria-selected", String(+li.dataset.i === combo.active)));
    const cur = ul.querySelector(`#jd-opt-${combo.active}`);
    if (cur) { input.setAttribute("aria-activedescendant", cur.id); cur.scrollIntoView({ block: "nearest" }); } else input.removeAttribute("aria-activedescendant");
  }
  function comboClose(input) { const ul = el().querySelector("#jd-role-list"); if (ul) ul.hidden = true; input?.setAttribute("aria-expanded", "false"); input?.removeAttribute("aria-activedescendant"); }
  async function pickRole(r) {
    const tpl = jdOf(r);
    if (draft.jd.trim() && draft.jd.trim() !== tpl.trim()) {
      const ok = await window.vvConfirm({ title: "Thay nội dung JD đang có?", message: `Ô JD đang có chữ. Dùng yêu cầu chung của nghề ${r.role_name} sẽ ghi đè nội dung này.`, confirmLabel: "Ghi đè", cancelLabel: "Giữ JD hiện tại" });
      if (!ok) return el().querySelector("#jd-role-in")?.focus();
    }
    draft.role = r.role_slug; draft.jd = tpl; draft.jdFile = ""; ui.jdErr = ""; saveDraft(); render();
    el().querySelector('[data-ap="role-change"]')?.focus();
  }
  // Ghi đè ô JD/CV: hỏi trước nếu đang có chữ khác.
  async function fill(into, text, what) {
    const cur = (draft[into] || "").trim();
    if (cur && cur !== text.trim() && !(await window.vvConfirm({ title: `Thay nội dung ${what} đang có?`, message: `Ô ${what} đang có chữ. Tiếp tục sẽ ghi đè nội dung này.`, confirmLabel: "Ghi đè", cancelLabel: "Huỷ" }))) return false;
    draft[into] = text; saveDraft(); return true;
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
    root.innerHTML = `${heroHtml(d)}
      <div class="ap-body${d.tab === "jd" ? " jd-body" : ""}">${{ jd: jdView, cv: cvView, luyen: trackView, don: appsView }[d.tab]?.(d) ?? jdView(d)}</div>`;
    if (d.tab === "jd") lastStep = stepOf(d);
    afterRender();
  }
  const go = tab => {
    ui.error = ""; ui.edit = null; ui.jdErr = ""; put({ tab });
    if (/[?&]buoc=/.test(location.hash)) history.replaceState(null, "", "#/ung-tuyen");
    render();
  };
  // Phân tích JD: kiểm tra dữ liệu TRƯỚC khi mở hộp gửi AI (lỗi 1b-1).
  function checkJd(root) {
    const jd = draft.jd.trim(), src = draft.src || "paste";
    ui.jdErr = !jd ? "Dán JD, tải file hoặc chọn một nghề." : jd.length < 80 ? `JD còn ngắn (${jd.length} ký tự). Dán đầy đủ phần Nhiệm vụ và Yêu cầu, tối thiểu 80 ký tự.` : "";
    if (!ui.jdErr) return true;
    if (src === "role" && jd) { draft.src = "paste"; saveDraft(); }
    render();
    const f = root.querySelector("#ap-jd, #jd-role-in, #jd-file-jd");
    f?.focus(); f?.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" });
    return false;
  }
  function onDrop(root) {
    root.addEventListener("dragover", e => { const z = e.target.closest("[data-drop]"); if (z) { e.preventDefault(); z.classList.add("over"); } });
    root.addEventListener("dragleave", e => e.target.closest("[data-drop]")?.classList.remove("over"));
    root.addEventListener("drop", e => {
      const z = e.target.closest("[data-drop]"); if (!z) return;
      e.preventDefault(); z.classList.remove("over");
      const f = e.dataTransfer.files[0]; if (f) readDoc(f, z.dataset.drop);
    });
  }
  function bind(root) {
    onDrop(root);
    root.addEventListener("input", e => {
      const k = e.target.dataset.apDraft;
      if (k) {
        draft[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value; saveDraft();
        if (k === "jd") { root.querySelector("[data-jd-count]")?.replaceChildren(`${draft.jd.length.toLocaleString("vi-VN")} ký tự`); if (ui.jdErr && draft.jd.trim()) { ui.jdErr = ""; root.querySelector("#jd-err-jd")?.remove(); e.target.removeAttribute("aria-invalid"); } }
      }
      if (e.target.id === "jd-role-in") comboFilter(e.target);
    });
    root.addEventListener("focusin", e => { if (e.target.id === "jd-role-in" && e.target.getAttribute("aria-expanded") !== "true") comboFilter(e.target); });
    root.addEventListener("focusout", e => { if (e.target.id === "jd-role-in") setTimeout(() => { if (!root.querySelector(".jd-combo")?.contains(document.activeElement)) comboClose(root.querySelector("#jd-role-in")); }, 120); });
    root.addEventListener("mousedown", e => { if (e.target.closest("#jd-role-list")) e.preventDefault(); }); // giữ focus ở ô tìm
    root.addEventListener("keydown", e => {
      const t = e.target;
      if (t.id === "jd-role-in") {
        const ul = root.querySelector("#jd-role-list"), open = !ul.hidden;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!open) return comboFilter(t); const n = combo.list.length; if (n) { combo.active = (combo.active + (e.key === "ArrowDown" ? 1 : n - 1)) % n; comboActive(t); } }
        else if (e.key === "Enter") { e.preventDefault(); if (open && combo.list[combo.active]) { comboClose(t); pickRole(combo.list[combo.active]); } }
        else if (e.key === "Escape") { if (open) { e.preventDefault(); comboClose(t); } }
        return;
      }
      // Bộ chuyển nguồn JD và bộ chọn mục tiêu: di chuyển bằng phím mũi tên.
      const grp = t.closest('[role="tablist"], [role="radiogroup"]');
      if (grp && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        const items = [...grp.querySelectorAll('[role="tab"], [role="radio"]')], i = items.indexOf(t);
        const j = e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (i + (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : items.length - 1)) % items.length;
        e.preventDefault(); items[j].click(); root.querySelector(`[data-ap-src="${items[j].dataset.apSrc}"][role=tab], [data-ap="purpose"][data-id="${items[j].dataset.id}"]`)?.focus();
        return;
      }
      if (e.key === "Escape" && t.closest('[data-ap-form="req"], [data-ap-form="tool"], [data-ap-form="role"]')) {
        e.preventDefault();
        const f = t.closest("form").dataset.apForm;
        root.querySelector(`[data-ap="${f === "req" ? "req-cancel" : f === "tool" ? "tool-cancel" : "role-cancel"}"]`)?.click();
      }
    });
    root.addEventListener("change", e => {
      const t = e.target, d = data();
      if (t.matches("[data-ap-file]") && t.files[0]) { readDoc(t.files[0], t.dataset.apFile); t.value = ""; }
      if (t.matches("[data-ap-role]")) { put({ track: { ...d.track, mission: t.value } }); render(); root.querySelector("[data-ap-role]").focus(); }
      if (t.dataset.apQ) { d.track.cur.answers[t.dataset.apQ] = +t.value; put({ track: d.track }); }
      if (t.dataset.apStatus) { put({ apps: d.apps.map(a => a.id === t.dataset.apStatus ? { ...a, status: t.value } : a) }); render(); root.querySelector(`[data-ap-status="${t.dataset.apStatus}"]`)?.focus(); }
    });
    root.addEventListener("submit", async e => {
      e.preventDefault();
      const kind = e.target.dataset.apForm;
      if (kind === "match" || kind === "cv") {
        if (ui.busy) return;
        if (kind === "match" && !checkJd(root)) return;
        // Màn xác nhận dữ liệu gửi AI (tab "chỗ tick đồng ý" mục 2): Quay lại sửa / Đồng ý và phân tích.
        const n = t => t ? `${t.length.toLocaleString("vi-VN")} ký tự` : "";
        const ev = evidence().length;
        const parts = kind === "match" ? [draft.jd && `JD (${n(draft.jd)})`, draft.cv && `CV (${n(draft.cv)})`] : [draft.target && `vị trí mục tiêu (${n(draft.target)})`, draft.cv && `CV (${n(draft.cv)})`];
        parts.push(ev && `trích đoạn ${ev} bài mô phỏng`);
        const ok = await (window.vvConfirm?.({ title: "Gửi cho AI phân tích?", message: `Sẽ gửi ${parts.filter(Boolean).join(", ") || "nội dung bạn nhập"} tới Gemini của Google. Email và số điện thoại đã được che. Máy chủ VAOVIEC. không lưu CV và JD gốc; kết quả phân tích được lưu cùng hồ sơ của bạn.`, confirmLabel: "Đồng ý và phân tích", cancelLabel: "Quay lại sửa" }) ?? true);
        if (!ok) return;
        return ask(kind, kind === "match" ? { jd: redact(draft.jd), cv: redact(draft.cv) } : { target: redact(draft.target), cv: redact(draft.cv) });
      }
      if (kind === "req") {
        const f = new FormData(e.target), i = +e.target.dataset.i, text = String(f.get("text")).trim();
        if (text.length < 4) return e.target.elements.text.focus();
        const old = ui.reqs[i];
        ui.reqs[i] = { ...old, text, kind: f.get("kind"), type: f.get("type"), inferred: false, added: old.added || !old.quote };
        ui.reqEdit = null; ui.dirty = true; render();
        return root.querySelector(`[data-ap="req-open"][data-id="${i}"]`)?.focus();
      }
      if (kind === "tool") {
        const f = new FormData(e.target), name = String(f.get("name")).trim();
        if (!name) return e.target.elements.name.focus();
        if (!ui.tools.some(t => nrm(t.name) === nrm(name))) ui.tools.push({ name, type: f.get("pref") ? "Ưu tiên" : "Bắt buộc", mission: "" });
        ui.toolAdd = false; render(); return root.querySelector('[data-ap="tool-add"]')?.focus();
      }
      if (kind === "role") { const v = String(new FormData(e.target).get("role")).trim(); if (v) { ui.dirty ||= v !== data().match.role; ui.role = v; } ui.roleEdit = false; render(); return root.querySelector('[data-ap="role-edit"]')?.focus(); }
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
      if (tab) { e.preventDefault(); return go(tab.dataset.apTab); }
      const st = e.target.closest("[data-ap-step]");
      if (st) { e.preventDefault(); return toStep(+st.dataset.apStep); }
      const opt = e.target.closest("#jd-role-list [role=option]");
      if (opt) { comboClose(root.querySelector("#jd-role-in")); return pickRole(combo.list[+opt.dataset.i]); }
      const src = e.target.closest("[data-ap-src]");
      if (src) { draft.src = src.dataset.apSrc; saveDraft(); ui.jdErr = ""; render(); return root.querySelector(`[data-ap-src="${draft.src}"][role=tab]`)?.focus(); }
      const b = e.target.closest("[data-ap]");
      if (!b) return;
      const { ap, id, to } = b.dataset, d = data(), app = d.apps.find(a => a.id === id);
      if (ap === "track-jd") { go("don"); ui.edit = { role: d.match?.role, jd: draft.jd, status: "Quan tâm" }; render(); }
      if (ap === "to-cv") { draft.target = draft.jd || d.match?.role || ""; saveDraft(); go("cv"); }
      if (ap === "use-app") { draft.jd = app.jd || ""; draft.target = app.jd || app.role; saveDraft(); go(to); }
      if (ap === "mail") copy(FOLLOW[app.status](app), "Đã sao chép email. Điền phần trong ngoặc vuông trước khi gửi.");
      if (ap === "bullet-on") { const text = root.querySelector(`[data-ap-bullet="${id}"]`).value.trim(); if (text) { put({ bullets: [...d.bullets, { from: `${d.cv.at}-${id}`, mission: d.cv.bullets[id].mission, text }].slice(-20) }); render(); } }
      if (ap === "bullet-off") { put({ bullets: d.bullets.filter(x => x.from !== `${d.cv.at}-${id}`) }); render(); }
      // Bước 1
      if (ap === "jd-sample" && await fill("jd", SAMPLE_JD, "JD")) { draft.src = "paste"; draft.role = ""; draft.jdFile = ""; ui.jdErr = ""; saveDraft(); render(); root.querySelector("#ap-jd")?.focus(); }
      if (ap === "role-change") { draft.role = ""; saveDraft(); render(); root.querySelector("#jd-role-in")?.focus(); }
      if (ap === "cv-graded") {
        const t = typeof guidePage !== "undefined" ? guidePage.lastCv?.() : "";
        if (!t?.trim()) window.vvToast?.("Chưa có CV nào trong công cụ Chấm CV ở phiên này. Mở Hướng dẫn → Chấm CV theo nghề để chấm trước.", "info", 5000);
        else if (await fill("cv", redact(t).slice(0, 10000), "CV")) { draft.cvFile = ""; saveDraft(); render(); root.querySelector("#ap-cv")?.focus(); window.vvToast?.("Đã dùng CV từ công cụ Chấm CV.", "success"); }
      }
      if (ap === "file-clear") { const sig = draft[id + "Sig"]; if (sig && draft[id] === sig) draft[id] = ""; draft[id + "File"] = ""; draft[id + "Sig"] = ""; saveDraft(); render(); root.querySelector(id === "cv" ? "#ap-cv" : "#jd-file-jd, #ap-jd")?.focus(); }
      // Bước 2
      if (ap === "req-open") { ui.reqEdit = +id; render(); root.querySelector("#jd-e-text")?.focus(); }
      if (ap === "req-cancel") { const i = ui.reqEdit; if (ui.reqs[i] && !ui.reqs[i].text) ui.reqs.splice(i, 1); ui.reqEdit = null; render(); (root.querySelector(`[data-ap="req-open"][data-id="${i}"]`) ?? root.querySelector('[data-ap="req-add"]'))?.focus(); }
      if (ap === "req-del") { const q = ui.reqs[+id]; ui.reqs.splice(+id, 1); ui.dirty = true; ui.reqEdit = null; render(); root.querySelector('[data-ap="req-confirm"]')?.focus(); window.vvToast?.(`Đã xoá: ${q.text}`, "info"); }
      if (ap === "req-keep") { ui.reqs[+id].inferred = false; ui.reqs[+id].kept = true; render(); root.querySelector(`[data-ap="req-open"][data-id="${id}"]`)?.focus(); }
      if (ap === "req-add") { ui.reqs.push({ text: "", type: "Bắt buộc", kind: "Nhiệm vụ", quote: "", added: true }); ui.reqEdit = ui.reqs.length - 1; render(); root.querySelector("#jd-e-text")?.focus(); }
      if (ap === "tool-add") { ui.toolAdd = true; render(); root.querySelector("#jd-tool-in")?.focus(); }
      if (ap === "tool-cancel") { ui.toolAdd = false; render(); root.querySelector('[data-ap="tool-add"]')?.focus(); }
      if (ap === "tool-del") { ui.tools.splice(+id, 1); render(); root.querySelector('[data-ap="tool-add"]')?.focus(); }
      if (ap === "role-edit") { ui.roleEdit = true; render(); root.querySelector("#ap-role")?.focus(); }
      if (ap === "role-cancel") { ui.roleEdit = false; render(); root.querySelector('[data-ap="role-edit"]')?.focus(); }
      if (ap === "req-confirm") {
        if (ui.busy || !ui.reqs?.length) return;
        const list = ui.reqs.filter(q => q.text.trim().length > 3), kept = list.filter(q => q.added || q.kept).map(q => q.text);
        if (!ui.dirty) { put({ match: { ...d.match, role: ui.role || d.match.role, confirmed: true, confirmedAt: Date.now(), tools: ui.tools, kept } }); ui.filter = "all"; return toStep(3); }
        return ask("match", { jd: redact(draft.jd), role: ui.role, cv: redact(draft.cv), requirements: list.map(cleanReq) }, { tools: ui.tools, kept });
      }
      // Bước 3
      if (ap === "filter") { ui.filter = id; render(); root.querySelector(`[data-ap="filter"][data-id="${id}"]`)?.focus(); }
      if (ap === "purpose") { put({ jdPurpose: id }); render(); root.querySelector(`[data-ap="purpose"][data-id="${id}"]`)?.focus(); }
      if (ap === "goal-save") { if (b.getAttribute("aria-disabled") === "true") return; put({ goal: { role: d.match.role, at: Date.now(), reqs: d.match.requirements.map(r => ({ text: r.text, mission: r.mission ?? "" })) } }); render(); root.querySelector('[data-ap="goal-save"]')?.focus(); window.vvToast?.("Đã lưu JD mục tiêu. Bạn sẽ thấy nó ở đầu tab Đối chiếu JD.", "success"); }
      if (ap === "goal-del") { put({ goal: null }); render(); }
      if (ap === "goal-open") toStep(3);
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
  let bound = false, lastStep = 0;
  return { render: () => {
    if (!bound) { bound = true; bind(el()); }
    const qs = new URLSearchParams(location.hash.split("?")[1] ?? ""), tab = qs.get("tab"), buoc = qs.get("buoc");
    if (tab) { if (TABS.some(t => t[0] === tab)) put({ tab }); history.replaceState(null, "", "#/ung-tuyen" + (buoc && tab === "jd" ? "?buoc=" + buoc : "")); }
    else if (buoc && data().tab !== "jd") put({ tab: "jd" });
    // Từ trang Thử công việc (?nghe=<slug>): mở bước 1 với nghề đó, hỏi trước nếu ô JD đang có chữ khác.
    const nghe = qs.get("nghe"), nr = nghe && roles.find(x => x.role_slug === nghe);
    if (nr) { put({ tab: "jd" }); history.replaceState(null, "", "#/ung-tuyen?buoc=1"); draft.src = "role"; saveDraft(); lastStep = 1; render(); pickRole(nr); return; }
    // Đổi bước bằng nút Back/Forward của trình duyệt: cũng đưa focus về tiêu đề bước.
    const d = data(), s = d.tab === "jd" ? stepOf(d) : 0;
    if (s && lastStep && s !== lastStep) { ui.focusStep = true; if (s === 2) { ui.reqs = null; ui.role = null; ui.reqEdit = null; ui.roleEdit = false; ui.toolAdd = false; } }
    lastStep = s;
    render();
  } };
})();
