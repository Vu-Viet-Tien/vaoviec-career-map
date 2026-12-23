// Nền động của Trang chủ theo thời tiết: bầu trời, nắng, trăng sao, mây (CSS) và mưa, tuyết (canvas).
// Toàn bộ nằm sau nội dung (z-index -1 trong #home) và mờ dần ở giữa để chữ dễ đọc.
import { CITIES } from './cities.js';
import * as wx from './weather-service.js';

const home = document.getElementById('home');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const LABEL = { sunny: 'Trời nắng', cloudy: 'Nhiều mây', rain: 'Có mưa', storm: 'Mưa dông', snow: 'Trời lạnh' };
const ICON = {
  sunny: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  night: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.500Z"/>',
  cloudy: '<path d="M7 19a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.3 1.500A3.8 3.8 0 0 1 17.5 19Z"/>',
  rain: '<path d="M7 15a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.3 1.500A3.8 3.8 0 0 1 17.5 15M8 18l-1 3M13 18l-1 3M18 18l-1 3"/>',
  storm: '<path d="M7 15a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.3 1.500A3.8 3.8 0 0 1 17.5 15M13 12l-3 5h4l-3 5"/>',
  snow: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9 3.500l3 2.5 3-2.500M9 20.500l3-2.5 3 2.5"/>',
  off: '<path d="M7 19a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.3 1.500A3.8 3.8 0 0 1 17.5 19ZM4 4l16 17"/>'
};
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
const cloud = i => `<svg class="wx-cloud wx-cloud-${i}" viewBox="0 0 300 130"><path d="M62 118a40 40 0 0 1-4-80 62 62 0 0 1 116-14 48 48 0 0 1 70 34 31 31 0 0 1-4 60Z"/></svg>`;

// ---------- Hạt mưa và tuyết ----------
class Particles {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.kind = '';
    this.items = [];
    this.ripples = [];
    this.visible = true;
    this.frame = 0;
    new ResizeObserver(() => this.resize()).observe(canvas);
    new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.wake(); }).observe(canvas);
    document.addEventListener('visibilitychange', () => this.wake());
    reduced.addEventListener('change', () => { this.wake(); this.still(); });
    new MutationObserver(() => this.still()).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  }

  set(kind, wind = 0) {
    this.kind = kind;
    this.wind = Math.max(-1, Math.min(1, wind / 40));
    this.fill();
    this.wake();
    this.still();
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, 1.25);
    this.w = w; this.h = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.fill();
    this.still();
  }

  fill() {
    this.ripples = [];
    if (!this.kind || !this.w) { this.items = []; this.ctx.clearRect(0, 0, this.w || 0, this.h || 0); return; }
    // Số hạt theo diện tích, có trần để máy yếu và điện thoại vẫn mượt.
    const per = { snow: 5600, rain: 5600, storm: 4600 }[this.kind];
    const count = Math.min(this.w < 700 ? 55 : { snow: 200, rain: 210, storm: 240 }[this.kind], Math.round(this.w * this.h / per));
    this.items = Array.from({ length: count }, () => this.spawn({}, true));
  }

  spawn(p, anywhere) {
    const z = Math.random(); // độ gần: gần thì to, nhanh, đậm
    p.z = z;
    p.x = Math.random() * (this.w + 160) - 80;
    p.y = anywhere ? Math.random() * this.h : -20 - Math.random() * 60;
    p.phase = Math.random() * 6.28;
    if (this.kind === 'snow') { p.r = 1.6 + z * z * 4.6; p.v = 22 + z * 42; }
    else { p.len = 12 + z * 16; p.v = 520 + z * 420; }
    p.floor = this.h * (.86 + Math.random() * .14);
    return p;
  }

  get active() { return !!this.kind && this.visible && !document.hidden && !reduced.matches; }

  wake() {
    if (this.active && !this.frame) { this.last = 0; this.frame = requestAnimationFrame(t => this.tick(t)); }
  }

  still() { if (reduced.matches && this.kind && this.w) this.draw(0); }

  tick(t) {
    this.frame = 0;
    if (!this.active) return;
    const dt = this.last ? Math.min(.05, (t - this.last) / 1000) : 0;
    this.last = t;
    if (this.w) { this.move(dt, t / 1000); this.draw(dt); }
    this.frame = requestAnimationFrame(n => this.tick(n));
  }

  move(dt, t) {
    const slant = this.slant();
    for (const p of this.items) {
      p.y += p.v * dt;
      if (this.kind === 'snow') {
        p.x += (Math.sin(t * .8 + p.phase) * 14 + this.wind * 40) * dt;
        if (p.y > this.h + 10) this.spawn(p);
      } else {
        p.x += p.v * slant * dt;
        if (p.y > p.floor) {
          if (p.z > .45 && this.ripples.length < 26) this.ripples.push({ x: p.x, y: p.floor, a: 1 });
          this.spawn(p);
        }
      }
      if (p.x > this.w + 90) p.x = -80; else if (p.x < -90) p.x = this.w + 80;
    }
  }

  slant() { return .1 + this.wind * .35; }

  draw(dt) {
    const c = this.ctx, dark = document.documentElement.dataset.theme === 'dark';
    c.clearRect(0, 0, this.w, this.h);
    if (this.kind === 'snow') {
      for (const p of this.items) {
        // Nền sáng: viền xanh nhạt để bông tuyết trắng vẫn thấy rõ.
        if (!dark) { c.globalAlpha = .28 + p.z * .3; c.fillStyle = '#7db4e6'; c.beginPath(); c.arc(p.x, p.y, p.r + 1.1, 0, 6.29); c.fill(); }
        c.globalAlpha = dark ? .3 + p.z * .55 : .95;
        c.fillStyle = '#fff';
        c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.29); c.fill();
      }
    } else {
      const slant = this.slant();
      c.strokeStyle = dark ? '#9cc7ff' : '#3f86cf';
      c.lineCap = 'round';
      for (const p of this.items) {
        c.globalAlpha = .14 + p.z * .36;
        c.lineWidth = .8 + p.z;
        c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.len * slant, p.y - p.len); c.stroke();
      }
      c.lineWidth = 1.2;
      for (const r of this.ripples) {
        r.a -= dt * 1.7;
        if (r.a <= 0) continue;
        c.globalAlpha = r.a * .45;
        c.beginPath(); c.ellipse(r.x, r.y, 3 + (1 - r.a) * 15, 1 + (1 - r.a) * 4, 0, 0, 6.29); c.stroke();
      }
      this.ripples = this.ripples.filter(r => r.a > 0);
    }
    c.globalAlpha = 1;
  }
}

