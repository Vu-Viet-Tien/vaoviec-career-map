// NovaAnimation: máy trạng thái hoạt ảnh của VaVi.
// Trạng thái nền: idle | listening | thinking | responding. Trạng thái ngắn (chạy xong tự về nền): jump | wave | excited | react
// (react = cử chỉ theo trang phục: quạt, xoa tay, run, xoay ô; CSS chọn theo data-outfit).
// CSS (nova.css) vẽ chuyển động theo data-state + data-face; file này chỉ quyết định khi nào đổi trạng thái.

import { ACTIONS } from './nova-actions.js';

const FACES = { idle: 'neutral', jump: 'happy', wave: 'happy', excited: 'happy', thinking: 'think', listening: 'listen', responding: 'talk', react: 'happy' };
const ONE_SHOT = { jump: 1150, wave: 2600, excited: 1600, react: 2400 };

const STAR = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 1.5l2.6 6.9 7.4.4-5.8 4.6 2 7.1L12 16.4l-6.2 4.1 2-7.1L2 8.8l7.4-.4z"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M4 13l5 5L20 6"/></svg>';
const DOT = '<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="5" fill="currentColor"/></svg>';

// Hạt bay theo hướng: hắt hơi, gió, khói bụi, Zzz. Đơn vị %, theo khung của VaVi.
const Z = '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M5 5h14L5 19h14"/></svg>';
const GUST = '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M1 9h16M5 15h18"/></svg>';
const SPRINKLES = {
  drops: true, sweat: true, snow: true,
  spray: { n: 14, x: [44, 56], y: [44, 48], dx: [-70, 70], dy: [6, 46], s: [4, 8], d: [.6, 1], c: ['#8fdcff', '#d6f3ff'], icon: DOT },
  wind: { n: 7, x: [96, 118], y: [0, 90], dx: [-150, -120], dy: [-4, 8], s: [16, 26], d: [.7, 1.3], c: ['#8fb7de', '#b7cfe8'], icon: GUST },
  dust: { n: 8, x: [4, 96], y: [20, 70], dx: [-34, 34], dy: [-34, -8], s: [9, 18], d: [1.1, 1.8], c: ['#b9b2a5', '#cfc9bd'], icon: DOT },
  splash: { n: 12, x: [30, 70], y: [94, 98], dx: [-62, 62], dy: [-46, -12], s: [5, 10], d: [.5, .9], c: ['#4da9f5', '#9fd6ff'], icon: DOT },
  zzz: { n: 3, x: [66, 78], y: [4, 14], dx: [14, 34], dy: [-52, -34], s: [10, 17], d: [1.5, 2.2], c: ['#4da3ff', '#7a63e6'], icon: Z }
};
const mix = ([a, b]) => a + Math.random() * (b - a);

export class NovaAnimation {
  constructor(root, mascot) {
    this.root = root;
    this.mascot = mascot;
    this.fx = root.querySelector('.nova-fx');
    this.base = 'idle';
    this.shot = null;
    this.timers = new Set();
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
    this.apply('idle');
    this.blinkLoop();
    this.trackPointer();
  }

  get motion() { return !this.reduced.matches; }

  later(fn, ms) {
    const id = setTimeout(() => { this.timers.delete(id); fn(); }, ms);
    this.timers.add(id);
    return id;
  }

  apply(state) {
    this.root.dataset.state = state;
    this.mascot.dataset.face = FACES[state] ?? 'neutral';
  }

  // Đổi trạng thái nền (giữ tới khi đổi tiếp). Nếu đang chạy động tác ngắn thì đợi nó xong.
  setBase(state) {
    this.base = state;
    // Hành động thời tiết kéo dài vài giây: nhường ngay khi người dùng bắt đầu chat.
    if (state !== 'idle' && ACTIONS[this.shot]) {
      clearTimeout(this.shotTimer);
      this.shot = null;
      this.endAction();
    }
    if (!this.shot) this.apply(state);
  }

