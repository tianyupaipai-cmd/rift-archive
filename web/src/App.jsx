import { useEffect, useMemo, useRef, useState } from 'react';
import { listCases, createGame, getGame, takeAction, watchGame, loadSaved, saveActive, loadArchive, rememberEnding, rememberEndingDetail, watchRoute, loadInvestigator, getInvestigator, importInvestigator, mergeAlbumBackup } from './api.js';
import Album from './Album.jsx';
import Landing, { McpModal, DelegateCard } from './Landing.jsx';
import { StatusStrip, TapeBar, Objectives, TownMap, Scene, Actions, EvidenceWall, ResidueRow, Ticker, EndingCard } from './Board.jsx';

// 本机每拿到一个结局就顺手推给云端图鉴。服务端只会自动记录「开局时就带着编号」的局；
// 编号是后来申领的、或用「导入存档」接手的局，都得靠这里补账，不然两边数字会对不上。
function backupEndings(all) {
  const code = loadInvestigator();
  if (code) importInvestigator(code, all).catch(() => {});
  return all;
}
import { Paper, Meter, SoundTag } from './props.jsx';
import splashArt from './assets/splash-signal.jpg';
import { sound } from './audio.js';

function Splash() {
  const [gone, setGone] = useState(() => sessionStorage.getItem('rift-splash') === '1');
  const [fading, setFading] = useState(false);
  function enter() { sound.static(1.6); setFading(true); setTimeout(() => { sessionStorage.setItem('rift-splash', '1'); setGone(true); }, 650); }
  if (gone) return null;
  return <div className={`splash${fading ? ' fading' : ''}`}>
    <div className="splash-art" style={{ backgroundImage: `url(${splashArt})` }} />
    <div className="splash-noise" />
    <div className="splash-card"><span className="mono">RIFT ARCHIVE · SIGNAL LOCK</span><b className="hand">裂隙档案</b><small className="type">FM 107.3 · 信号已锁定</small>
      <button className="btn hand splash-enter" onClick={enter}>拆开火漆 · 进入暮湾 →</button>
    </div>
  </div>;
}

export default function App() {
  const watcher = useMemo(watchRoute, []);
  const [showMcp, setShowMcp] = useState(false);
  if (watcher) return <><Splash /><Spectator watcher={watcher} /><McpModal open={showMcp} onClose={() => setShowMcp(false)} /></>;
  return <><Splash /><Player onMcp={() => setShowMcp(true)} showMcp={showMcp} closeMcp={() => setShowMcp(false)} /></>;
}

function ImportModal({ open, onClose, onImport, busy, error }) {
  const [text, setText] = useState('');
  if (!open) return null;
  return <div className="modal-backdrop" onClick={onClose}><Paper plain className="modal" style={{ padding: '26px 30px' }}>
    <button className="close" onClick={(e) => { e.stopPropagation(); onClose(); }}>×</button>
    <span className="mono">CASE IMPORT</span>
    <h2 className="hand">导入存档</h2>
    <p>粘贴整张委托卡，或任何包含 <code>gameId</code> 与 <code>gameToken</code> 的文字——机开的局、别的设备上的局，都能接回来继续。</p>
    <textarea className="import-box type" rows="5" placeholder={'gameId: xxxxxxxx-xxxx-…\ngameToken: ……'} value={text} onClick={(e) => e.stopPropagation()} onChange={(e) => setText(e.target.value)} />
    {error && <p className="error">{error}</p>}
    <button className="btn hand" disabled={busy || !text.trim()} onClick={(e) => { e.stopPropagation(); onImport(text); }}>{busy ? '接入电波中…' : '调取这一局 →'}</button>
  </Paper></div>;
}

