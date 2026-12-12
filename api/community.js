import { randomBytes } from 'node:crypto';
import { redis } from '../lib/redis.js';
import { AuthError, sessionUserId, loadUser, loadData, rateLimit } from '../lib/accounts.js';

// Cộng đồng VAOVIEC. (Phase 1, 12/12/2026). Một function cho bài đăng, bình luận, thích, lưu, báo cáo và kiểm duyệt.
// GET  ?feed=1&kind=&tag=&mission=&page=0   feed công khai (bài "live")
// GET  ?id=<post>                            một bài + bình luận
// GET  ?mine=1 | ?saved=1                    cần đăng nhập
// GET  ?refs=<MISSION_xxx>                   bài tham khảo ẩn danh (≥3/4 tiêu chí), chỉ cho người đã nộp nhiệm vụ đó (Phase 2)
// GET  ?queue=1                              admin: bài chờ duyệt và bài bị ẩn
// GET  ?inbox=1                              admin: góp ý sản phẩm và yêu cầu mentor (Phase 7)
// POST { action: 'feedback' | 'mentor', ... } góp ý (không cần đăng nhập) và yêu cầu kết nối mentor (cần đăng nhập)
// POST { action, ... }                       post | comment | like | save | report | delete | uncomment | feature
//                                            admin: pin | approve | reject
// Admin xác định ở server bằng ADMIN_EMAILS (email phân tách bởi dấu phẩy), không tin dữ liệu phía trình duyệt.
// Không trả uid ra ngoài; client chỉ nhận cờ "mine".
const KINDS = ['bai-lam', 'hoi-dap', 'ung-tuyen', 'hanh-trinh', 'tai-nguyen'];
const INDUSTRIES = ['HR', 'MKT', 'FIN', 'OPS', 'SC', 'DATA'];
const MISSIONS = Array.from({ length: 12 }, (_, i) => `MISSION_${String(i + 1).padStart(3, '0')}`);
const LIVE = 'vv:posts', QUEUE = 'vv:posts:queue', MAX = 500, PAGE = 20, REPORTS = 3;
const pkey = id => `vv:post:${id}`;

