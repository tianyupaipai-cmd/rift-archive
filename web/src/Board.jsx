import { useState } from 'react';
import { Paper, Stamp, Seal, Matches, Dots, Meter } from './props.jsx';
import { sound } from './audio.js';
import { WITNESS_TAPES, ENDING_TAPES } from './voices.js';
import { GUIDE_URL } from './api.js';

const SEAL_GLYPH = ['list', 'tapeA', 'badge', 'hidden', 'ticket', 'bell'];
const matchesFor = (cost) => Math.max(1, Math.min(4, Math.ceil((cost || 0) / 2)));
const actionKind = (a) => (a.group === '终局' ? 'final' : a.group === '抉择' ? 'choice' : a.side || /支线|母带|生日卡|火车票|票亭|儿科|失物/.test(`${a.group}${a.label}`) ? 'side' : '');

const TRUST_LABELS = { order: '秩序', sensitive: '感知', town: '镇民', record: '记录', responsibility: '责任', memory: '记忆', time: '时间', custody: '保管', access: '授权', return: '归还', presence: '在场', practice: '演练', future: '将来' };
export function StatusStrip({ game }) {
  const c = game.corruption;
  return <div className={`status${c >= 60 ? ' rust' : ''}`}>
    <div className="stat"><span className="k">时间</span><span className="v hand">{game.watch} <em>· 第 {game.day} 夜</em></span></div>
    <div className="stat"><span className="k">行动余量</span><Matches total={3} left={game.actionsLeft} /></div>
    <div className="stat"><span className="k">灰隙侵蚀</span><span className="v hand"><em>{c}%</em> <small>{c >= 85 ? '镇子开始抖动' : c >= 60 ? '锈蚀正在蔓延' : '100% 将强制结算'}</small></span><Meter value={c} tick /></div>
    <div className="stat"><span className="k">信任</span><span className="trust type">{Object.entries(game.trust || {}).map(([k, v]) => <span key={k}>{TRUST_LABELS[k] || k} <Dots value={v || 0} /></span>)}</span></div>
  </div>;
}

const runBack = (c, i) => { let n = 1; while (c[i - n] && c[i - n].category === c[i].category) n += 1; return n; };
export function TapeBar({ game }) {
  const catalog = game.case.evidenceCatalog || [];
  const have = new Set(game.evidence.map((e) => e.id));
  const total = game.case.evidenceCount || catalog.length || game.evidence.length;
  // group separators whenever category changes in catalog order
  const slots = [];
  const run = (i) => { let n = 1; while (catalog[i + n] && catalog[i + n].category === catalog[i].category) n += 1; return n; };
  catalog.forEach((e, i) => { const prev = catalog[i - 1]; const changed = prev && prev.category !== e.category; if (changed && (['破译', '支线'].includes(e.category) || prev.category === '破译' || run(i) > 1 || runBack(catalog, i - 1) > 1)) slots.push(<i key={`s${i}`} className="slot sep" />); slots.push(<i key={e.id} className={`slot${have.has(e.id) ? ' on' : ''}`} data-l={e.category?.[0] || ''} title={have.has(e.id) ? e.title : e.category} />); });
  return <div className="tapebar"><span className={`reel${game.status === 'active' ? ' spin' : ''}`} /><span className="mono">EVIDENCE TAPE</span><div className="slots">{slots}</div><span className="counter">{String(game.evidence.length).padStart(2, '0')} / {String(total).padStart(2, '0')}</span><span className="reel" /></div>;
}

export function Objectives({ objectives = [] }) {
  const firstOpen = objectives.find((o) => !o.complete && o.act !== '支线');
  return <Paper className="objs" tape={{ left: '35%', top: -10 }}>
    <h3 className="hand">案件目标</h3>
    {objectives.map((o) => { const locked = !o.complete && o !== firstOpen && o.act !== '支线' && /才会|之后|拼合后/.test(o.detail); return <article key={o.id} className={locked ? 'locked' : ''}><b><span className={`chk${o.complete ? ' done' : o === firstOpen ? ' cur' : ''}`} />{o.title}<span className="ep">{o.act === '支线' ? '支线' : `NIGHT ${o.act}`}</span></b><small>{o.detail}</small></article>; })}
  </Paper>;
}

