// NovaOutfits: tủ đồ của VaVi. Trang phục (theo thời tiết) và phụ kiện (theo ngày) là các mảnh SVG
// gắn vào ô [data-w] trong nova-mascot.js, nên cử động theo đầu, thân, tay, chân.
// Toạ độ theo viewBox 0 0 200 222. VaVi chỉ rộng 60-86px nên dùng mảng màu lớn, ít chi tiết.

const mirror = (side, v) => 100 + side * (v - 100);

// Tay áo trên (kèm vai) và tay áo dưới; side = -1 trái, 1 phải.
const upper = (side, color, w = 17) => `<path d="M${mirror(side, 135)} 141L${mirror(side, 148)} 157" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
const lower = (side, color, cuff, w = 16) => `<path d="M${mirror(side, 149)} 158L${mirror(side, 153)} 167" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>
  <path d="M${mirror(side, 146)} 173.5L${mirror(side, 162)} 169.5" stroke="${cuff}" stroke-width="4.5" stroke-linecap="round"/>`;
const sleeves = (color, cuff, w) => ({
  'arm-l': upper(-1, color, w), 'arm-r': upper(1, color, w),
  'forearm-l': lower(-1, color, cuff, w && w - 1), 'forearm-r': lower(1, color, cuff, w && w - 1)
});
const boot = (side, color, sole) => {
  const x = v => mirror(side, v);
  return `<path d="M${x(105)} 190H${x(122)}V197C${x(127)} 199 ${x(128)} 203 ${x(128)} 207C${x(128)} 212 ${x(121)} 214 ${x(114)} 214S${x(101)} 212 ${x(101)} 207C${x(101)} 202 ${x(105)} 199 ${x(105)} 197Z" fill="${color}"/><path d="M${x(103)} 210Q${x(114)} 216 ${x(126)} 210" stroke="${sole}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
};
const TORSO = 'M66 140C66 127 81 123 100 123S134 127 134 140L132.5 167C131 183 118 190 100 190S69 183 67.5 167Z';
const WIDE = 'M62 141C62 126 79 121 100 121S138 126 138 141L137 172C136 187 120 193 100 193S64 187 63 172Z';
const star = (cx, cy, r, k = .42) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * k : r;
  return `${(cx + Math.cos(a) * d).toFixed(1)} ${(cy + Math.sin(a) * d).toFixed(1)}`;
}).join('L');

// Nón lá: chóp nhọn, vành rộng, quai lụa buộc dưới cằm.
const nonLa = `<path d="M46 50C38 84 50 112 84 122M154 50C162 84 150 112 116 122" stroke="#e8437a" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="100" cy="42" rx="86" ry="13" fill="#c99a4c"/><path d="M100 -30Q104 -30 106 -26L186 40Q150 55 100 55T14 40L94 -26Q96 -30 100 -30Z" fill="#f6e2ae"/>
  <path d="M106 -26L186 40Q160 51 122 54Z" fill="#e6c987"/>
  <path d="M79 -13Q100 -7 121 -13M61 2Q100 13 139 2M42 18Q100 34 158 18" stroke="#d2ab62" stroke-width="2.5" fill="none"/><path d="M14 40Q50 55 100 55T186 40" stroke="#c99a4c" stroke-width="4" fill="none" stroke-linecap="round"/>`;

// Đồ đeo thêm theo điều kiện: nón lá khi có nắng, kính râm khi nắng gắt, khẩu trang khi bụi mịn cao.
export const EXTRAS = {
  nonla: { hat: nonLa },
  glasses: { face: `<path d="M60 68H140" stroke="#ffc53d" stroke-width="5" stroke-linecap="round"/>
    <g fill="#ff9d2e" fill-opacity=".42" stroke="#ffc53d" stroke-width="4"><path d="M63 66H98V78C98 90 90 94 81 94S63 90 63 78Z"/><path d="M102 66H137V78C137 90 129 94 119 94S102 90 102 78Z"/></g>` },
  mask: { mask: `<path d="M60 92L44 84M140 92L156 84M62 110L46 98M138 110L154 98" stroke="#dcecff" stroke-width="3.5" stroke-linecap="round"/><path d="M60 91Q100 82 140 91L137 112Q100 126 63 112Z" fill="#eaf4ff"/><path d="M66 98Q100 91 134 98M67 106Q100 101 133 106" stroke="#a9c8ea" stroke-width="2.5" fill="none"/>` }
};

