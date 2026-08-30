import { useEffect, useState } from 'react';
import { Seal } from './props.jsx';
import { sound } from './audio.js';
import { ENDING_TAPES } from './voices.js';
import { loadArchive, loadEndingDetails, mergeAlbumBackup, loadInvestigator, saveInvestigator, issueInvestigator, getInvestigator, importInvestigator } from './api.js';

const SEAL_GLYPH = ['list', 'tapeA', 'badge', 'hidden', 'ticket', 'bell'];
const mergeAlbumBackupReadArchive = () => JSON.parse(localStorage.getItem('rift-archive:archive') || '{}');
const CASES_PER_SPREAD = 2;

export default function Album({ cases, archive, onClose }) {
  const details = loadEndingDetails();
  // 打开册子时锁住背景页滚动，否则滚册子会连着滚底下的开案页
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);
  // 每次翻开册子都和云端图鉴对一次账：拉下云端结局并入本机，再把本机独有的推上去。
  // 之前只在页面加载时拉一次，AI 刚拿的结局要刷新页面才看得到。
  const [arch, setArch] = useState(archive);
  useEffect(() => {
    const c = loadInvestigator();
    if (!c) return;
    getInvestigator(c).then(async (d) => {
      mergeAlbumBackup({ archive: d.endings });
      const merged = loadArchive();
      setArch(merged);
      await importInvestigator(c, merged).catch(() => {});
    }).catch(() => {});
  }, []);
  const [spread, setSpread] = useState(0);
  const [playing, setPlaying] = useState(null);
  const [msg, setMsg] = useState('');
  const [code, setCode] = useState(loadInvestigator());
  const [busyCode, setBusyCode] = useState(false);
  const spreads = [];
  for (let i = 0; i < cases.length; i += CASES_PER_SPREAD) spreads.push(cases.slice(i, i + CASES_PER_SPREAD));
  const total = cases.reduce((n, c) => n + (c.archive?.length || 0), 0);
  const got = cases.reduce((n, c) => n + (arch[c.id] || []).length, 0);

  const play = async (cid, eid) => {
    const key = `${cid}/${eid}`;
    if (playing === key) { await sound.voice(null); setPlaying(null); return; }
    const started = await sound.voice(ENDING_TAPES(cid, eid), () => setPlaying(null));
    setPlaying(started ? key : null);
  };
  const doExport = () => {
    const data = JSON.stringify({ archive, details: loadEndingDetails() });
    if (navigator.clipboard?.writeText) { navigator.clipboard.writeText(data); setMsg('图鉴备份已复制，请粘贴保存到任意安全的地方。'); }
    else window.prompt('复制下面的图鉴备份', data);
  };
  const claimCode = async () => {
    setBusyCode(true);
    try { const c = await issueInvestigator(); saveInvestigator(c); setCode(c); await importInvestigator(c, loadArchive()); setMsg('编号已申领，本机图鉴已上传。抄下编号，任何设备输入即可恢复。'); }
    catch (e) { setMsg(e.message); } finally { setBusyCode(false); }
  };
  const enterCode = async () => {
    const t = window.prompt('输入你的调查员编号（DB- 开头）：');
    if (!t) return; setBusyCode(true);
    try { const c = t.trim(); const d = await getInvestigator(c); saveInvestigator(c); setCode(c); mergeAlbumBackup({ archive: d.endings }); await importInvestigator(c, mergeAlbumBackupReadArchive()); setMsg('编号已接入，云端与本机图鉴已合并。'); setTimeout(() => window.location.reload(), 900); }
    catch (e) { setMsg(e.message === '编号无效' ? '编号无效，检查有没有抄错。' : e.message); } finally { setBusyCode(false); }
  };
  const copyCode = () => { navigator.clipboard?.writeText(code); setMsg('编号已复制。'); };
  const forgetCode = () => { if (window.confirm('仅从本机移除编号（云端图鉴保留，重新输入编号即可恢复）？')) { saveInvestigator(''); setCode(''); } };
  const doImport = () => {
    const t = window.prompt('粘贴之前复制的图鉴备份：');
    if (!t) return;
    try { mergeAlbumBackup(JSON.parse(t)); setMsg('备份已并入，重新打开图鉴生效。'); setTimeout(() => window.location.reload(), 900); }
    catch { setMsg('备份格式不对，检查是否完整粘贴。'); }
  };

  return (
    <div className="album-backdrop" onClick={onClose}>
      <div className="album" onClick={(e) => e.stopPropagation()}>
        <header className="album-head">
          <div><span className="mono">RESIDUE LEDGER · DUSK BAY</span><b className="hand">裂隙残响回收册</b></div>
          <span className="mono">已回收 {got} / {total}</span>
          <button className="close" onClick={onClose}>×</button>
        </header>
        <div className="album-book">
          {(spreads[spread] || []).map((c) => {
            const owned = new Set(arch[c.id] || []);
            const det = details[c.id] || {};
            return (
              <section className="album-page" key={c.id}>
                <span className="mono">{c.series}</span>
                <h3 className="hand">{c.title}</h3>
                <div className="album-grid">
                  {(c.archive || []).map((e, i) => {
                    const has = owned.has(e.id);
                    const d = det[e.id];
                    const title = has ? (d?.title || e.title) : e.title;
                    const key = `${c.id}/${e.id}`;
                    return (
                      <button type="button" className={`album-slot${has ? ' found' : ''}`} key={e.id} disabled={!has} onClick={() => has && play(c.id, e.id)} title={has ? '播放档案结算录音' : e.hint}>
                        <Seal glyph={has ? SEAL_GLYPH[i % SEAL_GLYPH.length] : 'hidden'} size={54} dim={!has} />
                        <b className="hand">{has ? title : '未回收'}</b>
                        <small>{has ? (d?.fragment || e.fragment) : e.hint}</small>
                        {has && <em className="mono">{playing === key ? '停带' : '结算录音'}</em>}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
        <div className="album-code type">
          {code ? <>
            <span className="mono">调查员编号</span>
            <b>{code}</b>
            <button className="tag type" onClick={copyCode}>复制</button>
            <button className="tag type" onClick={forgetCode}>本机移除</button>
          </> : <>
            <span className="mono">跨设备保存图鉴</span>
            <button className="tag type" disabled={busyCode} onClick={claimCode}>申领调查员编号</button>
            <button className="tag type" disabled={busyCode} onClick={enterCode}>已有编号？输入</button>
          </>}
        </div>
        <footer className="album-foot">
          <button className="tag type" disabled={spread === 0} onClick={() => { sound.pin(); setSpread(spread - 1); }}>‹ 前一页</button>
          <span className="album-dots">{spreads.map((_, i) => <i key={i} className={i === spread ? 'on' : ''} />)}</span>
          <button className="tag type" disabled={spread >= spreads.length - 1} onClick={() => { sound.pin(); setSpread(spread + 1); }}>后一页 ›</button>
          <span className="album-backup">
            <button className="tag type" onClick={doExport}>誊抄备份</button>
            <button className="tag type" onClick={doImport}>誊入备份</button>
          </span>
        </footer>
        {msg && <p className="album-msg type">{msg}</p>}
      </div>
    </div>
  );
}