const MAP_TITLES = { 'chapter-one': '暮湾镇', 'chapter-two': '暮湾旧站', 'chapter-three': '暮湾河道', 'chapter-four': '暮湾法院', 'chapter-five': '暮湾图书馆', 'chapter-six': '暮湾体育馆' };
const ANCHORS = [[40, 42], [120, 50], [205, 74], [135, 120], [40, 198], [222, 192], [60, 120], [190, 150]];
const ROADS = 'M20 40C60 60 80 30 120 50S180 90 220 70M120 50C100 90 140 120 110 160S60 190 40 200M110 160C150 150 190 170 225 195';
export function TownMap({ game }) {
  const openGroups = new Set((game.availableActions || []).map((a) => a.group));
  const isWarn = (l) => /tower|platform|gate|sealing|center_court|水塔|月台|闸控|封存室|中央长桌/.test(`${l.id}${l.title}`);
  return <div className="map"><span className="mono">{MAP_TITLES[game.case.id] || '暮湾镇'} · DUSK BAY</span>
    <svg viewBox="0 0 240 210"><path className="road" d={ROADS} />
      {game.locations.map((l, i) => { const [x, y] = ANCHORS[i % ANCHORS.length]; const active = [...openGroups].some((g) => l.title.includes(g) || g.includes(l.title.slice(0, 2))); return <g key={l.id}><title>{l.hint}</title>{active && <circle className="here" cx={x} cy={y} r="12" />}<circle className={`pin${isWarn(l) ? ' warn' : active ? '' : ' off'}`} cx={x} cy={y} r={isWarn(l) ? 5 : 4} /><text x={x > 150 ? x - 9 : x + 9} y={y - 7} textAnchor={x > 150 ? 'end' : 'start'}>{l.title}{isWarn(l) ? ' · 危险' : ''}</text></g>; })}
      <text x="12" y="120" className="map-note">时钟停在 {game.watch}</text>
    </svg></div>;
}

export function Scene({ game }) {
  const latest = game.log[0];
  const newest = game.evidence[game.evidence.length - 1];
  const kindTitle = { opening: '异常开始', reveal: '真相折返', clock: '夜色翻页', ending: '案件结算', afterword: '余波', carry: '上一案的回响' }[latest?.kind] || (game.chapter === 2 ? '第二夜证词' : game.chapter === 3 ? '终局抉择' : '调查进展');
  return <Paper className="scene" tape={{ right: 60, top: -10, transform: 'rotate(5deg)' }}>
    <span className="mono">CURRENT RECORD · ACT {game.chapter}</span>
    <h2 className="hand">{kindTitle} <Stamp blue>NIGHT {game.day}</Stamp>{latest?.actor && <span className="actor-tag type">✎ {latest.actor}</span>}</h2>
    <p className="copy hand">{latest?.text}</p>
    {newest && latest?.kind !== 'opening' && <div className="ev"><span className="mono">最新证据</span><b className="hand">{newest.title}</b><span className="ev-detail">{newest.detail}</span></div>}
  </Paper>;
}

export function Actions({ actions = [], busy, onAct }) {
  if (!actions.length) return null;
  return <div className="actions"><span className="mono">可执行行动 · 火柴 = 侵蚀代价</span>
    {actions.map((a) => <button key={a.id} className={`ticket act ${actionKind(a)}`} disabled={busy} onClick={() => onAct(a.id)}><span className="g">{a.group}</span><b>{a.label}</b><small>{a.note}</small>{a.cost > 0 && <span className="cost">{Array.from({ length: matchesFor(a.cost) }, (_, i) => <i key={i} />)}</span>}</button>)}
  </div>;
}