export const OUTFITS = {
  hot: {
    body: p => `<path d="M65 164H135L135 200H105L100 191L95 200H65Z" fill="#2c4fb8"/><path d="M100 178V191" stroke="#1d3a94" stroke-width="2.5"/>
      <path d="M64 141C64 126 80 121 100 121S136 126 136 141L135 173Q100 180 65 173Z" fill="#ff8a3d"/><path d="M84 124Q100 135 116 124" stroke="#fff3df" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M65 163Q100 170 135 163" stroke="#fff3df" stroke-width="5" fill="none"/><path d="M64 141C64 126 80 121 100 121S136 126 136 141L135 173Q100 180 65 173Z" fill="url(#${p}-shade)"/>`,
    'arm-l': () => upper(-1, '#ff8a3d'), 'arm-r': () => upper(1, '#ff8a3d')
  },
  mild: {
    body: p => `<path d="${TORSO}" fill="#2b8cff"/><path d="M83 125Q100 137 117 125" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <text x="100" y="178" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="800" fill="#fff">VAOVIEC.</text><path d="${TORSO}" fill="url(#${p}-shade)"/>`,
    'arm-l': () => upper(-1, '#2b8cff'), 'arm-r': () => upper(1, '#2b8cff')
  },
  cool: {
    body: p => `<path d="${WIDE}" fill="#7a63e6"/><path d="M77 165H123L129 182C118 189 82 189 71 182Z" fill="#634bd0"/>
      <path d="M65 184Q100 199 135 184" stroke="#4f3ab3" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${WIDE}" fill="url(#${p}-shade)"/>`,
    neck: () => `<path d="M64 131C68 117 132 117 136 131C128 142 72 142 64 131Z" fill="#634bd0"/><path d="M88 137V152M112 137V152" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    ...sleeves('#7a63e6', '#4f3ab3')
  },
  cold: {
    body: p => `<path d="M59 142C59 125 78 120 100 120S141 125 141 142L140 175C139 190 121 195 100 195S61 190 60 175Z" fill="#f0605a"/>
      <path d="M60 142Q100 151 140 142M60 158Q100 167 140 158M60 174Q100 184 140 174" stroke="#c9403f" stroke-width="3" fill="none"/>
      <path d="M100 121V194" stroke="#ffd6cf" stroke-width="3"/><path d="M59 142C59 125 78 120 100 120S141 125 141 142L140 175C139 190 121 195 100 195S61 190 60 175Z" fill="url(#${p}-shade)"/>`,
    neck: () => `<path d="M116 138L124 186L145 181L135 134Z" fill="#ffd057"/><path d="M121 163L141 158M123 174L143 169" stroke="#2f5bb8" stroke-width="5"/><path d="M126 186v7M133 184.5v7M140 183v7" stroke="#ffd057" stroke-width="4" stroke-linecap="round"/>
      <path d="M52 136C52 124 148 124 148 136C150 158 50 158 52 136Z" fill="#f2b632"/><path d="M50 125C52 110 148 110 150 125C152 146 48 146 50 125Z" fill="#ffd057"/>
      <path d="M66 118L62 138M84 121L82 141M116 121L118 141M134 118L138 138" stroke="#2f5bb8" stroke-width="5" stroke-linecap="round"/><path d="M50 126C54 146 146 146 150 126" stroke="#d99a1c" stroke-width="2.5" fill="none"/>`,
    ...sleeves('#f0605a', '#ffd6cf', 20)
  },
  rain: {
    back: () => `<g class="nv-umbrella"><path d="M40 148V-30" stroke="#33507f" stroke-width="4.5" stroke-linecap="round"/><path d="M40 148q0 9-8 8" stroke="#33507f" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <g class="nv-canopy"><path d="M-34 -12C-30 -46 4 -64 40 -64S110 -46 114 -12Q102 -22 89 -12Q77 -22 64 -12Q52 -22 40 -12Q28 -22 16 -12Q3 -22 -9 -12Q-22 -22 -34 -12Z" fill="#2f8bff"/>
      <path d="M16 -12C16 -40 27 -58 40 -64C53 -58 64 -40 64 -12Q52 -22 40 -12Q28 -22 16 -12Z" fill="#a9d4ff"/><path d="M40 -64V-71" stroke="#33507f" stroke-width="4.5" stroke-linecap="round"/></g></g>`,
    body: p => `<path d="M62 141C62 126 79 121 100 121S138 126 138 141L144 188C132 198 68 198 56 188Z" fill="#ffca2b"/>
      <path d="M100 124V195" stroke="#d99a08" stroke-width="2.5"/><circle cx="107" cy="171" r="3" fill="#d99a08"/><circle cx="107" cy="183" r="3" fill="#d99a08"/>
      <path d="M56 188C68 198 132 198 144 188" stroke="#d99a08" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    neck: () => `<path d="M66 132C70 118 130 118 134 132C126 142 74 142 66 132Z" fill="#ffdc6b"/><path d="M66 132C74 142 126 142 134 132" stroke="#d99a08" stroke-width="3" fill="none"/>`,
    'leg-l': () => boot(-1, '#ffca2b', '#d99a08'), 'leg-r': () => boot(1, '#ffca2b', '#d99a08'),
    ...sleeves('#ffca2b', '#d99a08')
  }
};

