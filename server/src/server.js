import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { createMcpExpressApp } from '@modelcontextprotocol/sdk/server/express.js';
import { z } from 'zod';
import { actOnCase, caseInfo, createCase, listCases, stateForPublic } from './engine.js';
import { canAccess, canSpectate, createGame, createInvestigator, getGame, getInvestigator, loadGames, loadInvestigators, mergeInvestigatorEndings, saveGame } from './store.js';

const port = Number(process.env.PORT || 3400);
const origins = (process.env.GAME_ORIGIN || 'http://localhost:4173').split(',').map((value) => value.trim()).filter(Boolean);
const publicGameUrl = (process.env.GAME_PUBLIC_URL || 'http://localhost:4173').replace(/\/$/, '');
export const ready = Promise.all([loadGames(), loadInvestigators()]);
await ready;
export const app = express();
app.use(cors({ origin(origin, done) { return done(null, !origin || origins.includes(origin)); } }));
app.use(express.json({ limit: '128kb' }));

const requests = new Map();
const investigatorClaims = new Map();
app.use((req, res, next) => {
  const key = req.ip || 'unknown'; const now = Date.now(); const bucket = requests.get(key) || { since: now, count: 0 };
  if (now - bucket.since > 60_000) { bucket.since = now; bucket.count = 0; } bucket.count += 1; requests.set(key, bucket);
  if (bucket.count > 120) return res.status(429).json({ error: '请求太快了，请稍后再试。' }); return next();
});

const tokenFrom = (req) => String(req.headers.authorization || '').match(/^Bearer\s+(.+)$/i)?.[1] || req.headers['x-game-token'] || '';
function checkedGame(gameId, token) { const game = getGame(gameId); if (!canAccess(game, token)) throw new Error('案件不存在，或 gameToken 不正确。'); return game; }
function watchedGame(gameId, token) { const game = getGame(gameId); if (!canSpectate(game, token)) throw new Error('观战链接无效或已失效。'); return game; }
function investigatorOrThrow(code) { const investigator = getInvestigator(code); if (!investigator) throw new Error('编号无效'); return investigator; }
function validImportedEndings(endings) {
  if (!endings || typeof endings !== 'object' || Array.isArray(endings)) return false;
  const known = new Map(listCases().map((item) => [item.id, new Set(item.archive.map((ending) => ending.id))]));
  return Object.entries(endings).every(([caseId, endingIds]) => known.has(caseId) && Array.isArray(endingIds) && endingIds.every((endingId) => typeof endingId === 'string' && known.get(caseId).has(endingId)));
}
function investigatorSummary(investigator) {
  const games = [...investigator.games].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 50)
    .map(({ spectatorToken, ...item }) => ({ ...item, spectatorUrl: spectatorToken ? `${publicGameUrl}/watch/${item.gameId}?token=${encodeURIComponent(spectatorToken)}` : null }));
  return { endings: investigator.endings, games, createdAt: investigator.createdAt };
}
async function newGame({ caseId, alias, opening, investigatorCode }) {
  const investigator = investigatorCode ? investigatorOrThrow(investigatorCode) : null;
  return createGame(createCase({ id: 'pending', caseId, alias, opening, carriedEndings: investigator?.endings }), investigatorCode || null);
}
const spectatorUrl = (game) => `${publicGameUrl}/watch/${game.id}?token=${encodeURIComponent(game.spectatorToken)}`;

app.get('/health', (_req, res) => res.json({ ok: true, service: 'rift-archive', mcp: '/mcp' }));
app.get('/api/cases', (_req, res) => res.json({ cases: listCases() }));
app.get('/api/cases/:caseId', (req, res, next) => { try { res.json(caseInfo(req.params.caseId)); } catch (error) { next(error); } });
app.post('/api/investigators', async (req, res, next) => {
  try {
    const key = req.ip || 'unknown'; const now = Date.now(); const bucket = investigatorClaims.get(key) || { since: now, count: 0 };
    if (now - bucket.since > 60_000) { bucket.since = now; bucket.count = 0; } bucket.count += 1; investigatorClaims.set(key, bucket);
    if (bucket.count > 3) return res.status(429).json({ error: '申领太频繁，请稍后再试。' });
    const investigator = await createInvestigator(); return res.status(201).json({ code: investigator.code });
  } catch (error) { next(error); }
});
app.get('/api/investigators/:code', (req, res) => {
  const investigator = getInvestigator(req.params.code);
  if (!investigator) return res.status(404).json({ error: '编号无效' });
  return res.json(investigatorSummary(investigator));
});
app.post('/api/investigators/:code/import', async (req, res, next) => {
  try {
    const investigator = investigatorOrThrow(req.params.code);
    if (!validImportedEndings(req.body?.endings)) throw new Error('导入内容包含未知案件或结局。');
    await mergeInvestigatorEndings(investigator, req.body.endings); return res.json({ endings: investigator.endings });
  } catch (error) { next(error); }
});
app.post('/api/games', async (req, res, next) => { try { const game = await newGame({ caseId: req.body?.caseId, alias: req.body?.alias, opening: req.body?.opening, investigatorCode: req.body?.investigatorCode }); res.status(201).json({ game: stateForPublic(game), gameToken: game.token, spectatorUrl: spectatorUrl(game) }); } catch (error) { next(error); } });
app.get('/api/games/:gameId', (req, res, next) => { try { res.json({ game: stateForPublic(checkedGame(req.params.gameId, tokenFrom(req))) }); } catch (error) { next(error); } });
app.post('/api/games/:gameId/actions', async (req, res, next) => { try { const game = checkedGame(req.params.gameId, tokenFrom(req)); const actor = String(req.body?.actor || '').trim().slice(0, 24); actOnCase(game, String(req.body?.actionId || ''), actor); await saveGame(game); res.json({ game: stateForPublic(game) }); } catch (error) { next(error); } });
app.get('/api/watch/:gameId', (req, res, next) => { try { res.json({ game: stateForPublic(watchedGame(req.params.gameId, String(req.query.token || ''))) }); } catch (error) { next(error); } });

