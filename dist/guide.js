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
  // Gợi ý sửa, xếp theo mức ưu tiên.
  function tipsFor(r, role) {
    return [
      r.skills.some(x => !x[1]) && `Thêm bằng chứng cho kỹ năng còn thiếu: ${r.skills.filter(x => !x[1]).map(x => `"${x[0]}"`).join(", ")}.${role.mission_id ? ` Làm mô phỏng ${role.role_name} để có một dự án đúng nghề.` : ""}`,
      r.numbered < 3 && `Chỉ ${r.numbered} dòng có số liệu. Mỗi kinh nghiệm nên có số người, số đơn, %, thời gian hoặc đầu ra cụ thể.`,
      r.verbs < 4 && `Bắt đầu mỗi gạch đầu dòng bằng động từ (tổng hợp, phân tích, đề xuất…). Hiện có ${r.verbs}/${r.bullets} dòng như vậy.`,
      r.secs.some(x => !x[1]) && `Thiếu phần: ${r.secs.filter(x => !x[1]).map(x => x[0]).join(", ")}.`,
      r.nWords < 150 && "CV còn ngắn. Thêm một dự án hoặc hoạt động có kết quả.", r.nWords > 700 && "CV dài hơn một trang. Bỏ bớt dòng không liên quan đến nghề này.",
      r.exp.spans === 0 && "Không thấy mốc thời gian dạng 09/2025 – 06/2026. Ghi thời gian cho từng kinh nghiệm để người đọc hiểu quy mô.",
      r.privacy.length && `Nên bỏ: ${r.privacy.join(", ")}. Nhà tuyển dụng không cần thông tin này ở vòng hồ sơ.`,
      r.sim && !/du an mo phong/.test(norm(cvText)) && "Khi ghi bài mô phỏng, dùng cụm \"Dự án mô phỏng\" để rõ đây không phải kinh nghiệm đi làm."
    ].filter(Boolean);
  }

  // ---------- Trạng thái công cụ chấm (chỉ trong bộ nhớ, không lưu nội dung CV) ----------
  // roleSlug là nguồn sự thật cho nghề đang chọn. ?nghe= trên URL chỉ được đọc khi giá trị đó MỚI xuất hiện
  // (đến từ link khác), không đọc lại mỗi lần vẽ, nên đổi nghề trong ô chọn không bị URL ghi đè.
  let cvText = "", roleSlug = "", seenUrlNghe = null, scored = false, pendingScore = false;
  const urlNghe = () => new URLSearchParams(location.hash.split("?")[1] ?? "").get("nghe") || "";
  function syncRoleFromUrl() {
    const u = urlNghe();
    if (u !== seenUrlNghe) { seenUrlNghe = u; if (u && roleBy(u)) roleSlug = u; }
    if (!roleSlug) roleSlug = window.vvStore?.get(ROLE_KEY, "") || "";
    if (roleSlug && !roleBy(roleSlug)) roleSlug = "";
  }
  function setRole(slug) {
    roleSlug = slug;
    window.vvStore?.set(ROLE_KEY, slug);
    const h = "#/huong-dan/cham-cv" + (slug ? "?nghe=" + encodeURIComponent(slug) : "");
    if (location.hash !== h) history.replaceState(history.state, "", h); // replace: không thêm mục lịch sử
    seenUrlNghe = slug;
  }
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollTo = (node, block = "start") => node?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block });

  const ICON = {
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };
  const C = 2 * Math.PI * 44;
  const ring = (v, label) => `<svg class="cc-ring" viewBox="0 0 104 104" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}><circle cx="52" cy="52" r="44" class="cc-ring-bg"/>${v == null ? "" : `<circle cx="52" cy="52" r="44" class="cc-ring-val" stroke-dasharray="${(v / 100 * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 52 52)"/><text x="52" y="61" text-anchor="middle">${v}</text>`}</svg>`;
  const bar = (v, max) => `<span class="cc-bar"><i style="width:${Math.round(v / max * 100)}%"></i></span>`;
  const verdict = t => t >= 85 ? "Tốt" : t >= 70 ? "Khá" : t >= 50 ? "Trung bình" : "Cần sửa nhiều";
  const shortName = role => esc(role.role_name);
  const missionOf = role => role?.mission_id && typeof missions !== "undefined" ? missions[role.mission_id] : null;

  // Nghề gợi ý: nghề đang làm dở trong mô phỏng (nếu có), rồi các nghề có CV mẫu.
  function suggestions() {
    const out = [];
    try {
      const doing = typeof playableMissions === "function" ? playableMissions().filter(x => x.info.status === "progress").sort((a, b) => b.info.updatedAt - a.info.updatedAt)[0] : null;
      if (doing && roleBy(doing.role.role_slug)) out.push({ slug: doing.role.role_slug, doing: true });
    } catch { /* thiếu dữ liệu mô phỏng thì bỏ qua */ }
    for (const c of G().cvs) if (out.length < 3 && roleBy(c.role) && !out.some(x => x.slug === c.role) && c.role !== roleSlug) out.push({ slug: c.role });
    return out;
  }
  const suggHtml = () => `<span>Gợi ý:</span>${suggestions().map(s => `<button type="button" class="cc-sugg-btn" data-gd="pick" data-role="${esc(s.slug)}" aria-pressed="${s.slug === roleSlug}">${esc(roleBy(s.slug).role_name)}${s.doing ? '<small> · đang làm</small>' : ""}</button>`).join("")}`;

  function resultView() {
    const role = roleBy(roleSlug);
    if (!scored || !role || cvText.trim().length < 40) {
      const msg = scored && role && cvText.trim() ? "Dán thêm nội dung (ít nhất vài dòng) để chấm." : "Chọn nghề và dán CV để xem điểm";
      return `<div class="cc-empty">${ring(null)}<div><strong>${msg}</strong><p>Kết quả hiện ở đây: điểm theo nghề, kỹ năng còn thiếu và việc nên sửa trước.</p></div></div>
        <div class="cc-parts cc-skel" aria-hidden="true">${["Đúng nghề", "Bằng chứng", "Cấu trúc", "Kinh nghiệm"].map(n => `<div class="cc-part"><div><span>${n}</span><b>–</b></div><span class="cc-bar"></span></div>`).join("")}</div>`;
    }
    const r = score(cvText, role), tips = tipsFor(r, role), m = missionOf(role);
    const part = (n, v, max) => `<div class="cc-part"><div><span>${n}</span><b>${v}/${max}</b></div><span class="cc-bar" role="img" aria-label="${n}: ${v} trên ${max}"><i style="width:${Math.round(v / max * 100)}%"></i></span></div>`;
    const chip = ([s, ok]) => `<li class="cc-chip ${ok ? "ok" : "miss"}"><span aria-hidden="true">${ok ? "✓" : "+"}</span>${esc(s)}<span class="sr-only">${ok ? " (đã có)" : " (còn thiếu)"}</span></li>`;
    return `<div class="cc-head">${ring(r.total, `${r.total} trên 100 điểm`)}<div><span class="cc-for">/100 cho</span><strong>${shortName(role)}</strong><span class="cc-verdict ${r.total >= 70 ? "ok" : "warn"}">${verdict(r.total)} · ${tips.length ? `nên sửa ${tips.length} điểm` : "chưa thấy điểm cần sửa"}</span></div></div>
      <div class="cc-parts">${part("Đúng nghề", r.fit, 35)}${part("Bằng chứng", r.evidence, 30)}${part("Cấu trúc", r.structure, 20)}${part("Kinh nghiệm", r.experience, 15)}</div>
      ${tips.length ? `<div class="cc-tips"><h3>Nên sửa trước</h3><ol>${tips.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>` : '<p class="cc-good">CV đã khá đầy đủ cho nghề này. Hãy nhờ người đang làm nghề đọc thử.</p>'}
      <div class="cc-group"><h3>Kỹ năng của nghề</h3><ul class="cc-chips">${r.skills.map(chip).join("")}</ul></div>
      <details class="cc-more"><summary>Xem chi tiết: công cụ, việc hằng ngày, kinh nghiệm</summary>
        <h4>Công cụ</h4><ul class="cc-chips">${r.tools.map(chip).join("")}</ul>
        <h4>Việc hằng ngày, đầu ra</h4><ul class="cc-chips">${r.tasks.map(chip).join("")}</ul>
        <h4>Kinh nghiệm</h4><p>Đọc được khoảng <strong>${r.exp.total} tháng</strong> từ ${r.exp.spans} mốc thời gian. ${esc(role.experience_note || "Vị trí thực tập thường không đòi kinh nghiệm; dự án và hoạt động có kết quả vẫn được tính.")}</p></details>
      ${m ? `<a class="cc-link" href="${esc(workspacePath(m, role))}">Làm mô phỏng ${esc(role.role_name)} <span aria-hidden="true">→</span></a>` : ""}
      <p class="cc-note">Đây là chấm theo quy tắc để gợi ý sửa, không phải đánh giá của nhà tuyển dụng. Muốn AI góp ý theo một JD cụ thể, dùng <a href="#/ung-tuyen">trang Ứng tuyển</a>. Đọc thêm: <a href="#/huong-dan/cv-mot-trang-cho-sinh-vien">CV một trang cho sinh viên</a>.</p>`;
  }

  // Minh hoạ phần đầu trang: điểm và kỹ năng thiếu lấy từ việc chấm thật CV mẫu Content Marketing (hư cấu).
  function heroDemo() {
    const c = G().cvs.find(x => x.id === "content-intern"), role = c && roleBy(c.role);
    if (!role) return { total: 83, tips: 2, miss: "SEO cơ bản", name: "Content Marketing" };
    const r = score(c.text, role), saved = cvText; cvText = c.text; const tips = tipsFor(r, role).length; cvText = saved;
    return { total: r.total, tips, miss: r.skills.find(x => !x[1])?.[0] || r.tools.find(x => !x[1])?.[0] || "", name: role.role_name };
  }

  function checkerView() {
    syncRoleFromUrl();
    const d = heroDemo(), cvs = G().cvs;
    const cm = roleBy("content-marketing-executive"), cmM = missionOf(cm);
    const jump = (to, cls, label) => `<a class="${cls}" href="#/huong-dan/cham-cv" data-cc-jump="${to}">${label}</a>`;
    return `<section class="cc-hero">
      ${back("#/huong-dan", "Hướng dẫn")}
      <div class="cc-hero-in">
        <div class="cc-hero-text">
          <p class="cc-eyebrow">CÔNG CỤ CV · MIỄN PHÍ</p>
          <h1>Chấm CV <em>đúng nghề</em> bạn muốn ứng tuyển</h1>
          <p class="cc-lead">Chọn nghề, dán CV và nhận điểm ngay: thiếu kỹ năng nào, dòng nào cần số liệu, nên làm mô phỏng gì để có dự án đúng nghề.</p>
          <div class="cc-hero-cta">${jump("tool", "hub-btn cc-btn-lg", "Chấm CV của tôi")}${jump("mau", "cc-btn-outline cc-btn-lg", "Chấm thử CV mẫu")}</div>
          <p class="cc-promise">${ICON.lock}CV chỉ chấm trên trình duyệt, không gửi lên máy chủ và không lưu.</p>
        </div>
        <div class="cc-art" aria-hidden="true">
          <div class="cc-art-cv">
            <span class="cc-art-tag">CV mẫu hư cấu</span>
            <b class="cc-art-name">TRẦN BẢO NGỌC</b><span class="cc-art-sub">Thực tập sinh Content Marketing</span><i class="cc-art-hr"></i>
            <span class="cc-art-h">KINH NGHIỆM</span>
            <span class="cc-art-li">• Viết 40 bài Facebook, 6 bài chia sẻ gấp 3 lần TB</span>
            <span class="cc-art-li hl">• Thử 2 kiểu tiêu đề, tỷ lệ nhấp cao hơn 18%</span>
            <span class="cc-art-li">• Lập lịch đăng bài hằng tháng</span>
            <span class="cc-art-h">KỸ NĂNG</span>
            <span class="cc-art-tags"><i>Viết nội dung</i><i>Canva</i><i>Đọc số liệu</i></span>
          </div>
          <div class="cc-art-score"><div class="cc-art-top">Điểm theo nghề${d.tips ? `<span>${d.tips} việc cần sửa</span>` : ""}</div><b>${d.total}<small>/100</small></b>${bar(d.total, 100)}<span class="cc-art-role">${esc(d.name)}</span></div>
          ${d.miss ? `<div class="cc-art-vavi"><span class="cc-vavi-av">Vi</span><span>Còn thiếu <b>${esc(d.miss)}</b>. Làm mô phỏng Content để có dự án đúng nghề nhé!</span></div>` : ""}
          <div class="cc-art-ok">${ICON.check}Có số liệu đo lường</div>
        </div>
      </div>
    </section>

    <section class="cc-steps" aria-labelledby="cc-steps-h">
      <h2 id="cc-steps-h">Ba bước để có CV <em>đúng nghề</em></h2>
      <p class="cc-sub">Mất chưa đến một phút, không cần đăng ký.</p>
      <ol>
        <li><span class="cc-step">BƯỚC 1</span><h3>Chọn nghề ứng tuyển</h3><p>Gõ để tìm trong ${roleList().length} nghề, hoặc bấm một nghề gợi ý ngay dưới ô chọn.</p></li>
        <li><span class="cc-step">BƯỚC 2</span><h3>Dán CV hoặc chọn CV mẫu</h3><p>Mỗi kinh nghiệm một dòng bắt đầu bằng "- ". CV mẫu mở ngay trong ô, không rời trang.</p></li>
        <li><span class="cc-step">BƯỚC 3</span><h3>Nhận điểm và sửa</h3><p>Xem kỹ năng còn thiếu, dòng cần thêm số liệu, rồi chấm lại để thấy điểm tăng.</p></li>
      </ol>
    </section>

    <section id="tool" class="cc-tool" aria-labelledby="cc-tool-h">
      <form class="cc-form" data-gd-form="cv" onsubmit="return false">
        <h2 id="cc-tool-h">Chấm CV</h2>
        <label for="cc-nghe">Nghề ứng tuyển</label>
        <select id="cc-nghe" name="nghe"><option value="">Chọn nghề</option>${roleList().map(x => `<option value="${esc(x.role_slug)}"${x.role_slug === roleSlug ? " selected" : ""}>${esc(x.role_name)}${x.role_name_vi ? ` (${esc(x.role_name_vi)})` : ""}</option>`).join("")}</select>
        <div class="cc-sugg" data-cc-sugg>${suggHtml()}</div>
        <div class="cc-labelrow"><label for="cc-cv">Nội dung CV</label><span id="cc-cv-help">Mỗi kinh nghiệm một dòng, bắt đầu bằng "- "</span></div>
        <textarea id="cc-cv" name="cv" aria-describedby="cc-cv-help" maxlength="12000" spellcheck="false" placeholder="Dán CV vào đây hoặc bấm &quot;Chèn CV mẫu&quot; để chấm thử.">${esc(cvText)}</textarea>
        <div class="cc-actions"><button type="button" class="hub-btn" data-gd="score">Chấm CV</button><button type="button" class="cc-btn-outline" data-gd="insert" aria-haspopup="dialog">Chèn CV mẫu</button><button type="button" class="cc-btn-text" data-gd="clear">Xoá</button></div>
      </form>
      <div class="cc-result" id="gd-result">${resultView()}</div>
      <p class="sr-only" aria-live="polite" data-cc-status></p>
    </section>

    <section id="mau" class="cc-band" aria-labelledby="cc-mau-h">
      <div class="cc-band-head">
        <div><h2 id="cc-mau-h" tabindex="-1">Chấm thử với <em>CV mẫu</em></h2><p>CV hư cấu cho sinh viên, mỗi mẫu có ghi chú điểm tốt và chỗ nên sửa. Bấm để chèn thẳng vào ô chấm.</p></div>
        <div class="cc-arrows"><button type="button" data-gd="prev" aria-label="Mẫu trước">${ICON.prev}</button><button type="button" data-gd="next" aria-label="Mẫu sau">${ICON.next}</button></div>
      </div>
      <ul class="cc-cards" data-cc-cards>${cvs.map(c => `<li class="cc-card">
        <div class="cc-thumb" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <span class="cc-pill">${esc(roleBy(c.role)?.role_name ?? c.role)}</span>
        <h3>${esc(c.title)}</h3><p>${esc(c.level)}</p>
        <button type="button" class="cc-card-btn" data-gd="try-here" data-id="${esc(c.id)}">Chấm thử mẫu này</button>
        <a class="cc-card-link" href="#/huong-dan/cv-mau/${esc(c.id)}">Xem ghi chú của mẫu</a></li>`).join("")}</ul>
    </section>

    <section class="cc-why" aria-labelledby="cc-why-h">
      <h2 id="cc-why-h">Vì sao chấm CV ở <em>VAOVIEC.</em>?</h2>
      <ul>
        <li><div class="cc-why-art" aria-hidden="true"><div class="cc-mini"><span class="ok">✓ Viết và biên tập</span><span class="ok">✓ Canva</span><span class="miss">+ SEO cơ bản</span></div></div><h3>Chấm theo đúng nghề</h3><p>Đối chiếu với kỹ năng, công cụ và việc hằng ngày của từng nghề, không phải một thang điểm chung.</p></li>
        <li><div class="cc-why-art" aria-hidden="true"><div class="cc-mini cc-mini-text">“Thử 2 kiểu tiêu đề…” <span class="cc-mini-arrow">→</span> thêm kết quả bằng số</div></div><h3>Gợi ý sửa từng dòng</h3><p>Biết dòng nào thiếu số liệu, mục nào còn trống, việc nào nên làm trước.</p></li>
        <li><div class="cc-why-art" aria-hidden="true"><div class="cc-mini cc-mini-lock">${ICON.lock}Không gửi lên máy chủ · Không lưu</div></div><h3>Riêng tư trên trình duyệt</h3><p>Toàn bộ việc chấm chạy trên máy bạn. Đóng tab là CV biến mất.</p></li>
        <li><div class="cc-why-art" aria-hidden="true"><div class="cc-mini">Mô phỏng ${esc(cm?.role_name ?? "Content Marketing")}${cmM?.duration ? ` · ${esc(cmM.duration)}` : ""}</div></div><h3>Nối sang mô phỏng nghề</h3><p>Thiếu kinh nghiệm? Làm mô phỏng để có một dự án đúng nghề ghi vào CV.</p></li>
      </ul>
    </section>

    <section class="cc-cta">
      <div><h2>CV của bạn đã đúng nghề chưa?</h2><p>Chấm miễn phí, sửa theo gợi ý, rồi làm mô phỏng để có dự án thật.</p></div>
      ${jump("tool", "cc-cta-btn", "Chấm CV ngay")}
    </section>`;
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
    el().innerHTML = `<div class="gd-page${sub === "cham-cv" ? " cc-page" : ""}">${html}</div>`;
    document.title = `${title} · VAOVIEC.`;
    if (sub === "cham-cv") afterChecker();
  }

  // Avatar VaVi có sẵn (nova-mascot.js); không tải được thì giữ chữ "Vi".
  function afterChecker() {
    const av = el().querySelector(".cc-vavi-av");
    if (av) import("/nova/nova-mascot.js").then(m => { if (av.isConnected) { av.innerHTML = m.createAvatarSVG("cc-vavi"); av.classList.add("has-svg"); } }).catch(() => {});
    if (pendingScore) { pendingScore = false; scoreNow({ toTool: true }); }
  }
  const form = () => el().querySelector('[data-gd-form="cv"]');
  const narrow = () => matchMedia("(max-width: 899px)").matches;
  function updateResult() {
    const box = el().querySelector("#gd-result"); if (!box) return;
    box.innerHTML = resultView();
    const role = roleBy(roleSlug), st = el().querySelector("[data-cc-status]");
    if (st) st.textContent = scored && role && cvText.trim().length >= 40 ? `Đã chấm: ${score(cvText, role).total} trên 100 điểm cho ${role.role_name}.` : "";
  }
  function refreshSugg() { const s = el().querySelector("[data-cc-sugg]"); if (s) s.innerHTML = suggHtml(); }
  function scoreNow({ toTool = false, quiet = false } = {}) {
    const f = form(); if (!f) return;
    cvText = f.cv.value;
    if (!f.nghe.value) { window.vvToast?.("Chọn nghề trước khi chấm.", "error"); f.nghe.focus(); return; }
    setRole(f.nghe.value);
    scored = true;
    updateResult();
    if (toTool) scrollTo(el().querySelector("#tool"));
    else if (!quiet && narrow()) scrollTo(el().querySelector("#gd-result"));
  }
  // Ghi CV mẫu vào ô CV; hỏi trước nếu ô đang có nội dung người dùng tự nhập.
  async function putSample(c) {
    const f = form(); if (!f) return false;
    const cur = f.cv.value.trim();
    if (cur && cur !== c.text.trim() && !G().cvs.some(x => x.text.trim() === cur)) {
      const ok = window.vvConfirm ? await window.vvConfirm({ title: "Thay nội dung CV đang có?", message: "Ô CV đang có nội dung. Chèn CV mẫu sẽ ghi đè nội dung này.", confirmLabel: "Ghi đè" }) : confirm("Ô CV đang có nội dung. Ghi đè bằng CV mẫu?");
      if (!ok) return false;
    }
    f.cv.value = cvText = c.text;
    return true;
  }
  function openPicker() {
    const cvs = [...G().cvs].sort((a, b) => (b.role === roleSlug) - (a.role === roleSlug));
    const dlg = document.createElement("dialog");
    dlg.className = "cc-picker";
    dlg.setAttribute("aria-labelledby", "cc-picker-h");
    dlg.innerHTML = `<form method="dialog"><div class="cc-picker-head"><h2 id="cc-picker-h">Chèn CV mẫu</h2><button value="" class="cc-picker-x" aria-label="Đóng">${ICON.close}</button></div>
      <p>CV hư cấu cho sinh viên. Chèn vào ô CV, nghề đang chọn giữ nguyên.</p>
      <ul>${cvs.map(c => `<li><button value="${esc(c.id)}"><strong>${esc(c.title)}</strong><span>${esc(roleBy(c.role)?.role_name ?? c.role)} · ${esc(c.level)}</span>${c.role === roleSlug ? "<em>Cùng nghề</em>" : ""}</button></li>`).join("")}</ul></form>`;
    document.body.append(dlg);
    dlg.addEventListener("close", async () => {
      const c = G().cvs.find(x => x.id === dlg.returnValue);
      dlg.remove();
      const f = form();
      if (c && await putSample(c)) {
        if (!f.nghe.value) { f.nghe.value = c.role; setRole(c.role); refreshSugg(); }
        f.cv.focus();
        window.vvToast?.(`Đã chèn CV mẫu: ${c.title}.`, "success");
      } else el().querySelector('[data-gd="insert"]')?.focus();
    });
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(""); });
    dlg.showModal();
  }

  let bound = false;
  function render() {
    if (!bound) {
      bound = true;
      const root = el();
      root.addEventListener("click", async e => {
        const j = e.target.closest("[data-gd-jump]");
        if (j) { e.preventDefault(); const h = document.getElementById(j.dataset.gdJump); h?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); h?.focus({ preventScroll: true }); return; }
        const cj = e.target.closest("[data-cc-jump]");
        if (cj) {
          e.preventDefault();
          const to = cj.dataset.ccJump, target = root.querySelector("#" + to);
          scrollTo(target);
          (to === "tool" ? root.querySelector("#cc-nghe") : root.querySelector("#cc-mau-h"))?.focus({ preventScroll: true });
          return;
        }
        const b = e.target.closest("[data-gd]");
        if (!b) return;
        const act = b.dataset.gd;
        if (act === "score") scoreNow();
        else if (act === "clear") { const f = form(); f.cv.value = cvText = ""; scored = false; updateResult(); f.cv.focus(); }
        else if (act === "insert") openPicker();
        else if (act === "pick") { const f = form(); f.nghe.value = b.dataset.role; setRole(b.dataset.role); refreshSugg(); if (scored) scoreNow({ quiet: true }); else f.nghe.focus(); }
        else if (act === "prev" || act === "next") {
          const list = root.querySelector("[data-cc-cards]"), card = list?.querySelector(".cc-card");
          if (card) list.scrollBy({ left: (act === "next" ? 1 : -1) * (card.offsetWidth + 16), behavior: reduced() ? "auto" : "smooth" });
        }
        else if (act === "try-here") {
          const c = G().cvs.find(x => x.id === b.dataset.id); if (!c || !(await putSample(c))) return;
          const f = form(); f.nghe.value = c.role; setRole(c.role); refreshSugg();
          scoreNow({ toTool: true });
        }
        else if (act === "try") { // từ trang chi tiết CV mẫu: sang công cụ, đặt nghề và chấm luôn
          const c = G().cvs.find(x => x.id === b.dataset.id); if (!c) return;
          cvText = c.text; roleSlug = c.role; window.vvStore?.set(ROLE_KEY, c.role); pendingScore = true;
          location.hash = "#/huong-dan/cham-cv?nghe=" + encodeURIComponent(c.role);
        }
      });
      root.addEventListener("change", e => {
        if (e.target.name === "nghe" && e.target.closest('[data-gd-form="cv"]')) { setRole(e.target.value); refreshSugg(); if (scored) scoreNow({ quiet: true }); }
      });
      root.addEventListener("input", e => { if (e.target.name === "cv") cvText = e.target.value; });
    }
    paint();
  }
  // CV đang có trong công cụ Chấm CV (chỉ trong bộ nhớ của phiên) cho nút "Dùng CV đã chấm" ở trang Ứng tuyển.
  return { render, lastCv: () => cvText };
})();
