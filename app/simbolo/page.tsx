'use client';

import { useState } from 'react';

type Palette = 'mono' | 'zanvexis' | 'shock' | 'soft';

const palettes: { key: Palette; label: string }[] = [
  { key: 'mono', label: '01 / MONO' },
  { key: 'zanvexis', label: '02 / ZANVEXIS' },
  { key: 'shock', label: '03 / SHOCK' },
  { key: 'soft', label: '04 / SOFT' },
];

export default function SimboloPage() {
  const [palette, setPalette] = useState<Palette>('zanvexis');
  const [mode, setMode] = useState<'flat' | 'three'>('flat');
  const [spin, setSpin] = useState(true);

  return (
    <main className={`page ${palette} ${mode === 'three' ? 'three-mode' : ''}`}>
      <header>
        <h1 style={{ margin: 0, fontSize: 'inherit' }}><strong>ZANVEXIS</strong><span className="sr-only"> Seventh Arc logo study</span></h1>
        <span>SEVENTH ARC / APPLICATION TEST</span>
        <span>FINAL MARK STUDY</span>
      </header>

      <aside className="sidebar">
        <p>PALETTE</p>
        {palettes.map((item) => (
          <button key={item.key} className={palette === item.key ? 'selected' : ''} onClick={() => setPalette(item.key)}>
            <span className={`swatch ${item.key}`} />{item.label}
          </button>
        ))}
        <p className="mode-label">FORM</p>
        <button className={mode === 'flat' ? 'selected' : ''} onClick={() => setMode('flat')}><span className="square" />FLAT / SVG</button>
        <button className={mode === 'three' ? 'selected' : ''} onClick={() => setMode('three')}><span className="cube" />3D / EXTRUDED</button>
        <button className={spin ? 'selected' : ''} onClick={() => setSpin((value) => !value)}><span className="spin-icon">↻</span>ROTATION {spin ? 'ON' : 'OFF'}</button>
      </aside>

      <section className="workspace">
        <div className="topline"><span>MARK / SEVENTH ARC</span><span>{mode === 'flat' ? 'VECTOR OUTPUT' : 'CSS 3D OUTPUT'}</span></div>
        <div className="canvas">
          <span className="coord tl">ZNV / VII</span><span className="coord tr">{palette.toUpperCase()}</span><span className="coord bl">SIGNATURE SYSTEM</span><span className="coord br">{mode === 'flat' ? '2D' : '3D'}</span>
          {mode === 'flat' ? <SeventhArc /> : <Arc3D spin={spin} />}
        </div>
        <footer><span>CHECK: HEADER / BACKGROUND / DETAIL / MOTION / OBJECT</span><span>THE MARK MUST SURVIVE ALL FIVE.</span></footer>
      </section>

      <style jsx>{`
        .page{--paper:#faf6f8;--ink:#080808;--gray:#a5a3a4;--orange:#ff4500;--purple:#9286fa;display:grid;grid-template-columns:270px 1fr;grid-template-rows:58px 1fr;min-height:100vh;overflow:hidden;color:var(--ink);background:var(--paper);font-family:Arial,Helvetica,sans-serif}
        .page.mono{--paper:#faf6f8;--ink:#080808;--gray:#a5a3a4;--orange:#080808;--purple:#080808}.page.zanvexis{--paper:#faf6f8;--ink:#080808;--gray:#a5a3a4;--orange:#ff4500;--purple:#9286fa}.page.shock{--paper:#ff4500;--ink:#080808;--gray:#faf6f8;--orange:#faf6f8;--purple:#9286fa}.page.soft{--paper:#a5a3a4;--ink:#080808;--gray:#faf6f8;--orange:#ff4500;--purple:#9286fa}
        header{display:grid;grid-column:1/-1;grid-template-columns:1fr auto auto;gap:26px;align-items:center;padding:0 20px;border-bottom:4px solid var(--ink);font-size:9px;font-weight:1000;letter-spacing:.11em}header strong{font-size:16px;letter-spacing:-.08em}.sidebar{border-right:4px solid var(--ink)}.sidebar p{margin:0;padding:19px 17px;border-bottom:4px solid var(--ink);font-size:10px;font-weight:1000;letter-spacing:.12em}.sidebar .mode-label{border-top:4px solid var(--ink)}.sidebar button{display:flex;width:100%;min-height:58px;align-items:center;gap:13px;padding:11px 17px;border:0;border-bottom:3px solid var(--ink);color:var(--ink);background:transparent;cursor:pointer;font:inherit;font-size:10px;font-weight:1000;letter-spacing:.04em;text-align:left}.sidebar button:hover{background:color-mix(in srgb,var(--ink) 8%,var(--paper))}.sidebar button.selected{color:var(--paper);background:var(--ink)}.swatch{width:18px;height:18px;border:3px solid var(--ink);background:#faf6f8}.swatch.zanvexis{background:linear-gradient(135deg,#faf6f8 0 32%,#ff4500 32% 60%,#9286fa 60%)}.swatch.shock{background:#ff4500}.swatch.soft{background:#a5a3a4}.square{width:17px;height:17px;border:3px solid currentColor}.cube{width:16px;height:16px;border:3px solid currentColor;transform:skewY(-28deg) rotate(30deg)}.spin-icon{width:18px;font-size:20px;line-height:1}
        .workspace{display:grid;grid-template-rows:54px 1fr 48px;min-width:0}.topline{display:flex;justify-content:space-between;align-items:center;padding:0 18px;border-bottom:4px solid var(--ink);font-size:9px;font-weight:1000;letter-spacing:.1em}.canvas{position:relative;display:grid;min-height:0;place-items:center;overflow:hidden;background:var(--paper)}.canvas:before{position:absolute;inset:20px;content:'';border:4px solid var(--orange);pointer-events:none}.canvas:after{position:absolute;width:140%;height:2px;content:'';background:var(--ink);opacity:.22;transform:rotate(-11deg)}.coord{position:absolute;z-index:4;font-size:9px;font-weight:1000;letter-spacing:.1em}.tl{top:37px;left:40px}.tr{top:37px;right:40px}.bl{bottom:37px;left:40px}.br{right:40px;bottom:37px}footer{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:0 18px;border-top:4px solid var(--ink);color:var(--gray);font-size:9px;font-weight:1000;letter-spacing:.08em}
        @media(max-width:760px){.page{grid-template-columns:1fr;grid-template-rows:55px auto 1fr}header{grid-template-columns:1fr auto;padding:0 14px}.page header span:nth-child(2){display:none}.sidebar{display:flex;border-right:0;border-bottom:4px solid var(--ink);overflow-x:auto}.sidebar p{display:none}.sidebar .mode-label{display:none}.sidebar button{min-width:110px;min-height:55px;justify-content:center;padding:7px;border-right:3px solid var(--ink);border-bottom:0;font-size:7px;text-align:center}.sidebar .swatch,.sidebar .square,.sidebar .cube,.sidebar .spin-icon{display:none}.workspace{min-height:0;grid-template-rows:52px minmax(490px,1fr) 52px}.topline{font-size:7px}.canvas:before{inset:11px}.coord{font-size:7px}.tl{top:24px;left:25px}.tr{top:24px;right:25px}.bl{bottom:24px;left:25px}.br{right:25px;bottom:24px}footer{font-size:7px}}
      `}</style>
    </main>
  );
}

