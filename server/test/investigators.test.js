import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dataDir = await mkdtemp(join(tmpdir(), 'rift-investigators-'));
process.env.NODE_ENV = 'test';
process.env.GAME_STORE_FILE = join(dataDir, 'games.json');
process.env.INVESTIGATOR_STORE_FILE = join(dataDir, 'investigators.json');

const { app, ready } = await import('../src/server.js');
await ready;
let listener;
let baseUrl;

before(async () => {
  await new Promise((resolve) => { listener = app.listen(0, '127.0.0.1', resolve); });
  baseUrl = `http://127.0.0.1:${listener.address().port}`;
});
after(async () => {
  await new Promise((resolve, reject) => listener.close((error) => error ? reject(error) : resolve()));
  await rm(dataDir, { recursive: true, force: true });
});

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, options);
  return { response, body: await response.json() };
}
async function claim() {
  const { response, body } = await request('/api/investigators', { method: 'POST' });
  assert.equal(response.status, 201);
  assert.match(body.code, /^DB-[A-Z2-7]{26,}$/);
  return body.code;
}
async function startBoundGame(code) {
  const { response, body } = await request('/api/games', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ caseId: 'chapter-one', opening: 'reversed_signal', investigatorCode: code }),
  });
  assert.equal(response.status, 201);
  return body;
}
async function act(gameId, gameToken, actionId) {
  const { response, body } = await request(`/api/games/${gameId}/actions`, {
    method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${gameToken}` }, body: JSON.stringify({ actionId }),
  });
  assert.equal(response.status, 200, body.error);
  return body.game;
}

test('claim creates a high-entropy investigator code without PII', async () => {
  const code = await claim();
  const { response, body } = await request(`/api/investigators/${code}`);
  assert.equal(response.status, 200);
  assert.deepEqual(body.endings, {});
  assert.deepEqual(body.games, []);
  assert.ok(Date.parse(body.createdAt));
  assert.equal(Object.hasOwn(body, 'code'), false);
});

test('a bound start is private, then a resolved ending is recorded', async () => {
  const code = await claim();
  const started = await startBoundGame(code);
  assert.equal(JSON.stringify(started.game).includes(code), false);

  const spectatorToken = new URL(started.spectatorUrl).searchParams.get('token');
  const watch = await request(`/api/watch/${started.game.id}?token=${encodeURIComponent(spectatorToken)}`);
  assert.equal(watch.response.status, 200);
  assert.equal(JSON.stringify(watch.body).includes(code), false);

  for (const actionId of ['search_archive', 'visit_ward', 'decode_tape', 'interview_evelyn', 'enter_shared_dream', 'restore_reel', 'keep_silent', 'broadcast_warning']) {
    await act(started.game.id, started.gameToken, actionId);
  }
  const carriedStart = await request('/api/games', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ caseId: 'chapter-two', investigatorCode: code }),
  });
  assert.equal(carriedStart.response.status, 201);
  assert.equal(carriedStart.body.game.log[0].kind, 'carry');
  assert.ok(carriedStart.body.game.availableActions.some((action) => action.id === 'compare_ticket_echo'));
  const { response, body } = await request(`/api/investigators/${code}`);
  assert.equal(response.status, 200);
  assert.deepEqual(body.endings['chapter-one'], ['echo_survivor']);
  const record = body.games.find((game) => game.gameId === started.game.id);
  assert.equal(record.caseId, 'chapter-one');
  assert.equal(record.endingId, 'echo_survivor');
  assert.ok(Date.parse(record.updatedAt));
});

test('import merges only known endings and invalid codes are rejected', async () => {
  const code = await claim();
  let result = await request(`/api/investigators/${code}/import`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ endings: { 'chapter-two': ['no_timetable'] } }),
  });
  assert.equal(result.response.status, 200);
  assert.deepEqual(result.body.endings, { 'chapter-two': ['no_timetable'] });

  result = await request(`/api/investigators/${code}/import`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ endings: { 'chapter-two': ['no_timetable'], 'chapter-one': ['echo_survivor'] } }),
  });
  assert.equal(result.response.status, 200);
  assert.deepEqual(result.body.endings['chapter-two'], ['no_timetable']);
  assert.deepEqual(result.body.endings['chapter-one'], ['echo_survivor']);

  result = await request(`/api/investigators/${code}/import`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ endings: { 'chapter-two': ['made_up_ending'] } }),
  });
  assert.equal(result.response.status, 400);

  result = await request('/api/games', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ investigatorCode: 'DB-NOT-A-REAL-INVESTIGATOR' }),
  });
  assert.equal(result.response.status, 400);
  assert.equal(result.body.error, '编号无效');

  result = await request('/api/investigators/DB-NOT-A-REAL-INVESTIGATOR');
  assert.equal(result.response.status, 404);
  assert.equal(result.body.error, '编号无效');
});