const bloom = (x, y, c) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.8" fill="#fff2a8"/>`;
const bouquet = `<path d="M157 186L170 156M157 186L183 160M157 186L158 154" stroke="#2f9e5b" stroke-width="3" stroke-linecap="round"/>
  <path d="M157 191L149 162H191Z" fill="#ffe1ec" stroke="#ff9dbd" stroke-width="2" stroke-linejoin="round"/>${bloom(155, 157, '#ff5c8d')}${bloom(170, 151, '#ff86ab')}${bloom(185, 158, '#e8437a')}${bloom(170, 164, '#ffb35c')}`;

// hand = vật cầm tay phải (tay phải khi đó chỉ nhấc nhẹ, không vẫy ngang mặt).
export const OCCASIONS = {
  tet: {
    hat: `<path d="M50 48C49 20 74 9 100 9S151 20 150 48C134 38 117 36 100 36S66 38 50 48Z" fill="#d3202f"/>
      <path d="M53 35C66 23 82 20 100 20S134 23 147 35M60 24C72 15 86 13 100 13S128 15 140 24" stroke="#ffcf4a" stroke-width="3.5" fill="none"/><circle cx="100" cy="27" r="6" fill="#ffcf4a"/>`,
    hand: `<g transform="rotate(12 168 172)"><rect x="153" y="152" width="29" height="41" rx="4" fill="#e02433"/><path d="M153 156L167.5 168L182 156" stroke="#ffcf4a" stroke-width="2.5" fill="none"/><circle cx="167.5" cy="176" r="7.5" fill="#ffcf4a"/></g>`
  },
  'trung-thu': {
    hand: `<path d="M157 186L186 142" stroke="#a8713a" stroke-width="4" stroke-linecap="round"/><path d="M186 142V150" stroke="#a8713a" stroke-width="2"/>
      <g class="nv-lantern"><circle cx="186" cy="168" r="21" fill="#ffd84d" opacity=".35"/><path d="M${star(186, 168, 19, .45)}Z" fill="#ff4b3e" stroke="#ffd84d" stroke-width="3" stroke-linejoin="round"/><circle cx="186" cy="168" r="5" fill="#fff0a3"/></g>`
  },
  'phu-nu': { hand: bouquet },
  'nha-giao': { hand: bouquet + '<rect x="172" y="172" width="25" height="18" rx="3" fill="#fff" stroke="#8fb5ee" stroke-width="2" transform="rotate(10 184 181)"/><path d="M178 180h13M177 185h9" stroke="#2b6fe0" stroke-width="2" transform="rotate(10 184 181)"/>' },
  'quoc-khanh': {
    hand: `<path d="M156 192L170 130" stroke="#c89b5a" stroke-width="4" stroke-linecap="round"/><path class="nv-flag" d="M171 129Q183 123 194 129T217 129L211 158Q200 164 189 158T165 157Z" fill="#da251d"/><path class="nv-flag" d="M${star(191, 143.5, 9)}Z" fill="#ffeb3b"/>`
  },
  'giang-sinh': {
    hat: `<path d="M54 44C56 12 82 -9 110 -8C140 -7 158 10 163 34C152 22 142 20 135 22C143 28 146 36 146 44Z" fill="#dd2b3a"/><path d="M135 22C126 14 116 12 108 14" stroke="#a81626" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="47" y="35" width="106" height="15" rx="7.5" fill="#fff"/><circle cx="164" cy="37" r="10" fill="#fff"/>`
  },
  'thu-hai': {
    hand: `<path class="nv-steam" d="M163 147q-4-5 0-10t0-10M174 147q-4-5 0-10t0-10" stroke="#9fb6d3" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M153 156H184L180 192H157Z" fill="#fff" stroke="#b8c8dd" stroke-width="1.5"/><path d="M154.5 167H182.500L181 182H156Z" fill="#a8683a"/><rect x="150" y="151" width="37" height="7" rx="3.5" fill="#6b3f22"/>`
  },
  'cuoi-tuan': {
    ears: `<path d="M40 74C36 -6 164 -6 160 74" stroke="#6a4be0" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="24" y="60" width="24" height="41" rx="12" fill="#6a4be0"/><rect x="152" y="60" width="24" height="41" rx="12" fill="#6a4be0"/><rect x="29" y="68" width="8" height="25" rx="4" fill="#c9bbff"/><rect x="163" y="68" width="8" height="25" rx="4" fill="#c9bbff"/>`
  }
};