  // Chạy một động tác ngắn rồi quay về trạng thái nền.
  play(state) {
    const action = ACTIONS[state];
    if (!ONE_SHOT[state] && !action) return this.setBase(state);
    this.endAction();
    clearTimeout(this.shotTimer);
    this.root.classList.remove('is-jump');
    this.shot = state;
    this.apply(state);
    if (action) this.act(state, action);
    if (state === 'jump') {
      void this.root.offsetWidth; // khởi động lại keyframes khi nhảy liên tiếp
      this.root.classList.add('is-jump');
      this.later(() => this.burst('land'), 760);
    }
    if (state === 'excited') {
      // Đặt lại animation để lần vui kế tiếp vẫn nhảy đủ hai lần.
      const jump = this.root.querySelector('.nova-jump');
      jump.style.animation = 'none'; void jump.offsetWidth; jump.style.animation = '';
      this.burst('stars');
      this.later(() => this.burst('stars'), 520);
    }
    if (state === 'react') {
      const kind = { rain: 'drops', cold: 'snow', hot: 'sweat' }[this.root.dataset.outfit];
      if (kind) this.later(() => this.burst(kind), 300);
    }
    this.shotTimer = this.later(() => {
      this.root.classList.remove('is-jump');
      this.shot = null;
      this.endAction();
      this.apply(this.base);
    }, action?.ms ?? ONE_SHOT[state]);
  }

  // Chạy các bước của một hành động trong nova-actions.js.
  act(name, action) {
    const token = this.token = Symbol(name);
    const outfit = this.root.dataset.outfit ?? '';
    const holding = outfit === 'rain' && !action.umbrella; // tay trái đang cầm ô
    const slot = w => this.root.querySelector(`.nova-svg [data-w="${w}"]`);
    if (action.gear && !holding) slot('gear').innerHTML = action.gear;
    if (action.front && !holding) slot('front').innerHTML = action.front('nova-m', outfit);
    // Hành động cần tay che mặt: ẩn tay trái gốc để không thấy hai tay.
    const arm = !holding && (action.arm || action.armUntil);
    this.root.classList.toggle('front-arm', !!arm);
    if (action.armUntil) this.later(() => { if (this.token === token) { slot('front').innerHTML = ''; this.root.classList.remove('front-arm'); } }, action.armUntil);
    for (const [at, face, phase, burst] of action.steps) {
      const step = () => {
        if (this.token !== token) return;
        this.mascot.dataset.face = face;
        this.root.dataset.phase = phase;
        if (burst) this.burst(burst);
      };
      if (at) this.later(step, at); else step();
    }
  }

  endAction() {
    this.token = null;
    delete this.root.dataset.phase;
    this.root.classList.remove('front-arm');
    this.root.querySelectorAll('.nova-svg [data-w="front"], .nova-svg [data-w="gear"]').forEach(g => { g.innerHTML = ''; });
  }

  // Chớp mắt tự nhiên: 2–6 giây một lần, đôi khi chớp hai cái liền.
  blinkLoop() {
    const blink = () => {
      this.root.classList.add('is-blink');
      setTimeout(() => this.root.classList.remove('is-blink'), 130);
    };
    const next = () => this.later(() => {
      if (this.motion && !document.hidden) {
        blink();
        if (Math.random() < .25) setTimeout(blink, 260);
      }
      next();
    }, 2200 + Math.random() * 3800);
    next();
  }

