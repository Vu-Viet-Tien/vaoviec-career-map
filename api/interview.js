import { ApiError } from '@google/genai';
import { interviewQuestions, interviewFeedback, InterviewError } from '../lib/interview-core.js';

// POST { step: 'questions' | 'feedback', mission, payload, review?, questions?, answers? }
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Chỉ hỗ trợ POST.' });
  }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const run = body?.step === 'feedback' ? interviewFeedback : interviewQuestions;
    return res.status(200).json(await run(body));
  } catch (error) {
    if (error instanceof InterviewError) return res.status(error.status).json({ error: error.message });
    if (error instanceof SyntaxError) return res.status(400).json({ error: 'Dữ liệu gửi lên không phải JSON hợp lệ.' });
    if (error instanceof ApiError) {
      console.error('Gemini API error', error.status, error.message);
      if (error.status === 429) return res.status(429).json({ error: 'Hệ thống đang bận, bạn thử lại sau ít phút.' });
      return res.status(502).json({ error: 'Dịch vụ tạm gián đoạn.' });
    }
    console.error(error);
    return res.status(500).json({ error: 'Lỗi không xác định.' });
  }
}
