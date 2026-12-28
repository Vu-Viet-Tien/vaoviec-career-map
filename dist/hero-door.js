// Hero Trang chủ: cửa kính trượt mở, camera tiến vào văn phòng, rồi hiện logo, khẩu hiệu và ba thẻ (3,2 giây).
// Tự chạy một lần ở lần đầu Trang chủ hiện ra trong mỗi lượt tải trang; "Xem lại" mới phát lại.
// Nạp sau app.js để biết Trang chủ có đang hiện hay không. Lớp vv-wait do script trong <head> đặt, tự gỡ sau 4 giây nếu file này lỗi.
(() => {
  const home = document.querySelector("#home"), html = document.documentElement;
  const get = s => home.querySelector(s);
  const cam = get(".vv-camera"), room = get(".vv-office"), gate = get(".vv-gate"), left = get(".vv-leaf-l"), right = get(".vv-leaf-r");
  const stage = get(".home-stage"), headline = get(".home-hero"), controls = get(".vv-controls"), button = controls.querySelector("button"), picture = get(".vv-office img");
  const parts = [...home.querySelectorAll("[data-at]")].map(el => ({ el, at: +el.dataset.at, length: +(el.dataset.length || .59), rise: +(el.dataset.rise || 11), brand: el.matches(".home-wordmark") }));
  const DURATION = Math.max(...parts.map(p => p.at + p.length)), UNLOCK = 2.88;
  const narrow = matchMedia("(max-width:930px)"), reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const ease = n => { n = Math.min(1, Math.max(0, n)); return n * n * (3 - 2 * n); };
  let state = "idle", raf = 0, timer = 0, start = null; // idle → loading → playing → done

  function paint(t) {
    const motion = ease((t - .24) / 2.24), slide = ease((t - .1) / 1.34), near = narrow.matches ? 58 : 96;
    room.style.transform = "translateZ(0px)";
    cam.style.transform = `translateZ(${near * motion}px)`;
    gate.style.transform = `translateZ(${2 + motion * (1040 - near)}px)`;
    gate.style.visibility = motion > .57 ? "hidden" : "visible";
    left.style.transform = `translateX(${-102 * slide}%)`;
    right.style.transform = `translateX(${102 * slide}%) scaleX(-1)`;
    const focus = ease((t - 1.55) / .88);
    headline.style.setProperty("--focus", focus);
    room.style.filter = focus ? `blur(${.85 * focus}px)` : "none";
    for (const p of parts) {
      const a = ease((t - p.at) / p.length);
      p.el.style.opacity = a;
      p.el.style.transform = `translateY(${(1 - a) * p.rise}px) scale(${p.brand ? .97 + .03 * a : 1})`;
    }
    if (stage.inert !== t < UNLOCK) stage.inert = t < UNLOCK;
  }

  function finish() {
    state = "done";
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    window.vvSpark?.clear();
    paint(DURATION + .01);
    // Bỏ transform để chữ và thẻ nét tuyệt đối.
    for (const p of parts) p.el.style.opacity = p.el.style.transform = "";
    home.classList.remove("vv-playing");
    html.classList.remove("vv-wait");
    button.textContent = "Xem lại";
    controls.hidden = reduced.matches;
    if (!window.vvIntroDone) { window.vvIntroDone = true; dispatchEvent(new Event("vv:intro-done")); }
  }

  function frame(now) {
    if (state !== "playing") return;
    start ??= now;
    const t = (now - start) / 1000;
    if (t >= DURATION) return finish();
    paint(t);
    window.vvSpark?.draw(t);
    raf = requestAnimationFrame(frame);
  }

  function play() {
    if (state === "playing") return;
    clearTimeout(timer);
    state = "playing";
    start = null;
    home.classList.add("vv-playing");
    button.textContent = "Bỏ qua";
    controls.hidden = false;
    paint(0);
    html.classList.remove("vv-wait");
    raf = requestAnimationFrame(frame);
    guard();
  }

  // Trình duyệt ngừng cấp khung hình thì vẫn mở khóa nội dung; tab đang ẩn thì để dành intro tới khi quay lại.
  function guard() {
    clearTimeout(timer);
    if (!document.hidden) timer = setTimeout(() => { if (state === "playing") finish(); }, 4500);
  }
  document.addEventListener("visibilitychange", () => { if (state === "playing") guard(); });

  // Lần đầu Trang chủ hiện ra: chờ ảnh tối đa 220 ms, ảnh lỗi thì vào thẳng trạng thái cuối.
  function begin() {
    if (reduced.matches || (picture.complete && !picture.naturalWidth)) return finish();
    if (picture.complete) return play();
    state = "loading";
    paint(0);
    controls.hidden = false;
    const ready = () => { if (state === "loading") play(); };
    picture.addEventListener("load", ready, { once: true });
    timer = setTimeout(ready, 220);
  }

  picture.addEventListener("error", () => { if (state !== "idle") finish(); });
  button.addEventListener("click", () => state === "done" ? play() : finish());
  addEventListener("resize", () => { if (state === "done") cam.style.transform = `translateZ(${narrow.matches ? 58 : 96}px)`; });
  reduced.addEventListener("change", () => { if (state !== "idle") finish(); });
  // app.js ẩn/hiện #home theo route: rời trang giữa chừng thì dừng hẳn, lần đầu quay về mới phát.
  const sync = () => {
    if (!home.hidden) { if (state === "idle") begin(); }
    else if (state === "playing" || state === "loading") finish();
  };
  new MutationObserver(sync).observe(home, { attributeFilter: ["hidden"] });
  sync();
  if (home.hidden) html.classList.remove("vv-wait");
})();
