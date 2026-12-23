// NovaActions: các hành động ngắn của VaVi theo thời tiết. Mỗi hành động là một chuỗi bước:
// [mili giây, biểu cảm (data-face), pha (data-phase), hạt hiệu ứng]. Dáng tay, đầu nằm trong nova.css theo data-state.
// front = hình vẽ đè trước mặt (tay lau mặt, tay bịt tai…), vì hai tay gốc nằm sau đầu.
const SKIN = { hot: '#ff8a3d', mild: '#2b8cff', cool: '#7a63e6', cold: '#f0605a', rain: '#ffca2b' };
const LONG = ['cool', 'cold', 'rain'];

const hand = (x, y, p) => `<circle cx="${x}" cy="${y}" r="9.5" fill="url(#${p}-blueball)"/><path d="M${x - 5} ${y - 6}v-5M${x} ${y - 8}v-5M${x + 5} ${y - 6}v-5" stroke="#1450b8" stroke-width="4.6" stroke-linecap="round"/>`;
// Tay trái gập trước mặt: vai (65,140), khuỷu tay, bàn tay ở (x,y). Tay áo theo trang phục.
function frontArm(x, y, p, outfit, ex = 45, ey = 126) {
  const sleeve = SKIN[outfit];
  return `<path d="M65 141L${ex} ${ey}" stroke="${sleeve ?? `url(#${p}-shell)`}" stroke-width="${sleeve ? 17 : 13}" stroke-linecap="round"/>
    <path d="M${ex} ${ey}L${x} ${y}" stroke="${LONG.includes(outfit) ? sleeve : '#1f6be8'}" stroke-width="${LONG.includes(outfit) ? 15 : 12}" stroke-linecap="round"/>
    <circle cx="65" cy="140" r="${sleeve ? 0 : 10.5}" fill="url(#${p}-blueball)"/>${hand(x, y, p)}`;
}

export const ACTIONS = {
  // Lạnh: run, sụt sịt rồi hắt hơi.
  sneeze: { ms: 3900, steps: [[0, 'sad', 'sniff'], [1700, 'squeeze', 'build'], [2350, 'sneeze', 'burst', 'spray'], [2900, 'sad', 'sniff']] },
  // Có tuyết: đưa tay hứng bông tuyết.
  catch: { ms: 3400, steps: [[0, 'listen', 'wait', 'snow'], [1500, 'happy', 'got']], front: () => `<g class="nv-flake" stroke="#fff" stroke-width="3" stroke-linecap="round"><circle cx="14" cy="112" r="13" fill="#5aa9ee" stroke="none"/><path d="M14 103V121M6 107.5L22 116.5M22 107.5L6 116.5"/></g>` },
  // Nóng: toát mồ hôi, lấy khăn lau mặt.
  wipe: { ms: 4200, steps: [[0, 'sad', 'sweat', 'sweat'], [1100, 'sad', 'wipe'], [3300, 'happy', 'done']], arm: true,
    front: (p, o) => `<path d="M70 82C80 78 92 80 98 88C94 100 96 114 90 128C82 124 74 126 68 122C72 108 66 96 70 82Z" fill="#ffd34d"/><path d="M80 86Q84 104 79 122" stroke="#e5a81f" stroke-width="3" fill="none" stroke-linecap="round"/>${frontArm(74, 92, p, o)}` },
  // Nắng nóng: quạt mini.
  fan: { ms: 3400, steps: [[0, 'sad', 'on', 'sweat'], [1300, 'happy', 'cool']],
    front: () => `<path d="M20 134V122" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="20" cy="104" r="19" fill="#eaf6ff" stroke="#2b8cff" stroke-width="4"/><g class="nv-blades" fill="#59b4ff"><ellipse cx="20" cy="95.5" rx="5" ry="8"/><ellipse cx="12.6" cy="108.3" rx="5" ry="8" transform="rotate(-120 12.6 108.3)"/><ellipse cx="27.4" cy="108.3" rx="5" ry="8" transform="rotate(120 27.4 108.3)"/></g><circle cx="20" cy="104" r="3.5" fill="#1450b8"/>` },
  // Sấm chớp: giật mình, hai tay bịt tai.
  startle: { ms: 2600, steps: [[0, 'scared', 'jump'], [700, 'scared', 'shake'], [2000, 'sad', 'calm']], umbrella: true, front: p => hand(38, 84, p) + hand(162, 84, p) },
  // Gió to: nghiêng người, giữ mũ.
  wind: { ms: 3600, steps: [[0, 'squeeze', 'gust', 'wind'], [1500, 'squeeze', 'gust', 'wind'], [2900, 'neutral', 'calm']], front: p => hand(58, 40, p) + hand(142, 40, p) },
  // Bụi mịn: ho và xua khói (khẩu trang do nova-outfits.js đeo).
  cough: { ms: 3000, steps: [[0, 'squeeze', 'cough', 'dust'], [1200, 'sad', 'rest'], [1700, 'squeeze', 'cough', 'dust']] },
  // Sương mù: soi đèn pin dò đường.
  search: { ms: 4200, steps: [[0, 'squint', 'look'], [3400, 'happy', 'found']], gear: `<path d="M34 196L14 262H72L52 196Z" fill="#ffe56b" opacity=".5"/><rect x="37" y="178" width="12" height="15" rx="3" fill="#33507f"/><path d="M33 192H53L50 200H36Z" fill="#ffd34d"/>` },
  // Trời nồm: đọng nước, cầm máy sấy tự hong khô.
  dry: { ms: 3800, steps: [[0, 'sad', 'damp', 'drops'], [2700, 'happy', 'dry']],
    front: () => `<g fill="#6cc4ff" class="nv-damp"><path d="M84 158q5 7 0 10q-5-3 0-10M118 164q5 7 0 10q-5-3 0-10M106 128q4 6 0 9q-4-3 0-9"/></g><path d="M18 128L12 146" stroke="#c23b7a" stroke-width="9" stroke-linecap="round"/><path d="M8 110H34L42 105V129L34 125H8A7.5 7.5 0 0 1 8 110Z" fill="#ff6fa8"/><g class="nv-blow" stroke="#ffb27a" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M47 110q5-4 10 0"/><path d="M47 118q6-4 12 0"/><path d="M47 126q5-4 10 0"/></g>` },
  // Đẹp trời: nhún nhảy, mắt sao.
  dance: { ms: 3400, steps: [[0, 'star', 'go', 'stars']] },
  // Nóng: ăn kem.
  icecream: { ms: 4200, steps: [[0, 'happy', 'hold'], [1000, 'yawn', 'sip'], [3000, 'star', 'hold']], arm: true,
    front: (p, o) => `<g class="nv-treat"><path d="M80 106L103 106L90 134Z" fill="#e9a94f"/><path d="M85 108L95 122M98 108L87 122" stroke="#c07f2a" stroke-width="2"/><circle class="nv-scoop" cx="91" cy="97" r="13" fill="#ff8fb8"/><path d="M79 104Q91 112 104 104" stroke="#ffd0e1" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="96" cy="84" r="4" fill="#e23b4e"/></g>${frontArm(78, 124, p, o)}` },
  // Nắng gắt: đưa tay che trán.
  shade: { ms: 3400, steps: [[0, 'squint', 'look', 'sweat'], [2700, 'happy', 'done']], arm: true,
    front: (p, o) => `${frontArm(58, 64, p, o, 28, 108)}<path d="M56 60Q82 50 106 58" stroke="#1f6be8" stroke-width="11" stroke-linecap="round" fill="none"/>` },
  // Lạnh: nhấp cốc trà nóng.
  tea: { ms: 4400, steps: [[0, 'neutral', 'hold'], [1300, 'sleepy', 'sip'], [2900, 'happy', 'hold']], arm: true,
    front: (p, o) => `<g class="nv-treat"><g class="nv-steam" stroke="#8fb4d8" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M88 94q-5-6 0-11t0-11"/><path d="M99 94q-5-6 0-11t0-11"/></g><path d="M80 100H108V116Q108 126 98 126H90Q80 126 80 116Z" fill="#f0605a"/><path d="M80 104H108" stroke="#ffd9d6" stroke-width="4"/></g>${frontArm(78, 116, p, o)}` },
  // Rét: hơ tay bên bếp lửa.
  campfire: { ms: 4200, steps: [[0, 'sad', 'cold'], [1300, 'happy', 'warm']],
    front: () => `<ellipse cx="100" cy="206" rx="52" ry="15" fill="#ffb13d" opacity=".28"/><g class="nv-fire"><path d="M100 164C114 180 122 188 118 202C115 213 85 213 82 202C79 190 92 186 100 164Z" fill="#ff7a2f"/><path d="M101 182C108 192 111 197 108 204C105 210 94 210 92 204C90 197 98 194 101 182Z" fill="#ffd84d"/></g><path d="M76 204L124 216M124 204L76 216" stroke="#8a5a33" stroke-width="8" stroke-linecap="round"/>` },
  // Mưa: nhảy vũng nước.
  splash: { ms: 3000, steps: [[0, 'happy', 'hop'], [600, 'star', 'hop', 'splash'], [1350, 'star', 'hop', 'splash'], [2100, 'star', 'hop', 'splash']] },
  // Mưa phùn: chìa tay hứng hạt mưa (tay kia vẫn cầm ô).
  drizzle: { ms: 3600, umbrella: true, steps: [[0, 'listen', 'wait'], [1900, 'happy', 'got']], front: () => `<g class="nv-raindrops" fill="#4da9f5"><path d="M186 122q8 11 0 15q-8-4 0-15"/><path d="M176 122q6 9 0 12q-6-3 0-12"/><path d="M196 122q6 9 0 12q-6-3 0-12"/></g>` },
  // Vừa tạnh mưa: cầu vồng.
  rainbow: { ms: 4200, steps: [[0, 'listen', 'draw'], [1000, 'star', 'wow', 'stars']],
    front: () => `<g class="nv-rainbow" fill="none" stroke-width="7">${['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#9775fa'].map((c, i) => `<path pathLength="1" stroke="${c}" d="M${-34 + i * 6.5} 96A${134 - i * 6.5} ${134 - i * 6.5} 0 0 1 ${234 - i * 6.5} 96"/>`).join('')}</g>` },
  // Đêm quang mây: ngắm sao bằng kính viễn vọng.
  stargaze: { ms: 4600, steps: [[0, 'squint', 'look'], [2800, 'star', 'found', 'stars']], arm: true,
    front: (p, o) => `<g class="nv-twinkle" fill="#ffc53d">${[[-6, 14], [18, -6], [-26, 44]].map(([x, y]) => `<path d="M${x} ${y - 9}l2.6 6.4 6.4 2.6-6.4 2.6-2.6 6.4-2.6-6.4-6.4-2.6 6.4-2.600Z"/>`).join('')}</g><path d="M82 78L46 60" stroke="#33507f" stroke-width="13"/><path d="M50 62L12 43" stroke="#4a6fb0" stroke-width="19"/><path d="M15 34L6 52" stroke="#ffc53d" stroke-width="6" stroke-linecap="round"/>${frontArm(46, 74, p, o, 34, 116)}` },
  // Gió nhẹ: thả diều.
  kite: { ms: 4600, steps: [[0, 'listen', 'fly'], [1500, 'happy', 'fly'], [3200, 'star', 'fly']],
    front: () => `<g class="nv-kite"><path d="M18 116Q-14 92 -42 30" stroke="#7a8ba8" stroke-width="2.5" fill="none"/><path d="M-42 -16L-18 8L-42 44L-66 8Z" fill="#ff6b6b"/><path d="M-42 -16L-18 8H-66Z" fill="#ffd34d"/><path d="M-42 -16V44M-66 8H-18" stroke="#fff" stroke-width="2.5"/><path d="M-42 44q-12 8-4 18t-6 18" stroke="#ff6b6b" stroke-width="4" fill="none" stroke-linecap="round"/></g>` },
  // Nhiều mây: chọc đám mây, mây hoá hình trái tim.
  clouds: { ms: 4200, steps: [[0, 'listen', 'float'], [1400, 'happy', 'poke'], [2400, 'star', 'heart']],
    front: () => `<g class="nv-cloud" stroke="#8fb7de" stroke-width="3.5" fill="#fff" stroke-linejoin="round"><path class="nv-cloud-a" d="M-26 98A13 13 0 0 1 -24 72A19 19 0 0 1 11 66A16 16 0 0 1 24 98Z"/><path class="nv-cloud-b" d="M0 102C-44 74 -20 44 0 64C20 44 44 74 0 102Z" fill="#ffe3ec" stroke="#ff8fb8"/></g>` },
  // Nắng đẹp: tưới cây, hoa nở.
  water: { ms: 4600, steps: [[0, 'neutral', 'pour'], [2600, 'star', 'bloom']],
    front: () => `<path d="M-36 196H-4L-9 218H-31Z" fill="#e08a4f"/><path d="M-39 194H-1" stroke="#c46f36" stroke-width="6" stroke-linecap="round"/><g class="nv-plant"><path d="M-20 192V164" stroke="#2f9e5b" stroke-width="5" stroke-linecap="round"/><path d="M-20 182q-15-2-15-13q14 0 15 13M-20 178q15-2 15-13q-14 0-15 13" fill="#4cc27a"/><g class="nv-flower"><g fill="#ff8fb8"><circle cx="-20" cy="149" r="7"/><circle cx="-10" cy="156" r="7"/><circle cx="-14" cy="167" r="7"/><circle cx="-26" cy="167" r="7"/><circle cx="-30" cy="156" r="7"/></g><circle cx="-20" cy="159" r="6" fill="#ffd34d"/></g></g><g class="nv-pour" fill="#4da9f5"><circle cx="-20" cy="140" r="3.5"/><circle cx="-13" cy="146" r="3"/><circle cx="-25" cy="150" r="3"/></g><path d="M6 142L-16 130" stroke="#2f9e8f" stroke-width="7" stroke-linecap="round"/><path d="M2 128H32V148Q32 154 26 154H8Q2 154 2 148Z" fill="#3cc0ae"/><path d="M8 128Q18 108 29 128" stroke="#2f9e8f" stroke-width="5" fill="none"/>` },
  // Hanh khô: xịt khoáng.
  mist: { ms: 3800, steps: [[0, 'sad', 'dry'], [900, 'squeeze', 'spray'], [2700, 'happy', 'fresh']],
    front: () => `<path d="M8 122H30V146Q30 151 25 151H13Q8 151 8 146Z" fill="#8fd6ff"/><path d="M8 132H30" stroke="#fff" stroke-width="5"/><path d="M12 121V110H34V116H26V121Z" fill="#2b8cff"/><g class="nv-puff" fill="#7cc8ff"><circle cx="44" cy="110" r="4"/><circle cx="54" cy="103" r="5.5"/><circle cx="55" cy="115" r="4.5"/><circle cx="66" cy="108" r="6"/></g>` },
  // Khuya: ngáp và gà gật.
  yawn: { ms: 5200, steps: [[0, 'yawn', 'yawn'], [2000, 'sleepy', 'doze', 'zzz'], [3500, 'sleepy', 'doze', 'zzz']], armUntil: 2000, front: (p, o) => frontArm(84, 109, p, o) }
};

// Hành động hợp với lúc này, dùng khi VaVi rảnh. Mưa: tay trái bận cầm ô nên chỉ chọn động tác phù hợp.
export function actionsFor(s, hour = new Date().getHours()) {
  const late = hour >= 22 || hour < 5;
  if (!s) return late ? ['yawn'] : [];
  let list = { hot: ['wipe', 'fan', 'icecream'], mild: ['dance', 'react'], cool: ['react', 'sneeze', 'tea'], cold: ['sneeze', 'react', 'tea', 'campfire'], rain: ['react'] }[s.outfit].slice();
  const warm = s.outfit === 'mild' || s.outfit === 'cool';
  if (s.sky === 'rain') list.push(s.drizzle ? 'drizzle' : 'splash');
  if (s.day && s.clear && s.outfit === 'hot') list.push('shade');
  if (s.day && s.clear && warm && !s.smog) list.push('water');
  if (s.day && s.sky === 'cloudy' && warm && !s.foggy && !s.smog) list.push('clouds');
  if (s.day && s.breezy && warm && !s.smog) list.push('kite', 'kite');
  if (!s.day && s.clear && !s.foggy && !s.smog) list.push('stargaze', 'stargaze');
  if (s.arid && s.outfit !== 'hot') list.push('mist', 'mist');
  if (s.sky === 'snow' && s.outfit !== 'hot') list.push('catch');
  if (s.sky === 'storm') list.push('startle');
  if (s.windy) list.push('wind', 'wind');
  if (s.smog) list.push('cough', 'cough');
  if (s.foggy) list.push('search', 'search');
  if (s.humid) list.push('dry', 'dry');
  if (late) list.push('yawn', 'yawn');
  if (s.smog) list = list.filter(a => a !== 'tea' && a !== 'icecream'); // đang đeo khẩu trang
  return list;
}
