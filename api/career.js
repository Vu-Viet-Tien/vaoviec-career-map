import { ApiError } from '@google/genai';
import { matchJd, adviseCv, CareerError } from '../lib/career-core.js';
import { AuthError, rateLimit } from '../lib/accounts.js';

// POST { step: 'match', jd, cv?, evidence } | { step: 'cv', target, cv?, evidence }. Không lưu JD hay CV.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Chỉ hỗ trợ POST.' });
  }
  try {
    const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? {});
    if (raw.length > 60_000) throw new CareerError(413, 'Nội dung quá dài.');
    const body = JSON.parse(raw || '{}');
    await rateLimit(req, 'career', 15, 600);
    return res.status(200).json(await (body?.step === 'cv' ? adviseCv : matchJd)(body));
  } catch (error) {
    if (error instanceof CareerError || error instanceof AuthError) return res.status(error.status).json({ error: error.message });
    if (error instanceof SyntaxError) return res.status(400).json({ error: 'Dữ liệu gửi lên không phải JSON hợp lệ.' });
    if (error instanceof ApiError) {
      console.error('Gemini API error', error.status);
      return res.status(error.status === 429 ? 429 : 502).json({ error: 'AI đang bận, bạn thử lại sau ít phút.' });
    }
    console.error('career', error?.message);
    return res.status(500).json({ error: 'Lỗi không xác định.' });
  }
}
