import { useState } from 'react';
import { sound } from './audio.js';
// Shared physical props: paper, tape, stamps, wax seals, matches.
export function Paper({ className = '', plain = false, tape, children, style }) {
  return <div className={`paper${plain ? ' plain' : ''} ${className}`} style={style}>{tape && <span className="tape" style={tape} />}{children}</div>;
}
export function Stamp({ blue, children }) { return <span className={`stamp${blue ? ' blue' : ''}`}>{children}</span>; }

const SEAL_GLYPHS = {
  list: 'M20 18h24M20 26h24M20 34h16M20 42h20',
  tapeA: 'M32 20a12 12 0 1 0 0 24a12 12 0 1 0 0-24M32 28v8',
  badge: 'M32 16l14 6v12c0 8-6 14-14 18c-8-4-14-10-14-18V22z',
  hidden: 'M32 20v16M32 44v2',
  tower: 'M32 48L24 58M32 48l8 10M32 48V20M14 22q-6 8 0 16M50 22q6 8 0 16',
  ticket: 'M16 22h32v20H16zM24 22v20M40 22v20',
  bell: 'M22 40h20l-3-6v-8a7 7 0 0 0-14 0v8zM29 46h6',
};
export function Seal({ glyph = 'tower', size = 64, dim = false, title }) {
  return <span className={`seal${dim ? ' dim' : ''}`} style={{ width: size, height: size }} title={title}><svg viewBox="0 0 64 64"><path d={SEAL_GLYPHS[glyph] || SEAL_GLYPHS.tower} /></svg></span>;
}
export function Matches({ total, left }) { return <span className="matches">{Array.from({ length: total }, (_, i) => <i key={i} className={`match${i >= left ? ' used' : ''}`} />)}</span>; }
export function Dots({ value, max = 3 }) { return <b className="dots">{Array.from({ length: max }, (_, i) => <i key={i} className={i < value ? 'on' : ''} />)}</b>; }
export function Meter({ value, tick, cls = '' }) { return <span className={`meter ${cls}${tick ? ' tick' : ''}`}><i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></span>; }

export function SoundTag() {
  const [bg, setBg] = useState(sound.bg);
  const [fx, setFx] = useState(sound.fx);
  return <>
    <button className={`tag sound-tag type${bg ? '' : ' off'}`} title="环境背景音开关" onClick={() => setBg(sound.toggleBg())}>背景音 {bg ? 'ON' : 'OFF'}</button>
    <button className={`tag sound-tag type${fx ? '' : ' off'}`} title="磁带与界面音效开关" onClick={() => setFx(sound.toggleFx())}>音效 {fx ? 'ON' : 'OFF'}</button>
  </>;
}