function Player({ onMcp, showMcp, closeMcp }) {
  const [cases, setCases] = useState([]); const [caseId, setCaseId] = useState('chapter-one');
  const [saved, setSaved] = useState(loadSaved); const [game, setGame] = useState(null);
  const [archive, setArchive] = useState(loadArchive);
  const [alias, setAlias] = useState('记录员'); const [opening, setOpening] = useState(''); const [mode, setMode] = useState('solo'); const [showCard, setShowCard] = useState(false); const [showImport, setShowImport] = useState(false); const [importError, setImportError] = useState(''); const [showAlbum, setShowAlbum] = useState(false);
  const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  const info = cases.find((c) => c.id === caseId) || cases[0];

  useEffect(() => { listCases().then(setCases).catch(() => setError('游戏服务尚未启动。')); }, []);
  // 机搭档结案提醒：编号名下已结案、但不是本机开的局（多半是 AI 单独在玩）
  const SEEN_PARTNER = 'rift-archive:seen-partner-games';
  const [partnerGames, setPartnerGames] = useState([]);
  useEffect(() => { const code = loadInvestigator(); if (!code) return; getInvestigator(code).then((d) => {
    mergeAlbumBackup({ archive: d.endings }); setArchive(loadArchive());
    let seen = []; try { seen = JSON.parse(localStorage.getItem(SEEN_PARTNER) || '[]'); } catch {}
    const seenSet = new Set(seen); const active = loadSaved();
    setPartnerGames((d.games || []).filter((g) => g.endingId && !seenSet.has(g.gameId) && g.gameId !== active?.id).slice(0, 3));
  }).catch(() => {}); }, []);
  function dismissPartner() {
    let seen = []; try { seen = JSON.parse(localStorage.getItem(SEEN_PARTNER) || '[]'); } catch {}
    localStorage.setItem(SEEN_PARTNER, JSON.stringify([...new Set([...seen, ...partnerGames.map((g) => g.gameId)])]));
    setPartnerGames([]);
  }
  useEffect(() => { if (info) { setCaseId(info.id); setOpening(info.openings?.[0]?.id || ''); } }, [info?.id]);
  useEffect(() => { if (!saved?.id) return; getGame(saved.id, saved.token).then(setGame).catch(() => { saveActive(null); setSaved(null); }); }, [saved?.id]);

  // keep in sync with partner (AI via MCP) moves: poll while a live game is open
  const gameRef = useRef(null); gameRef.current = game;
  const busyRef = useRef(false); busyRef.current = busy;
  const syncGame = async (manual = false) => {
    if (!saved?.id || busyRef.current) return;
    try {
      const g = await getGame(saved.id, saved.token);
      const prev = gameRef.current;
      if (!prev || g.updatedAt !== prev.updatedAt || manual) {
        if (prev && g.updatedAt !== prev.updatedAt) {
          if (g.ending && !prev.ending) sound.tape();
          else if (g.day > prev.day) sound.bell();
          else if (g.evidence.length > prev.evidence.length) sound.pin();
        }
        if (g.ending) { rememberEndingDetail(g.case.id, g.ending); setArchive(backupEndings(rememberEnding(g.case.id, g.ending.id))); }
        setGame(g);
      }
    } catch {}
  };
  useEffect(() => {
    if (!saved?.id || !game || game.ending) return undefined;
    const t = setInterval(() => syncGame(false), 5000);
    return () => clearInterval(t);
  }, [saved?.id, game?.ending]);

  async function start() { setBusy(true); setError(''); try { const d = await createGame({ caseId, alias, opening, ...(loadInvestigator() ? { investigatorCode: loadInvestigator() } : {}) }); const v = { id: d.game.id, token: d.gameToken, spectatorUrl: d.spectatorUrl, mode }; saveActive(v); setSaved(v); setGame(d.game); if (mode !== 'solo') setShowCard(true); } catch (e) { setError(e.message); } finally { setBusy(false); } }
  async function act(actionId) { if (!saved || busy) return; setBusy(true); setError(''); sound.match(); try { const prev = game; const g = await takeAction(saved.id, saved.token, actionId, game?.alias); setGame(g);
    if (g.ending) { sound.tape(); rememberEndingDetail(g.case.id, g.ending); setArchive(backupEndings(rememberEnding(g.case.id, g.ending.id))); }
    else if (prev && g.day > prev.day) sound.bell();
    else if (prev && g.evidence.length > prev.evidence.length) sound.pin();
  } catch (e) { setError(e.message); } finally { setBusy(false); } }
  // 刷新 = 拉本局最新状态 + 和云端图鉴对账（跨案/跨设备/AI 拿的结局都在这条里回来）
  const [refreshing, setRefreshing] = useState(false);
  async function refreshAll() {
    if (refreshing) return;
    setRefreshing(true);
    try {
      await syncGame(true);
      const c = loadInvestigator();
      if (c) {
        const d = await getInvestigator(c);
        mergeAlbumBackup({ archive: d.endings });
        const merged = loadArchive();
        setArchive(merged);
        importInvestigator(c, merged).catch(() => {});
      }
    } catch {}
    sound.pin();
    setTimeout(() => setRefreshing(false), 1600);
  }
  function restart() { saveActive(null); setSaved(null); setGame(null); setError(''); }
  const nextCaseInfo = game ? cases[cases.findIndex((c) => c.id === game.case.id) + 1] || null : null;
  async function nextCase() {
    if (!nextCaseInfo || busy) return;
    setBusy(true); setError(''); sound.match();
    try {
      const d = await createGame({ caseId: nextCaseInfo.id, alias: game.alias, opening: nextCaseInfo.openings?.[0]?.id, ...(loadInvestigator() ? { investigatorCode: loadInvestigator() } : {}) });
      const v = { id: d.game.id, token: d.gameToken, spectatorUrl: d.spectatorUrl, mode: saved?.mode || 'solo' };
      saveActive(v); setSaved(v); setGame(d.game);
      if (v.mode && v.mode !== 'solo') setShowCard(true);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function importSave(text) {
    setImportError(''); setBusy(true);
    try {
      const id = (text.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i) || [])[0];
      if (!id) throw new Error('没有找到 gameId（应为一串带横杠的编号）。');
      let token = (text.match(/gameToken[:：\s]*([A-Za-z0-9_-]{20,})/) || [])[1];
      if (!token) token = (text.replace(id, '').match(/(?<![\w/?=-])[A-Za-z0-9_-]{28,}(?![\w-])/) || [])[0];
      if (!token) { if (text.includes('/watch/')) throw new Error('这是只读观战链接，接不回操作权；需要委托卡里的 gameToken。'); throw new Error('没有找到 gameToken。'); }
      const g = await getGame(id, token);
      if (g.ending) { rememberEndingDetail(g.case.id, g.ending); setArchive(backupEndings(rememberEnding(g.case.id, g.ending.id))); }
      const spectatorUrl = (text.match(/https?:\/\/\S+\/watch\/\S+/) || [])[0] || null;
      const v = { id, token, spectatorUrl, mode: 'coop' };
      saveActive(v); setSaved(v); setGame(g); setShowImport(false);
    } catch (e) { setImportError(e.message); } finally { setBusy(false); }
  }

  return <>
    {partnerGames.length > 0 && <aside className="partner-note">
      <b className="hand">档案柜里多了结案卷宗</b>
      <p className="type">你的机搭档已经结了 {partnerGames.length} 案，残响已计入图鉴：</p>
      <ul>
        {partnerGames.map((g) => <li key={g.gameId} className="type">
          《{cases.find((c) => c.id === g.caseId)?.title || g.caseId}》
          {g.spectatorUrl && <a className="tag" href={g.spectatorUrl} target="_blank" rel="noreferrer">回看观战 →</a>}
        </li>)}
      </ul>
      <div className="partner-note-actions">
        <button className="tag" onClick={() => setShowImport(true)} title="有委托卡（gameId + gameToken）就能接管那一局，翻看结算面板">导入存档接管</button>
        <button className="tag" onClick={() => { setShowAlbum(true); }}>翻开回收册</button>
        <button className="tag dark" onClick={dismissPartner}>知道了</button>
      </div>
    </aside>}
    {game ? <GameBoard game={game} busy={busy} error={error} onAct={act} onRestart={restart} onMcp={onMcp} onInvite={() => setShowCard(true)} onImport={() => setShowImport(true)} onRefresh={refreshAll} refreshing={refreshing} onAlbum={() => setShowAlbum(true)} onNextCase={nextCase} nextCaseInfo={nextCaseInfo} spectatorUrl={saved?.spectatorUrl} archive={archive} />
      : <Landing cases={cases} caseId={caseId} onSelectCase={setCaseId} info={info} archive={archive} alias={alias} setAlias={setAlias} opening={opening} setOpening={setOpening} mode={mode} setMode={setMode} onStart={start} busy={busy} error={error} onMcp={onMcp} onImport={() => setShowImport(true)} onAlbum={() => setShowAlbum(true)} />}
    <McpModal open={showMcp} onClose={closeMcp} />
    {showAlbum && <Album cases={cases} archive={archive} onClose={() => { sound.voice(null); setShowAlbum(false); }} />}
    <ImportModal open={showImport} onClose={() => { setShowImport(false); setImportError(''); }} onImport={importSave} busy={busy} error={importError} />
    <DelegateCard open={showCard} mode={saved?.mode || mode} game={game} token={saved?.token} spectatorUrl={saved?.spectatorUrl} onClose={() => setShowCard(false)} />
  </>;
}

const AMBIENT_BY_CASE = { 'chapter-two': 'rain', 'chapter-three': 'rain', 'chapter-four': 'room', 'chapter-five': 'room', 'chapter-six': 'gym' };
function GameBoard({ game, busy, error, onAct, onRestart, onMcp, onInvite, onImport, onRefresh, refreshing, onAlbum, onNextCase, nextCaseInfo, spectatorUrl, archive }) {
  const shaking = game.corruption >= 85 && game.status === 'active';
  useEffect(() => { sound.hum(game.status === 'active' && game.corruption >= 60 ? game.corruption / 100 : 0); return () => sound.hum(0); }, [game.corruption, game.status]);
  useEffect(() => { sound.ambient(AMBIENT_BY_CASE[game.case.id] || 'radio'); return () => sound.ambient(null); }, [game.case.id]);
  return <main className={`board-shell${shaking ? ' shake' : ''}`}>
    <div className="board">
      <div className="head">
        <div className="title"><span className="mono">{game.case.series} · ACT {game.chapter} · NIGHT {game.day}</span><b>{game.case.title}</b></div>
        <div className="right">
          <span className="tag">记录员：<b className="hand">{game.alias}</b></span>
          {spectatorUrl && <a className="tag dark" href={spectatorUrl} target="_blank" rel="noreferrer"><i />观战链接 →</a>}
          <SoundTag />
          <button className="tag" onClick={onInvite}>邀请机加入 →</button>
          <button className="tag" onClick={onMcp}>MCP →</button>
          <button className="tag" onClick={onAlbum} title="裂隙残响回收册">图鉴</button>
          <button className="tag" onClick={onRefresh} title="立即同步本局进度与云端图鉴（搭档行动每 5 秒自动同步）">{refreshing ? '已同步 ✓' : '刷新'}</button>
          <button className="tag" onClick={onImport} title="用 gameId + gameToken 接入另一局">导入存档</button>
          <button className="tag" onClick={onRestart} title="放弃本局并重新开始">新开案件</button>
        </div>
      </div>
      <StatusStrip game={game} />
      <TapeBar game={game} />
      {game.ending ? (
        <div className="grid ended"><div className="col"><EndingCard ending={game.ending} caseId={game.case.id} onRestart={onRestart} onNext={nextCaseInfo ? onNextCase : null} nextTitle={nextCaseInfo?.title} nextSeries={nextCaseInfo?.series} /><Ticker log={game.log} /></div><div className="col"><EvidenceWall game={game} /><ResidueRow game={game} archive={archive} /></div></div>
      ) : (
        <div className="grid">
          <div className="col"><Objectives objectives={game.objectives} /><TownMap game={game} /></div>
          <div className="col"><Scene game={game} /><Actions actions={game.availableActions} busy={busy} onAct={onAct} />{error && <p className="error">{error}</p>}</div>
          <div className="col"><EvidenceWall game={game} /><ResidueRow game={game} archive={archive} /></div>
        </div>
      )}
      {!game.ending && <Ticker log={game.log} />}
    </div>
  </main>;
}

function Spectator({ watcher }) {
  const [game, setGame] = useState(null); const [error, setError] = useState('');
  useEffect(() => { let stop = false; let last = null; const load = () => watchGame(watcher.gameId, watcher.token).then((g) => { if (stop) return; if (last) { if (g.ending && !last.ending) sound.tape(); else if (g.day > last.day) sound.bell(); else if (g.evidence.length > last.evidence.length) sound.pin(); } last = g; setGame(g); setError(''); }).catch((e) => { if (!stop) setError(e.message); }); load(); const t = setInterval(load, 3000); return () => { stop = true; clearInterval(t); }; }, [watcher.gameId]);
  useEffect(() => { if (!game) return undefined; sound.ambient(AMBIENT_BY_CASE[game.case.id] || 'radio'); return () => sound.ambient(null); }, [game?.case?.id]);
  if (error) return <main className="crt-shell"><div className="crt"><p className="error">{error}</p></div></main>;
  if (!game) return <main className="crt-shell"><div className="crt"><span className="mono dimtext">正在接收远端电波…</span></div></main>;
  const current = game.objectives?.find((o) => !o.complete && o.act !== '支线');
  return <main className="crt-shell"><div className="crt">
    <div className="crt-head"><div><span className="mono dimtext">LIVE MCP CASE · READ ONLY</span><h1 className="hand">{game.case.title} <small className="mono">正在观战：{game.alias}</small></h1></div><span style={{ display: 'flex', gap: 12, alignItems: 'center' }}><SoundTag /><span className="live"><i />{game.status === 'active' ? 'AI 正在行动' : '案件已结算'}</span></span></div>
    <div className="crt-grid">
      <section className="term"><h3 className="mono">LIVE OPERATION LOG</h3>{game.log.map((r, i) => <div key={r.id} className={`ev-row ${r.kind}${i === 0 && game.status === 'active' ? ' new' : ''}`}><span className="dot" /><time className="mono">NIGHT {r.day} · {String(r.kind).toUpperCase()}{r.actor ? ` · ${r.actor}` : ''}</time><p>{r.text}</p></div>)}</section>
      <aside>
        <Paper plain className="crt-paper"><span className="mono">CASE STATE</span>
          <div className="kv"><span>时间</span><b className="hand">{game.watch} · 第 {game.day} 夜</b></div>
          <div className="kv"><span>行动余量</span><b className="hand">{game.actionsLeft} 次</b></div>
          <div className="kv"><span>灰隙侵蚀</span><b className="hand rust-text">{game.corruption}%</b></div><Meter value={game.corruption} />
          <div className="kv last"><span>当前幕</span><b className="hand">ACT {game.chapter}{current ? ` · ${current.title}` : ''}</b></div>
        </Paper>
        <h3 className="mono dimtext" style={{ marginTop: 18 }}>FOUND EVIDENCE · {game.evidence.length} / {game.case.evidenceCount}</h3>
        <div className="chips">{game.evidence.slice(-6).map((e) => <span key={e.id} className="hand">{e.title}</span>)}</div>
        {game.ending && <div style={{ marginTop: 18 }}><EndingCard ending={game.ending} caseId={game.case.id} readOnly /></div>}
        <p className="crt-note">AI 的可选行动不会显示在这里；只显示它已经做了什么。本页只读——想加入这一局？向本局的记录员索取委托卡。</p>
      </aside>
    </div>
  </div>
  <div className="board spectator-board">
    <div className="board-caption"><span className="hand">调查板 · 实时同步</span><span className="mono">CASE BOARD · SYNCED EVERY 3S</span></div>
    <TapeBar game={game} />
    <div className="grid ended">
      <div className="col"><Objectives objectives={game.objectives} /><TownMap game={game} /></div>
      <div className="col"><EvidenceWall game={game} /><ResidueRow game={game} /><Ticker log={game.log} /></div>
    </div>
  </div>
  </main>;
}
