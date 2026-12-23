// Nguồn thời tiết chung cho nền Trang chủ và VaVi. Mỗi trang chỉ gọi /api/weather một lần, lưu tạm 30 phút.
// Khi có dữ liệu mới, phát window 'vv:weather' với detail = trạng thái, hoặc null (tắt / lỗi: giữ giao diện gốc).
// Xem thử: ?thoitiet=nong|nang|may|mat|mua|dong|lanh|gio|suong|nom|bui|phun|hanh|diu  &ngay=2027-02-06  &dem=1
import { dayInfo } from './day-info.js';

const PREF_KEY = 'vaoviec-weather';
const CACHE_KEY = 'vaoviec-weather-cache';
const TTL = 30 * 60e3;
const DEMO = {
  nong: { temp: 36, feels: 39, code: 0 }, nang: { temp: 27, feels: 28, code: 0 }, may: { temp: 25, feels: 25, code: 3 },
  mat: { temp: 18, feels: 18, code: 3 }, mua: { temp: 23, feels: 23, code: 63 }, dong: { temp: 26, feels: 28, code: 95 }, lanh: { temp: 11, feels: 9, code: 3 },
  gio: { temp: 20, feels: 18, code: 3, wind: 42 }, suong: { temp: 19, feels: 19, code: 45 }, nom: { temp: 22, feels: 23, code: 3, humidity: 97 }, bui: { temp: 21, feels: 20, code: 3, aqi: 190 },
  phun: { temp: 21, feels: 21, code: 51 }, hanh: { temp: 21, feels: 20, code: 1, humidity: 32 }, diu: { temp: 25, feels: 25, code: 1, wind: 21 }
};
const query = new URLSearchParams(location.search);
const pad = n => String(n).padStart(2, '0');
const read = (box, key) => { try { return JSON.parse(box().getItem(key)); } catch { return null; } };
const write = (box, key, v) => { try { box().setItem(key, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };
const local = () => localStorage, session = () => sessionStorage;

export const prefs = { on: true, city: '', ...read(local, PREF_KEY) };
export let current = null;

function localTime() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// Đặc điểm ngày vẫn dùng được khi không có thời tiết.
export const today = () => {
  const forced = query.get('ngay');
  return dayInfo(/^\d{4}-\d{2}-\d{2}$/.test(forced ?? '') ? forced : localTime().slice(0, 10));
};

// sky: cảnh nền. outfit: trang phục, xét theo nhiệt độ cảm nhận; mưa được ưu tiên hơn lạnh.
function derive(raw) {
  const { code, cloud = 0, wind = 0, humidity = 0, aqi = 0 } = raw;
  const feels = Math.round(raw.feels);
  const occasion = today();
  const time = localTime();
  let sky = 'sunny';
  if (code >= 95) sky = 'storm';
  else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) sky = 'rain';
  else if ((code >= 71 && code <= 77) || code === 85 || code === 86) sky = 'snow';
  else if (feels <= 15) sky = 'snow';
  else if (code === 3 || code === 45 || code === 48 || cloud >= 70) sky = 'cloudy';
  const wet = sky === 'rain' || sky === 'storm';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(query.get('ngay') ?? '') ? query.get('ngay') : time.slice(0, 10);
  if (!wet && (date.endsWith('-12-24') || date.endsWith('-12-25'))) sky = 'snow';
  const outfit = wet ? 'rain' : feels >= 32 ? 'hot' : feels >= 22 ? 'mild' : feels >= 16 ? 'cool' : 'cold';
  return {
    ...raw, feels, sky, outfit, occasion,
    windy: wind >= 30, foggy: code === 45 || code === 48, smog: aqi > 150,
    humid: !wet && humidity >= 93 && raw.temp >= 16 && raw.temp <= 27, // trời nồm
    arid: !wet && humidity > 0 && humidity < 45, // hanh khô
    breezy: !wet && wind >= 16 && wind < 30, drizzle: [51, 53, 56, 61, 80].includes(code),
    sunlit: !wet && !!raw.day && feels > 15 && code <= 2 && cloud < 70, // có nắng, kể cả ngày Noel có tuyết trang trí
    clear: !wet && code <= 1 && cloud < 50,
    chilly: feels <= 15, hour: Number(time.slice(11, 13))
  };
}

function publish(raw) {
  const previous = current;
  current = raw ? derive(raw) : null;
  dispatchEvent(Object.assign(new CustomEvent('vv:weather', { detail: current }), { previous }));
  return current;
}

export async function refresh() {
  if (!prefs.on) return publish(null);
  const demo = DEMO[query.get('thoitiet')];
  if (demo) return publish({ city: { id: 'ha-noi', name: 'Hà Nội' }, wind: 14, day: query.get('dem') !== '1', ...demo });
  const cached = read(session, CACHE_KEY);
  if (cached && cached.want === prefs.city && Date.now() - cached.at < TTL) return publish(cached.data);
  const want = prefs.city;
  try {
    const res = await fetch('/api/weather' + (want ? '?city=' + encodeURIComponent(want) : ''), { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    if (!Number.isFinite(data.feels) || !Number.isFinite(data.code)) throw new Error('data');
    if (want !== prefs.city || !prefs.on) return current; // người dùng vừa đổi lựa chọn trong lúc chờ
    write(session, CACHE_KEY, { want, at: Date.now(), data });
    return publish(data);
  } catch {
    return want === prefs.city ? publish(null) : current;
  }
}

export function setPrefs(change) {
  Object.assign(prefs, change);
  write(local, PREF_KEY, prefs);
  return refresh();
}

export const ready = refresh();
// Trang mở lâu: cập nhật lại khi dữ liệu đã cũ và người dùng đang xem.
setInterval(() => { if (!document.hidden) refresh(); }, TTL + 5e3);
