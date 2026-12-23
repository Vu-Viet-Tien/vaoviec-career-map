import { CITIES, nearestCity } from '../dist/weather/cities.js';
import { redis } from '../lib/redis.js';

// Thời tiết hiện tại cho nền Trang chủ và trang phục VaVi. Nguồn: Open-Meteo (CC BY 4.0).
// Gói miễn phí chỉ dành cho mục đích phi thương mại; khi VAOVIEC thu phí cần mua gói hoặc đổi nguồn.
// Vị trí: ?city=<id> do người dùng chọn, nếu không thì đoán cấp thành phố từ header của Vercel.
// Không lưu IP hay toạ độ theo người dùng; kho tạm chỉ giữ thời tiết theo từng khu vực.
const TTL = 1800;
const num = v => (v === undefined || v === '' || !Number.isFinite(Number(v)) ? null : Number(v));

function locate(req) {
  const id = new URL(req.url, 'http://localhost').searchParams.get('city');
  const chosen = CITIES.find(c => c.id === id);
  if (chosen) return { place: chosen, guessed: false };
  const lat = num(req.headers['x-vercel-ip-latitude']), lon = num(req.headers['x-vercel-ip-longitude']);
  if (lat === null || lon === null || Math.abs(lat) > 90 || Math.abs(lon) > 180) return { place: CITIES[0], guessed: false };
  const near = nearestCity(lat, lon);
  if (near) return { place: near, guessed: true };
  let name = '';
  try { name = decodeURIComponent(req.headers['x-vercel-ip-city'] ?? '').slice(0, 60); } catch { /* tên lỗi mã hoá */ }
  // Làm tròn 0,1 độ (khoảng 11 km) trước khi gửi cho bên cung cấp thời tiết.
  return { place: { id: '', name: name || 'Nơi bạn ở', lat: Math.round(lat * 10) / 10, lon: Math.round(lon * 10) / 10 }, guessed: true };
}

async function load({ lat, lon }) {
  const key = `wx2:${lat},${lon}`;
  try {
    const [hit] = await redis([['GET', key]]);
    if (hit) return JSON.parse(hit);
  } catch { /* chưa nối Redis: gọi thẳng nguồn */ }
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    '&current=temperature_2m,apparent_temperature,weather_code,relative_humidity_2m,cloud_cover,wind_speed_10m,is_day&timezone=auto&forecast_days=1';
  // Chỉ số không khí lấy kèm; nguồn này lỗi thì vẫn trả thời tiết bình thường.
  const air = fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi`, { signal: AbortSignal.timeout(4000) })
    .then(r => (r.ok ? r.json() : null)).then(d => d?.current?.us_aqi ?? null).catch(() => null);
  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  const { current: c } = await res.json();
  const out = { temp: c.temperature_2m, feels: c.apparent_temperature, code: c.weather_code, cloud: c.cloud_cover, wind: c.wind_speed_10m, humidity: c.relative_humidity_2m, aqi: await air, day: c.is_day === 1, time: c.time };
  if (![out.temp, out.feels, out.code].every(Number.isFinite)) throw new Error('Open-Meteo trả dữ liệu thiếu');
  try { await redis([['SET', key, JSON.stringify(out), 'EX', TTL]]); } catch { /* bỏ qua */ }
  return out;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Chỉ hỗ trợ GET.' });
  }
  const { place, guessed } = locate(req);
  try {
    const weather = await load(place);
    res.setHeader('Cache-Control', 'private, max-age=600');
    return res.status(200).json({ city: { id: place.id, name: place.name }, guessed, ...weather });
  } catch (error) {
    console.error('weather', error.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'Chưa lấy được thời tiết.' });
  }
}