const isAdminUser = user => {
  const list = String(process.env.ADMIN_EMAILS ?? '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  return !!user?.email && list.includes(String(user.email).toLowerCase());
};
// Che email và số điện thoại trong nội dung công khai.
const mask = s => String(s).replace(/[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}/gi, '[đã ẩn email]').replace(/(?:\+?84|0)(?:[ .-]?\d){8,10}\b/g, '[đã ẩn số điện thoại]');
const clean = (raw, min, max, label) => {
  const t = mask(String(raw ?? '').replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim());
  if (t.length < min) throw new AuthError(400, `${label} cần ít nhất ${min} ký tự.`);
  if (t.length > max) throw new AuthError(400, `${label} tối đa ${max} ký tự.`);
  return t;
};
const getMany = async ids => ids.length ? (await redis(ids.map(id => ['GET', pkey(id)]))).map(v => { try { return v ? JSON.parse(v) : null; } catch { return null; } }) : [];
const save = p => redis([['SET', pkey(p.id), JSON.stringify(p)]]);
const view = (p, uid, extra = {}) => ({
  id: p.id, kind: p.kind, title: p.title, body: p.body, tags: p.tags, role: p.role ?? '', mission: p.mission ?? '', score: p.score ?? null, verified: !!p.verified,
  name: p.anonymous ? '' : p.name, anonymous: !!p.anonymous, status: p.status, pinned: !!p.pinned, likes: p.likes ?? 0, comments: p.comments ?? 0,
  at: p.at, mine: !!uid && p.uid === uid, featured: !!p.featured, reference: !!p.reference, url: p.url ?? '', ...extra
});

// Đã nộp bài nhiệm vụ này chưa: đọc tiến độ đã đồng bộ của tài khoản (giống api/comments.js).
async function hasSubmitted(uid, mission) {
  const items = (await loadData(uid)).items ?? {}, base = `vaoviec-workspace-mission-${mission.slice(-3)}-v1`;
  const get = k => { try { return JSON.parse(items[k]); } catch { return null; } };
  const s = get(base);
  return !!(s?.submission || s?.history?.length || get(`${base}-portfolio`)?.length);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const url = new URL(req.url, 'http://x'), q = url.searchParams;
    const uid = await sessionUserId(req), user = uid ? await loadUser(uid) : null, admin = isAdminUser(user);

    if (req.method === 'GET') {
      if (q.get('id')) {
        const [p] = await getMany([q.get('id')]);
        if (!p || (p.status !== 'live' && !admin && p.uid !== uid)) throw new AuthError(404, 'Bài viết không còn nữa.');
        const [list, liked, saved] = await redis([['LRANGE', `vv:pc:${p.id}`, '0', '199'], ['GET', `vv:pl:${p.id}:${uid}`], ['LRANGE', `vv:saved:${uid}`, '0', '199']]);
        const comments = (list ?? []).map(r => { try { return JSON.parse(r); } catch { return null; } }).filter(Boolean)
          .map(c => ({ id: c.id, parent: c.parent ?? '', text: c.text, name: c.anonymous ? '' : c.name, at: c.at, mine: !!uid && c.uid === uid })).reverse();
        return res.status(200).json({ item: view(p, uid, { liked: !!uid && !!liked, saved: !!uid && (saved ?? []).includes(p.id) }), comments, admin, signedIn: !!uid });
      }
      if (q.get('inbox')) {
        if (!admin) throw new AuthError(403, 'Chỉ quản trị viên xem được hộp thư.');
        const [fb, mt] = await redis([['LRANGE', 'vv:feedback', '0', '199'], ['LRANGE', 'vv:mentor', '0', '199']]);
        const parse = xs => (xs ?? []).map(r => { try { const { uid: _u, ...x } = JSON.parse(r); return x; } catch { return null; } }).filter(Boolean);
        return res.status(200).json({ feedback: parse(fb), mentor: parse(mt) });
      }
      if (q.get('queue')) {
        if (!admin) throw new AuthError(403, 'Chỉ quản trị viên xem được hàng chờ.');
        const [ids] = await redis([['LRANGE', QUEUE, '0', '199']]);
        return res.status(200).json({ items: (await getMany(ids ?? [])).filter(Boolean).map(p => view(p, uid)) });
      }
      if (q.get('refs')) {
        const m = q.get('refs');
        if (!MISSIONS.includes(m)) throw new AuthError(400, 'Nhiệm vụ không hợp lệ.');
        if (!uid) throw new AuthError(401, 'Đăng nhập để xem bài tham khảo.');
        if (!(await hasSubmitted(uid, m))) throw new AuthError(403, 'Nộp bài nhiệm vụ này (và đồng bộ tài khoản) để mở bài tham khảo.');
        const [ids] = await redis([['LRANGE', LIVE, '0', String(MAX - 1)]]);
        const refs = (await getMany(ids ?? [])).filter(p => p && p.status === 'live' && p.reference && p.mission === m && p.verified && (p.score?.pass ?? 0) >= 3 && p.uid !== uid)
          .sort((a, b) => (b.score.pass - a.score.pass) || (b.likes ?? 0) - (a.likes ?? 0) || b.at - a.at).slice(0, 10);
        // Bài tham khảo luôn ẩn tên người viết.
        return res.status(200).json({ items: refs.map(p => ({ ...view(p, uid), name: '', anonymous: true })) });
      }
      if (q.get('saved') || q.get('mine')) {
        if (!uid) throw new AuthError(401, 'Đăng nhập để xem mục này.');
        const [ids] = q.get('saved') ? await redis([['LRANGE', `vv:saved:${uid}`, '0', '199']]) : await redis([['LRANGE', `vv:user:${uid}:posts`, '0', '199']]);
        const posts = (await getMany(ids ?? [])).filter(p => p && (p.status === 'live' || p.uid === uid));
        return res.status(200).json({ items: posts.map(p => view(p, uid)), admin, signedIn: true });
      }
      const [ids] = await redis([['LRANGE', LIVE, '0', String(MAX - 1)]]);
      const kind = q.get('kind'), tag = q.get('tag'), mission = q.get('mission'), page = Math.max(0, Number(q.get('page')) || 0);
      const all = (await getMany(ids ?? [])).filter(p => p && p.status === 'live'
        && (!kind || p.kind === kind) && (!tag || p.tags?.includes(tag)) && (!mission || p.mission === mission));
      all.sort((a, b) => (b.pinned - a.pinned) || b.at - a.at);
      const slice = all.slice(page * PAGE, page * PAGE + PAGE);
      const liked = uid && slice.length ? await redis(slice.map(p => ['GET', `vv:pl:${p.id}:${uid}`])) : [];
      return res.status(200).json({ items: slice.map((p, i) => view(p, uid, { liked: !!liked[i] })), more: all.length > (page + 1) * PAGE, total: all.length, admin, signedIn: !!uid });
    }

    if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); throw new AuthError(405, 'Phương thức không hỗ trợ.'); }
    if (req.headers['x-vaoviec'] !== '1') throw new AuthError(403, 'Yêu cầu không hợp lệ.');
    const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? {});
    if (raw.length > 12000) throw new AuthError(413, 'Nội dung quá dài.');
    const body = JSON.parse(raw || '{}') ?? {};
    // Góp ý sản phẩm: không cần đăng nhập, che email/SĐT, giới hạn theo IP.
    if (body.action === 'feedback') {
      await rateLimit(req, 'feedback', 5, 3600);
      const CATS = ['loi', 'de-xuat', 'noi-dung', 'khac'];
      const item = { id: randomBytes(6).toString('hex'), cat: CATS.includes(body.cat) ? body.cat : 'khac', text: clean(body.text, 10, 1000, 'Góp ý'), page: String(body.page ?? '').replace(/[^\w#/?=&.-]/g, '').slice(0, 120), signedIn: !!user, at: Date.now() };
      await redis([['LPUSH', 'vv:feedback', JSON.stringify(item)], ['LTRIM', 'vv:feedback', '0', '499']]);
      return res.status(200).json({ ok: true });
    }
    if (!user) throw new AuthError(401, body.action === 'mentor' ? 'Đăng nhập để gửi yêu cầu, mentor sẽ liên hệ qua email tài khoản.' : 'Đăng nhập để tham gia cộng đồng.');
    // Yêu cầu kết nối mentor: lưu email tài khoản ở server để đội VAOVIEC. liên hệ; không hiện công khai.
    if (body.action === 'mentor') {
      await rateLimit(req, 'mentor', 3, 86400);
      const FORMATS = ['tro-chuyen', 'gop-y-cv', 'gop-y-bai'];
      const item = { id: randomBytes(6).toString('hex'), uid, name: String(user.name ?? '').slice(0, 60), email: String(user.email ?? '').slice(0, 120), field: INDUSTRIES.includes(body.field) ? body.field : '', role: String(body.role ?? '').replace(/[^a-z0-9-]/g, '').slice(0, 80),
        format: FORMATS.includes(body.format) ? body.format : 'tro-chuyen', goal: clean(body.goal, 20, 800, 'Điều bạn muốn hỏi'), at: Date.now(), status: 'moi' };
      await redis([['LPUSH', 'vv:mentor', JSON.stringify(item)], ['LTRIM', 'vv:mentor', '0', '499']]);
      return res.status(200).json({ ok: true });
    }
    const name = String(user.name ?? '').slice(0, 60) || 'Thành viên VAOVIEC.';

    if (body.action === 'post') {
      await rateLimit(req, 'post', 5, 3600);
      const kind = KINDS.includes(body.kind) ? body.kind : 'hoi-dap';
      const title = clean(body.title, 6, 120, 'Tiêu đề'), text = clean(body.body, 20, 4000, 'Nội dung');
      const tags = (Array.isArray(body.tags) ? body.tags : []).filter(t => INDUSTRIES.includes(t)).slice(0, 2);
      const role = String(body.role ?? '').replace(/[^a-z0-9-]/g, '').slice(0, 80);
      const mission = MISSIONS.includes(body.mission) ? body.mission : '';
      const verified = mission ? await hasSubmitted(uid, mission) : false;
      if (kind === 'bai-lam' && mission && !verified) throw new AuthError(400, 'Bạn cần nộp bài mô phỏng này (và đã đồng bộ với tài khoản) trước khi chia sẻ.');
      const sc = body.score && verified ? { pass: Math.max(0, Math.min(4, Number(body.score.pass) || 0)), total: 4, criteria: (Array.isArray(body.score.criteria) ? body.score.criteria : []).slice(0, 4).map(c => ({ title: String(c?.title ?? '').slice(0, 80), ok: !!c?.ok })) } : null;
      // Tài nguyên (link) cần https và luôn qua hàng chờ duyệt; bài ẩn danh cũng qua hàng chờ để tránh lạm dụng.
      let url = '';
      if (kind === 'tai-nguyen') {
        try { const u = new URL(String(body.url ?? '').trim()); if (u.protocol !== 'https:' || u.username || u.password) throw 0; url = u.href.slice(0, 500); }
        catch { throw new AuthError(400, 'Link tài nguyên cần bắt đầu bằng https://'); }
      }
      // Cho phép dùng làm bài tham khảo: chỉ bài làm đã nộp và đạt từ 3/4 tiêu chí.
      const reference = !!body.reference && kind === 'bai-lam' && verified && (sc?.pass ?? 0) >= 3;
      const anonymous = !!body.anonymous, status = anonymous || kind === 'tai-nguyen' ? 'pending' : 'live';
      const p = { id: randomBytes(8).toString('hex'), uid, name, anonymous, kind, title, body: text, tags, role, mission, verified, score: sc, reference, url, status, pinned: false, likes: 0, comments: 0, at: Date.now() };
      await redis([['SET', pkey(p.id), JSON.stringify(p)], ['LPUSH', status === 'pending' ? QUEUE : LIVE, p.id], ['LTRIM', LIVE, '0', String(MAX - 1)], ['LPUSH', `vv:user:${uid}:posts`, p.id], ['LTRIM', `vv:user:${uid}:posts`, '0', '199']]);
      return res.status(200).json({ item: view(p, uid), pending: status === 'pending' });
    }

    const [p] = await getMany([String(body.id ?? '')]);
    if (!p) throw new AuthError(404, 'Bài viết không còn nữa.');

    if (body.action === 'comment') {
      if (p.status !== 'live') throw new AuthError(400, 'Bài này chưa mở bình luận.');
      await rateLimit(req, 'pcomment', 12, 600);
      const text = clean(body.text, 2, 800, 'Bình luận');
      const parent = String(body.parent ?? '').slice(0, 20);
      const c = { id: randomBytes(6).toString('hex'), uid, name, anonymous: !!body.anonymous, parent, text, at: Date.now() };
      p.comments = (p.comments ?? 0) + 1;
      await redis([['LPUSH', `vv:pc:${p.id}`, JSON.stringify(c)], ['LTRIM', `vv:pc:${p.id}`, '0', '199'], ['SET', pkey(p.id), JSON.stringify(p)]]);
      return res.status(200).json({ comment: { id: c.id, parent, text, name: c.anonymous ? '' : name, at: c.at, mine: true } });
    }
    if (body.action === 'uncomment') {
      const [list] = await redis([['LRANGE', `vv:pc:${p.id}`, '0', '199']]);
      const hit = (list ?? []).find(r => { try { const c = JSON.parse(r); return c.id === body.cid && (c.uid === uid || admin); } catch { return false; } });
      if (!hit) throw new AuthError(403, 'Bạn chỉ xoá được bình luận của mình.');
      p.comments = Math.max(0, (p.comments ?? 1) - 1);
      await redis([['LREM', `vv:pc:${p.id}`, '1', hit], ['SET', pkey(p.id), JSON.stringify(p)]]);
      return res.status(200).json({ ok: true });
    }
    if (body.action === 'like') {
      const k = `vv:pl:${p.id}:${uid}`;
      const [first] = await redis([['SET', k, '1', 'NX']]);
      if (!first) await redis([['DEL', k]]);
      p.likes = Math.max(0, (p.likes ?? 0) + (first ? 1 : -1));
      await save(p);
      return res.status(200).json({ liked: !!first, likes: p.likes });
    }
    if (body.action === 'save') {
      const k = `vv:saved:${uid}`, [list] = await redis([['LRANGE', k, '0', '199']]);
      const on = !(list ?? []).includes(p.id);
      await redis(on ? [['LPUSH', k, p.id], ['LTRIM', k, '0', '199']] : [['LREM', k, '0', p.id]]);
      return res.status(200).json({ saved: on });
    }
    if (body.action === 'report') {
      await rateLimit(req, 'preport', 10, 600);
      const [first] = await redis([['SET', `vv:pr:${p.id}:${uid}`, '1', 'NX']]);
      const n = first ? (await redis([['INCR', `vv:prn:${p.id}`]]))[0] : 0;
      if (n >= REPORTS && p.status === 'live') { p.status = 'hidden'; await redis([['SET', pkey(p.id), JSON.stringify(p)], ['LREM', LIVE, '0', p.id], ['LPUSH', QUEUE, p.id]]); }
      return res.status(200).json({ ok: true, hidden: p.status === 'hidden' });
    }
    if (body.action === 'delete') {
      if (p.uid !== uid && !admin) throw new AuthError(403, 'Bạn chỉ xoá được bài của mình.');
      await redis([['DEL', pkey(p.id)], ['LREM', LIVE, '0', p.id], ['LREM', QUEUE, '0', p.id], ['LREM', `vv:user:${p.uid}:posts`, '0', p.id], ['DEL', `vv:pc:${p.id}`]]);
      return res.status(200).json({ ok: true });
    }
    if (body.action === 'feature') {
      if (p.uid !== uid) throw new AuthError(403, 'Bạn chỉ ghim được bài của mình lên hồ sơ.');
      p.featured = !p.featured; await save(p);
      return res.status(200).json({ featured: p.featured });
    }
    if (!admin) throw new AuthError(403, 'Chỉ quản trị viên làm được thao tác này.');
    if (body.action === 'pin') { p.pinned = !p.pinned; await save(p); return res.status(200).json({ pinned: p.pinned }); }
    if (body.action === 'approve') {
      p.status = 'live';
      await redis([['SET', pkey(p.id), JSON.stringify(p)], ['LREM', QUEUE, '0', p.id], ['LREM', LIVE, '0', p.id], ['LPUSH', LIVE, p.id], ['DEL', `vv:prn:${p.id}`]]);
      return res.status(200).json({ ok: true });
    }
    if (body.action === 'reject') {
      p.status = 'rejected';
      await redis([['SET', pkey(p.id), JSON.stringify(p)], ['LREM', QUEUE, '0', p.id], ['LREM', LIVE, '0', p.id]]);
      return res.status(200).json({ ok: true });
    }
    throw new AuthError(404, 'Không có thao tác này.');
  } catch (error) {
    if (error instanceof AuthError) return res.status(error.status).json({ error: error.message });
    if (error instanceof SyntaxError) return res.status(400).json({ error: 'Dữ liệu không hợp lệ.' });
    console.error('community', error.message);
    return res.status(500).json({ error: 'Cộng đồng đang lỗi. Thử lại sau ít phút.' });
  }
}
