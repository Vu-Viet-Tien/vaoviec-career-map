// Đốm sáng của đoạn mở cửa ở Trang chủ: bay từ góc trái dưới, lượn qua văn phòng rồi đậu vào ngôi sao trong logo.
// hero-door.js gọi vvSpark.draw(t) mỗi khung hình (t tính bằng giây) và vvSpark.clear() khi đoạn mở đầu kết thúc hoặc bị bỏ qua.
window.vvSpark = (() => {
  const home = document.querySelector("#home"), canvas = home.querySelector(".vv-spark"), logo = home.querySelector(".home-wordmark img"), pen = canvas.getContext("2d");
  const FROM = .88, TRAVEL = 1.67, LAND = 2.48, END = 3.05, TAU = 2 * Math.PI;
  const clamp = n => Math.min(1, Math.max(0, n)), ease = n => { n = clamp(n); return n * n * (3 - 2 * n); };
  let W = 0, H = 0, dirty = false;

  function resize() {
    const w = home.clientWidth, h = home.clientHeight, d = Math.min(devicePixelRatio || 1, 1.8);
    if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
      canvas.width = Math.round(w * d);
      canvas.height = Math.round(h * d);
      pen.setTransform(d, 0, 0, d, 0, 0);
    }
    W = w;
    H = Math.min(h, innerHeight); // điện thoại: hero cao hơn màn hình, đường bay vẫn nằm trong phần nhìn thấy
  }
  function clear() {
    if (!dirty) return;
    pen.clearRect(0, 0, canvas.width, canvas.height);
    dirty = false;
  }
  const bezier = (p, a, b, c, d) => [0, 1].map(i => (1 - p) ** 3 * a[i] + 3 * (1 - p) ** 2 * p * b[i] + 3 * (1 - p) * p * p * c[i] + p ** 3 * d[i]);

  function halo(x, y, r, alpha) {
    const light = pen.createRadialGradient(x, y, 0, x, y, r);
    [[0, "#fffde6"], [.28, "#ffda63c9"], [.57, "#fff4bd7a"], [1, "#ffd15c00"]].forEach(s => light.addColorStop(...s));
    pen.globalAlpha = alpha;
    pen.fillStyle = light;
    pen.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function star(x, y, r, alpha, angle = 0) {
    if (r < .35 || alpha < .01) return;
    const a = .19 * r, b = .84 * r;
    pen.save();
    halo(x, y, 2.32 * r, alpha * .83);
    pen.translate(x, y);
    pen.rotate(angle);
    pen.globalAlpha = alpha;
    pen.beginPath();
    pen.moveTo(0, -r);
    pen.quadraticCurveTo(a, -a, b, 0);
    pen.quadraticCurveTo(a, a, 0, r);
    pen.quadraticCurveTo(-a, a, -b, 0);
    pen.quadraticCurveTo(-a, -a, 0, -r);
    const gold = pen.createLinearGradient(-r * .6, -r, r * .4, r);
    [[0, "#fffdf3"], [.4, "#fff6b0"], [.69, "#ffcc50"], [1, "#ee8b19"]].forEach(s => gold.addColorStop(...s));
    pen.fillStyle = gold;
    pen.strokeStyle = "#c1750a";
    pen.lineWidth = Math.max(.6, .075 * r);
    pen.stroke();
    pen.fill();
    pen.restore();
  }
  function trail(path, t, alpha, size) {
    const lo = Math.max(0, t - .32), hi = Math.min(t, 1);
    if (lo >= hi) return;
    const ink = pen.createLinearGradient(...path(lo), ...path(hi));
    [[0, "#fffef400"], [.34, "#ffdd6680"], [.88, "#ffb322"], [1, "#fff1a2"]].forEach(s => ink.addColorStop(...s));
    pen.save();
    pen.lineCap = pen.lineJoin = "round";
    for (const [style, width, wave, a] of [[ink, 2.7, 0, 1], ["#fffce0", 1.1, 0, .6], [ink, .95, .7, .68]]) {
      pen.beginPath();
      for (let k = 0; k <= 50; k++) {
        const f = k / 50, n = lo + f * (hi - lo), [x, y] = path(n);
        pen.lineTo(x, y + wave * Math.sin(18 * n) * (1 - f) * size);
      }
      pen.globalAlpha = alpha * a;
      pen.strokeStyle = style;
      pen.lineWidth = width;
      pen.stroke();
    }
    // Bụi sáng rơi lại phía sau
    for (let k = 0; k < 55; k++) {
      const p = t - .0058 * k, v = k / 55;
      if (p < 0 || p > 1) continue;
      const [sx, sy] = path(p), off = 1 + v * size * 1.1, x = sx + Math.sin(k * 9) * off, y = sy + Math.cos(k * 7.6) * off;
      const a = alpha * (1 - v) * (.67 + .33 * Math.sin(k + t * 37));
      if (k % 13 === 8) { star(x, y, 3.8 * (1 - v) + 1.8, a); continue; }
      pen.globalAlpha = a;
      pen.fillStyle = k % 3 === 1 ? "#fff9d3" : "#ffbe32";
      pen.beginPath();
      pen.arc(x, y, .6 + .9 * (1 - v), 0, TAU);
      pen.fill();
    }
    pen.restore();
  }

  function draw(t) {
    clear();
    if (t < FROM || t > END) return;
    resize();
    dirty = true;
    // Tâm ngôi sao trong chữ V của logo (ảnh gốc 1200 × 390)
    const box = home.getBoundingClientRect(), r = logo.getBoundingClientRect();
    const lx = r.left - box.left + r.width * 252.5 / 1200, ly = r.top - box.top + r.height * 198 / 390;
    const size = Math.min(23, Math.max(16, W * .016)), run = (t - FROM) / TRAVEL, f = clamp(run), mid = [.743 * W, .392 * H];
    const path = p => p < .51
      ? bezier(p / .51, [.17 * W, .82 * H], [.34 * W, .55 * H], [.75 * W, .69 * H], mid)
      : bezier((p - .51) / .49, mid, [.738 * W, .134 * H], [lx - .055 * W, Math.max(ly - .188 * H, 44)], [lx, ly]);
    const at = ease(f) + Math.max(0, run - 1) * 1.23, alpha = ease(f / .16) * (1 - ease((run - .98) / .19));
    if (alpha > 0) {
      trail(path, at, alpha, size);
      star(...path(Math.min(at, 1)), size * (1 - .8 * ease((f - .79) / .21)), alpha, Math.sin(at * 9) * .17 * (1 - ease((at - .83) / .15)));
    }
    // Chạm logo: loé sáng và một vòng lan ra
    const d = (t - LAND) / (END - LAND);
    if (d <= 0 || d >= 1) return;
    const glow = Math.sin(Math.PI * d);
    pen.save();
    halo(lx, ly, size * (1 + d) * 1.6, glow * .94);
    pen.strokeStyle = "#fff7c6";
    pen.lineWidth = 1.2;
    pen.globalAlpha = glow * .76;
    pen.beginPath();
    pen.arc(lx, ly, size * (.48 + 1.85 * d), 0, TAU);
    pen.stroke();
    star(lx, ly, size * (.34 + .38 * glow), glow);
    pen.restore();
  }
  return { draw, clear };
})();