export function EvidenceWall({ game, compact = false }) {
  const catalog = game.case.evidenceCatalog?.length ? game.case.evidenceCatalog : game.evidence;
  const have = new Map(game.evidence.map((e) => [e.id, e]));
  const total = game.case.evidenceCount || catalog.length;
  const [playingId, setPlayingId] = useState(null);
  const tapes = WITNESS_TAPES[game.case.id] || {};
  const play = async (id) => { const started = await sound.voice(tapes[id].url, () => setPlayingId(null)); setPlayingId(started ? id : null); };
  return <div className="wall-wrap"><div className="wall-head"><span className="hand">证据墙</span><span className="mono">{game.evidence.length} / {total}</span></div>
    <div className={`wall${compact ? ' compact' : ''}`}>
      {catalog.map((c) => { const e = have.get(c.id); return <div key={c.id} className={`card${e ? '' : ' unknown'}`}><i className="pin" /><span className="cat">{c.category}</span><b className="hand">{c.title}</b>{e ? <p>{e.detail}</p> : <span className="q hand">?</span>}{e && tapes[c.id] && <button className={`tapebtn mini type${playingId === c.id ? ' playing' : ''}`} onClick={() => play(c.id)}><i />{playingId === c.id ? '停带' : `${tapes[c.id].who} 的录音`}</button>}</div>; })}
    </div></div>;
}

export function ResidueRow({ game, archive }) {
  const list = game.case.archive || [];
  const unlocked = new Set([...(archive?.[game.case.id] || []), game.ending?.id].filter(Boolean));
  return <div className="residue"><span className="hand">裂隙残响 · 已回收 {[...unlocked].filter((id) => list.some((e) => e.id === id)).length} / {list.length}</span>
    <div className="residue-seals">{list.map((e, i) => <Seal key={e.id} glyph={unlocked.has(e.id) ? SEAL_GLYPH[i % SEAL_GLYPH.length] : 'hidden'} size={46} dim={!unlocked.has(e.id)} title={unlocked.has(e.id) ? e.title : e.hint} />)}</div></div>;
}

export function Ticker({ log = [] }) {
  const rows = log.slice(1, 4);
  return <div className="ticker type"><span className="mono">RECENT SIGNALS</span>{rows.length ? rows.map((r, i) => <p key={r.id} className={i > 0 ? 'dim' : ''}><b>NIGHT {r.day} · {String(r.kind).toUpperCase()}{r.actor ? ` · ${r.actor}` : ''}</b>{r.text}</p>) : <p className="dim"><b>—</b>还没有更早的记录。</p>}</div>;
}

export function EndingCard({ ending, caseId, onRestart, onNext, nextTitle, nextSeries, readOnly }) {
  const [playing, setPlaying] = useState(false);
  const tapeUrl = caseId ? ENDING_TAPES(caseId, ending.id) : null;
  const playEnding = async () => { const started = await sound.voice(tapeUrl, () => setPlaying(false)); setPlaying(started); };
  return <Paper className="ending" tape={{ left: '45%', top: -10 }}>
    <span className="mono">CASE RESOLVED</span>
    <h2 className="hand">{ending.hidden && <Stamp>隐藏结局</Stamp>} {ending.title}</h2>
    <p className="copy hand">{ending.summary}</p>
    {tapeUrl && <button className={`tapebtn type${playing ? ' playing' : ''}`} onClick={playEnding}><i />{playing ? '停带' : '播放档案结算录音'}</button>}
    <div className="fragment"><Seal glyph={ending.hidden ? 'tapeA' : 'list'} size={56} /><div><span className="mono">获得裂隙残响</span><b className="hand">{ending.fragment}</b>{ending.bonusFragments?.length > 0 && <small>额外回收：{ending.bonusFragments.join('、')}</small>}</div></div>
    {!readOnly && <div className="ending-actions">
      {onNext && <button className="btn hand" onClick={onNext}>移交下一案 · {nextTitle} →</button>}
      <button className="btn hand" onClick={onRestart}>探索另一条时间线 →</button>
    </div>}
    {!readOnly && onNext && <p className="ending-next-note type">{nextSeries}将沿用本局署名与模式开启；搭档局会生成新的委托卡。</p>}
    {!readOnly && GUIDE_URL && <a className="guide-tag type" href={GUIDE_URL} target="_blank" rel="noreferrer">完整调查攻略 · 含全部结局与支线获取路线 →</a>}
  </Paper>;
}
