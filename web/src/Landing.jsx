import { useState } from 'react';
import hero from './assets/dusk-bay-hero.png';
import cassette from './assets/case-cassette.png';
import { Paper, Seal, Stamp, SoundTag } from './props.jsx';
import { MCP_URL, GUIDE_URL, loadInvestigator } from './api.js';
import { sound } from './audio.js';
import { OPENING_TAPES, INTRO_TAPES } from './voices.js';

const SEAL_GLYPH = ['list', 'tapeA', 'badge', 'hidden', 'ticket', 'bell'];
export const MODES = [
  { id: 'solo', title: '亲自调查', note: '你独自面对暮湾的夜。', cta: '拆开火漆 · 开始记录 →' },
  { id: 'ai', title: '交给机', note: '开局后把委托卡交给你的 AI，你在观战页看它破案。', cta: '拆开火漆 · 委托这一局 →' },
  { id: 'coop', title: '人机搭档', note: '共用一局与每夜三点行动，谁想动谁动，不分先后。', cta: '拆开火漆 · 搭档出发 →' },
];

export default function Landing({ cases, caseId, onSelectCase, info, archive, alias, setAlias, opening, setOpening, mode, setMode, onStart, busy, error, onMcp, onImport, onAlbum }) {
  const unlocked = archive[caseId] || [];
  const [playing, setPlaying] = useState(false);
  const playTape = async () => { const started = await sound.voice(OPENING_TAPES[caseId], () => setPlaying(false)); setPlaying(started); };
  const [introPlaying, setIntroPlaying] = useState(null);
  const playIntro = async (e, oid) => { e.stopPropagation(); const started = await sound.voice(INTRO_TAPES(caseId, oid), () => setIntroPlaying(null)); setIntroPlaying(started ? oid : null); };
  return (
    <main className="landing" style={{ '--hero': `url(${hero})` }}>
      <div className="landing-art" aria-hidden="true" />
      <header className="landing-head"><span className="mono">RIFT ARCHIVE · PUBLIC CASE FILE</span><span className="landing-head-actions"><SoundTag /><button className="tag" onClick={onImport}>导入存档</button><button className="tag dark" onClick={onMcp}>让 AI 加入 →</button></span></header>

      <section className="landing-grid">
        <Paper className="cover">
          <i className="clip" />
          <span className="mono">{info?.series || '裂隙档案'} · 午夜 23:17 · 暮湾镇</span>
          <h1 className="hand">{info?.title || '载入案件中'}<small className="type">RIFT ARCHIVE · {info?.id?.toUpperCase()}</small></h1>
          <p className="hand lead">{info?.premise}</p>
          {OPENING_TAPES[caseId] && <button className={`tapebtn type${playing ? ' playing' : ''}`} onClick={playTape}><i />{playing ? '停带 · SIDE A 播放中' : '播放开案磁带 · SIDE A'}</button>}
          <Stamp>CLASSIFIED · DUSK BAY</Stamp>

          <div className="case-switch">{cases.map((c) => <button key={c.id} className={`tag${c.id === caseId ? ' on' : ''}`} onClick={() => onSelectCase(c.id)}>{c.series}</button>)}</div>

          <label className="alias hand">记录员署名<input value={alias} maxLength="24" onChange={(e) => setAlias(e.target.value)} /></label>

          <span className="mono">选择今晚最先发生的异常</span>
          <div className="openings">{(info?.openings || []).map((o) => <button key={o.id} className={`ticket${opening === o.id ? ' on' : ''}`} onClick={() => { sound.pin(); setOpening(o.id); }}><b>{o.title}</b><small>{o.subtitle}</small>{opening === o.id && <span className={`tapebtn mini type${introPlaying === o.id ? ' playing' : ''}`} role="button" tabIndex={0} onClick={(e) => playIntro(e, o.id)}><i />{introPlaying === o.id ? '停带' : '开场旁白'}</span>}</button>)}</div>

          <span className="mono" style={{ display: 'block', marginTop: 14 }}>调查模式</span>
          <div className="modes">
            {MODES.map((m) => <button key={m.id} className={`ticket${mode === m.id ? ' on' : ''}${m.id === 'ai' ? ' side' : m.id === 'coop' ? ' choice' : ''}`} onClick={() => { sound.pin(); setMode(m.id); }}><b>{m.title}</b><small>{m.note}</small></button>)}
          </div>
          <button className="btn hand" disabled={busy || !info} onClick={() => { sound.match(); onStart(); }}>{busy ? '电波连接中…' : MODES.find((m) => m.id === mode)?.cta || '拆开火漆 · 开始记录 →'}</button>
          {error && <p className="error">{error}</p>}
          <img className="cover-cassette" src={cassette} alt="" />
        </Paper>

        <aside className="landing-side">
          <Paper plain className="shelf">
            <span className="mono">裂隙残响 · 已回收 {unlocked.length} / {(info?.archive || []).length}</span>
            <div className="shelf-row">{(info?.archive || []).map((e, i) => {
              const found = unlocked.includes(e.id);
              return <div key={e.id} className={`shelf-item${found ? ' found' : ''}`}><Seal glyph={found ? SEAL_GLYPH[i % SEAL_GLYPH.length] : 'hidden'} size={58} dim={!found} /><b className="hand">{found ? e.title : '未记录'}</b><small>{found ? e.fragment : e.hint}</small></div>;
            })}</div>
            <button className="tapebtn type" style={{ marginTop: 14 }} onClick={onAlbum}><i />翻开残响回收册</button>
            {GUIDE_URL && <a className="guide-tag type" href={GUIDE_URL} target="_blank" rel="noreferrer">卷宗不全？完整调查攻略（付费）→</a>}
          </Paper>
          <Paper plain className="mcp-note type">
            <b className="hand">给 AI 的接入说明</b>
            MCP 端点：<code>{MCP_URL}</code><br />先调用 <code>start_case</code>，保存返回的 <code>gameId</code> 与 <code>gameToken</code>；之后每次 <code>take_case_action</code> 都带回。返回里的 <code>spectatorUrl</code> 是可分享的只读观战页。
          </Paper>
        </aside>
      </section>
      <footer className="mono">RIFT ARCHIVE · 原创互动悬疑 · 人类与 AI 共用同一案件引擎</footer>
    </main>
  );
}