// Mặc đồ: phụ kiện của ngày thay mảnh cùng ô của trang phục (vd. khăn đóng ngày Tết).
export function dress(root, prefix, outfit = '', occasion = '', extras = []) {
  const parts = {};
  for (const [slot, draw] of Object.entries(OUTFITS[outfit] ?? {})) parts[slot] = typeof draw === 'function' ? draw(prefix) : draw;
  Object.assign(parts, OCCASIONS[occasion]);
  // Mũ theo thời tiết trước, theo dịp sau: mưa đã có ô nên không đội mũ, mũ Noel chỉ khi trời rét.
  if (outfit === 'rain' || (occasion === 'giang-sinh' && outfit !== 'cold')) delete parts.hat;
  for (const x of extras) Object.assign(parts, EXTRAS[x]);
  const key = [outfit, occasion, ...extras].join('|');
  if (root.dataset.dressed === key) return;
  // Lần đầu trên trang thì mặc sẵn; chỉ khi đổi đồ mới có hiệu ứng.
  const change = !!root.dataset.dressed && root.dataset.dressed !== '|';
  root.dataset.dressed = key;
  root.dataset.outfit = outfit;
  root.classList.toggle('has-prop', !!parts.hand);
  for (const g of root.querySelectorAll('.nova-svg [data-w]')) {
    if (g.dataset.w === 'front' || g.dataset.w === 'gear') continue; // thuộc nova-actions.js
    g.innerHTML = parts[g.dataset.w] ?? '';
    g.classList.remove('nv-new');
    if (change && g.innerHTML) { void g.getBoundingClientRect(); g.classList.add('nv-new'); }
  }
}

// Đồ theo nghề (nghe/vavi-trang-phuc.js): cởi đồ thời tiết rồi gắn từng mảnh vào đúng khớp để đồ chuyển động theo tay và đầu.
// parts = null thì chỉ gỡ đồ nghề; NovaAssistant mặc lại đồ thời tiết.
export function wearJob(root, prefix, parts) {
  const svg = root.querySelector('.nova-svg');
  svg.querySelectorAll('.nv-job').forEach(g => g.remove());
  dress(root, prefix);
  root.classList.toggle('has-prop', !!parts?.hand);
  if (!parts) return;
  const $ = q => svg.querySelector(q);
  const put = (html, parent, before = null) => {
    if (!html) return;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'nv-job');
    g.innerHTML = html;
    parent.insertBefore(g, before);
  };
  put(parts.torso, $('.nv-torso'));
  for (const [side, k] of [['l', 'L'], ['r', 'R']]) {
    put(parts['arm' + k], $(`.nv-arm-${side}`));
    put(parts['fore' + k], $(`.nv-arm-${side} .nv-forearm`), $(`.nv-arm-${side} .nv-hand`));
  }
  put(parts.hand, $('.nv-arm-r .nv-hand'), $('.nv-arm-r .nv-hand').firstChild);
  put(parts.neck, $('.nv-rig'), $('.nv-head-look'));
  put(parts.head, $('.nv-head'));
}
