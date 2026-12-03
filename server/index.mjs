import { startLessonApplication } from './runtime.cjs';

const json = (status, value) => new Response(JSON.stringify(value), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
});

startLessonApplication(async ({ request, context, pathSegments, runtimeServices }) => {
  const route = pathSegments.join('/');
  if (request.method === 'GET' && route === 'api/health') return json(200, { status: 'ok' });
  if (request.method === 'GET' && route === 'api/session') {
    return json(200, { student: context.student ?? null });
  }
  if (route !== 'api/feedback') return json(404, { error: 'Not found' });
  if (request.method !== 'POST') return json(405, { error: 'Method not allowed' });
  if (!context.student || !context.dataScope) return json(401, { error: 'Identity required' });
  try {
    const reader = request.body?.getReader();
    if (!reader) return json(400, { error: 'Invalid request' });
    const chunks = [];
    let length = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        length += value.byteLength;
        if (length > 16000) {
          await reader.cancel();
          return json(413, { error: 'Request too large' });
        }
        chunks.push(Buffer.from(value));
      }
    } finally {
      reader.releaseLock();
    }
    let data;
    try { data = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
    catch { return json(400, { error: 'Invalid JSON' }); }
    if (typeof data?.system !== 'string' || typeof data?.user !== 'string') return json(400, { error: 'Invalid request' });
    const result = await runtimeServices.chatCompletion({
      messages: [{ role: 'system', content: data.system }, { role: 'user', content: data.user }],
      maxTokens: 1200,
      timeoutMs: 15000,
      signal: request.signal
    });
    return json(200, { text: result.content || null });
  } catch {
    return json(502, { error: 'Model unavailable' });
  }
});
