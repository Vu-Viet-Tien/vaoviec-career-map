// Trang Hướng dẫn (Phase 5, 12/12/2026). Nội dung ở guide-data.js.
// · #/huong-dan                 danh sách bài theo chuyên mục (?cm=cv), công cụ CV
// · #/huong-dan/<slug>          đọc bài: mục lục, thời gian đọc, bài liên quan
// · #/huong-dan/cham-cv         chấm CV theo nghề: chạy hoàn toàn trên trình duyệt, KHÔNG gửi và KHÔNG lưu nội dung CV
// · #/huong-dan/cv-mau[/<id>]   CV mẫu hư cấu có chú thích, chấm thử bằng cùng công cụ
const guidePage = (() => {
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const G = () => (typeof GUIDE !== "undefined" ? GUIDE : { cats: {}, articles: [], cvs: [] });
  const el = () => document.querySelector("#guide");
  const ROLE_KEY = "vaoviec-guide-cvrole";
  const roleList = () => (typeof roles !== "undefined" ? [...roles] : []).sort((a, b) => a.role_name.localeCompare(b.role_name));
  const roleBy = slug => roleList().find(r => r.role_slug === slug);
  const words = a => a.sections.flatMap(([h, ps]) => [h, ...ps]).join(" ").split(/\s+/).length + a.lead.split(/\s+/).length;
  const mins = a => Math.max(2, Math.ceil(words(a) / 180));
  // Đoạn bắt đầu "- " gom thành danh sách.
  const paras = ps => { let out = "", list = []; const flush = () => { if (list.length) out += `<ul>${list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`; list = []; };
    ps.forEach(p => { if (p.startsWith("- ")) list.push(p.slice(2)); else { flush(); out += `<p>${esc(p)}</p>`; } }); flush(); return out; };
  const back = (href, label) => `<p class="gd-back"><a href="${href}">← ${label}</a></p>`;

  // ---------- Danh sách ----------
  function indexView(cat) {
    const { cats, articles } = G(), list = articles.filter(a => !cat || a.cat === cat);
    return `<div class="hub-hero"><p class="cm-eyebrow">HƯỚNG DẪN</p><h1>Hướng dẫn chọn nghề và ứng tuyển</h1><p class="hub-lead">Bài ngắn, đọc trong vài phút, kèm việc làm ngay trên VAOVIEC. Nội dung do đội VAOVIEC. tự soạn.</p></div>
      <ul class="gd-tools"><li><a href="#/huong-dan/cham-cv"><strong>Chấm CV theo nghề</strong><span>Dán CV, chọn nghề, xem điểm và kỹ năng còn thiếu. CV không rời trình duyệt.</span></a></li>
        <li><a href="#/huong-dan/cv-mau"><strong>CV mẫu có chú thích</strong><span>${G().cvs.length} CV hư cấu cho sinh viên, chỉ rõ điểm tốt và chỗ nên sửa.</span></a></li>
        <li><a href="#/luyen-tap/aptitude"><strong>Test năng lực</strong><span>4 dạng bài test vòng đầu, có giờ và lời giải.</span></a></li></ul>
      <div class="vv-seg gd-cats" role="group" aria-label="Chuyên mục"><a href="#/huong-dan" aria-current="${!cat ? "page" : "false"}">Tất cả</a>${Object.entries(cats).map(([k, l]) => `<a href="#/huong-dan?cm=${k}" aria-current="${cat === k ? "page" : "false"}">${esc(l)}</a>`).join("")}</div>
      <ul class="gd-list">${list.map(a => `<li><a href="#/huong-dan/${a.slug}"><span class="hub-pill">${esc(cats[a.cat])}</span><h2>${esc(a.title)}</h2><p>${esc(a.lead)}</p><small>${mins(a)} phút đọc</small></a></li>`).join("")}</ul>`;
  }
  // ---------- Bài viết ----------
  function articleView(a) {
    const { cats, articles } = G(), more = articles.filter(x => x.cat === a.cat && x.slug !== a.slug).concat(articles.filter(x => x.cat !== a.cat)).slice(0, 3);
    return `${back("#/huong-dan", "Hướng dẫn")}<article class="gd-article"><p class="cm-eyebrow">${esc(cats[a.cat]).toUpperCase()} · ${mins(a)} PHÚT ĐỌC</p><h1>${esc(a.title)}</h1><p class="gd-lead">${esc(a.lead)}</p>
      <nav class="gd-toc" aria-label="Mục lục"><strong>Mục lục</strong><ol>${a.sections.map(([h], i) => `<li><a href="#/huong-dan/${a.slug}" data-gd-jump="gd-s${i}">${esc(h)}</a></li>`).join("")}</ol></nav>
      ${a.sections.map(([h, ps], i) => `<section><h2 id="gd-s${i}" tabindex="-1">${esc(h)}</h2>${paras(ps)}</section>`).join("")}</article>
      <section class="hub-section"><h2>Đọc tiếp</h2><ul class="gd-list gd-more">${more.map(x => `<li><a href="#/huong-dan/${x.slug}"><span class="hub-pill">${esc(cats[x.cat])}</span><h3>${esc(x.title)}</h3><small>${mins(x)} phút đọc</small></a></li>`).join("")}</ul></section>`;
  }

  // ---------- Chấm CV theo nghề ----------
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9%+#.\s]/g, " ").replace(/\s+/g, " ");
  const STOP = new Set("va cac theo cho voi cua trong tren nhung mot la de hoac ve tu khi nhu".split(" "));
  const VERBS = "tong hop|phan tich|lap|viet|thiet ke|xay dung|de xuat|dieu phoi|quan ly|theo doi|trien khai|to chuc|thu|so sanh|chon|tim|lam sach|ve|phong van|sang loc|toi uu|giam|tang|dat|dan dat|huong dan|thuyet trinh|bao cao|du bao|kiem tra|xu ly|lien he|dam phan|thuong luong|chuan bi|gioi thieu|ho tro|cap nhat|danh gia|nghien cuu|sua";
  const SECTIONS = [["Học vấn", /hoc van|education/], ["Kinh nghiệm hoặc dự án", /kinh nghiem|du an|experience|project|hoat dong/], ["Kỹ năng", /ky nang|skill|cong cu/], ["Liên hệ (email)", /@/]];
  function months(text) {
    const now = new Date(), cur = now.getFullYear() * 12 + now.getMonth();
    const re = /(\d{1,2})\s*\/\s*(\d{4})\s*(?:-|–|—|đến|den|to)\s*(?:(\d{1,2})\s*\/\s*(\d{4})|(nay|hiện tại|hien tai|present|now))/gi;
    const spans = []; let m;
    while ((m = re.exec(text))) {
      const a = +m[2] * 12 + (+m[1] - 1), b = m[5] ? cur : +m[4] * 12 + (+m[3] - 1);
      if (+m[1] >= 1 && +m[1] <= 12 && b >= a && b - a < 120) spans.push([a, b + 1]);
    }
    spans.sort((x, y) => x[0] - y[0]);
    let total = 0, end = -1;
    for (const [a, b] of spans) { if (b <= end) continue; total += b - Math.max(a, end); end = b; }
    return { total, spans: spans.length };
  }
  function score(cv, role) {
    const t = norm(cv), wordSet = new Set(t.split(" ")), nWords = cv.trim().split(/\s+/).filter(Boolean).length;
    const hit = phrase => { const toks = norm(phrase).split(" ").filter(w => w.length > 1 && !STOP.has(w)); if (!toks.length) return false; if (t.includes(norm(phrase).trim())) return true; return toks.filter(w => wordSet.has(w)).length / toks.length >= 0.6; };
    const skills = role.required_skills.map(s => [s, hit(s)]), tools = role.common_tools.map(s => [s, hit(s)]);
    const tasks = [...role.daily_tasks, ...(role.typical_outputs ?? [])].map(s => [s, hit(s)]);
    const lines = cv.split(/\n/).map(l => l.trim()).filter(Boolean);
    const bullets = lines.filter(l => /^[-•*+]/.test(l)).map(l => l.replace(/^[-•*+]\s*/, ""));
    const numbered = bullets.filter(l => /\d/.test(l)).length, verbs = bullets.filter(l => new RegExp(`^(${VERBS})\\b`).test(norm(l).trim())).length;
    const secs = SECTIONS.map(([n, re]) => [n, re.test(n === "Liên hệ (email)" ? cv : t)]);
    const exp = months(cv), sim = /mo phong|vaoviec/.test(t), honestSim = !sim || /du an mo phong|mo phong/.test(t);
    const pct = xs => xs.length ? xs.filter(x => x[1]).length / xs.length : 0;
    const fit = Math.round(pct(skills) * 20 + pct(tools) * 10 + Math.min(1, tasks.filter(x => x[1]).length / 3) * 5);
    const evidence = Math.round(Math.min(1, numbered / 3) * 15 + Math.min(1, verbs / 4) * 10 + (sim || /du an/.test(t) ? 5 : 0));
    const structure = Math.round(secs.filter(x => x[1]).length / secs.length * 14 + (nWords >= 150 && nWords <= 700 ? 6 : nWords >= 80 ? 3 : 0));
    const experience = exp.total >= 6 ? 15 : exp.total >= 3 ? 11 : exp.total >= 1 ? 7 : 3;
    const privacy = [/(ngay sinh|nam sinh|date of birth)/.test(t) && "Ngày sinh", /(cccd|cmnd|can cuoc|so dinh danh)/.test(t) && "Số giấy tờ tuỳ thân", /(dia chi|so nha)/.test(t) && "Địa chỉ chi tiết", /(tinh trang hon nhan|chieu cao|can nang)/.test(t) && "Thông tin cá nhân không liên quan"].filter(Boolean);
    return { total: fit + evidence + structure + experience, fit, evidence, structure, experience, skills, tools, tasks, numbered, verbs, bullets: bullets.length, secs, exp, nWords, privacy, sim, honestSim };
  }
  let cvText = "";
  function checkerView() {
    const slug = new URLSearchParams(location.hash.split("?")[1] ?? "").get("nghe") || window.vvStore?.get(ROLE_KEY, "") || "";
    const role = roleBy(slug), r = role && cvText.trim().length >= 40 ? score(cvText, role) : null;
    const bar = (label, v, max) => `<li><span>${label}</span><div class="gd-bar" role="img" aria-label="${label}: ${v}/${max}"><i style="width:${Math.round(v / max * 100)}%"></i></div><strong>${v}/${max}</strong></li>`;
    const mark = ([s, ok]) => `<li class="${ok ? "ok" : ""}">${ok ? "✓" : "○"} ${esc(s)}</li>`;
    const tips = r ? [
      r.skills.some(x => !x[1]) && `Thêm bằng chứng cho kỹ năng còn thiếu: ${r.skills.filter(x => !x[1]).map(x => `"${x[0]}"`).join(", ")}.${role.mission_id ? ` Làm mô phỏng ${role.role_name} để có một dự án đúng nghề.` : ""}`,
      r.numbered < 3 && `Chỉ ${r.numbered} dòng có số liệu. Mỗi kinh nghiệm nên có số người, số đơn, %, thời gian hoặc đầu ra cụ thể.`,
      r.verbs < 4 && `Bắt đầu mỗi gạch đầu dòng bằng động từ (tổng hợp, phân tích, đề xuất…). Hiện có ${r.verbs}/${r.bullets} dòng như vậy.`,
      r.secs.some(x => !x[1]) && `Thiếu phần: ${r.secs.filter(x => !x[1]).map(x => x[0]).join(", ")}.`,
      r.nWords < 150 && "CV còn ngắn. Thêm một dự án hoặc hoạt động có kết quả.", r.nWords > 700 && "CV dài hơn một trang. Bỏ bớt dòng không liên quan đến nghề này.",
      r.exp.spans === 0 && "Không thấy mốc thời gian dạng 09/2025 – 06/2026. Ghi thời gian cho từng kinh nghiệm để người đọc hiểu quy mô.",
      r.privacy.length && `Nên bỏ: ${r.privacy.join(", ")}. Nhà tuyển dụng không cần thông tin này ở vòng hồ sơ.`,
      r.sim && !/du an mo phong/.test(norm(cvText)) && "Khi ghi bài mô phỏng, dùng cụm \"Dự án mô phỏng\" để rõ đây không phải kinh nghiệm đi làm."
    ].filter(Boolean) : [];
    return `${back("#/huong-dan", "Hướng dẫn")}<div class="hub-hero"><p class="cm-eyebrow">CÔNG CỤ CV</p><h1>Chấm CV theo nghề</h1><p class="hub-lead">Dán nội dung CV và chọn nghề. Điểm được tính ngay trên trình duyệt theo kỹ năng, công cụ và việc hằng ngày của nghề đó, cộng với cách trình bày và số tháng kinh nghiệm. CV không được gửi lên máy chủ và không được lưu.</p></div>
      <form class="ap-form gd-cvform" data-gd-form="cv" onsubmit="return false">
        <label>Nghề ứng tuyển<select name="nghe" required><option value="">Chọn nghề</option>${roleList().map(x => `<option value="${esc(x.role_slug)}"${x.role_slug === slug ? " selected" : ""}>${esc(x.role_name)}${x.role_name_vi ? ` (${esc(x.role_name_vi)})` : ""}</option>`).join("")}</select></label>
        <label>Nội dung CV <small>(dán dạng chữ, mỗi kinh nghiệm một dòng bắt đầu bằng "- ")</small><textarea name="cv" rows="12" maxlength="12000" placeholder="Dán CV vào đây hoặc mở một CV mẫu để chấm thử.">${esc(cvText)}</textarea></label>
        <div class="ap-actions"><button type="button" class="hub-btn" data-gd="score">Chấm CV</button><a class="vv-btn vv-btn-ghost" href="#/huong-dan/cv-mau">Lấy CV mẫu</a>${cvText ? '<button type="button" class="hub-link" data-gd="clear">Xoá nội dung</button>' : ""}</div></form>
      <div id="gd-result" aria-live="polite">${!role ? "" : !r ? (cvText.trim() ? '<p class="ap-hint">Dán thêm nội dung (ít nhất vài dòng) để chấm.</p>' : "") : `<section class="hub-section gd-score"><div class="gd-total"><strong>${r.total}</strong><span>/100 cho ${esc(role.role_name)}</span></div>
        <ul class="gd-bars">${bar("Đúng nghề", r.fit, 35)}${bar("Bằng chứng", r.evidence, 30)}${bar("Cấu trúc", r.structure, 20)}${bar("Kinh nghiệm", r.experience, 15)}</ul>
        <p class="ap-hint">Kinh nghiệm đọc được: khoảng <strong>${r.exp.total} tháng</strong> từ ${r.exp.spans} mốc thời gian. ${esc(role.experience_note || "Vị trí thực tập thường không đòi kinh nghiệm; dự án và hoạt động có kết quả vẫn được tính.")}</p>
        <div class="gd-cols"><div><h3>Kỹ năng của nghề</h3><ul class="gd-marks">${r.skills.map(mark).join("")}</ul></div><div><h3>Công cụ</h3><ul class="gd-marks">${r.tools.map(mark).join("")}</ul></div><div><h3>Việc hằng ngày, đầu ra</h3><ul class="gd-marks">${r.tasks.map(mark).join("")}</ul></div></div>
        ${tips.length ? `<h3>Nên sửa trước</h3><ol class="gd-tips">${tips.map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : '<p>CV đã khá đầy đủ cho nghề này. Hãy nhờ người đang làm nghề đọc thử.</p>'}
        <p class="ap-hint">Đây là chấm theo quy tắc để gợi ý sửa, không phải đánh giá của nhà tuyển dụng. Muốn AI góp ý theo một JD cụ thể, dùng <a href="#/ung-tuyen">trang Ứng tuyển</a>.</p>
        <div class="ap-actions">${role.mission_id && typeof missions !== "undefined" && missions[role.mission_id] ? `<a class="hub-btn" href="${esc(workspacePath(missions[role.mission_id], role))}">Làm mô phỏng ${esc(role.role_name)}</a>` : ""}<a class="vv-btn vv-btn-ghost" href="#/huong-dan/cv-mot-trang-cho-sinh-vien">Đọc: CV một trang cho sinh viên</a></div></section>`}</div>`;
  }
  function cvListView() {
    const { cvs } = G();
    return `${back("#/huong-dan", "Hướng dẫn")}<div class="hub-hero"><p class="cm-eyebrow">CÔNG CỤ CV</p><h1>CV mẫu có chú thích</h1><p class="hub-lead">CV hư cấu cho sinh viên và người mới tốt nghiệp, mỗi CV có ghi chú điểm tốt và chỗ nên sửa. Dùng để tham khảo cách viết, đừng chép nguyên văn.</p></div>
      <ul class="gd-list">${cvs.map(c => `<li><a href="#/huong-dan/cv-mau/${c.id}"><span class="hub-pill">${esc(roleBy(c.role)?.role_name ?? c.role)}</span><h2>${esc(c.title)}</h2><p>${esc(c.level)}</p><small>${c.notes.length} ghi chú</small></a></li>`).join("")}</ul>`;
  }
  function cvView(c) {
    return `${back("#/huong-dan/cv-mau", "CV mẫu")}<div class="gd-cv"><div><p class="cm-eyebrow">CV MẪU · HƯ CẤU</p><h1>${esc(c.title)}</h1><p class="ap-hint">${esc(c.level)}</p>
      <pre class="gd-cvtext" tabindex="0" aria-label="Nội dung CV mẫu">${esc(c.text)}</pre></div>
      <aside class="gd-notes" aria-label="Ghi chú"><h2>Ghi chú</h2><ul>${c.notes.map(([k, n]) => `<li class="${k}"><strong>${k === "tot" ? "Điểm tốt" : "Nên sửa"}</strong><span>${esc(n)}</span></li>`).join("")}</ul>
      <div class="ap-actions"><button type="button" class="hub-btn" data-gd="try" data-id="${esc(c.id)}">Chấm thử CV này</button></div></aside></div>`;
  }

  // ---------- Điều phối ----------
  function paint() {
    const parts = location.hash.split("?")[0].split("/"), sub = parts[2] ? decodeURIComponent(parts[2]) : "", arg = parts[3] ? decodeURIComponent(parts[3]) : "";
    const cat = new URLSearchParams(location.hash.split("?")[1] ?? "").get("cm");
    let html, title = "Hướng dẫn";
    if (!sub) html = indexView(G().cats[cat] ? cat : "");
    else if (sub === "cham-cv") { html = checkerView(); title = "Chấm CV theo nghề"; }
    else if (sub === "cv-mau") { const c = G().cvs.find(x => x.id === arg); html = arg && c ? cvView(c) : cvListView(); title = c ? `CV mẫu: ${c.title}` : "CV mẫu"; }
    else { const a = G().articles.find(x => x.slug === sub); html = a ? articleView(a) : `${back("#/huong-dan", "Hướng dẫn")}<div class="vv-empty hub-empty"><strong>Không tìm thấy bài này.</strong><a class="hub-btn" href="#/huong-dan">Xem các bài hướng dẫn</a></div>`; if (a) title = a.title; }
    el().innerHTML = `<div class="gd-page">${html}</div>`;
    document.title = `${title} · VAOVIEC.`;
  }
  let bound = false;
  function render() {
    if (!bound) {
      bound = true;
      const root = el();
      root.addEventListener("click", e => {
        const j = e.target.closest("[data-gd-jump]");
        if (j) { e.preventDefault(); const h = document.getElementById(j.dataset.gdJump); h?.scrollIntoView({ behavior: "smooth" }); h?.focus({ preventScroll: true }); return; }
        const b = e.target.closest("[data-gd]");
        if (!b) return;
        if (b.dataset.gd === "score") { const f = root.querySelector('[data-gd-form="cv"]'); cvText = f.cv.value; if (!f.nghe.value) { window.vvToast?.("Chọn nghề trước khi chấm.", "error"); f.nghe.focus(); return; } window.vvStore?.set(ROLE_KEY, f.nghe.value); paint(); root.querySelector("#gd-result")?.scrollIntoView({ behavior: "smooth", block: "start" }); }
        if (b.dataset.gd === "clear") { cvText = ""; paint(); }
        if (b.dataset.gd === "try") { const c = G().cvs.find(x => x.id === b.dataset.id); cvText = c.text; window.vvStore?.set(ROLE_KEY, c.role); location.hash = "#/huong-dan/cham-cv?nghe=" + encodeURIComponent(c.role); setTimeout(() => root.querySelector('[data-gd="score"]')?.click(), 50); }
      });
      root.addEventListener("input", e => { if (e.target.name === "cv") cvText = e.target.value; });
    }
    paint();
  }
  return { render };
})();
