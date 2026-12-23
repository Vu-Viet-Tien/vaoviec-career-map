// Thanh điều hướng phụ bên trái (tab NOTE 13/12, kiểu Compa): menu chính ở header giữ nguyên,
// thanh này hiện các mục con của công cụ đang mở. Chỉ hiện trên màn rộng (≥1280px, xem subnav.css).
// Mục là liên kết (đổi route) hoặc nút cuộn tới một phần trong trang (không đổi hash để không phá router).
// Riêng Hồ sơ: các mục là link thật #/ho-so?muc=…, mở thẳng được. Trên trang #/ho-so các mục nằm ở thanh ngang trong trang
// (profile.js .ps-tabs, mọi khổ màn hình) nên thanh trái ẩn; thanh trái chỉ còn ở #/thong-ke và #/hanh-trinh.
(() => {
  // Thứ tự khớp thứ tự trên trang Hồ sơ (profile.js renderProfile).
  const SECTIONS = [
    ["tong-quan", "Tổng quan", "#profile h1"],
    ["bai-lam", "Bài làm", "#ps-work, #profile .ps-main:not(:has(#ps-work)) #ps-feat"],
    ["hanh-trinh", "Hành trình nghề nghiệp", "#ps-journey"],
    ["hop-nghe", "Hợp nghề", "#ps-fit"]
  ];
  // Đích phụ, không có mục riêng: [muc, mục được đánh dấu, đích]. ky-nang là link cũ.
  const EXTRA = [["noi-bat", "tong-quan", "#ps-feat"], ["hoan-thien", "tong-quan", "#ps-comp"], ["ky-nang", "hanh-trinh", "#ps-journey"]];
  const targetOf = muc => [...SECTIONS, ...EXTRA].find(s => s[0] === muc)?.[2];
  const tabOf = muc => EXTRA.find(s => s[0] === muc)?.[1] ?? muc;
  const onProfile = () => (location.hash || "#/").split("?")[0] === "#/ho-so";
  const mucOf = () => onProfile() ? new URLSearchParams(location.hash.split("?")[1] ?? "").get("muc") : null;
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      match: h => h.startsWith("#/workspace"),
      items: [
        { label: "Đang thực hiện", scroll: "#hub-active" },
        { label: "Đã nộp", scroll: "#hub-done" },
        { label: "Mô phỏng có thể thử", scroll: "#hub-fresh" },
        { label: "Thư viện bài làm", href: "#/workspace?tab=thu-vien", on: h => h.includes("tab=thu-vien") }
      ]
    },
    profile: {
      label: "Hồ sơ",
      match: h => /^#\/(hanh-trinh|thong-ke)\b/.test(h),
      items: [
        ...SECTIONS.map(([muc, label]) => ({ label, href: `#/ho-so?muc=${muc}` })),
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
    watch(); mark();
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

  // ---------- Hồ sơ: cuộn tới ?muc= và đánh dấu mục đang xem ----------
  // held: mục vừa bấm được giữ đánh dấu tới khi người dùng tự cuộn (đích ở cột phụ hoặc cuối trang không cuộn lên sát header được).
  let active = null, io = null, watched = [], held = false;
  const mark = () => document.querySelectorAll("#profile .ps-tabs a[data-muc]").forEach(a => {
    const on = a.dataset.muc === (active ?? "tong-quan");
    if (on === a.hasAttribute("aria-current")) return;
    if (on) { a.setAttribute("aria-current", "location"); const bar = a.parentElement; if (bar.scrollWidth > bar.clientWidth) bar.scrollLeft = a.offsetLeft - (bar.clientWidth - a.offsetWidth) / 2; }
    else a.removeAttribute("aria-current");
  });
  window.vvMuc = () => active;
  const setActive = muc => { if (active !== muc) { active = muc; mark(); } };
  // Mục đang xem: phần cuối cùng đã cuộn qua mép dưới header. Bỏ qua phần nằm ở cột phụ (dính khi cuộn) trên màn rộng.
  const pick = () => {
    if (held || !watched.length) return;
    let cur = watched[0][0];
    for (const [muc, el] of watched) if (!(innerWidth >= 1024 && el.closest(".ps-aside")) && el.getBoundingClientRect().top <= 160) cur = muc;
    setActive(cur);
  };
  for (const ev of ["wheel", "touchmove", "keydown", "pointerdown"]) addEventListener(ev, () => { held = false; }, { passive: true });
  function watch() {
    const els = onProfile() && !document.querySelector("#profile")?.hidden
      ? SECTIONS.map(([muc, , sel]) => [muc, document.querySelector(sel)]).filter(x => x[1]) : [];
    if (els.length === watched.length && els.every((x, i) => x[1] === watched[i][1])) return;
    io?.disconnect();
    watched = els;
    if (!els.length) { held = false; setActive(null); return; }
    io = new IntersectionObserver(pick, { rootMargin: "-88px 0px -55% 0px" });
    els.forEach(([, el]) => io.observe(el));
    pick();
  }
  // Đợi trang Hồ sơ vẽ xong (router vẽ rồi cuộn lên đầu) rồi mới cuộn tới phần cần xem. Dùng setTimeout, không dùng
  // requestAnimationFrame, để vẫn chạy khi tab đang ở nền.
  function goTo(muc, smooth) {
    const sel = targetOf(muc);
    if (!sel) return;
    let tries = 0;
    const run = () => {
      const el = onProfile() && !document.querySelector("#profile")?.hidden && document.querySelector(sel);
      if (!el) { if (++tries < 100) setTimeout(run, 30); return; }
      // "instant", không dùng "auto": landing.css đặt scroll-behavior: smooth cho html nên "auto" vẫn cuộn mượt.
      el.scrollIntoView({ block: "start", behavior: smooth && !reduce() ? "smooth" : "instant" });
      const focusEl = el.matches("h1, h2, h3") ? el : el.querySelector("h1, h2, h3") ?? el;
      if (!focusEl.hasAttribute("tabindex")) focusEl.setAttribute("tabindex", "-1");
      focusEl.focus({ preventScroll: true });
      held = true;
      setActive(tabOf(muc));
    };
    setTimeout(run, 0);
  }
  addEventListener("hashchange", () => { const m = mucOf(); if (m) goTo(m, false); else { held = false; active = null; } });
  addEventListener("scroll", pick, { passive: true });
  document.addEventListener("click", e => {
    // Đang ở Hồ sơ: chỉ đổi ?muc= và cuộn, không vẽ lại trang. Ở trang khác: để link đổi route như thường (Back quay lại được).
    const link = e.target.closest("#profile a[data-muc]");
    if (link && onProfile() && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      history.replaceState(history.state, "", link.getAttribute("href"));
      goTo(link.dataset.muc, true);
    }
  });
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
  if (mucOf()) goTo(mucOf(), false);
})();