function response(game, gameToken, extra = {}) { const output = { game: stateForPublic(game), gameToken, spectatorUrl: spectatorUrl(game), ...extra }; return { content: [{ type: 'text', text: JSON.stringify(output, null, 2) }], structuredContent: output }; }
function mcpServer() {
  const server = new McpServer({ name: 'rift-archive', version: '0.1.0' }, { capabilities: { tools: {} } });
  server.registerTool('start_case', { title: '开始一宗裂隙档案', description: '创建独立案件。caseId 可为 chapter-one、chapter-two、chapter-three、chapter-four、chapter-five 或 chapter-six；opening 需使用该案件公开的开局 ID。alias 是你的记录员署名，建议自定义为你自己的名字。investigatorCode 可选，人类玩家给你编号时带上，结局会计入其图鉴。保存返回的 gameId 和 gameToken。', inputSchema: { caseId: z.enum(['chapter-one', 'chapter-two', 'chapter-three', 'chapter-four', 'chapter-five', 'chapter-six']).optional(), alias: z.string().max(24).optional(), opening: z.string().max(48).optional(), investigatorCode: z.string().min(3).max(80).optional() } }, async ({ caseId, alias, opening, investigatorCode }) => { try { const game = await newGame({ caseId, alias, opening, investigatorCode }); return response(game, game.token, { instruction: '请保存 gameId 与 gameToken；它们是本局的访问凭证。' }); } catch (error) { return { content: [{ type: 'text', text: error.message }], isError: true }; } });
  server.registerTool('get_case_state', { title: '查看案件状态', description: '读取地点、线索、侵蚀度、行动点、日志和当前可执行行动。', inputSchema: { gameId: z.string().uuid(), gameToken: z.string().min(20) } }, async ({ gameId, gameToken }) => { try { return response(checkedGame(gameId, gameToken), gameToken); } catch (error) { return { content: [{ type: 'text', text: error.message }], isError: true }; } });
  server.registerTool('take_case_action', { title: '执行案件行动', description: '执行当前 availableActions 中的 actionId。行动会消耗时间，并改变侵蚀、信任、证据或结局。搭档模式可选传 actor（1-24 字署名）；该署名会写入本次行动与自动推进的日志。', inputSchema: { gameId: z.string().uuid(), gameToken: z.string().min(20), actionId: z.string().min(1), actor: z.string().trim().min(1).max(24).optional() } }, async ({ gameId, gameToken, actionId, actor }) => { try { const game = checkedGame(gameId, gameToken); actOnCase(game, actionId, actor); await saveGame(game); return response(game, gameToken, { actionId, actor: actor || null }); } catch (error) { return { content: [{ type: 'text', text: error.message }], isError: true }; } });
  server.registerTool('read_case_archive', { title: '读取案件档案', description: '读取公开案件目录、开局事件和不剧透的结局线索。', inputSchema: {} }, async () => ({ content: [{ type: 'text', text: JSON.stringify({ cases: listCases() }, null, 2) }] }));
  server.registerTool('read_investigator', { title: '读取调查员图鉴', description: '只读查看调查员编号对应的结局收集与最近游戏记录。编号即访问凭证，请勿公开。', inputSchema: { code: z.string().min(3).max(80) } }, async ({ code }) => { const investigator = getInvestigator(code); if (!investigator) return { content: [{ type: 'text', text: '编号无效' }], isError: true }; const output = investigatorSummary(investigator); return { content: [{ type: 'text', text: JSON.stringify(output, null, 2) }], structuredContent: output }; });
  return server;
}

const mcpApp = createMcpExpressApp();
mcpApp.use(express.json({ limit: '128kb' }));
mcpApp.post('/mcp', async (req, res) => {
  const server = mcpServer(); const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  try { await server.connect(transport); await transport.handleRequest(req, res, req.body); res.on('close', () => { transport.close().catch(() => {}); server.close().catch(() => {}); }); }
  catch (_error) { if (!res.headersSent) res.status(500).json({ jsonrpc: '2.0', error: { code: -32603, message: 'Internal server error' }, id: null }); }
});
app.use(mcpApp);
app.use((error, _req, res, _next) => { const message = error?.message || '服务器暂时无法回应。'; res.status(message.includes('不存在') || message.includes('Token') ? 401 : 400).json({ error: message }); });
if (process.env.NODE_ENV !== 'test') app.listen(port, () => console.log(`Rift Archive server listening on :${port}`));
