import { randomBytes, randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const storeFile = resolve(process.env.GAME_STORE_FILE || './data/games.json');
const investigatorStoreFile = resolve(process.env.INVESTIGATOR_STORE_FILE || './data/investigators.json');
let games = new Map();
let investigators = new Map();
let writeQueue = Promise.resolve();
let investigatorWriteQueue = Promise.resolve();

export async function loadGames() {
  try { games = new Map((JSON.parse(await readFile(storeFile, 'utf8')).games || []).map((game) => [game.id, game])); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
}
export async function loadInvestigators() {
  try {
    const records = JSON.parse(await readFile(investigatorStoreFile, 'utf8')).investigators || [];
    investigators = new Map(records.filter((item) => validInvestigatorCode(item?.code)).map((item) => [item.code, normalizeInvestigator(item)]));
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
}
function persist() {
  const tmp = `${storeFile}.tmp`; const payload = JSON.stringify({ version: 1, games: [...games.values()] }, null, 2);
  writeQueue = writeQueue.then(async () => { await mkdir(dirname(storeFile), { recursive: true }); await writeFile(tmp, payload, { encoding: 'utf8', mode: 0o600 }); await rename(tmp, storeFile); });
  return writeQueue;
}
function persistInvestigators() {
  const tmp = `${investigatorStoreFile}.tmp`; const payload = JSON.stringify({ version: 1, investigators: [...investigators.values()] }, null, 2);
  investigatorWriteQueue = investigatorWriteQueue.then(async () => { await mkdir(dirname(investigatorStoreFile), { recursive: true }); await writeFile(tmp, payload, { encoding: 'utf8', mode: 0o600 }); await rename(tmp, investigatorStoreFile); });
  return investigatorWriteQueue;
}

const BASE32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const CODE_PATTERN = /^DB-[A-Z2-7]{26,}$/;
export function validInvestigatorCode(code) { return CODE_PATTERN.test(String(code || '')); }
function randomInvestigatorCode() {
  const bytes = randomBytes(20); let buffer = 0; let bits = 0; let output = '';
  for (const byte of bytes) {
    buffer = (buffer << 8) | byte; bits += 8;
    while (bits >= 5) { bits -= 5; output += BASE32[(buffer >> bits) & 31]; }
  }
  if (bits > 0) output += BASE32[(buffer << (5 - bits)) & 31];
  return `DB-${output}`;
}
function normalizeEndings(endings) {
  const result = {};
  if (!endings || typeof endings !== 'object' || Array.isArray(endings)) return result;
  for (const [caseId, endingIds] of Object.entries(endings)) {
    if (!Array.isArray(endingIds)) continue;
    result[caseId] = [...new Set(endingIds.filter((endingId) => typeof endingId === 'string'))];
  }
  return result;
}
function normalizeInvestigator(item) {
  return {
    code: item.code,
    createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
    endings: normalizeEndings(item.endings),
    games: Array.isArray(item.games) ? item.games.filter((game) => game && typeof game.gameId === 'string' && typeof game.caseId === 'string').map((game) => ({ gameId: game.gameId, caseId: game.caseId, endingId: typeof game.endingId === 'string' ? game.endingId : null, updatedAt: typeof game.updatedAt === 'string' ? game.updatedAt : new Date().toISOString() })) : [],
  };
}
export async function createInvestigator() {
  let code;
  do { code = randomInvestigatorCode(); } while (investigators.has(code));
  const investigator = { code, createdAt: new Date().toISOString(), endings: {}, games: [] };
  investigators.set(code, investigator); await persistInvestigators(); return investigator;
}
export function getInvestigator(code) { return investigators.get(String(code || '')) || null; }
function recordGame(investigator, game) {
  const entry = { gameId: game.id, caseId: game.caseId, endingId: game.ending?.id || null, spectatorToken: game.spectatorToken || null, updatedAt: game.updatedAt || new Date().toISOString() };
  investigator.games = [entry, ...investigator.games.filter((item) => item.gameId !== game.id)];
  if (entry.endingId) investigator.endings[entry.caseId] = [...new Set([...(investigator.endings[entry.caseId] || []), entry.endingId])];
}
export async function mergeInvestigatorEndings(investigator, endings) {
  for (const [caseId, endingIds] of Object.entries(endings)) investigator.endings[caseId] = [...new Set([...(investigator.endings[caseId] || []), ...endingIds])];
  await persistInvestigators(); return investigator;
}
export async function createGame(state, investigatorCode = null) {
  const game = { ...state, id: randomUUID(), token: randomBytes(24).toString('base64url'), spectatorToken: randomBytes(24).toString('base64url') };
  if (investigatorCode) game.investigatorCode = investigatorCode;
  games.set(game.id, game); await persist();
  if (investigatorCode) { const investigator = getInvestigator(investigatorCode); if (investigator) { recordGame(investigator, game); await persistInvestigators(); } }
  return game;
}
export function getGame(id) { return games.get(id) || null; }
export function canAccess(game, token) { return Boolean(game && token && game.token === token); }
export function canSpectate(game, token) { return Boolean(game && token && game.spectatorToken === token); }
export async function saveGame(game) {
  games.set(game.id, game); await persist();
  if (game.investigatorCode) { const investigator = getInvestigator(game.investigatorCode); if (investigator) { recordGame(investigator, game); await persistInvestigators(); } }
  return game;
}
