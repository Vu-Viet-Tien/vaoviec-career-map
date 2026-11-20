import { timingSafeEqual, createHash } from 'node:crypto';
import { redis } from '../lib/redis.js';

// Bình chọn "Đề xuất làm mô phỏng cho nghề này" (Career Map, nghề chưa có mô phỏng).
// GET  /api/vote?role=<slug>            → { count }
// GET  /api/vote?roles=<slug,slug,…>    + header x-stats-password → { counts: { slug: n } } (trang /thong-ke)
// POST /api/vote { role, anon_id }       → { count, voted } — mỗi anon_id chỉ tính 1 lần cho mỗi nghề.
const SLUG = /^[a-z0-9-]{2,80}$/;
const ANON = /^[\w.:-]{6,80}$/;
const digest = s => createHash('sha256').update(String(s)).digest();
const countKey = slug => `vv:votes:${slug}`;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const url = new URL(req.url, 'http://x');
      const many = url.searchParams.get('roles');
      if (many != null) {
        const pw = process.env.STATS_PASSWORD;
        if (!pw || !timingSafeEqual(digest(req.headers['x-stats-password'] ?? ''), digest(pw))) return res.status(401).json({ error: 'Sai mật khẩu.' });
        const slugs = many.split(',').filter(s => SLUG.test(s)).slice(0, 200);
        const out = slugs.length ? await redis(slugs.map(s => ['GET', countKey(s)])) : [];
        return res.status(200).json({ counts: Object.fromEntries(slugs.map((s, i) => [s, Number(out[i]) || 0])) });
      }
      const slug = url.searchParams.get('role') ?? '';
      if (!SLUG.test(slug)) return res.status(400).json({ error: 'Nghề không hợp lệ.' });
      const [n] = await redis([['GET', countKey(slug)]]);
      return res.status(200).json({ count: Number(n) || 0 });
    }
    if (req.method === 'POST') {
      const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? {});
      if (raw.length > 500) return res.status(413).json({ error: 'Quá dài.' });
      const body = JSON.parse(raw || '{}');
      if (!SLUG.test(body.role ?? '') || !ANON.test(body.anon_id ?? '')) return res.status(400).json({ error: 'Dữ liệu không hợp lệ.' });
      const [first] = await redis([['SET', `vv:voted:${body.role}:${body.anon_id}`, '1', 'NX']]);
      const [n] = first ? await redis([['INCR', countKey(body.role)]]) : await redis([['GET', countKey(body.role)]]);
      return res.status(200).json({ count: Number(n) || 0, voted: true, counted: !!first });
    }
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Chỉ hỗ trợ GET, POST.' });
  } catch (error) {
    if (error instanceof SyntaxError) return res.status(400).json({ error: 'JSON không hợp lệ.' });
    console.error('vote', error.message);
    return res.status(500).json({ error: 'Không lưu được bình chọn.' });
  }
}
