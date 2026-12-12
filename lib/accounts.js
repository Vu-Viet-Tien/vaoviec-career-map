// Tài khoản VAOVIEC. (feedback 19/11): email + mật khẩu hoặc Google; phiên đăng nhập bằng cookie HttpOnly.
// Lưu trong Upstash Redis:
//   vv:user:<id>          JSON hồ sơ (không chứa mật khẩu gốc, chỉ băm scrypt)
//   vv:email:<email>      -> id      vv:google:<sub> -> id
//   vv:sess:<token>       -> id (hết hạn 30 ngày)
//   vv:data:<id>          JSON tiến độ nhiệm vụ đồng bộ giữa các máy
import { randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { redis } from './redis.js';

const scryptAsync = promisify(scrypt);
export const SESSION_DAYS = 30;
const COOKIE = 'vv_session';

export class AuthError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export const normEmail = e => String(e ?? '').trim().toLowerCase();
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const clean = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export function publicUser(u) {
  return u && { id: u.id, email: u.email, name: u.name, school: u.school ?? '', providers: u.providers ?? [], picture: u.picture ?? '', createdAt: u.createdAt, shareId: u.shareId ?? '', proofs: { ...(u.proofs ?? {}) } };
}

async function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  const key = await scryptAsync(password, salt, 64);
  return { salt, hash: key.toString('hex') };
}
async function checkPassword(password, user) {
  if (!user?.passHash) return false;
  const { hash } = await hashPassword(password, user.passSalt);
  const a = Buffer.from(hash, 'hex'), b = Buffer.from(user.passHash, 'hex');
  return a.length === b.length && timingSafeEqual(a, b);
}

const getJSON = async key => { const [v] = await redis([['GET', key]]); try { return v ? JSON.parse(v) : null; } catch { return null; } };
const saveUser = u => redis([['SET', `vv:user:${u.id}`, JSON.stringify(u)]]);
export const loadUser = id => getJSON(`vv:user:${id}`);

// Giới hạn số lần thử theo IP để chặn dò mật khẩu.
export async function rateLimit(req, bucket, max, seconds) {
  const ip = String(req.headers['x-forwarded-for'] ?? req.socket?.remoteAddress ?? '').split(',')[0].trim() || 'unknown';
  const key = `vv:rl:${bucket}:${createHash('sha256').update(ip).digest('hex').slice(0, 24)}`;
  const [n] = await redis([['INCR', key], ['EXPIRE', key, String(seconds)]]);
  if (n > max) throw new AuthError(429, 'Bạn thử quá nhiều lần. Đợi vài phút rồi thử lại.');
}

// Điều khoản bản 1.1 (12/12/2026). Tạo tài khoản mới (email hoặc Google lần đầu) phải tích đồng ý.
export const TERMS_VERSION = '1.1';
const TERMS_MSG = 'Tích ô đồng ý với Điều khoản sử dụng và Chính sách bảo mật để tạo tài khoản.';

export async function register({ email, password, name, school, terms }) {
  email = normEmail(email);
  if (terms !== true) throw new AuthError(400, TERMS_MSG);
  name = clean(name, 60);
  if (!EMAIL_RE.test(email) || email.length > 254) throw new AuthError(400, 'Email chưa đúng định dạng.');
  if (typeof password !== 'string' || password.length < 8) throw new AuthError(400, 'Mật khẩu cần ít nhất 8 ký tự.');
  if (password.length > 200) throw new AuthError(400, 'Mật khẩu quá dài.');
  if (!name) throw new AuthError(400, 'Nhập họ và tên.');
  const id = randomBytes(12).toString('hex');
  // Giữ chỗ email trước (NX) để hai lượt đăng ký cùng lúc không tạo trùng.
  const [claimed] = await redis([['SET', `vv:email:${email}`, id, 'NX']]);
  if (claimed !== 'OK') throw new AuthError(409, 'Email này đã có tài khoản. Bấm "Đăng nhập" để vào.');
  const { salt, hash } = await hashPassword(password);
  const user = { id, email, name, school: clean(school, 80), providers: ['password'], passSalt: salt, passHash: hash, termsVersion: TERMS_VERSION, termsAt: Date.now(), createdAt: Date.now() };
  await saveUser(user);
  return user;
}