  // Mắt và đầu hướng theo con trỏ (nhẹ, tối đa vài px), cập nhật một lần mỗi khung hình.
  trackPointer() {
    let frame = 0, px = 0, py = 0;
    const update = () => {
      frame = 0;
      const r = this.mascot.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height * .35;
      const dx = px - cx, dy = py - cy;
      const len = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, len / 260);
      this.mascot.style.setProperty('--look-x', (dx / len * reach).toFixed(3));
      this.mascot.style.setProperty('--look-y', (dy / len * reach).toFixed(3));
    };
    addEventListener('pointermove', e => {
      if (!this.motion || e.pointerType === 'touch') return;
      px = e.clientX; py = e.clientY;
      frame ||= requestAnimationFrame(update);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
      this.mascot.style.setProperty('--look-x', 0);
      this.mascot.style.setProperty('--look-y', 0);
    });
  }

  stream(o) {
    for (let i = 0; i < o.n; i++) {
      const el = document.createElement('span');
      const size = mix(o.s);
      el.className = 'nova-spark nova-stream';
      // Khoảng bay tính theo cỡ VaVi (--nova-size), không theo cỡ hạt.
      el.style.cssText = `--x:${mix(o.x)}%;--y:${mix(o.y)}%;--s:${size}px;--mx:${(mix(o.dx) / 100).toFixed(2)};--my:${(mix(o.dy) / 100).toFixed(2)};` +
        `--d:${mix(o.d).toFixed(2)}s;--c:${o.c[i % o.c.length]};animation-delay:${o.icon === Z ? i * .45 : Math.random() * .25}s;margin:${-size / 2}px 0 0 ${-size / 2}px`;
      el.innerHTML = o.icon;
      el.addEventListener('animationend', () => el.remove(), { once: true });
      this.fx.append(el);
    }
  }

  // Giọt nước (giũ ô, mồ hôi) và bông tuyết 'drops' | 'sweat' | 'snow'.
  // Hạt sáng: 'land' = bụi sáng khi tiếp đất, 'stars' = sao và dấu tích khi vui.
  burst(kind) {
    if (!this.motion || !this.fx) return;
    if (SPRINKLES[kind]) return this.sprinkle(kind);
    const stars = kind === 'stars';
    const count = stars ? 9 : 6;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'nova-spark';
      const angle = stars ? (-Math.PI * (0.1 + 0.8 * i / (count - 1))) : (Math.PI * (i % 2 ? 0.05 : 0.95) + (Math.random() - .5) * .5);
      const dist = stars ? 50 + Math.random() * 30 : 18 + Math.random() * 16;
      const size = stars ? 9 + Math.random() * 8 : 4 + Math.random() * 4;
      el.style.cssText = `--x:${stars ? 50 : 50 + (i % 2 ? 14 : -14)}%;--y:${stars ? 40 : 92}%;--s:${size}px;` +
        `--dx:${Math.cos(angle) * dist}%;--dy:${Math.sin(angle) * dist - (stars ? 0 : 10)}%;` +
        `--r:${(Math.random() - .5) * 240}deg;--d:${(stars ? .9 : .6) + Math.random() * .4}s;` +
        `--c:${stars && i % 3 === 1 ? '#4da3ff' : '#2fd8f0'};margin:${-size / 2}px 0 0 ${-size / 2}px`;
      el.innerHTML = stars ? (i % 3 === 2 ? CHECK : STAR) : DOT;
      el.addEventListener('animationend', () => el.remove(), { once: true });
      this.fx.append(el);
    }
  }

  sprinkle(kind) {
    if (SPRINKLES[kind] !== true) return this.stream(SPRINKLES[kind]);
    const count = kind === 'sweat' ? 3 : 8;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'nova-spark';
      const side = i % 2 ? 1 : -1, size = kind === 'snow' ? 5 + Math.random() * 4 : 4 + Math.random() * 3;
      const x = kind === 'sweat' ? 50 + side * 34 : 10 + Math.random() * 80, y = kind === 'sweat' ? 22 : -18 + Math.random() * 16;
      el.style.cssText = `--x:${x}%;--y:${y}%;--s:${size}px;--dx:${side * (12 + Math.random() * 26)}%;--dy:${26 + Math.random() * 40}%;` +
        `--r:0deg;--d:${1 + Math.random() * .8}s;--c:${kind === 'snow' ? '#a9d4ff' : '#4db2ff'};margin:${-size / 2}px 0 0 ${-size / 2}px`;
      el.innerHTML = DOT;
      el.addEventListener('animationend', () => el.remove(), { once: true });
      this.fx.append(el);
    }
  }
}
