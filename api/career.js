import { ApiError } from '@google/genai';
import { matchJd, adviseCv, CareerError } from '../lib/career-core.js';
import { reviewDrill, chatTurn, chatReview } from '../lib/practice-core.js';
import { analyzeProfile } from '../lib/matching-core.js';
import { AuthError, rateLimit } from '../lib/accounts.js';

// POST { step: 'match', jd, cv?, evidence, requirements? } | { step: 'cv', target, cv?, evidence }            (trang Ứng tuyển)
//    | { step: 'drill', id, variant, answer } | { step: 'chat' | 'chat_review', kind, id, jd?, evidence?, turns } (trang Luyện tập)
//    | { step: 'profile', cv?, background }                                                                     (Flow 1 · Career Matching)
// Không lưu JD, CV hay nội dung trao đổi.
const STEPS = { match: matchJd, cv: adviseCv, drill: reviewDrill, chat: chatTurn, chat_review: chatReview, profile: analyzeProfile };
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
    const run = Object.hasOwn(STEPS, body?.step ?? '') ? STEPS[body.step] : null;
    if (!run) throw new CareerError(400, 'Không có thao tác này.');
    // Trao đổi nhiều lượt nên có hạn mức riêng.
    await (body.step.startsWith('chat') ? rateLimit(req, 'practice', 60, 600) : rateLimit(req, 'career', 15, 600));
    return res.status(200).json(await run(body));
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