export async function login({ email, password }) {
  const id = (await redis([['GET', `vv:email:${normEmail(email)}`]]))[0];
  const user = id && await loadUser(id);
  if (!user || !(await checkPassword(String(password ?? ''), user))) {
    if (user && !user.passHash) throw new AuthError(401, 'Email này đăng nhập bằng Google. Bấm "Tiếp tục với Google".');
    throw new AuthError(401, 'Email hoặc mật khẩu chưa đúng.');
  }
  return user;
}

// Google Identity Services gửi ID token; kiểm tra với Google rồi tìm hoặc tạo tài khoản theo sub/email.
export async function googleLogin(credential, terms = false) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) throw new AuthError(503, 'Chưa cấu hình đăng nhập Google.');
  if (typeof credential !== 'string' || credential.length > 4000) throw new AuthError(400, 'Thiếu thông tin Google.');
  const res = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credential));
  const info = await res.json().catch(() => ({}));
  const okIss = info.iss === 'accounts.google.com' || info.iss === 'https://accounts.google.com';
  if (!res.ok || info.aud !== clientId || !okIss || Number(info.exp) * 1000 < Date.now()) throw new AuthError(401, 'Đăng nhập Google không hợp lệ. Thử lại.');
  if (info.email_verified !== 'true' && info.email_verified !== true) throw new AuthError(401, 'Email Google chưa được xác minh.');
  const email = normEmail(info.email);
  const [bySub, byEmail] = await redis([['GET', `vv:google:${info.sub}`], ['GET', `vv:email:${email}`]]);
  let user = (bySub && await loadUser(bySub)) || (byEmail && await loadUser(byEmail));
  if (user) {
    // Email đã đăng ký bằng mật khẩu: Google đã xác minh email nên gộp vào cùng tài khoản.
    // Lần gộp đầu tiên bỏ mật khẩu cũ: đăng ký bằng mật khẩu chưa xác minh email, nên người khác có thể
    // đã đăng ký trước bằng email này. Chủ email vẫn vào bằng Google.
    if (!user.providers?.includes('google')) {
      delete user.passHash; delete user.passSalt;
      user.providers = ['google'];
    }
    user.googleSub = info.sub;
    if (info.picture) user.picture = info.picture;
    await saveUser(user);
  } else {
    // Google lần đầu = tạo tài khoản: trả mã 'terms' để giao diện hỏi đồng ý rồi gửi lại cùng credential.
    if (terms !== true) throw Object.assign(new AuthError(428, TERMS_MSG), { code: 'terms' });
    const id = randomBytes(12).toString('hex');
    const [claimed] = await redis([['SET', `vv:email:${email}`, id, 'NX']]);
    if (claimed !== 'OK') return googleLogin(credential, terms); // vừa có người tạo cùng email: thử lại để gộp
    user = { id, email, name: clean(info.name || email.split('@')[0], 60), school: '', providers: ['google'], googleSub: info.sub, picture: info.picture ?? '', termsVersion: TERMS_VERSION, termsAt: Date.now(), createdAt: Date.now() };
    await saveUser(user);
  }
  await redis([['SET', `vv:google:${info.sub}`, user.id]]);
  return user;
}

export async function updateProfile(id, { name, school }) {
  const user = await loadUser(id);
  if (!user) throw new AuthError(401, 'Phiên đăng nhập đã hết hạn.');
  name = clean(name, 60);
  if (!name) throw new AuthError(400, 'Nhập họ và tên.');
  user.name = name;
  user.school = clean(school, 80);
  await saveUser(user);
  return user;
}

// ---- Quên mật khẩu: gửi link đặt lại qua email (Resend), link dùng 1 lần, hết hạn sau 30 phút ----
//   vv:reset:<sha256(token)> -> id
const RESET_MIN = 30;
async function sendMail(to, subject, html, text) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // Chạy local: in link ra console để thử. Trên Vercel mà chưa cấu hình thì báo rõ.
    if (!process.env.VERCEL) { console.log(`[mail tới ${to}] ${subject}\n${text}`); return; }
    throw new AuthError(503, 'Chức năng gửi email chưa được cấu hình. Liên hệ nhóm VAOVIEC để được hỗ trợ.');
  }
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.MAIL_FROM || 'VAOVIEC <onboarding@resend.dev>', to: [to], subject, html, text })
  });
  if (!r.ok) { console.error('mail', r.status, (await r.text()).slice(0, 200)); throw new AuthError(502, 'Chưa gửi được email. Thử lại sau ít phút.'); }
}

