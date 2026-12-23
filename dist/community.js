// Cộng đồng VAOVIEC. (Phase 1, 12/12/2026). API: api/community.js. Bài mẫu tĩnh: community-data.js.
// Route: #/cong-dong (bảng tin, ?tab=luu|cua-toi&kind=&tag=&m=) · #/cong-dong/bai/<id> · #/cong-dong/viet?m=MISSION_00X · #/admin/kiem-duyet
// Admin do server quyết định (ADMIN_EMAILS); client chỉ hiện nút khi API trả admin: true.
const community = (() => {
  const KINDS = { "bai-lam": "Bài làm", "hoi-dap": "Hỏi đáp", "ung-tuyen": "Ứng tuyển", "hanh-trinh": "Hành trình", "tai-nguyen": "Tài nguyên" };
  const KIND_HINT = { "tai-nguyen": "Gợi ý một link hữu ích (bài viết, khoá học miễn phí, công cụ). Mọi tài nguyên được duyệt trước khi hiện.", "bai-lam": "Chia sẻ cách bạn làm một mô phỏng, kèm điểm 4 tiêu chí.", "hoi-dap": "Hỏi điều bạn đang vướng về nghề, case hay kỹ năng.", "ung-tuyen": "CV, phỏng vấn, quy trình tuyển: kinh nghiệm của bạn.", "hanh-trinh": "Câu chuyện thử nghề và chọn hướng đi của bạn." };
  const IND = Object.fromEntries(Object.entries(INDUSTRY_TONES).map(([id, t]) => [id, t.label])); // tên lĩnh vực: hub.js
  const DRAFT = "vaoviec-cd-draft";
  const root = () => document.querySelector("#community");
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const store = window.vvStore ?? { get: (k, f = null) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* đầy bộ nhớ */ } }, remove: k => { try { localStorage.removeItem(k); } catch { /* bỏ qua */ } } };
  const signedIn = () => !!store.get("vaoviec-account")?.id;
  const seeds = () => (typeof communitySeed !== "undefined" ? communitySeed : []);
  const missionList = () => (typeof missions !== "undefined" ? Object.entries(missions) : []);
  const missionName = id => (typeof missions !== "undefined" && missions[id]) ? missions[id].caseName : "";
  const roleOf = id => (typeof roles !== "undefined" ? roles.find(r => r.mission_id === id) : null);
  const ago = at => {
    const s = (Date.now() - at) / 1000;
    if (s < 60) return "vừa xong";
    if (s < 3600) return `${Math.floor(s / 60)} phút trước`;
    if (s < 86400) return `${Math.floor(s / 3600)} giờ trước`;
    if (s < 7 * 86400) return `${Math.floor(s / 86400)} ngày trước`;
    return new Date(at).toLocaleDateString("vi-VN");
  };
  // Markdown cơ bản, an toàn: escape toàn bộ trước, sau đó mới áp **đậm**, *nghiêng*, gạch đầu dòng "- " và xuống dòng.
  const inline = s => s.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  function md(text) {
    const blocks = esc(text).split(/\n{2,}/), out = [];
    for (const b of blocks) {
      const lines = b.split("\n");
      let para = [], list = [];
      const flushP = () => { if (para.length) out.push(`<p>${para.map(inline).join("<br>")}</p>`); para = []; };
      const flushL = () => { if (list.length) out.push(`<ul>${list.map(l => `<li>${inline(l)}</li>`).join("")}</ul>`); list = []; };
      for (const l of lines) {
        const m = l.match(/^\s*[-•]\s+(.*)$/);
        if (m) { flushP(); list.push(m[1]); } else { flushL(); if (l.trim()) para.push(l); }
      }
      flushP(); flushL();
    }
    return out.join("");
  }
  const plain = t => String(t ?? "").replace(/\*+/g, "").replace(/^\s*[-•]\s+/gm, "· ").replace(/\s+/g, " ").trim();
  const PII = /[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}|(?:\+?84|0)(?:[ .-]?\d){8,10}\b/i;

  async function api(query, body) {
    const res = await fetch("/api/community" + (query ? "?" + query : ""), body
      ? { method: "POST", credentials: "same-origin", headers: { "x-vaoviec": "1", "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify(body) }
      : { credentials: "same-origin", cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { const e = new Error(data.error || "Không kết nối được. Thử lại sau nhé."); e.status = res.status; throw e; }
    return data;
  }

  // ---------- Trạng thái ----------
  const feed = { key: "", items: [], page: 0, more: false, loading: false, error: "", admin: false };
  const detail = { id: "", item: null, comments: [], admin: false, loading: false, error: "", reply: "", busy: false, msg: "" };
  const queue = { items: null, error: "", status: 0, loading: false };
  const parseRoute = () => {
    const [path, qs = ""] = location.hash.slice(1).split("?");
    const parts = path.split("/").filter(Boolean), q = new URLSearchParams(qs);
    if (parts[0] === "admin") return { view: "admin", q };
    if (parts[1] === "bai" && parts[2]) return { view: "post", id: decodeURIComponent(parts[2]), q };
    if (parts[1] === "viet") return { view: "compose", q };
    return { view: "feed", q };
  };

  function render() {
    const r = parseRoute(), el = root();
    if (!el) return;
    if (r.view === "admin") { document.title = "Kiểm duyệt cộng đồng · VAOVIEC."; return drawAdmin(el); }
    if (r.view === "post") return drawPost(el, r.id);
    if (r.view === "compose") { document.title = "Viết bài · Cộng đồng · VAOVIEC."; return drawCompose(el, r.q); }
    document.title = "Cộng đồng · VAOVIEC.";
    drawFeed(el, r.q);
  }

  // ---------- Bảng tin ----------
  const filtersOf = q => ({ tab: ["luu", "cua-toi"].includes(q.get("tab")) ? q.get("tab") : "", kind: KINDS[q.get("kind")] ? q.get("kind") : "", tag: IND[q.get("tag")] ? q.get("tag") : "", m: /^MISSION_\d{3}$/.test(q.get("m") ?? "") ? q.get("m") : "" });
  const toHash = f => "#/cong-dong" + (() => { const p = new URLSearchParams(); for (const [k, v] of Object.entries(f)) if (v) p.set(k, v); const s = p.toString(); return s ? "?" + s : ""; })();
  const matchF = (p, f) => (!f.kind || p.kind === f.kind) && (!f.tag || p.tags?.includes(f.tag)) && (!f.m || p.mission === f.m);
  const sortPosts = list => list.sort((a, b) => (b.pinned - a.pinned) || b.at - a.at);

  async function loadFeed(f, more) {
    feed.loading = true; feed.error = "";
    if (!more) { feed.items = []; feed.page = 0; }
    paintFeed(f);
    try {
      let data;
      if (f.tab === "luu") data = await api("saved=1");
      else if (f.tab === "cua-toi") data = await api("mine=1");
      else data = await api(new URLSearchParams({ feed: "1", page: String(feed.page), ...(f.kind && { kind: f.kind }), ...(f.tag && { tag: f.tag }), ...(f.m && { mission: f.m }) }).toString());
      feed.admin = !!data.admin;
      const got = (data.items ?? []).filter(p => !f.tab || matchF(p, f));
      feed.items = [...feed.items, ...got];
      feed.more = !f.tab && !!data.more;
    } catch (e) { feed.error = e.status === 401 ? "" : e.message; }
    if (!f.tab && feed.page === 0) feed.items = [...seeds().filter(p => matchF(p, f)), ...feed.items];
    feed.loading = false;
    sortPosts(feed.items);
    paintFeed(f);
  }

  function drawFeed(el, q) {
    const f = filtersOf(q), key = JSON.stringify(f) + signedIn();
    // Vẽ lại khung khi đổi bộ lọc, đổi tài khoản hoặc khi vừa rời trang con (soạn bài, chi tiết, kiểm duyệt) quay về.
    if (key !== feed.key || !el.querySelector(".cd-feed")) { feed.key = key; el.innerHTML = feedShell(f); loadFeed(f, false); }
    else paintFeed(f);
  }
  const feedShell = f => `<div class="hub-hero cd-hero"><p class="hub-eyebrow">Cộng đồng</p><h1>Cộng đồng VAOVIEC.</h1>
      <p class="hub-lead">Chia sẻ bài làm mô phỏng, hỏi đáp về nghề, kinh nghiệm ứng tuyển và hành trình vào nghề của bạn.</p>
      <p class="cd-hero-cta"><a class="hub-btn" href="#/cong-dong/viet">Viết bài <span aria-hidden="true">→</span></a></p></div>
    <div class="cd-bar">
      <nav class="vv-seg" aria-label="Chọn danh sách">${[["", "Bảng tin"], ["luu", "Đã lưu"], ["cua-toi", "Bài của tôi"]].map(([v, l]) => `<button type="button" data-cd="tab" data-v="${v}" aria-pressed="${f.tab === v}">${l}</button>`).join("")}</nav>
    </div>
    <div class="cd-filters" role="group" aria-label="Lọc bài">
      <div class="vv-seg cd-kinds">${[["", "Tất cả"], ...Object.entries(KINDS)].map(([v, l]) => `<button type="button" data-cd="kind" data-v="${v}" aria-pressed="${f.kind === v}">${l}</button>`).join("")}</div>
      <label class="cd-select"><span>Lĩnh vực</span><select data-cd="tag"><option value="">Tất cả lĩnh vực</option>${Object.entries(IND).map(([v, l]) => `<option value="${v}"${f.tag === v ? " selected" : ""}>${l}</option>`).join("")}</select></label>
      <label class="cd-select"><span>Nghề</span><select data-cd="m"><option value="">Mọi nghề</option>${missionList().map(([id, m]) => `<option value="${id}"${f.m === id ? " selected" : ""}>${esc(roleOf(id)?.role_name ?? m.caseName)}</option>`).join("")}</select></label>
    </div>
    <div class="cd-feed" aria-live="polite"></div>`;

  // Link tài nguyên: chỉ https, mở tab mới, không truyền uy tín SEO.
  const urlHtml = p => { let u; try { u = new URL(p.url); } catch { return ""; } return u.protocol === "https:" ? `<p class="cd-url"><a href="${esc(u.href)}" target="_blank" rel="noopener nofollow ugc">${esc(u.hostname.replace(/^www\./, ""))} ↗</a></p>` : ""; };
  function card(p) {
    const role = p.mission ? roleOf(p.mission) : null;
    return `<article class="cd-card${p.pinned ? " pinned" : ""}">
      <p class="cd-meta">${p.pinned ? '<span class="hub-pill cd-pin">Đã ghim</span>' : ""}<span class="hub-pill cd-kind k-${esc(p.kind)}">${KINDS[p.kind] ?? ""}</span>${p.status && p.status !== "live" ? `<span class="hub-pill warn">${p.status === "pending" ? "Chờ duyệt" : p.status === "hidden" ? "Tạm ẩn" : "Không duyệt"}</span>` : ""}${p.featured ? '<span class="hub-pill ok">Nổi bật trên hồ sơ</span>' : ""}</p>
      <h2 class="cd-title"><a href="#/cong-dong/bai/${encodeURIComponent(p.id)}">${esc(p.title)}</a></h2>
      ${p.url ? urlHtml(p) : ""}<p class="cd-excerpt">${esc(plain(p.body).slice(0, 190))}${plain(p.body).length > 190 ? "…" : ""}</p>
      <p class="cd-foot"><span class="cd-author">${esc(p.anonymous ? "Một bạn ẩn danh" : p.name || "Thành viên")}${p.seed ? " · bài mẫu" : ""}</span><time datetime="${new Date(p.at).toISOString()}">${ago(p.at)}</time>
        ${(p.tags ?? []).map(t => `<span class="cd-tag">${esc(IND[t] ?? t)}</span>`).join("")}${role ? `<span class="cd-tag">${esc(role.role_name)}</span>` : ""}
        ${p.score ? `<span class="hub-pill ${p.score.pass >= 3 ? "ok" : "warn"}">${p.score.pass}/4 tiêu chí</span>` : ""}${p.verified ? '<span class="cd-tag cd-ver">Đã nộp mô phỏng</span>' : ""}
        <span class="cd-stats">${p.seed ? "" : `<button type="button" class="cd-like" data-cd="like" data-id="${esc(p.id)}" aria-pressed="${!!p.liked}" aria-label="${p.liked ? "Bỏ thích" : "Thích"} (${p.likes} lượt thích)">♥ ${p.likes}</button>`}<a href="#/cong-dong/bai/${encodeURIComponent(p.id)}" aria-label="${p.comments} bình luận">💬 ${p.comments}</a></span></p>
    </article>`;
  }

  function paintFeed(f) {
    const box = root()?.querySelector(".cd-feed");
    if (!box) return;
    box.setAttribute("aria-busy", String(feed.loading));
    if (f.tab && !signedIn()) { box.innerHTML = `<div class="vv-empty"><strong>Đăng nhập để xem ${f.tab === "luu" ? "bài đã lưu" : "bài của bạn"}.</strong><p>Bài viết, lượt lưu và bình luận gắn với tài khoản.</p><button type="button" class="vv-btn vv-btn-primary" data-account="login">Đăng nhập</button></div>`; return; }
    const list = feed.items.map(card).join("");
    box.innerHTML = `${feed.error ? `<p class="cd-error" role="alert">${esc(feed.error)} <button type="button" class="dc-link" data-cd="reload">Tải lại</button></p>` : ""}
      ${list ? `<div class="cd-list">${list}</div>` : feed.loading ? "" : `<div class="vv-empty"><strong>${f.tab === "luu" ? "Bạn chưa lưu bài nào." : f.tab === "cua-toi" ? "Bạn chưa đăng bài nào." : "Chưa có bài phù hợp bộ lọc."}</strong><p>${f.tab ? "Bấm Lưu ở một bài để đọc lại sau." : "Thử bỏ bớt bộ lọc, hoặc viết bài đầu tiên."}</p><a class="vv-btn vv-btn-primary" href="#/cong-dong/viet">Viết bài</a></div>`}
      ${feed.loading ? '<p class="cd-loading" role="status">Đang tải bài viết…</p>' : feed.more ? '<p class="cd-more"><button type="button" class="vv-btn" data-cd="more">Xem thêm bài</button></p>' : ""}`;
  }

  // ---------- Chi tiết bài ----------
  async function loadPost(id) {
    Object.assign(detail, { id, item: null, comments: [], loading: true, error: "", reply: "", msg: "" });
    paintPost();
    const seed = seeds().find(p => p.id === id);
    if (seed) { detail.item = seed; detail.loading = false; return paintPost(); }
    try { const d = await api("id=" + encodeURIComponent(id)); detail.item = d.item; detail.comments = d.comments ?? []; detail.admin = !!d.admin; }
    catch (e) { detail.error = e.message; }
    detail.loading = false;
    paintPost();
  }
  function drawPost(el, id) {
    if (!el.querySelector(".cd-post-wrap") || detail.id !== id) { el.innerHTML = '<div class="cd-post-wrap"></div>'; loadPost(id); }
    else paintPost();
  }
  function commentHtml(c, replies) {
    return `<li class="cd-c" id="c-${esc(c.id)}"><p class="cd-meta"><strong>${esc(c.name || "Một bạn ẩn danh")}</strong><time>${ago(c.at)}</time></p><p class="cd-ctext">${esc(c.text)}</p>
      <p class="cd-cact">${!c.parent && signedIn() ? `<button type="button" class="dc-link" data-cd="reply" data-id="${esc(c.id)}" aria-expanded="${detail.reply === c.id}">Trả lời</button>` : ""}${c.mine || detail.admin ? `<button type="button" class="dc-link" data-cd="uncomment" data-id="${esc(c.id)}">Xoá</button>` : ""}</p>
      ${detail.reply === c.id ? commentForm(c.id) : ""}
      ${replies?.length ? `<ul class="cd-replies">${replies.map(r => commentHtml(r)).join("")}</ul>` : ""}</li>`;
  }
  const commentForm = parent => `<form class="cd-cform" data-parent="${esc(parent)}"><label class="sr-only" for="cd-ct-${esc(parent || "top")}">${parent ? "Câu trả lời" : "Bình luận"}</label>
      <textarea id="cd-ct-${esc(parent || "top")}" name="text" rows="${parent ? 2 : 3}" maxlength="800" required placeholder="${parent ? "Viết câu trả lời…" : "Góp ý, đặt câu hỏi hoặc chia sẻ kinh nghiệm…"}"></textarea>
      <p class="cd-cfoot"><label class="cd-check"><input type="checkbox" name="anonymous">Ẩn tên</label><button class="vv-btn vv-btn-primary" ${detail.busy ? "disabled" : ""}>${detail.busy ? "Đang gửi…" : parent ? "Trả lời" : "Gửi bình luận"}</button></p></form>`;

  function paintPost() {
    const box = root()?.querySelector(".cd-post-wrap");
    if (!box) return;
    const back = '<p class="cd-back"><a href="#/cong-dong">← Về Cộng đồng</a></p>';
    if (detail.loading) { box.innerHTML = back + '<p class="cd-loading" role="status">Đang tải bài viết…</p>'; return; }
    if (detail.error || !detail.item) { box.innerHTML = back + `<div class="vv-empty"><strong>${esc(detail.error || "Không tìm thấy bài viết.")}</strong><p>Bài có thể đã bị xoá hoặc đang chờ duyệt.</p><a class="vv-btn" href="#/cong-dong">Về bảng tin</a></div>`; document.title = "Không tìm thấy bài · VAOVIEC."; return; }
    const p = detail.item, role = p.mission ? roleOf(p.mission) : null, m = p.mission && typeof missions !== "undefined" ? missions[p.mission] : null;
    document.title = `${p.title} · Cộng đồng · VAOVIEC.`;
    const tops = detail.comments.filter(c => !c.parent), kids = id => detail.comments.filter(c => c.parent === id);
    const orphan = detail.comments.filter(c => c.parent && !tops.some(t => t.id === c.parent));
    const live = !p.seed && p.status === "live";
    box.innerHTML = `${back}<article class="cd-post">
      <p class="cd-meta">${p.pinned ? '<span class="hub-pill cd-pin">Đã ghim</span>' : ""}<span class="hub-pill cd-kind k-${esc(p.kind)}">${KINDS[p.kind] ?? ""}</span>${p.status && p.status !== "live" ? `<span class="hub-pill warn">${p.status === "pending" ? "Chờ duyệt, chỉ bạn thấy" : p.status === "hidden" ? "Tạm ẩn chờ xem lại" : "Không được duyệt"}</span>` : ""}</p>
      <h1>${esc(p.title)}</h1>
      <p class="cd-foot"><span class="cd-author">${esc(p.anonymous ? "Một bạn ẩn danh" : p.name || "Thành viên")}</span><time datetime="${new Date(p.at).toISOString()}">${ago(p.at)}</time>${(p.tags ?? []).map(t => `<a class="cd-tag" href="#/cong-dong?tag=${t}">${esc(IND[t] ?? t)}</a>`).join("")}${role ? `<a class="cd-tag" href="#/cong-dong?m=${esc(p.mission)}">${esc(role.role_name)}</a>` : ""}${p.verified ? '<span class="cd-tag cd-ver">Đã nộp mô phỏng</span>' : ""}</p>
      ${p.score ? `<section class="cd-score" aria-label="Điểm 4 tiêu chí"><strong>${p.score.pass}/4 tiêu chí Đạt</strong>${p.score.criteria?.length ? `<ul>${p.score.criteria.map(c => `<li class="${c.ok ? "ok" : "no"}"><span aria-hidden="true">${c.ok ? "✓" : "○"}</span>${esc(c.title)}<span class="sr-only">${c.ok ? ": Đạt" : ": Chưa đạt"}</span></li>`).join("")}</ul>` : ""}</section>` : ""}
      ${p.url ? urlHtml(p) : ""}${p.reference ? '<p class="cd-hint">Tác giả cho phép dùng bài này làm bài tham khảo ẩn danh.</p>' : ""}<div class="cd-body">${md(p.body)}</div>
      ${m ? `<p class="cd-try"><a class="vv-btn" href="${esc(m.url)}">Thử mô phỏng ${esc(m.caseName)} →</a></p>` : ""}
      <div class="cd-actions">${live ? `<button type="button" class="vv-btn cd-like" data-cd="like" data-id="${esc(p.id)}" aria-pressed="${!!p.liked}">♥ ${p.liked ? "Đã thích" : "Thích"} · ${p.likes}</button>
        <button type="button" class="vv-btn" data-cd="save" data-id="${esc(p.id)}" aria-pressed="${!!p.saved}">${p.saved ? "Đã lưu" : "Lưu"}</button>` : ""}
        <button type="button" class="vv-btn" data-cd="copy">Sao chép link</button>
        ${live && !p.mine && signedIn() ? `<button type="button" class="vv-btn" data-cd="report" data-id="${esc(p.id)}">Báo cáo</button>` : ""}
        ${p.mine && !p.seed ? `<button type="button" class="vv-btn" data-cd="feature" data-id="${esc(p.id)}" aria-pressed="${!!p.featured}">${p.featured ? "Bỏ khỏi hồ sơ" : "Ghim lên hồ sơ"}</button>` : ""}
        ${detail.admin && !p.seed ? `<button type="button" class="vv-btn" data-cd="pin" data-id="${esc(p.id)}" aria-pressed="${!!p.pinned}">${p.pinned ? "Bỏ ghim" : "Ghim bài"}</button>` : ""}
        ${(p.mine || detail.admin) && !p.seed ? `<button type="button" class="vv-btn vv-btn-danger" data-cd="delete" data-id="${esc(p.id)}">Xoá bài</button>` : ""}</div>
    </article>
    <section class="cd-comments" aria-labelledby="cd-ch"><h2 id="cd-ch">Bình luận${detail.comments.length ? ` <small>${detail.comments.length}</small>` : ""}</h2>
      ${p.seed ? '<p class="cd-note">Đây là bài mẫu của Đội VAOVIEC., không mở bình luận. Hãy viết bài của bạn để mọi người cùng thảo luận.</p>'
        : !live ? '<p class="cd-note">Bình luận mở sau khi bài được duyệt.</p>'
        : `${tops.length || orphan.length ? `<ul class="cd-clist">${tops.map(c => commentHtml(c, kids(c.id))).join("")}${orphan.map(c => commentHtml(c)).join("")}</ul>` : '<p class="cd-note">Chưa có bình luận. Bạn mở lời trước nhé.</p>'}
          ${detail.msg ? `<p class="cd-error" role="alert">${esc(detail.msg)}</p>` : ""}
          ${signedIn() ? commentForm("") : '<p><button type="button" class="vv-btn vv-btn-primary" data-account="login">Đăng nhập để bình luận</button></p>'}`}
    </section>`;
  }

  // ---------- Soạn bài ----------
  // Điểm 4 tiêu chí của bản nộp gần nhất trên trình duyệt này.
  function localScore(mid) {
    const m = typeof missions !== "undefined" ? missions[mid] : null;
    const s = m ? store.get(m.storageKey) : null;
    const subs = [...(s?.history ?? []), ...(s?.submission ? [s.submission] : [])].filter(x => (x.ai?.review ?? x.review)?.criteria);
    const last = subs[subs.length - 1];
    if (!last) return null;
    const r = last.ai?.review ?? last.review;
    const criteria = r.criteria.slice(0, 4).map(c => ({ title: r.criteria_titles?.[c.id] ?? c.id, ok: c.status === "Đạt" }));
    return { pass: criteria.filter(c => c.ok).length, total: 4, criteria, version: last.version ?? subs.length };
  }
  const blankDraft = () => ({ kind: "hoi-dap", title: "", body: "", tags: [], mission: "", anonymous: false, attach: true, reference: false, url: "" });
  let draft = null, composeMsg = "", composeBusy = false, preview = false;
  function drawCompose(el, q) {
    draft = draft ?? { ...blankDraft(), ...(store.get(DRAFT) ?? {}) };
    const qm = q.get("m");
    if (qm && /^MISSION_\d{3}$/.test(qm) && draft.mission !== qm) {
      const role = roleOf(qm);
      Object.assign(draft, { kind: "bai-lam", mission: qm, attach: true, tags: role?.industry_id && IND[role.industry_id] ? [role.industry_id] : draft.tags });
      if (!draft.title) draft.title = `Bài làm của mình ở mô phỏng ${missionName(qm)}`;
    }
    paintCompose(el);
  }
  function paintCompose(el) {
    if (!signedIn()) {
      el.innerHTML = `<p class="cd-back"><a href="#/cong-dong">← Về Cộng đồng</a></p><div class="vv-empty"><strong>Đăng nhập để viết bài.</strong><p>Bài viết gắn với tài khoản để bạn sửa, xoá và ghim lên hồ sơ.</p><button type="button" class="vv-btn vv-btn-primary" data-account="login">Đăng nhập</button></div>`;
      return;
    }
    const sc = draft.mission ? localScore(draft.mission) : null, pii = PII.test(draft.title + " " + draft.body);
    el.innerHTML = `<p class="cd-back"><a href="#/cong-dong">← Về Cộng đồng</a></p>
    <form class="cd-compose" novalidate><h1>Viết bài</h1>
      <fieldset class="cd-field"><legend>Loại bài</legend><div class="vv-seg" role="radiogroup" aria-label="Loại bài">${Object.entries(KINDS).map(([v, l]) => `<button type="button" role="radio" aria-checked="${draft.kind === v}" data-cd="dkind" data-v="${v}">${l}</button>`).join("")}</div><p class="cd-hint">${KIND_HINT[draft.kind]}</p></fieldset>
      <label class="cd-field"><span>Tiêu đề</span><input name="title" maxlength="120" required value="${esc(draft.title)}" placeholder="Ví dụ: Mình lên 4/4 tiêu chí ở case FP&A nhờ đổi thứ tự trình bày"><small>${draft.title.trim().length}/120 · ít nhất 6 ký tự</small></label>
      ${draft.kind === "tai-nguyen" ? `<label class="cd-field"><span>Link tài nguyên</span><input name="url" type="url" inputmode="url" maxlength="500" required value="${esc(draft.url ?? "")}" placeholder="https://"><small>Chỉ nhận link https. Không gửi link cần đăng nhập, link tải file lạ hoặc nội dung vi phạm bản quyền.</small></label>` : ""}
      <div class="cd-field"><div class="cd-edhead"><label for="cd-body">Nội dung</label><div class="vv-seg"><button type="button" data-cd="pv" data-v="0" aria-pressed="${!preview}">Soạn</button><button type="button" data-cd="pv" data-v="1" aria-pressed="${preview}">Xem trước</button></div></div>
        ${preview ? `<div class="cd-body cd-preview" tabindex="0" aria-label="Xem trước nội dung">${draft.body.trim() ? md(draft.body) : '<p class="cd-note">Chưa có nội dung.</p>'}</div>` : `<textarea id="cd-body" name="body" rows="10" maxlength="4000" required placeholder="Viết **đậm**, *nghiêng*, mỗi dòng bắt đầu bằng - là một gạch đầu dòng.">${esc(draft.body)}</textarea>`}
        <small>${draft.body.trim().length}/4000 · ít nhất 20 ký tự · hỗ trợ **đậm**, *nghiêng*, gạch đầu dòng "- "</small></div>
      ${pii ? '<p class="cd-warn" role="status">Nội dung có email hoặc số điện thoại. Khi đăng, phần này sẽ tự được che.</p>' : ""}
      <fieldset class="cd-field"><legend>Lĩnh vực (tối đa 2)</legend><div class="cd-chips">${Object.entries(IND).map(([v, l]) => `<label class="cd-chip"><input type="checkbox" name="tags" value="${v}"${draft.tags.includes(v) ? " checked" : ""}${!draft.tags.includes(v) && draft.tags.length >= 2 ? " disabled" : ""}>${l}</label>`).join("")}</div></fieldset>
      <label class="cd-field"><span>Gắn mô phỏng (không bắt buộc)</span><select name="mission"><option value="">Không gắn</option>${missionList().map(([id, m]) => `<option value="${id}"${draft.mission === id ? " selected" : ""}>${esc(roleOf(id)?.role_name ?? "")} · ${esc(m.caseName)}</option>`).join("")}</select></label>
      ${draft.mission ? sc ? `<label class="cd-check cd-attach"><input type="checkbox" name="attach"${draft.attach ? " checked" : ""}><span>Đính kèm điểm 4 tiêu chí của bản ${sc.version}: <strong>${sc.pass}/4 Đạt</strong>${sc.criteria.map(c => `<em class="${c.ok ? "ok" : ""}">${c.ok ? "✓" : "○"} ${esc(c.title)}</em>`).join("")}</span></label><p class="cd-hint">Chỉ gửi điểm và tên tiêu chí, không gửi nội dung bài nộp. Cần đăng nhập để tiến độ đã đồng bộ lên tài khoản.</p>`
        : `<p class="cd-hint">Bạn chưa có bản chấm AI cho mô phỏng này trên trình duyệt này${draft.kind === "bai-lam" ? ". Với loại Bài làm, hãy nộp bài trước khi chia sẻ" : ""}. <a href="${esc(missions[draft.mission]?.url ?? "#")}">Làm mô phỏng</a></p>` : ""}
      ${draft.kind === "bai-lam" && draft.mission && sc && sc.pass >= 3 ? `<label class="cd-check"><input type="checkbox" name="reference"${draft.reference ? " checked" : ""}>Cho phép dùng làm bài tham khảo ẩn danh <small>(chỉ hiện cho bạn đã nộp mô phỏng này, không kèm tên bạn)</small></label>` : ""}
      <label class="cd-check"><input type="checkbox" name="anonymous"${draft.anonymous ? " checked" : ""}>Đăng ẩn danh <small>(bài ẩn danh qua hàng chờ duyệt trước khi hiện)</small></label>
      ${composeMsg ? `<p class="cd-error" role="alert">${esc(composeMsg)}</p>` : ""}
      <p class="cd-submit"><button class="hub-btn" ${composeBusy ? "disabled" : ""}>${composeBusy ? "Đang đăng…" : "Đăng bài"}</button><button type="button" class="vv-btn" data-cd="clear">Xoá nháp</button><small>Bài hiện công khai. Đọc <a href="#/cong-dong/bai/seed-quy-tac">quy tắc cộng đồng</a>.</small></p>
    </form>`;
  }
  const saveDraft = () => store.set(DRAFT, draft);

  async function submitPost(el) {
    const t = draft.title.trim(), b = draft.body.trim();
    composeMsg = t.length < 6 ? "Tiêu đề cần ít nhất 6 ký tự." : b.length < 20 ? "Nội dung cần ít nhất 20 ký tự." : draft.kind === "tai-nguyen" && !/^https:\/\/\S+\.\S+/.test((draft.url ?? "").trim()) ? "Link tài nguyên cần bắt đầu bằng https://" : "";
    if (composeMsg) { paintCompose(el); el.querySelector(t.length < 6 ? "[name=title]" : "[name=body]")?.focus(); return; }
    const sc = draft.mission && draft.attach ? localScore(draft.mission) : null;
    composeBusy = true; paintCompose(el);
    try {
      const role = draft.mission ? roleOf(draft.mission) : null;
      const r = await api("", { action: "post", kind: draft.kind, title: t, body: b, tags: draft.tags, mission: draft.mission, role: role?.role_slug ?? "", anonymous: draft.anonymous, reference: !!draft.reference && draft.kind === "bai-lam", url: draft.kind === "tai-nguyen" ? (draft.url ?? "").trim() : "", score: sc ? { pass: sc.pass, criteria: sc.criteria } : null });
      const sentKind = draft.kind;
      store.remove(DRAFT); draft = null; composeMsg = ""; feed.key = "";
      window.vvToast?.(r.pending ? (sentKind === "tai-nguyen" ? "Đã gửi. Tài nguyên sẽ hiện sau khi được duyệt." : "Đã gửi. Bài ẩn danh sẽ hiện sau khi được duyệt.") : "Đã đăng bài.", "success", 4200);
      location.hash = r.pending ? "#/cong-dong?tab=cua-toi" : "#/cong-dong/bai/" + encodeURIComponent(r.item.id);
    } catch (e) { composeMsg = e.status === 401 ? "Phiên đăng nhập đã hết. Đăng nhập lại để đăng bài." : e.message; }
    composeBusy = false;
    if (parseRoute().view === "compose") paintCompose(el);
  }

  // ---------- Kiểm duyệt ----------
  async function drawAdmin(el) {
    el.innerHTML = `<div class="hub-hero cd-hero"><p class="hub-eyebrow">Quản trị</p><h1>Kiểm duyệt cộng đồng</h1><p class="hub-lead">Bài ẩn danh chờ duyệt và bài bị báo cáo từ 3 lần.</p></div><div class="cd-queue" aria-live="polite"><p class="cd-loading" role="status">Đang tải hàng chờ…</p></div>`;
    queue.items = null; queue.error = ""; queue.status = 0;
    try { queue.items = (await api("queue=1")).items ?? []; } catch (e) { queue.error = e.message; queue.status = e.status ?? 0; }
    paintQueue();
  }
  function paintQueue() {
    const box = root()?.querySelector(".cd-queue");
    if (!box) return;
    if (queue.status === 401 || (!signedIn() && queue.error)) { box.innerHTML = '<div class="vv-empty"><strong>Đăng nhập bằng tài khoản quản trị.</strong><button type="button" class="vv-btn vv-btn-primary" data-account="login">Đăng nhập</button></div>'; return; }
    if (queue.status === 403) { box.innerHTML = '<div class="vv-empty"><strong>Trang này chỉ dành cho quản trị viên.</strong><p>Quyền quản trị được cấp ở máy chủ, theo danh sách email ADMIN_EMAILS.</p><a class="vv-btn" href="#/cong-dong">Về Cộng đồng</a></div>'; return; }
    if (queue.error) { box.innerHTML = `<p class="cd-error" role="alert">${esc(queue.error)} <button type="button" class="dc-link" data-cd="requeue">Tải lại</button></p>`; return; }
    if (!queue.items.length) { box.innerHTML = '<div class="vv-empty"><strong>Hàng chờ trống.</strong><p>Không có bài nào cần duyệt.</p></div>'; return; }
    box.innerHTML = `<ul class="cd-qlist">${queue.items.map(p => `<li class="cd-card"><p class="cd-meta"><span class="hub-pill warn">${p.status === "pending" ? (p.kind === "tai-nguyen" ? "Tài nguyên chờ duyệt" : "Ẩn danh chờ duyệt") : "Bị báo cáo"}</span><span class="hub-pill cd-kind">${KINDS[p.kind] ?? ""}</span><time>${ago(p.at)}</time></p>
      <h2 class="cd-title">${esc(p.title)}</h2>${p.url ? urlHtml(p) : ""}<div class="cd-body">${md(p.body)}</div>
      <p class="cd-actions"><button type="button" class="vv-btn vv-btn-primary" data-cd="approve" data-id="${esc(p.id)}">Duyệt, cho hiện</button><button type="button" class="vv-btn" data-cd="reject" data-id="${esc(p.id)}">Không duyệt</button><button type="button" class="vv-btn vv-btn-danger" data-cd="delete" data-id="${esc(p.id)}">Xoá hẳn</button></p></li>`).join("")}</ul>`;
  }

  // ---------- Sự kiện ----------
  function bind() {
    const el = root();
    if (!el || el.dataset.bound) return;
    el.dataset.bound = "1";
    el.addEventListener("change", e => {
      const t = e.target, r = parseRoute();
      if (r.view === "feed" && t.matches("select[data-cd]")) { const f = filtersOf(r.q); f[t.dataset.cd] = t.value; history.replaceState(null, "", toHash(f)); render(); return; }
      if (r.view === "compose" && draft) {
        if (t.name === "tags") { draft.tags = [...el.querySelectorAll("[name=tags]:checked")].map(x => x.value).slice(0, 2); saveDraft(); paintCompose(el); }
        else if (t.name === "mission") { draft.mission = t.value; if (t.value) draft.attach = true; saveDraft(); paintCompose(el); }
        else if (t.name === "anonymous" || t.name === "attach" || t.name === "reference") { draft[t.name] = t.checked; saveDraft(); }
      }
    });
    el.addEventListener("input", e => {
      const t = e.target;
      if (parseRoute().view !== "compose" || !draft || !["title", "body", "url"].includes(t.name)) return;
      draft[t.name] = t.value; saveDraft();
      if (t.name === "url") return;
      const small = t.closest(".cd-field")?.querySelector("small");
      if (small) small.textContent = t.name === "title" ? `${t.value.trim().length}/120 · ít nhất 6 ký tự` : `${t.value.trim().length}/4000 · ít nhất 20 ký tự · hỗ trợ **đậm**, *nghiêng*, gạch đầu dòng "- "`;
    });
    el.addEventListener("submit", async e => {
      e.preventDefault();
      const form = e.target;
      if (form.matches(".cd-compose")) return submitPost(el);
      if (form.matches(".cd-cform")) {
        const text = form.text.value.trim();
        if (text.length < 2) { form.text.focus(); return; }
        detail.busy = true; detail.msg = "";
        try {
          const { comment } = await api("", { action: "comment", id: detail.id, text, parent: form.dataset.parent || "", anonymous: form.anonymous.checked });
          detail.comments.push(comment); detail.item.comments = (detail.item.comments ?? 0) + 1; detail.reply = "";
        } catch (err) { detail.msg = err.message; }
        detail.busy = false; paintPost();
      }
    });
    el.addEventListener("click", async e => {
      const b = e.target.closest("[data-cd]");
      if (!b) return;
      const act = b.dataset.cd, id = b.dataset.id, r = parseRoute();
      if (act === "tab" || act === "kind") { const f = filtersOf(r.q); f[act] = b.dataset.v; history.replaceState(null, "", toHash(f)); return render(); }
      if (act === "reload") { feed.key = ""; return render(); }
      if (act === "more") { feed.page++; return loadFeed(filtersOf(r.q), true); }
      if (act === "requeue") return drawAdmin(el);
      if (act === "dkind") { draft.kind = b.dataset.v; saveDraft(); paintCompose(el); return el.querySelector(`[data-cd=dkind][data-v="${b.dataset.v}"]`)?.focus(); }
      if (act === "pv") { preview = b.dataset.v === "1"; paintCompose(el); return el.querySelector(`[data-cd=pv][data-v="${b.dataset.v}"]`)?.focus(); }
      if (act === "clear") { if (!(await window.vvConfirm?.({ title: "Xoá bản nháp?", message: "Tiêu đề và nội dung đang soạn sẽ mất.", confirmLabel: "Xoá nháp", tone: "danger" }) ?? true)) return; draft = blankDraft(); store.remove(DRAFT); composeMsg = ""; return paintCompose(el); }
      if (act === "reply") { detail.reply = detail.reply === id ? "" : id; paintPost(); return el.querySelector(`.cd-cform[data-parent="${CSS.escape(id)}"] textarea`)?.focus(); }
      if (act === "copy") { try { await navigator.clipboard.writeText(location.href); window.vvToast?.("Đã sao chép link bài viết.", "success"); } catch { window.vvToast?.("Không sao chép được. Hãy chép link trên thanh địa chỉ.", "error"); } return; }
      if (!signedIn()) { window.vvToast?.("Đăng nhập để dùng tính năng này.", "info"); return document.querySelector('[data-account="login"]')?.click(); }
      if (act === "delete" && !(await window.vvConfirm?.({ title: "Xoá bài này?", message: "Bài và toàn bộ bình luận sẽ bị xoá, không khôi phục được.", confirmLabel: "Xoá bài", tone: "danger" }))) return;
      if (act === "uncomment" && !(await window.vvConfirm?.({ title: "Xoá bình luận?", message: "Không khôi phục lại được.", confirmLabel: "Xoá", tone: "danger" }))) return;
      if (act === "report" && !(await window.vvConfirm?.({ title: "Báo cáo bài này?", message: "Dùng khi bài lộ đáp án, thông tin cá nhân, quảng cáo hoặc xúc phạm. Bài bị 3 người báo cáo sẽ tạm ẩn để quản trị viên xem lại.", confirmLabel: "Báo cáo" }))) return;
      b.disabled = true;
      try {
        if (act === "uncomment") { await api("", { action: "uncomment", id: detail.id, cid: id }); detail.comments = detail.comments.filter(c => c.id !== id && c.parent !== id); detail.item.comments = Math.max(0, (detail.item.comments ?? 1) - 1); return paintPost(); }
        const res = await api("", { action: act, id });
        if (act === "like") {
          for (const p of [detail.item, ...feed.items]) if (p?.id === id) { p.liked = res.liked; p.likes = res.likes; }
          return r.view === "post" ? paintPost() : paintFeed(filtersOf(r.q));
        }
        if (act === "save") { detail.item.saved = res.saved; feed.key = ""; window.vvToast?.(res.saved ? "Đã lưu. Xem lại ở tab Đã lưu." : "Đã bỏ lưu.", "success"); return paintPost(); }
        if (act === "report") { window.vvToast?.(res.hidden ? "Cảm ơn bạn. Bài đã tạm ẩn để xem lại." : "Cảm ơn bạn đã báo cáo. Quản trị viên sẽ xem.", "success"); b.remove(); return; }
        if (act === "feature") { detail.item.featured = res.featured; pinned.at = 0; window.vvToast?.(res.featured ? "Đã ghim lên mục Bài nổi bật trên Hồ sơ." : "Đã bỏ khỏi Hồ sơ.", "success"); return paintPost(); }
        if (act === "pin") { detail.item.pinned = res.pinned; feed.key = ""; return paintPost(); }
        if (act === "approve" || act === "reject" || (act === "delete" && r.view === "admin")) { queue.items = queue.items.filter(p => p.id !== id); window.vvToast?.(act === "approve" ? "Đã duyệt bài." : act === "reject" ? "Đã từ chối bài." : "Đã xoá bài.", "success"); return paintQueue(); }
        if (act === "delete") { feed.key = ""; window.vvToast?.("Đã xoá bài.", "success"); location.hash = "#/cong-dong"; }
      } catch (err) { window.vvToast?.(err.message, "error", 4200); b.disabled = false; }
    });
    addEventListener("vaoviec:account", () => { if (!el.hidden) { feed.key = ""; detail.id = ""; render(); } });
  }

  // Bài viết của chính mình đã bấm "Ghim lên hồ sơ": hiện trong khối Bài nổi bật (chỗ [data-cd-featured], profile.js).
  // Hồ sơ vẽ lại sau mỗi thao tác nên giữ kết quả trong 1 phút, không gọi máy chủ liên tục.
  let pinned = { at: 0, uid: "", items: [] };
  async function mountFeatured(page) {
    const slot = page?.querySelector("[data-cd-featured]"), uid = readAccount()?.id;
    if (!slot || !uid) return;
    const paint = el => { el.innerHTML = pinned.items.length ? `<h3>Bài viết đã ghim từ Cộng đồng</h3><ul>${pinned.items.slice(0, 4).map(p => `<li><a href="#/cong-dong/bai/${esc(p.id)}">${esc(p.title)}</a><small>${KINDS[p.kind] ?? ""}</small></li>`).join("")}</ul>` : ""; };
    if (pinned.uid === uid && Date.now() - pinned.at < 60000) return paint(slot);
    try {
      const items = ((await api("mine=1")).items ?? []).filter(p => p.featured && p.status === "live");
      pinned = { at: Date.now(), uid, items };
      const now = page.querySelector("[data-cd-featured]");
      if (now) paint(now);
    } catch { /* không tải được: bỏ qua, khối Bài nổi bật vẫn dùng được */ }
  }

  return { render: () => { bind(); render(); }, mountFeatured, md };
})();
window.vvCommunity = community;
