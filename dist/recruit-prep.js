// Bộ luyện vòng tuyển dụng (Phase 4, 12/12/2026). Các trang con của #/luyen-tap, do practice.js gọi khi đường dẫn có đoạn thứ ba:
// · #/luyen-tap/aptitude                 ngân hàng test năng lực (aptitude-data.js), lịch sử và so sánh với lần trước
// · #/luyen-tap/aptitude/<bộ>            làm bài có giờ, chấm, lời giải từng câu
// · #/luyen-tap/huong-dan/<dạng>         bài hướng dẫn ngắn cho từng dạng test
// · #/luyen-tap/cau-hoi                  ngân hàng câu hỏi phỏng vấn theo nghề, gợi ý cấu trúc, nối với tab Câu chuyện
// Lịch sử làm test: "vaoviec-user-aptitude" { attempts: [{ set, type, title, score, total, secs, answers, at }] } (đồng bộ theo tài khoản).
const recruitPrep = (() => {
  const KEY = "vaoviec-user-aptitude";
  const st = window.vvStore;
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const A = () => (typeof APTITUDE !== "undefined" ? APTITUDE : { types: {}, sets: [], guides: {} });
  const attempts = () => st.get(KEY, {})?.attempts ?? [];
  const fmtDate = t => new Date(t).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;
  // Phiên làm bài đang mở (chỉ trong bộ nhớ, tải lại trang thì làm lại).
  let run = null, timer = null;
  const shuffle = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const back = (href, label) => `<a class="hub-link vp-back" href="${href}">← ${label}</a>`;
  const tableHtml = t => `<div class="pr-scroll"><table class="pr-table"><thead><tr>${t[0].map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  // ---------- Danh sách test ----------
  function listView() {
    const { types, sets } = A(), all = attempts();
    return `${back("#/luyen-tap", "Luyện tập")}<div class="hub-hero"><p class="cm-eyebrow">LUYỆN VÒNG TUYỂN DỤNG</p><h1>Test năng lực</h1><p class="hub-lead">Bốn dạng bài test online thường gặp ở vòng đầu tuyển thực tập sinh và Management Trainee. Có giờ, chấm điểm và lời giải từng câu. Số liệu lấy bối cảnh NOVA Commerce.</p></div>
      <nav class="rp-links" aria-label="Phần khác"><a class="vv-btn vv-btn-ghost" href="#/luyen-tap/cau-hoi">Ngân hàng câu hỏi phỏng vấn</a><a class="vv-btn vv-btn-ghost" href="#/luyen-tap?tab=case">Case 1-1 và thảo luận nhóm với AI</a></nav>
      ${Object.entries(types).map(([k, t]) => `<section class="hub-section rp-type" aria-labelledby="rp-${k}"><div class="vp-head"><h2 id="rp-${k}">${esc(t.vi)} <small>${esc(t.name)}</small></h2><a class="hub-link" href="#/luyen-tap/huong-dan/${k}">Đọc hướng dẫn (${A().guides[k]?.mins ?? 5} phút)</a></div><p>${esc(t.desc)}</p>
        <ul class="rp-sets">${sets.filter(s => s.type === k).map(s => { const mine = all.filter(a => a.set === s.id), last = mine.at(-1), best = mine.reduce((m, a) => Math.max(m, a.score), 0);
          return `<li><div><h3>${esc(s.title)}</h3><p>${s.qs.length} câu · ${s.mins} phút${last ? ` · lần gần nhất ${last.score}/${last.total}, cao nhất ${best}/${last.total}` : " · chưa làm"}</p></div><a class="${last ? "vv-btn vv-btn-ghost" : "hub-btn"}" href="#/luyen-tap/aptitude/${s.id}">${last ? "Làm lại" : "Bắt đầu"}</a></li>`; }).join("")}</ul></section>`).join("")}
      <section class="hub-section"><h2>Lịch sử làm test</h2>${all.length ? `<ol class="vp-hist">${all.slice().reverse().slice(0, 15).map(a => `<li><time>${fmtDate(a.at)}</time><span class="hub-pill">${esc(types[a.type]?.vi ?? a.type)}</span><span>${esc(a.title)}: <strong>${a.score}/${a.total}</strong> trong ${mmss(a.secs)}</span></li>`).join("")}</ol>` : '<div class="vv-empty hub-empty"><strong>Bạn chưa làm bộ test nào.</strong><span>Bắt đầu với dạng bạn thấy khó nhất, mỗi bộ khoảng 10–12 phút.</span></div>'}</section>`;
  }

  // ---------- Làm bài ----------
  function start(set) {
    clearInterval(timer);
    const fixed = A().types[set.type]?.fixed;
    run = { set: set.id, at: Date.now(), left: set.mins * 60, answers: Array(set.qs.length).fill(null), order: set.qs.map(q => fixed ? [...q.o.keys()] : shuffle(q.o.length)), done: false };
    timer = setInterval(() => {
      if (!run || run.done) return clearInterval(timer);
      run.left--;
      const t = document.querySelector("[data-rp-clock]");
      if (t) { t.textContent = mmss(run.left); t.classList.toggle("warn", run.left <= 60); }
      if (run.left <= 0) finish(true);
    }, 1000);
  }
  function testView(set) {
    if (!run || run.set !== set.id) return introView(set);
    if (run.done) return resultView(set);
    const answered = run.answers.filter(a => a != null).length;
    return `<form class="ap-form rp-test" data-rp-form="test"><div class="rp-bar"><strong>${esc(set.title)}</strong><span>Đã trả lời ${answered}/${set.qs.length}</span><span class="rp-clock" data-rp-clock role="timer" aria-label="Thời gian còn lại">${mmss(run.left)}</span></div>
      <p>${esc(set.intro).replace(/\n/g, "<br>")}</p>${set.table ? tableHtml(set.table) : ""}
      <ol class="rp-qs">${set.qs.map((q, i) => `<li><fieldset><legend>${esc(q.q)}</legend>${run.order[i].map(k => `<label class="rp-opt"><input type="radio" name="q${i}" value="${k}"${run.answers[i] === k ? " checked" : ""}><span>${esc(q.o[k])}</span></label>`).join("")}</fieldset></li>`).join("")}</ol>
      <div class="ap-actions"><button class="hub-btn">Nộp bài</button><button type="button" class="hub-link" data-rp="quit">Thoát, không lưu</button></div></form>`;
  }
  function introView(set) {
    const t = A().types[set.type], prev = attempts().filter(a => a.set === set.id).at(-1);
    return `${back("#/luyen-tap/aptitude", "Test năng lực")}<section class="ap-form"><p class="cm-eyebrow">${esc(t?.vi ?? "")} · ${esc(t?.name ?? "")}</p><h1 class="rp-h1">${esc(set.title)}</h1>
      <ul class="rp-facts"><li><strong>${set.qs.length}</strong> câu</li><li><strong>${set.mins}</strong> phút</li><li>${prev ? `Lần trước <strong>${prev.score}/${prev.total}</strong>` : "Lần đầu làm"}</li></ul>
      <p>Hết giờ bài tự nộp. Bạn có thể bỏ qua câu khó rồi quay lại. Không cần đăng nhập; kết quả lưu trên trình duyệt và đồng bộ nếu đã đăng nhập.</p>
      ${set.type === "verbal" ? "<p>Mỗi câu chọn <strong>Đúng</strong>, <strong>Sai</strong> hoặc <strong>Không thể kết luận</strong>, chỉ dựa vào đoạn văn.</p>" : ""}
      <div class="ap-actions"><button type="button" class="hub-btn" data-rp="start" data-id="${esc(set.id)}">Bắt đầu tính giờ</button><a class="vv-btn vv-btn-ghost" href="#/luyen-tap/huong-dan/${set.type}">Đọc hướng dẫn trước</a></div></section>`;
  }
  function finish(timeout = false) {
    const set = A().sets.find(s => s.id === run?.set);
    if (!set || run.done) return;
    clearInterval(timer);
    const score = set.qs.reduce((n, q, i) => n + (run.answers[i] === q.a ? 1 : 0), 0);
    const secs = Math.min(set.mins * 60, Math.round((Date.now() - run.at) / 1000));
    run.done = true; run.score = score; run.secs = secs; run.timeout = timeout;
    run.prev = attempts().filter(a => a.set === set.id).at(-1) ?? null;
    st.update(KEY, v => ({ attempts: [...(v?.attempts ?? []), { set: set.id, type: set.type, title: set.title, score, total: set.qs.length, secs, answers: run.answers, at: Date.now() }].slice(-100), updatedAt: Date.now() }), {});
    paint(); scrollTo({ top: 0 });
  }
  function resultView(set) {
    const r = run, prev = r.prev, diff = prev ? r.score - prev.score : null, pct = Math.round(r.score / set.qs.length * 100);
    const typeAvg = (() => { const xs = attempts().filter(a => a.type === set.type); return xs.length ? Math.round(xs.reduce((n, a) => n + a.score / a.total, 0) / xs.length * 100) : pct; })();
    return `${back("#/luyen-tap/aptitude", "Test năng lực")}<section class="ap-form rp-result" aria-labelledby="rp-res-h"><h1 id="rp-res-h" class="rp-h1">${esc(set.title)}: ${r.score}/${set.qs.length}</h1>
      <ul class="rp-facts"><li><strong>${pct}%</strong> đúng</li><li><strong>${mmss(r.secs)}</strong>${r.timeout ? " (hết giờ)" : ""}</li><li>${diff == null ? "Lần đầu làm bộ này" : diff > 0 ? `Tăng <strong>${diff}</strong> câu so với lần trước` : diff < 0 ? `Giảm <strong>${-diff}</strong> câu so với lần trước` : "Bằng lần trước"}</li><li>Trung bình dạng này: <strong>${typeAvg}%</strong></li></ul>
      <p>${pct >= 80 ? "Rất tốt. Thử một bộ khác cùng dạng để chắc tay hơn." : pct >= 60 ? "Khá. Xem lại các câu sai bên dưới, chú ý phần bẫy." : "Chưa ổn định. Đọc hướng dẫn của dạng này rồi làm lại sau một ngày."}</p>
      <div class="ap-actions"><button type="button" class="hub-btn" data-rp="start" data-id="${esc(set.id)}">Làm lại</button><a class="vv-btn vv-btn-ghost" href="#/luyen-tap/huong-dan/${set.type}">Đọc hướng dẫn</a><a class="hub-link" href="#/luyen-tap/aptitude">Bộ khác</a></div></section>
      <section class="hub-section"><h2>Lời giải từng câu</h2><ol class="rp-review">${set.qs.map((q, i) => { const me = r.answers[i], ok = me === q.a;
        return `<li class="${ok ? "ok" : "no"}"><p><strong>${esc(q.q)}</strong></p><p><span class="ap-tag ${ok ? "ok" : "err"}">${ok ? "Đúng" : me == null ? "Bỏ trống" : "Sai"}</span> ${me != null && !ok ? `Bạn chọn: ${esc(q.o[me])}. ` : ""}Đáp án: <strong>${esc(q.o[q.a])}</strong></p><p class="rp-exp">${esc(q.e)}</p></li>`; }).join("")}</ol></section>`;
  }

  // ---------- Hướng dẫn ----------
  function guideView(type) {
    const g = A().guides[type], t = A().types[type];
    if (!g) return `${back("#/luyen-tap/aptitude", "Test năng lực")}<div class="vv-empty hub-empty"><strong>Không có hướng dẫn này.</strong><a class="hub-btn" href="#/luyen-tap/aptitude">Về Test năng lực</a></div>`;
    const sets = A().sets.filter(s => s.type === type);
    return `${back("#/luyen-tap/aptitude", "Test năng lực")}<article class="ap-form rp-guide"><p class="cm-eyebrow">HƯỚNG DẪN · ${g.mins} PHÚT ĐỌC</p><h1 class="rp-h1">${esc(t.vi)} (${esc(t.name)})</h1><p>${esc(t.desc)}</p>
      <nav class="rp-toc" aria-label="Mục lục"><ol>${g.sections.map(([h], i) => `<li><a href="#/luyen-tap/huong-dan/${type}" data-rp-jump="rp-g${i}">${esc(h)}</a></li>`).join("")}</ol></nav>
      ${g.sections.map(([h, items], i) => `<h2 id="rp-g${i}">${esc(h)}</h2><ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
      <h2>Luyện ngay</h2><ul class="rp-sets">${sets.map(s => `<li><div><h3>${esc(s.title)}</h3><p>${s.qs.length} câu · ${s.mins} phút</p></div><a class="hub-btn" href="#/luyen-tap/aptitude/${s.id}">Làm bộ này</a></li>`).join("")}</ul></article>`;
  }

  // ---------- Ngân hàng câu hỏi phỏng vấn ----------
  // Câu hỏi theo nhóm vòng; câu theo nghề lấy từ career-data.js (công việc hằng ngày, kỹ năng) để không trùng dữ liệu.
  const BANK = [
    ["HR / sàng lọc qua điện thoại", [
      ["Bạn giới thiệu ngắn về bản thân?", "60–90 giây: đang học gì → trải nghiệm liên quan nhất tới vị trí → vì sao ứng tuyển. Không kể lại cả CV.", ""],
      ["Vì sao bạn ứng tuyển vào vị trí này?", "Một điều bạn thích ở công việc (nêu việc cụ thể trong JD) + một trải nghiệm cho thấy bạn hợp.", ""],
      ["Bạn có thể bắt đầu khi nào, làm mấy buổi mỗi tuần?", "Trả lời thẳng, đúng lịch học thật. Nếu có giai đoạn thi, nói trước.", ""],
      ["Bạn biết gì về công ty chúng tôi?", "Một điểm về sản phẩm/khách hàng, một tin gần đây, và vì sao điều đó liên quan tới vị trí.", ""]
    ]],
    ["Hành vi (behavioral)", [
      ["Kể về lần bạn làm việc nhóm gặp bất đồng.", "Kể theo STAR. Tập trung vào việc bạn làm để nhóm ra quyết định, không kể ai đúng ai sai.", "Làm việc nhóm"],
      ["Kể về một quyết định khi bạn chưa có đủ thông tin.", "STAR: thông tin thiếu là gì, bạn ước lượng thế nào, kết quả và điều sẽ làm khác.", "Ra quyết định"],
      ["Kể về lần bạn mắc lỗi trong công việc hoặc dự án.", "Chọn lỗi thật nhưng không nghiêm trọng. Nửa câu trả lời nên là cách bạn sửa và phòng lần sau.", "Sai sót và sửa sai"],
      ["Kể về lần bạn phải học nhanh một điều mới.", "STAR: học gì, trong bao lâu, cách học, kết quả dùng được ngay.", "Học điều mới"],
      ["Kể về lần bạn thuyết phục người khác đổi ý.", "STAR: họ lo ngại gì, bạn đưa bằng chứng gì, kết quả ra sao.", "Thuyết phục người khác"]
    ]],
    ["Tình huống và động lực", [
      ["Nếu được giao hai việc gấp cùng lúc, bạn làm gì?", "Nêu cách xác định ưu tiên (hạn, ảnh hưởng), báo sớm cho người giao việc, đề xuất phương án.", ""],
      ["Điểm yếu lớn nhất của bạn là gì?", "Một điểm yếu thật liên quan công việc + việc cụ thể bạn đang làm để cải thiện + tiến bộ đến đâu.", ""],
      ["Bạn thấy mình ở đâu sau 2 năm nữa?", "Gắn với nghề này: kỹ năng muốn giỏi, loại việc muốn tự làm được. Tránh nói \"muốn mở công ty riêng\".", ""],
      ["Bạn có câu hỏi gì cho chúng tôi?", "Hỏi về việc trong 3 tháng đầu, cách đo một thực tập sinh làm tốt, hoặc khó khăn của nhóm hiện tại.", ""]
    ]]
  ];
  function bankView() {
    const p = st.get("vaoviec-user-practice", {}) ?? {}, stories = p.stories ?? [];
    const roleSlug = new URLSearchParams(location.hash.split("?")[1] ?? "").get("nghe") || p.goal || "";
    const list = typeof roles !== "undefined" ? [...roles].sort((a, b) => a.role_name.localeCompare(b.role_name)) : [];
    const role = list.find(r => r.role_slug === roleSlug);
    const roleQs = role ? [
      ...role.daily_tasks.slice(0, 3).map(t => [`Bạn sẽ làm thế nào khi được giao: "${t}"?`, "Nêu các bước, dữ liệu cần, người cần hỏi và cách kiểm tra kết quả. Nếu đã làm việc tương tự (kể cả mô phỏng), dẫn ra.", ""]),
      ...role.required_skills.slice(0, 2).map(s => [`Bạn đã thể hiện kỹ năng "${s}" ở đâu?`, "Kể một ví dụ cụ thể theo STAR, có con số hoặc sản phẩm đầu ra.", ""])
    ] : [];
    const storyFor = type => stories.filter(s => s.type === type);
    const qItem = ([q, how, type]) => { const ss = type ? storyFor(type) : [];
      return `<li><details><summary>${esc(q)}</summary><p><strong>Gợi ý cấu trúc:</strong> ${esc(how)}</p>
        ${type ? (ss.length ? `<p><strong>Câu chuyện bạn có thể dùng:</strong> ${ss.map(s => esc(s.title)).join(", ")}</p>` : `<p class="ap-hint">Bạn chưa có câu chuyện loại "${esc(type)}". <a href="#/luyen-tap?tab=chuyen">Viết một câu chuyện STAR</a>.</p>`) : ""}
        <a class="vv-btn vv-btn-ghost" href="#/luyen-tap?tab=phongvan">Luyện với AI</a></details></li>`; };
    return `${back("#/luyen-tap", "Luyện tập")}<div class="hub-hero"><p class="cm-eyebrow">LUYỆN VÒNG TUYỂN DỤNG</p><h1>Ngân hàng câu hỏi phỏng vấn</h1><p class="hub-lead">Câu hỏi hay gặp theo từng vòng và theo nghề, kèm gợi ý cấu trúc trả lời. Mở một câu để xem gợi ý và câu chuyện STAR bạn có thể dùng.</p></div>
      <form class="rp-rolepick" data-rp-form="bankrole"><label for="rp-role">Câu hỏi theo nghề</label><select id="rp-role" name="nghe"><option value="">Chọn nghề</option>${list.map(r => `<option value="${esc(r.role_slug)}"${r.role_slug === roleSlug ? " selected" : ""}>${esc(r.role_name)}</option>`).join("")}</select></form>
      ${role ? `<section class="hub-section"><h2>Theo nghề: ${esc(role.role_name)}</h2><ul class="rp-bank">${roleQs.map(qItem).join("")}</ul></section>` : ""}
      ${BANK.map(([g, qs]) => `<section class="hub-section"><h2>${esc(g)}</h2><ul class="rp-bank">${qs.map(qItem).join("")}</ul></section>`).join("")}`;
  }

  // ---------- Điều phối ----------
  function paint() {
    const el = document.querySelector("#practice"), parts = location.hash.split("?")[0].split("/");
    const sub = parts[2], arg = parts[3] ? decodeURIComponent(parts[3]) : "";
    let html;
    if (sub === "aptitude" && arg) { const set = A().sets.find(s => s.id === arg); html = set ? testView(set) : `${back("#/luyen-tap/aptitude", "Test năng lực")}<div class="vv-empty hub-empty"><strong>Không tìm thấy bộ test này.</strong><a class="hub-btn" href="#/luyen-tap/aptitude">Xem các bộ test</a></div>`; }
    else if (sub === "aptitude") html = listView();
    else if (sub === "huong-dan") html = guideView(arg);
    else if (sub === "cau-hoi") html = bankView();
    else return false;
    el.innerHTML = `<div class="rp-page">${html}</div>`;
    document.title = `${sub === "cau-hoi" ? "Câu hỏi phỏng vấn" : sub === "huong-dan" ? "Hướng dẫn test năng lực" : "Test năng lực"} · VAOVIEC.`;
    return true;
  }
  let bound = false;
  function render() {
    if (!bound) {
      bound = true;
      const el = document.querySelector("#practice");
      el.addEventListener("click", e => {
        const t = e.target.closest("[data-rp],[data-rp-jump]");
        if (!t) return;
        if (t.dataset.rpJump) { e.preventDefault(); document.getElementById(t.dataset.rpJump)?.scrollIntoView({ behavior: "smooth" }); return; }
        if (t.dataset.rp === "start") { const set = A().sets.find(s => s.id === t.dataset.id); start(set); paint(); scrollTo({ top: 0 }); document.querySelector('.rp-qs input')?.focus({ preventScroll: true }); }
        if (t.dataset.rp === "quit") { clearInterval(timer); run = null; paint(); }
      });
      el.addEventListener("change", e => {
        const r = e.target.closest('.rp-test input[type="radio"]');
        if (r && run && !run.done) { run.answers[+r.name.slice(1)] = +r.value; const c = el.querySelector(".rp-bar span"); if (c) c.textContent = `Đã trả lời ${run.answers.filter(a => a != null).length}/${run.answers.length}`; }
        if (e.target.closest('[data-rp-form="bankrole"]')) location.hash = "#/luyen-tap/cau-hoi" + (e.target.value ? "?nghe=" + encodeURIComponent(e.target.value) : "");
      });
      el.addEventListener("submit", e => {
        if (!e.target.closest('[data-rp-form="test"]')) return;
        e.preventDefault();
        const left = run.answers.filter(a => a == null).length;
        if (left && !confirm(`Còn ${left} câu chưa trả lời. Vẫn nộp bài?`)) return;
        finish(false);
      });
    }
    // Rời trang làm bài thì dừng đồng hồ.
    if (!location.hash.startsWith("#/luyen-tap/aptitude/") && run && !run.done) { clearInterval(timer); run = null; }
    return paint();
  }
  return { render };
})();