function SeventhArc() {
  return <svg className="arc-svg" viewBox="0 0 600 600" role="img" aria-label="Seventh Arc flat logo"><style>{`.arc-svg{position:relative;z-index:2;width:min(53vw,540px);overflow:visible;filter:drop-shadow(10px 11px 0 color-mix(in srgb,var(--ink) 19%,transparent))}.arc{fill:none;stroke:var(--ink);stroke-width:29;stroke-linecap:round;stroke-linejoin:round}.z{fill:none;stroke:var(--ink);stroke-width:29;stroke-linecap:round;stroke-linejoin:round}.cut{fill:none;stroke:var(--paper);stroke-width:27;stroke-linecap:round;stroke-linejoin:round}.accent{fill:none;stroke:var(--orange);stroke-width:13;stroke-linecap:round}.dot{fill:var(--purple);stroke:var(--ink);stroke-width:9}@media(max-width:760px){.arc-svg{width:88vw}}`}</style><path className="arc" d="M122 350 C104 231 176 119 287 108 C394 96 470 171 455 270 C444 345 384 406 296 419"/><path className="z" d="M150 180 H421 L190 417 H463"/><path className="cut" d="M183 200 H393 L215 384 H429"/><path className="accent" d="M125 351 L151 378 M432 386 H465"/><circle className="dot" cx="288" cy="280" r="18"/></svg>;
}

function Arc3D({ spin }: { spin: boolean }) {
  return <div className={`scene ${spin ? 'spinning' : ''}`} aria-label="Seventh Arc em 3D"><div className="object"><div className="back"><ArcShape /></div><div className="middle"><ArcShape /></div><div className="front"><ArcShape /></div></div><style jsx>{`
    .scene{position:relative;z-index:2;width:min(52vw,520px);height:min(52vw,520px);perspective:1000px}.object{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(57deg) rotateZ(-31deg)}.spinning .object{animation:objectSpin 13s linear infinite}.front,.middle,.back{position:absolute;inset:0;display:grid;place-items:center;transform-style:preserve-3d}.front{transform:translateZ(30px)}.middle{transform:translateZ(0);filter:brightness(.78)}.back{transform:translateZ(-30px);filter:brightness(.54)}@keyframes objectSpin{from{transform:rotateX(57deg) rotateZ(-31deg)}to{transform:rotateX(417deg) rotateZ(329deg)}}@media(max-width:760px){.scene{width:88vw;height:88vw}}
  `}</style></div>;
}

function ArcShape() {
  return <svg className="arc-shape" viewBox="0 0 600 600" aria-hidden="true"><style>{`.arc-shape{width:100%;height:100%;overflow:visible;filter:drop-shadow(10px 11px 0 color-mix(in srgb,var(--ink) 24%,transparent))}.arc{fill:none;stroke:var(--gray);stroke-width:33;stroke-linecap:round;stroke-linejoin:round}.z{fill:none;stroke:var(--ink);stroke-width:33;stroke-linecap:round;stroke-linejoin:round}.cut{fill:none;stroke:var(--paper);stroke-width:29;stroke-linecap:round;stroke-linejoin:round}.accent{fill:none;stroke:var(--orange);stroke-width:15;stroke-linecap:round}.dot{fill:var(--purple);stroke:var(--ink);stroke-width:10}`}</style><path className="arc" d="M122 350 C104 231 176 119 287 108 C394 96 470 171 455 270 C444 345 384 406 296 419"/><path className="z" d="M150 180 H421 L190 417 H463"/><path className="cut" d="M183 200 H393 L215 384 H429"/><path className="accent" d="M125 351 L151 378 M432 386 H465"/><circle className="dot" cx="288" cy="280" r="18"/></svg>;
}