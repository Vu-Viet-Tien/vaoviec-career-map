import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';
import { redis } from '../lib/redis.js';
import { AuthError, sessionUserId, loadUser, loadData, rateLimit } from '../lib/accounts.js';

// Góc chia sẻ dưới mỗi nhiệm vụ (đề xuất của Hà Uyên, 07/12).
// GET  /api/comments?thread=MISSION_005                 → { items } (ai cũng xem được)
// GET  /api/comments?all=1 + header x-stats-password     → { items, hidden } (trang /thong-ke)
// POST { action: 'add', thread, kind, text, anonymous }  cần đăng nhập
// POST { action: 'delete' | 'report', thread, id }       cần đăng nhập; xoá chỉ dành cho người viết
// POST { action: 'remove' | 'restore', thread, id }      cần x-stats-password
// Đủ 3 người báo cáo thì bình luận tự ẩn, chờ nhóm xem ở /thong-ke.
const THREADS = Array.from({ length: 12 }, (_, i) => `MISSION_${String(i + 1).padStart(3, '0')}`);
const KINDS = ['nghe', 'case', 'thuc-te'];
const HIDDEN = 'vv:cm-hidden';
const MAX = 300, REPORTS = 3;
const key = thread => `vv:cm:${thread}`;
const digest = s => createHash('sha256').update(String(s)).digest();
const isAdmin = req => { const pw = process.env.STATS_PASSWORD; return !!pw && timingSafeEqual(digest(req.headers['x-stats-password'] ?? ''), digest(pw)); };
const parse = list => (list ?? []).map(raw => { try { return { raw, c: JSON.parse(raw) }; } catch { return null; } }).filter(Boolean);
const find = async (k, id) => parse((await redis([['LRANGE', k, '0', '-1']]))[0]).find(x => x.c.id === id);
// Không trả uid ra ngoài; "mine" để hiện nút Xoá.
const view = (c, uid) => ({ id: c.id, thread: c.thread, kind: c.kind, text: c.text, name: c.name, done: c.done, at: c.at, mine: !!uid && c.uid === uid });

// Đã nộp bài nhiệm vụ này chưa: đọc từ tiến độ đã đồng bộ của tài khoản, không tin dữ liệu trình duyệt gửi kèm.
async function hasSubmitted(uid, thread) {
  const items = (await loadData(uid)).items ?? {}, base = `vaoviec-workspace-mission-${thread.slice(-3)}-v1`;
  const get = k => { try { return JSON.parse(items[k]); } catch { return null; } };
  const s = get(base);
  return !!(s?.submission || s?.history?.length || get(`${base}-portfolio`)?.length);
}

function cleanText(raw) {
  const text = String(raw ?? '').replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  if (text.length < 10) throw new AuthError(400, 'Viết ít nhất 10 ký tự nhé.');
  if (text.length > 600) throw new AuthError(400, 'Tối đa 600 ký tự.');
  if (/https?:\/\/|www\.|\b[\w-]+\.(com|net|vn|org|io|me|ly)\b/i.test(text)) throw new AuthError(400, 'Không chèn link trong bình luận.');
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(text) || /(?:\+?84|0)(?:[ .-]?\d){9}/.test(text)) throw new AuthError(400, 'Không để email hoặc số điện thoại trong bình luận công khai.');
  return text;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const url = new URL(req.url, 'http://x');
    if (req.method === 'GET') {
      if (url.searchParams.get('all')) {
        if (!isAdmin(req)) throw new AuthError(401, 'Sai mật khẩu.');
        const out = await redis([...THREADS.map(t => ['LRANGE', key(t), '0', '-1']), ['LRANGE', HIDDEN, '0', '-1']]);
        const hidden = parse(out.pop());
        return res.status(200).json({ items: out.flatMap(parse).map(x => view(x.c)).sort((a, b) => b.at - a.at), hidden: hidden.map(x => view(x.c)) });
      }
      const thread = url.searchParams.get('thread');
      if (!THREADS.includes(thread)) throw new AuthError(400, 'Nhiệm vụ không hợp lệ.');
      const uid = await sessionUserId(req);
      const [list] = await redis([['LRANGE', key(thread), '0', '99']]);
      return res.status(200).json({ items: parse(list).map(x => view(x.c, uid)) });
    }
    if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); throw new AuthError(405, 'Phương thức không hỗ trợ.'); }
    if (req.headers['x-vaoviec'] !== '1') throw new AuthError(403, 'Yêu cầu không hợp lệ.');
    const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? {});
    if (raw.length > 5000) throw new AuthError(413, 'Quá dài.');
    const body = JSON.parse(raw || '{}') ?? {};
    if (!THREADS.includes(body.thread)) throw new AuthError(400, 'Nhiệm vụ không hợp lệ.');
    const id = String(body.id ?? '');

    if (body.action === 'remove' || body.action === 'restore') {
      if (!isAdmin(req)) throw new AuthError(401, 'Sai mật khẩu.');
      const hit = await find(HIDDEN, id), live = hit ? null : await find(key(body.thread), id);
      if (body.action === 'restore' && hit) await redis([['LREM', HIDDEN, '1', hit.raw], ['LPUSH', key(hit.c.thread), hit.raw], ['DEL', `vv:cmr:${id}`]]);
      if (body.action === 'remove' && (hit || live)) await redis([['LREM', hit ? HIDDEN : key(body.thread), '1', (hit ?? live).raw]]);
      return res.status(200).json({ ok: true });
    }

    const uid = await sessionUserId(req), user = uid && await loadUser(uid);
    if (!user) throw new AuthError(401, 'Đăng nhập để tham gia chia sẻ.');
    if (body.action === 'add') {
      const text = cleanText(body.text);
      await rateLimit(req, 'comment', 6, 600);
      const c = { id: randomBytes(8).toString('hex'), thread: body.thread, uid, kind: KINDS.includes(body.kind) ? body.kind : 'nghe', text, name: body.anonymous ? '' : String(user.name ?? '').slice(0, 60), done: await hasSubmitted(uid, body.thread), at: Date.now() };
      await redis([['LPUSH', key(body.thread), JSON.stringify(c)], ['LTRIM', key(body.thread), '0', String(MAX - 1)]]);
      return res.status(200).json({ item: view(c, uid) });
    }
    const hit = await find(key(body.thread), id);
    if (!hit) throw new AuthError(404, 'Bình luận không còn nữa.');
    if (body.action === 'delete') {
      if (hit.c.uid !== uid) throw new AuthError(403, 'Bạn chỉ xoá được bình luận của mình.');
      await redis([['LREM', key(body.thread), '1', hit.raw]]);
      return res.status(200).json({ ok: true });
    }
    if (body.action === 'report') {
      await rateLimit(req, 'comment-report', 10, 600);
      const [first] = await redis([['SET', `vv:cmr:${id}:${uid}`, '1', 'NX']]);
      const n = first ? (await redis([['INCR', `vv:cmr:${id}`]]))[0] : 0;
      if (n >= REPORTS) await redis([['LREM', key(body.thread), '1', hit.raw], ['LPUSH', HIDDEN, hit.raw]]);
      return res.status(200).json({ ok: true, hidden: n >= REPORTS });
    }
    throw new AuthError(404, 'Không có thao tác này.');
  } catch (error) {
    if (error instanceof AuthError) return res.status(error.status).json({ error: error.message });
    if (error instanceof SyntaxError) return res.status(400).json({ error: 'Dữ liệu không hợp lệ.' });
    console.error('comments', error.message);
    return res.status(500).json({ error: 'Góc chia sẻ đang lỗi. Thử lại sau ít phút.' });
  }
}