function mount() {
  const scene = document.createElement('div');
  scene.className = 'wx';
  scene.setAttribute('aria-hidden', 'true');
  scene.innerHTML = `
    ${['sunny', 'cloudy', 'rain', 'storm', 'snow', 'night'].map(k => `<i class="wx-sky wx-sky-${k}"></i>`).join('')}
    <div class="wx-stars">${Array.from({ length: 34 }, (_, i) => `<i style="left:${(i * 37.7 + 4) % 100}%;top:${(i * 23.3 + 3) % 72}%;--s:${1.5 + i % 4 * .7}px;--d:${-(i * 1.3 % 5)}s"></i>`).join('')}</div>
    <div class="wx-sun"><i class="wx-rays"></i><i class="wx-disc"></i></div>
    <div class="wx-moon"><svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.500Z"/></svg></div>
    <div class="wx-clouds">${[1, 2, 3, 4, 5].map(cloud).join('')}</div>
    <canvas class="wx-fall"></canvas>
    <i class="wx-flash"></i>`;
  home.prepend(scene);
  const particles = new Particles(scene.querySelector('canvas'));
  const flash = scene.querySelector('.wx-flash');

  const panel = document.createElement('div');
  panel.className = 'wx-ui';
  panel.innerHTML = `
    <button type="button" class="wx-pill" aria-expanded="false" aria-controls="wx-pop"></button>
    <div class="wx-pop" id="wx-pop" role="group" aria-label="Tùy chọn thời tiết" hidden>
      <label class="wx-switch"><span>Hiệu ứng thời tiết</span><input type="checkbox" role="switch"></label>
      <label class="wx-city"><span>Thành phố</span><select><option value="">Tự đoán vị trí</option>${CITIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
      <p>Vị trí đoán theo thành phố từ địa chỉ mạng, có thể chưa đúng. Tuyết thường chỉ để trang trí khi trời lạnh hoặc dịp Giáng sinh.</p>
      <p>Dữ liệu: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a> (CC BY 4.0)</p>
    </div>`;
  home.append(panel);
  const pill = panel.querySelector('.wx-pill'), pop = panel.querySelector('.wx-pop');
  const toggle = panel.querySelector('input'), select = panel.querySelector('select');
  const open = on => { pop.hidden = !on; pill.setAttribute('aria-expanded', String(on)); };
  pill.addEventListener('click', () => open(pop.hidden));
  document.addEventListener('pointerdown', e => { if (!pop.hidden && !panel.contains(e.target)) open(false); });
  panel.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { open(false); pill.focus(); } });
  toggle.addEventListener('change', () => wx.setPrefs({ on: toggle.checked }));
  select.addEventListener('change', () => wx.setPrefs({ city: select.value }));

  // Chớp: một nhịp sáng nhẹ, cách nhau 7–16 giây.
  let bolt = 0;
  const lightning = () => {
    clearTimeout(bolt);
    if (wx.current?.sky !== 'storm') return;
    bolt = setTimeout(() => {
      if (particles.active) dispatchEvent(new Event('vv:lightning'));
      if (particles.active) flash.animate([{ opacity: 0 }, { opacity: .5, offset: .12 }, { opacity: .18, offset: .4 }, { opacity: 0 }], { duration: 900, easing: 'ease-out' });
      lightning();
    }, 7000 + Math.random() * 9000);
  };

  const render = s => {
    if (s) {
      scene.dataset.sky = s.sky;
      scene.dataset.time = s.day ? 'day' : 'night';
    } else { delete scene.dataset.sky; delete scene.dataset.time; }
    particles.set(s && ['rain', 'storm', 'snow'].includes(s.sky) ? s.sky : '', s?.wind);
    lightning();
    toggle.checked = wx.prefs.on;
    select.value = wx.prefs.city;
    select.disabled = !wx.prefs.on;
    const label = s ? `${s.city.name} · ${Math.round(s.temp)}°C` : wx.prefs.on ? 'Thời tiết' : 'Thời tiết: tắt';
    const key = !s ? 'off' : s.sky === 'sunny' && !s.day ? 'night' : s.sky === 'snow' && !s.chilly ? 'cloudy' : s.sky;
    pill.innerHTML = icon(key) + '<span></span>';
    pill.lastElementChild.textContent = label;
    const words = !s ? label : `${label}, ${s.sky === 'sunny' && !s.day ? 'trời quang' : s.sky === 'snow' && !s.chilly ? 'có tuyết trang trí Giáng sinh' : LABEL[s.sky].toLowerCase()}`;
    pill.setAttribute('aria-label', words + '. Mở tùy chọn thời tiết');
  };
  addEventListener('vv:weather', e => render(e.detail));
  render(wx.current);
}

if (home) mount();
