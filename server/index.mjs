import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const env = process.env;
const base = '/' + (env.BASE_PATH || '').split('/').filter(Boolean).join('/');
const prefix = base === '/' ? '/' : base + '/';
const eras = JSON.parse(await readFile(new URL('./eras.json', import.meta.url)));
const publicDir = new URL('./public/', import.meta.url);
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css' };

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

async function review(req, res) {
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') {
    return json(res, 415, { error: '请提交 JSON。' });
  }
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length > 32768) return json(res, 413, { error: '回答过长。' });
    chunks.push(chunk);
  }
  let answer;
  try {
    answer = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    return json(res, 400, { error: '无法读取回答。' });
  }
  const { stage, kind, view, method } = answer || {};
  const validText = value => typeof value === 'string' && value.trim() && value.length <= 4000;
  if (!Number.isInteger(stage) || !eras[stage] || !validText(view) ||
      !['explanation', 'test'].includes(kind) || (kind === 'test' && !validText(method))) {
    return json(res, 400, { error: '请检查关卡和回答。' });
  }
  if (!env.AI_API_KEY || !env.AI_MODEL) return json(res, 503, { error: '在线点评未配置。' });

  const era = eras[stage];
  const instruction = kind === 'test'
    ? '说明检验如何用当时的材料和仪器操作，指出一个未预料到的困难。'
    : '引用解释里的核心词，提出一到两个当时能想到的追问或反例，不判定对错。';
  const messages = [
    { role: 'system', content: '你是' + era.role + '。' + era.context + instruction + '不使用未来知识，以同行口吻用中文回答，不超过90字。' },
    { role: 'user', content: '现象：' + era.phenomenon + '\n我的解释：' + view + (kind === 'test' ? '\n我的检验：' + method : '') },
  ];
  try {
    const response = await fetch(env.AI_ENDPOINT || 'https://open.bigmodel.cn/api/paas/v4/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + env.AI_API_KEY },
      body: JSON.stringify({ model: env.AI_MODEL, temperature: 0.9, messages }),
      signal: AbortSignal.timeout(12000),
      redirect: 'error',
    });
    if (response.ok) {
      const feedback = (await response.json()).choices?.[0]?.message?.content;
      if (typeof feedback === 'string' && feedback.trim()) return json(res, 200, { feedback });
    }
  } catch {
    // The client supplies era-specific feedback if the provider is unavailable.
  }
  json(res, 502, { error: '在线点评暂不可用。' });
}

createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (req.method === 'GET' && [prefix + 'api/health', '/api/health'].includes(path)) {
      return json(res, 200, { status: 'ok' });
    }
    if (path === base && base !== '/') {
      res.writeHead(308, { Location: prefix });
      return res.end();
    }
    if (path === prefix + 'api/review' && req.method === 'POST') return await review(req, res);
    if (path.startsWith(prefix) && ['GET', 'HEAD'].includes(req.method)) {
      const name = path.slice(prefix.length) || 'index.html';
      if (/^(index|game-friction|game-coulomb)\.html$|^assets\/[\w.-]+\.(css|js)$/.test(name)) {
        const data = await readFile(new URL(name, publicDir));
        res.writeHead(200, { 'Content-Type': mime[extname(name)] });
        return res.end(req.method === 'HEAD' ? undefined : data);
      }
    }
    json(res, 404, { error: '未找到。' });
  } catch (error) {
    json(res, error.code === 'ENOENT' ? 404 : 500, { error: '无法处理请求。' });
  }
}).listen(Number(env.PORT || 3000), env.HOSTNAME || '0.0.0.0');