// Luôn trả lời giống nhau dù email có tài khoản hay không, để không lộ ai đã đăng ký.
export async function requestReset(email, origin) {
  email = normEmail(email);
  if (!EMAIL_RE.test(email)) throw new AuthError(400, 'Email chưa đúng định dạng.');
  const id = (await redis([['GET', `vv:email:${email}`]]))[0];
  const user = id && await loadUser(id);
  if (!user) return;
  const token = randomBytes(32).toString('base64url');
  await redis([['SET', `vv:reset:${hashToken(token)}`, user.id, 'EX', String(RESET_MIN * 60)]]);
  const link = `${origin}/?reset=${token}`;
  const hi = `Chào ${user.name || 'bạn'},`;
  await sendMail(email, 'Đặt lại mật khẩu VAOVIEC.',
    `<p>${hi.replace(/[<>&]/g, '')}</p><p>Bạn (hoặc ai đó) vừa yêu cầu đặt lại mật khẩu tài khoản VAOVIEC. Bấm vào link dưới đây để đặt mật khẩu mới. Link dùng được 1 lần trong ${RESET_MIN} phút.</p><p><a href="${link}">Đặt lại mật khẩu</a></p><p>Nếu bạn không yêu cầu, cứ bỏ qua email này; mật khẩu cũ vẫn giữ nguyên.</p>`,
    `${hi}\n\nBấm vào link sau để đặt mật khẩu mới (dùng 1 lần, trong ${RESET_MIN} phút):\n${link}\n\nNếu bạn không yêu cầu, cứ bỏ qua email này.`);
}

export async function resetPassword({ token, password }) {
  if (typeof token !== 'string' || token.length < 20 || token.length > 100) throw new AuthError(400, 'Link đặt lại mật khẩu không hợp lệ.');
  if (typeof password !== 'string' || password.length < 8) throw new AuthError(400, 'Mật khẩu cần ít nhất 8 ký tự.');
  if (password.length > 200) throw new AuthError(400, 'Mật khẩu quá dài.');
  const key = `vv:reset:${hashToken(token)}`;
  const [id] = await redis([['GET', key], ['DEL', key]]);
  const user = id && await loadUser(id);
  if (!user) throw new AuthError(400, 'Link đặt lại mật khẩu đã hết hạn hoặc đã dùng. Gửi lại yêu cầu mới nhé.');
  const { salt, hash } = await hashPassword(password);
  user.passSalt = salt; user.passHash = hash;
  if (!(user.providers ?? []).includes('password')) user.providers = [...(user.providers ?? []), 'password'];
  await saveUser(user);
  return user;
}