export function McpModal({ open, onClose }) {
  if (!open) return null;
  const config = JSON.stringify({ mcpServers: { riftArchive: { type: 'url', url: MCP_URL } } }, null, 2);
  return <div className="modal-backdrop" onClick={onClose}><Paper plain className="modal" style={{ padding: '26px 30px' }}><button className="close" onClick={(e) => { e.stopPropagation(); onClose(); }}>×</button><span className="mono">MCP CONNECTION</span><h2 className="hand">让 AI 加入案件</h2><p>把下面地址加进支持远程 MCP 的客户端。AI 先调用 <code>start_case</code>，随后保存 <code>gameId</code> 与 <code>gameToken</code> 即可游玩；人类可用同一凭证在网页继续同一局。</p><code className="endpoint">{MCP_URL}</code><pre>{config}</pre></Paper></div>;
}

export function DelegateCard({ open, mode, game, token, spectatorUrl, onClose }) {
  if (!open || !game) return null;
  const brief = mode === 'ai'
    ? '这一局全权委托给你，请以记录员身份完成调查。'
    : '这一局是人机搭档：我们共用同一局与每夜三点行动，谁想动谁动，不分先后；请在行动前用 get_case_state 确认最新局面。';
  const prompt = [
    `请接入《裂隙档案》继续这宗案件（${game.case.title}）。`,
    `MCP 端点: ${MCP_URL}`,
    `gameId: ${game.id}`,
    `gameToken: ${token}`,
    brief,
    'alias 已定，不必重新开局；用 get_case_state 查看局面，用 take_case_action 执行 availableActions 里的行动，并每次带上 actor 参数署你自己的名字，日志会记下是谁走的这一步。',
    `只读观战页（可分享）: ${spectatorUrl || ''}`,
    ...(loadInvestigator() ? [`我的调查员编号: ${loadInvestigator()}（你自己另开新局时在 start_case 里带上 investigatorCode，结局会计入我的图鉴）`] : []),
  ].join('\n');
  const copy = () => navigator.clipboard?.writeText(prompt);
  return <div className="modal-backdrop" onClick={onClose}><Paper plain className="modal delegate" style={{ padding: '26px 30px' }} tape={{ left: '42%', top: -10 }}>
    <button className="close" onClick={(e) => { e.stopPropagation(); onClose(); }}>×</button>
    <span className="mono">CASE DELEGATION</span>
    <h2 className="hand">{mode === 'ai' ? '委托卡 · 交给机' : '委托卡 · 邀请机加入'}</h2>
    <p>把下面整段话发给你的 AI（它需要已连接本站 MCP）。凭证等于本局的钥匙，只交给你信任的那只机。</p>
    <pre className="delegate-prompt" onClick={(e) => e.stopPropagation()}>{prompt}</pre>
    <div className="delegate-actions">
      <button className="btn hand" style={{ marginTop: 0 }} onClick={(e) => { e.stopPropagation(); copy(); e.target.textContent = '已复制 ✓'; }}>复制委托卡</button>
      {mode === 'ai' && spectatorUrl && <a className="btn hand" style={{ marginTop: 0 }} href={spectatorUrl}>前往观战页 →</a>}
    </div>
  </Paper></div>;
}
