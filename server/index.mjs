import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const publicDir = resolve(fileURLToPath(new URL('../public/', import.meta.url)));
const base = process.env.BASE_PATH || '/';
if (!/^\/(?:[a-zA-Z0-9._~-]+\/)*$/.test(base)) throw new Error('BASE_PATH must start and end with /');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png' };
const json = (res, status, value) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(value)); };

http.createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (req.method === 'GET' && path === base + 'api/health') return json(res, 200, { status: 'ok' });
    if (req.method === 'POST' && path === base + 'api/feedback') {
      if (!process.env.AI_API_KEY) return json(res, 503, { error: 'Model unavailable' });
      let body = '';
      for await (const chunk of req) { body += chunk; if (body.length > 16000) return json(res, 413, { error: 'Request too large' }); }
      let data; try { data = JSON.parse(body); } catch { return json(res, 400, { error: 'Invalid JSON' }); }
      if (typeof data.system !== 'string' || typeof data.user !== 'string') return json(res, 400, { error: 'Invalid request' });
      const upstream = await fetch(process.env.AI_API_URL || 'https://open.bigmodel.cn/api/paas/v4/chat/completions', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.AI_API_KEY },
        body: JSON.stringify({ model: process.env.AI_MODEL || 'glm-4-flash', temperature: 0.9, messages: [{ role: 'system', content: data.system }, { role: 'user', content: data.user }] }),
        signal: AbortSignal.timeout(15000)
      });
      if (!upstream.ok) return json(res, 502, { error: 'Model unavailable' });
      const result = await upstream.json();
      return json(res, 200, { text: result.choices?.[0]?.message?.content || null });
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Method not allowed' });
    if (!path.startsWith(base)) return json(res, 404, { error: 'Not found' });
    const relative = decodeURIComponent(path.slice(base.length)) || 'index.html';
    const file = resolve(publicDir, relative);
    if (!file.startsWith(publicDir + sep)) return json(res, 404, { error: 'Not found' });
    const content = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(req.method === 'HEAD' ? undefined : content);
  } catch (error) { json(res, error.code === 'ENOENT' ? 404 : 500, { error: 'Request failed' }); }
}).listen(Number(process.env.PORT || 3000), process.env.HOSTNAME || '0.0.0.0', () => console.log(`Listening on ${process.env.HOSTNAME || '0.0.0.0'}:${process.env.PORT || 3000}${base}`));
