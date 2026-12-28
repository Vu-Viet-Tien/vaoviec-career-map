// Thanh điều hướng phụ bên trái (tab NOTE 13/12, kiểu Compa): menu chính ở header giữ nguyên,
// thanh này hiện các mục con của công cụ đang mở. Chỉ hiện trên màn rộng (≥1280px, xem subnav.css).
// Mục là liên kết (đổi route) hoặc nút cuộn tới một phần trong trang (không đổi hash để không phá router).
// Trang Hồ sơ có hai tab riêng trong trang (profile.js, tự xử lý ?muc=); thanh này chỉ hiện ở #/thong-ke và #/hanh-trinh.
(() => {
  const AREAS = {
    explore: {
      label: "Khám phá",
      match: h => /^#\/(career-map|roles|explore|career-matching|trai-nghiem|doanh-nghiep)\b/.test(h),
      items: [
        { label: "Dành cho bạn", href: "#/career-map?for-you", on: h => /^#\/(career-map|roles)/.test(h) && !!document.querySelector(".map.is-you") },
        { label: "Theo lĩnh vực", href: "#/career-map?linh-vuc", on: h => /^#\/(career-map|roles|explore)/.test(h) && !document.querySelector(".map.is-you") },
        { label: "Hồ sơ nền tảng", href: "#/career-matching?buoc=info", on: h => h.startsWith("#/career-matching") },
        { label: "Trải nghiệm công việc", href: "#/trai-nghiem", on: h => h.startsWith("#/trai-nghiem") },
        { label: "Bên trong doanh nghiệp", href: "#/doanh-nghiep", on: h => h.startsWith("#/doanh-nghiep") }
      ]
    },
    workspace: {
      label: "Workspace",
      // Bàn làm việc (desk.js) có thanh tab riêng, thanh này chỉ còn ở Thư viện bài làm.
      match: h => h.startsWith("#/workspace") && h.includes("tab=thu-vien"),
      items: [
        { label: "Bàn làm việc", href: "#/workspace" },
        { label: "Thư viện bài làm", href: "#/workspace?tab=thu-vien", on: h => h.includes("tab=thu-vien") }
      ]
    },
    profile: {
      label: "Hồ sơ",
      match: h => /^#\/(hanh-trinh|thong-ke)\b/.test(h),
      items: [
        { label: "Mọi người thấy", href: "#/ho-so" },
        { label: "Chỉ bạn thấy", href: "#/ho-so?muc=chi-ban" },
        { label: "Hợp nghề", href: "#/ho-so?muc=hop-nghe" },
        { label: "Thống kê và mục tiêu", href: "#/thong-ke", on: h => h.startsWith("#/thong-ke") }
      ]
    }
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const nav = document.createElement("nav");
  nav.className = "subnav";
  nav.hidden = true;
  document.body.append(nav);
  let current = null;
  const sync = () => {
    const h = location.hash || "#/";
    const key = Object.keys(AREAS).find(k => AREAS[k].match(h));
    if (document.body.classList.contains("has-subnav") !== !!key) document.body.classList.toggle("has-subnav", !!key);
    if (nav.hidden !== !key) nav.hidden = !key;
    if (!key) { current = null; return; }
    const a = AREAS[key];
    if (nav.getAttribute("aria-label") !== "Mục trong " + a.label) nav.setAttribute("aria-label", "Mục trong " + a.label);
    // Mục cuộn chỉ hiện khi phần đó có trên trang.
    const items = a.items.filter(it => !it.scroll || document.querySelector(it.scroll));
    const html = `<p class="subnav-title">${esc(a.label)}</p><ul>${items.map(it => it.href
      ? `<li><a href="${esc(it.href)}"${it.on?.(h) ? ' aria-current="page"' : ""}>${esc(it.label)}</a></li>`
      : `<li><button type="button" data-sn="${esc(it.scroll)}">${esc(it.label)}</button></li>`).join("")}</ul>`;
    if (html !== current) { nav.innerHTML = html; current = html; }
  };

  nav.addEventListener("click", e => {
    const b = e.target.closest("[data-sn]");
    if (!b) return;
    const el = document.querySelector(b.dataset.sn);
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - 88, behavior: reduce ? "auto" : "smooth" });
    const focusEl = el.matches("h1, h2, h3") ? el : el.querySelector("h1, h2, h3") ?? el;
    if (!focusEl.hasAttribute("tabindex")) focusEl.setAttribute("tabindex", "-1");
    focusEl.focus({ preventScroll: true });
  });
  // Trang được vẽ sau khi đổi hash (và khi đổi lĩnh vực trên bản đồ, không đổi hash): đồng bộ lại sau mỗi lần DOM đổi.
  let t = 0;
  const later = () => { clearTimeout(t); t = setTimeout(sync, 80); };
  addEventListener("hashchange", later);
  new MutationObserver(recs => { if (recs.some(r => !nav.contains(r.target) && r.target !== nav)) later(); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
  sync();
})();