// ---- Phiên đăng nhập (cookie HttpOnly, máy chủ giữ token) ----
const hashToken = t => createHash('sha256').update(t).digest('hex');
export async function createSession(res, userId) {
  const token = randomBytes(32).toString('base64url');
  await redis([['SET', `vv:sess:${hashToken(token)}`, userId, 'EX', String(SESSION_DAYS * 86400)]]);
  setCookie(res, token, SESSION_DAYS * 86400);
}
export async function endSession(req, res) {
  const token = readCookie(req);
  if (token) await redis([['DEL', `vv:sess:${hashToken(token)}`]]);
  setCookie(res, '', 0);
}
export async function sessionUserId(req) {
  const token = readCookie(req);
  if (!token || token.length > 100) return null;
  return (await redis([['GET', `vv:sess:${hashToken(token)}`]]))[0] ?? null;
}
function readCookie(req) {
  const m = String(req.headers.cookie ?? '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : '';
}
function setCookie(res, value, maxAge) {
  const secure = process.env.VERCEL ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`);
}

// ---- Dữ liệu tiến độ đồng bộ ----
const MAX_DATA = 950000; // ~0,95 MB mỗi tài khoản (Upstash: tối đa 1 MB mỗi yêu cầu)
export async function loadData(id) { return (await getJSON(`vv:data:${id}`)) ?? { items: {}, updatedAt: 0 }; }
export async function saveData(id, items) {
  if (!items || typeof items !== 'object' || Array.isArray(items)) throw new AuthError(400, 'Dữ liệu không hợp lệ.');
  const clean = {};
  for (const [k, v] of Object.entries(items)) {
    if (!/^vaoviec-(workspace|user)-[a-z0-9-]{1,80}$/.test(k)) continue;
    if (v !== null && typeof v !== 'string') continue;
    clean[k] = v;
  }
  const body = JSON.stringify({ items: clean, updatedAt: Date.now() });
  if (body.length > MAX_DATA) throw new AuthError(413, 'Dữ liệu tiến độ quá lớn.');
  await redis([['SET', `vv:data:${id}`, body]]);
  return JSON.parse(body);
}

// ---- CV (PDF) lưu lên tài khoản: tối đa 680 KB để vừa giới hạn 1 MB mỗi yêu cầu của Upstash ----
const CV_MAX = 680 * 1024;
export async function saveCv(id, { name, data }) {
  if (typeof data !== 'string' || !/^[A-Za-z0-9+/=]+$/.test(data)) throw new AuthError(400, 'File CV không hợp lệ.');
  const bytes = Buffer.from(data, 'base64');
  if (bytes.length > CV_MAX) throw new AuthError(413, 'CV lớn hơn 680 KB nên chỉ lưu được trên máy.');
  if (bytes.subarray(0, 5).toString('latin1') !== '%PDF-') throw new AuthError(400, 'CV cần là file PDF.');
  const rec = { name: clean(name, 120) || 'CV.pdf', data, at: Date.now() };
  await redis([['SET', `vv:cv:${id}`, JSON.stringify(rec)]]);
  return { name: rec.name, size: bytes.length, at: rec.at };
}
export const loadCv = id => getJSON(`vv:cv:${id}`);
export const deleteCv = id => redis([['DEL', `vv:cv:${id}`]]);

// ---- Hồ sơ công khai: ảnh chụp hồ sơ do người dùng chủ động chia sẻ (không gồm email, CV) ----
const str = (v, max) => clean(v, max);
// Thời hạn chia sẻ do người dùng chọn. Redis tự xoá khi hết hạn.
const SHARE_DAYS = [0, 7, 30, 90];
const daysOf = v => SHARE_DAYS.includes(Number(v)) ? Number(v) : 0;
const setFor = (key, value, days) => ['SET', key, JSON.stringify(value), ...(days ? ['EX', String(days * 86400)] : [])];
const SEEK = ['Đang tìm thực tập', 'Đang tìm việc', 'Sẵn sàng trao đổi', 'Hiện không tìm cơ hội'];
const url = v => { try { const u = new URL(String(v)); return /^https?:$/.test(u.protocol) ? u.href.slice(0, 300) : ''; } catch { return ''; } };
const img = (v, max) => (typeof v === 'string' && /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(v) && v.length <= max ? v : '');
function cleanSnapshot(s = {}) {
  const projects = (Array.isArray(s.projects) ? s.projects : []).slice(0, 20).map(p => ({
    title: str(p.title, 80), company: str(p.company, 80), caseName: str(p.caseName, 120), field: str(p.field, 40),
    pass: Math.max(0, Math.min(10, Number(p.pass) || 0)), total: Math.max(0, Math.min(10, Number(p.total) || 0)),
    summary: str(p.summary, 500), versions: Math.max(0, Math.min(99, Number(p.versions) || 0)), at: Number(p.at) || 0,
    minutes: Math.max(0, Math.min(999, Number(p.minutes) || 0)), featured: !!p.featured,
    // Chi tiết bài nộp + nhận xét AI: chỉ giữ cho bài nổi bật (người dùng chủ động chọn), cắt độ dài từng phần.
    ...(p.featured && p.detail && typeof p.detail === 'object' ? { detail: {
      summary: str(p.detail.summary, 600),
      criteria: (Array.isArray(p.detail.criteria) ? p.detail.criteria : []).slice(0, 6).map(c => ({ title: str(c?.title, 120), ok: !!c?.ok, comment: str(c?.comment, 400) })),
      sections: (Array.isArray(p.detail.sections) ? p.detail.sections : []).slice(0, 6).filter(x => Array.isArray(x)).map(([n, t]) => [str(n, 80), str(t, 2500)])
    } } : {})
  }));
  // Kỹ năng đã thể hiện qua mô phỏng (tổng hợp từ tiêu chí đạt "Đạt"), không phải chứng chỉ.
  const shown = (Array.isArray(s.shown) ? s.shown : []).slice(0, 30).map(x => ({ skill: str(x?.skill, 60), missions: (Array.isArray(x?.missions) ? x.missions : []).slice(0, 12).map(m => str(m, 80)) })).filter(x => x.skill);
  return {
    name: str(s.name, 60), avatar: img(s.avatar, 120000), cover: img(s.cover, 260000), bio: str(s.bio, 600),
    university: str(s.university, 80), major: str(s.major, 80), cohort: str(s.cohort, 40),
    skills: (Array.isArray(s.skills) ? s.skills : []).slice(0, 20).map(x => str(x, 40)).filter(Boolean),
    links: { linkedin: url(s.links?.linkedin), github: url(s.links?.github), portfolio: url(s.links?.portfolio) },
    stats: { submitted: Number(s.stats?.submitted) || 0, fields: Number(s.stats?.fields) || 0, versions: Number(s.stats?.versions) || 0 },
    projects, shown, updatedAt: Date.now(),
    seek: SEEK.includes(s.seek?.status) ? { status: s.seek.status, roles: str(s.seek.roles, 160) } : null,
    expiresAt: daysOf(s.days) ? Date.now() + daysOf(s.days) * 864e5 : 0
  };
}
export async function publishShare(id, snapshot) {
  const user = await loadUser(id);
  if (!user) throw new AuthError(401, 'Phiên đăng nhập đã hết hạn.');
  const snap = cleanSnapshot(snapshot);
  if (!snap.name) snap.name = user.name;
  user.shareId ??= randomBytes(9).toString('base64url');
  await redis([setFor(`vv:share:${user.shareId}`, snap, daysOf(snapshot?.days))]);
  await saveUser(user);
  return { shareId: user.shareId, updatedAt: snap.updatedAt, expiresAt: snap.expiresAt };
}
export async function stopShare(id) {
  const user = await loadUser(id);
  if (user?.shareId) { await redis([['DEL', `vv:share:${user.shareId}`]]); delete user.shareId; await saveUser(user); }
}
export async function loadShare(shareId) {
  if (!/^[A-Za-z0-9_-]{6,20}$/.test(String(shareId ?? ''))) return null;
  return getJSON(`vv:share:${shareId}`);
}

// ---- Link minh chứng (đề xuất 4a): MỘT bài làm, gọn để nhà tuyển dụng đọc trong 1 phút ----
// Mỗi người dùng có tối đa 1 link cho mỗi mô phỏng (khoá = storageKey của mô phỏng). Tạo lại thì ghi đè nội dung, giữ nguyên link.
const MISSION_KEY = /^vaoviec-workspace-mission-\d{3}-v\d+$/;
function cleanProof(p = {}) {
  return {
    title: str(p.title, 80), company: str(p.company, 80), caseName: str(p.caseName, 120), field: str(p.field, 40),
    brief: str(p.brief, 400), deliverable: str(p.deliverable, 400),
    mode: ['guided', 'self'].includes(p.mode) ? p.mode : '',
    minutes: Math.max(0, Math.min(999, Number(p.minutes) || 0)), at: Number(p.at) || 0,
    version: Math.max(1, Math.min(99, Number(p.version) || 1)), revised: !!p.revised,
    pass: Math.max(0, Math.min(10, Number(p.pass) || 0)), total: Math.max(0, Math.min(10, Number(p.total) || 0)),
    effort: str(p.effort, 40), summary: str(p.summary, 600),
    criteria: (Array.isArray(p.criteria) ? p.criteria : []).slice(0, 6).map(c => ({ title: str(c?.title, 120), ok: !!c?.ok, comment: str(c?.comment, 400) })),
    sections: (Array.isArray(p.sections) ? p.sections : []).slice(0, 6).filter(x => Array.isArray(x)).map(([n, t]) => [str(n, 80), str(t, 2500)]),
    // Quá trình cải thiện: điểm từng bản. skills: kỹ năng gắn với đúng tiêu chí đã đạt. ask: điều muốn nhờ người xem góp ý.
    history: (Array.isArray(p.history) ? p.history : []).slice(-8).map(h => ({ version: Math.max(1, Math.min(99, Number(h?.version) || 1)), pass: Math.max(0, Math.min(10, Number(h?.pass) || 0)), total: Math.max(0, Math.min(10, Number(h?.total) || 0)), at: Number(h?.at) || 0 })),
    skills: (Array.isArray(p.skills) ? p.skills : []).slice(0, 6).filter(x => Array.isArray(x)).map(([k, c]) => [str(k, 80), str(c, 120)]),
    ask: str(p.ask, 300), expiresAt: daysOf(p.days) ? Date.now() + daysOf(p.days) * 864e5 : 0,
    updatedAt: Date.now()
  };
}
export async function publishProof(id, key, snapshot) {
  if (!MISSION_KEY.test(String(key ?? ''))) throw new AuthError(400, 'Mô phỏng không hợp lệ.');
  const user = await loadUser(id);
  if (!user) throw new AuthError(401, 'Phiên đăng nhập đã hết hạn.');
  const snap = cleanProof(snapshot);
  if (!snap.total || snap.pass < 2) throw new AuthError(400, 'Cần đạt ít nhất 2 tiêu chí để tạo link minh chứng.');
  if (snap.effort === 'Làm cho có') throw new AuthError(400, 'Bài được đánh giá "Làm cho có" nên chưa tạo được link minh chứng.');
  snap.name = user.name ?? '';
  user.proofs ??= {};
  const proofId = user.proofs[key] ??= randomBytes(9).toString('base64url');
  await redis([setFor(`vv:proof:${proofId}`, snap, daysOf(snapshot?.days))]);
  await saveUser(user);
  return { proofId, updatedAt: snap.updatedAt, expiresAt: snap.expiresAt };
}
export async function stopProof(id, key) {
  const user = await loadUser(id);
  const proofId = user?.proofs?.[key];
  if (!proofId) return;
  await redis([['DEL', `vv:proof:${proofId}`], ['DEL', `vv:proofnote:${proofId}`]]);
  delete user.proofs[key];
  await saveUser(user);
}
export async function loadProof(proofId) {
  if (!/^[A-Za-z0-9_-]{6,20}$/.test(String(proofId ?? ''))) return null;
  return getJSON(`vv:proof:${proofId}`);
}
// ---- Góp ý từ người làm nghề (sheet "tính năng", mục 19) ----
// Chủ bài tự gửi link cho người mình muốn nhờ. Người có link gửi được góp ý, chỉ chủ bài đọc được. Tối đa 30 góp ý mỗi link.
export async function addProofNote(body) {
  const proofId = String(body?.id ?? ''), snap = await loadProof(proofId);
  if (!snap) throw new AuthError(404, 'Link minh chứng không tồn tại hoặc đã bị tắt.');
  if (!snap.ask) throw new AuthError(403, 'Bài này hiện không nhận góp ý.');
  const note = { id: randomBytes(6).toString('base64url'), name: str(body.name, 60), job: str(body.job, 80), part: str(body.part, 120), text: str(body.text, 1500), at: Date.now() };
  if (!note.name || note.text.length < 10) throw new AuthError(400, 'Ghi tên của bạn và góp ý ít nhất 10 ký tự.');
  const key = `vv:proofnote:${proofId}`, [count] = await redis([['LPUSH', key, JSON.stringify(note)], ['LTRIM', key, '0', '29']]);
  return { ok: true, count: Math.min(count, 30) };
}
export async function proofNotes(id, key) {
  const proofId = (await loadUser(id))?.proofs?.[key];
  if (!proofId) return { items: [] };
  const [list] = await redis([['LRANGE', `vv:proofnote:${proofId}`, '0', '29']]);
  return { items: (list ?? []).map(x => JSON.parse(x)) };
}
export const proofIds = user => ({ ...(user?.proofs ?? {}) });
