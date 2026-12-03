import type { Learner } from "@tl/data";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { BANDS, type Band, type Piece } from "./bands";
import "./welcome.css";

// The age-specific welcome, shown once after the picture password and before "How are you feeling?". It follows the
// learner's registered age band (never their Explore look), and changes only how the welcome looks and reads: nothing
// about levels, difficulty or how the learner takes part. My way still applies: text size (every size here grows with
// it), calm mode, contrast and the rest are set on the page root as usual. Nothing moves or plays by itself.
type Key = keyof typeof BANDS;
const KEY: Record<Learner["cohort"], Key> = { early: "early", child: "child", teen: "teen", adult: "adult" };
const SPACE = "Your space to explore, learn and grow.";
const WORDS: Record<Key, { heading: ReactNode; spoken: string; button: string }> = {
  early: { heading: <><span className="wl-w1">Your space to</span> <span className="wl-w2">play,</span> <span className="wl-w3">learn</span> <span className="wl-w4">and grow!</span></>,
    spoken: "Your space to play, learn and grow!", button: "Let's go!" },
  child: { heading: SPACE, spoken: SPACE, button: "Let's explore" },
  teen: { heading: SPACE, spoken: SPACE, button: "Let's explore" },
  adult: { heading: SPACE, spoken: SPACE, button: "Start your journey" }
};

const pct = (n: number) => `${n}%`;
/** Where a piece sits on wide screens (the tall composition has its own rules, so these are variables, not positions). */
const at = (p: Piece) => ({ "--x": pct(p.x), "--y": pct(p.y), "--w": pct(p.pw) }) as CSSProperties;

/** Each age group's own tall-screen composition and sizes, scoped to this welcome. */
function bandCss(key: Key, b: Band) {
  const [W, H] = b.size, s = `.wl-age.wl-${key}`;
  const tall = [...b.pieces.map(p => `${s} .wl-p-${p.id} { ${p.tall} }`), ...b.gold.map(g => `${s} .wl-copy .wl-g-${g.id} { ${g.tall} }`)].join("\n");
  return `${s} { --sky: ${b.sky}; --top: ${b.top}; --ink: ${b.ink}; --ar: ${W / H}; }
@media (min-aspect-ratio: 1/1) {
  ${s} { --sw: min(max(100vw, ${(W / H) * 100}svh), ${(W / H) * 110}svh); }
  ${s} .wl-copy { left: calc(50vw - var(--sw) / 2 + var(--sw) * ${b.heading[0] / 100}); width: calc(var(--sw) * ${b.heading[2] / 100});
    top: calc(100svh - var(--sh) + var(--sh) * ${b.heading[1] / 100}); height: calc(var(--sh) * ${b.heading[3] / 100}); }
  ${s} .wl-copy h1 { font-size: clamp(1.5rem, calc(var(--sw) * ${b.headingK} + (1rem - 16px) * 2), 4.2rem); }
  ${s} .wl-panel { left: ${pct(b.panelBox[0])}; top: ${pct(b.panelBox[1])}; width: ${pct(b.panelBox[2])}; height: ${pct(b.panelBox[3])}; }
  ${s} .wl-logo { left: max(12px, calc(50vw - var(--sw) / 2 + var(--sw) * ${b.logoAt[0] / 100})); top: max(10px, calc(100svh - var(--sh) + var(--sh) * ${b.logoAt[1] / 100}));
    width: calc(var(--sw) * ${b.logoAt[2] / 100}); height: calc(var(--sh) * ${b.logoAt[3] / 100}); }
}
@media (max-aspect-ratio: 1/1) {
  ${s} .wl-scene { width: min(100%, ${b.tallMax}); aspect-ratio: ${b.tallAspect}; }
  ${s} .wl-panel { ${b.tallPanel} }
${tall}
}`;
}

export function AgeWelcome({ cohort, say, onEnter }: { cohort: Learner["cohort"]; say: (text: string) => void; onEnter: () => void }) {
  const key = KEY[cohort], b = BANDS[key], w = WORDS[key];
  const go = useRef<HTMLButtonElement>(null);
  // Read aloud only for learners who chose that in My way (say() does nothing otherwise); focus the way in.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the welcome opens
  useEffect(() => { say(`${w.spoken} ${w.button}`); go.current?.focus({ preventScroll: true }); }, []);
  return (
    <section className={`wl-full wl-age wl-${key} wl-panel-${b.panel}${b.logoBox ? " wl-logo-box" : ""}`} aria-labelledby="wl-age-title">
      <style>{bandCss(key, b)}</style>
      <div className="wl-logo"><img src={key === "child" ? "/brand/wordmark-light.png" : "/brand/wordmark.png"} alt="2to.iQ, powered by Pholoso Afrika Foundation" width={420} height={127} /></div>
      <div className="wl-copy">
        <h1 id="wl-age-title">{w.heading}{key === "adult" ? <img className="wl-underline" src="/welcome/adult/underline.png" alt="" width={186} height={24} /> : null}</h1>
        {b.gold.filter(g => g.id !== "underline").map(g => <img key={g.id} className={`wl-art wl-g-${g.id}`} src={g.src} alt="" width={g.w} height={g.h} />)}
      </div>
      <div className="wl-scene">
        {b.pieces.map(p => <img key={p.id} className={`wl-art wl-p-${p.id}`} style={at(p)} src={p.src} alt={p.id === b.focal ? b.alt : ""} width={p.w} height={p.h} />)}
        {b.gold.filter(g => g.id !== "underline").map(g => <img key={g.id} className={`wl-art wl-g-${g.id} wl-wide-only`} style={at(g)} src={g.src} alt="" width={g.w} height={g.h} />)}
        <div className="wl-panel"><button ref={go} className="wl-go" type="button" onClick={onEnter}>{w.button} <span aria-hidden="true">→</span></button></div>
      </div>
    </section>);
}
