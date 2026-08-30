export const API = import.meta.env.VITE_GAME_API_BASE ?? '';
export const MCP_URL = import.meta.env.VITE_MCP_URL ?? `${window.location.origin}/mcp`;
export const GUIDE_URL = import.meta.env.VITE_GUIDE_URL || '';

const STORAGE = 'rift-archive:active-game';
const ARCHIVE = 'rift-archive:archive';

const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; } };
export const loadSaved = () => read(STORAGE, null);
export const saveActive = (value) => { if (value) localStorage.setItem(STORAGE, JSON.stringify(value)); else localStorage.removeItem(STORAGE); };
export const loadArchive = () => read(ARCHIVE, {});
const DETAILS = 'rift-archive:ending-details';
export const loadEndingDetails = () => read(DETAILS, {});
export const rememberEndingDetail = (caseId, ending) => { const all = loadEndingDetails(); (all[caseId] = all[caseId] || {})[ending.id] = { title: ending.title, fragment: ending.fragment, hidden: !!ending.hidden }; localStorage.setItem(DETAILS, JSON.stringify(all)); return all; };
export const mergeAlbumBackup = (data) => {
  if (!data || typeof data !== 'object') throw new Error('bad');
  const arch = loadArchive();
  for (const [cid, ids] of Object.entries(data.archive || {})) arch[cid] = [...new Set([...(arch[cid] || []), ...(Array.isArray(ids) ? ids : [])])];
  localStorage.setItem(ARCHIVE, JSON.stringify(arch));
  const det = loadEndingDetails();
  for (const [cid, m] of Object.entries(data.details || {})) det[cid] = { ...(det[cid] || {}), ...m };
  localStorage.setItem(DETAILS, JSON.stringify(det));
};
export const rememberEnding = (caseId, endingId) => { const all = loadArchive(); const set = new Set(all[caseId] || []); set.add(endingId); all[caseId] = [...set]; localStorage.setItem(ARCHIVE, JSON.stringify(all)); return all; };

async function request(path, { method = 'GET', token, body } = {}) {
  const headers = { 'content-type': 'application/json' };
  if (token) headers['x-game-token'] = token;
  const res = await fetch(`${API}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `请求失败（${res.status}）`);
  return data;
}

const INVESTIGATOR = 'rift-archive:investigator';
export const loadInvestigator = () => localStorage.getItem(INVESTIGATOR) || '';
export const saveInvestigator = (code) => { if (code) localStorage.setItem(INVESTIGATOR, code); else localStorage.removeItem(INVESTIGATOR); };
export const issueInvestigator = () => request('/api/investigators', { method: 'POST' }).then((d) => d.code);
export const getInvestigator = (code) => request(`/api/investigators/${encodeURIComponent(code)}`);
export const importInvestigator = (code, endings) => request(`/api/investigators/${encodeURIComponent(code)}/import`, { method: 'POST', body: { endings } }).then((d) => d.endings);
export const listCases = () => request('/api/cases').then((d) => d.cases || []);
export const createGame = (body) => request('/api/games', { method: 'POST', body });
export const getGame = (id, token) => request(`/api/games/${id}`, { token }).then((d) => d.game);
export const takeAction = (id, token, actionId, actor) => request(`/api/games/${id}/actions`, { method: 'POST', token, body: { actionId, ...(actor ? { actor } : {}) } }).then((d) => d.game);
export const watchGame = (id, token) => request(`/api/watch/${id}?token=${encodeURIComponent(token)}`).then((d) => d.game);

export const watchRoute = () => {
  const match = window.location.pathname.match(/^\/watch\/([^/]+)\/?$/);
  const token = new URLSearchParams(window.location.search).get('token');
  return match && token ? { gameId: match[1], token } : null;
};
