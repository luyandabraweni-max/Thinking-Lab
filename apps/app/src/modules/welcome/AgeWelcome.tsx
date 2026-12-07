import { Wordmark } from "@tl/ui";
import { useEffect, useRef } from "react";
import "./welcome.css";

// After the picture password, each learner sees the welcome for their registered age band, with its own picture,
// heading and button, then goes on to "How are you feeling?". Presentation only: nothing about levels, difficulty or
// taking part follows from it.

export type Cohort = "early" | "child" | "teen" | "adult";
export const WELCOME: Record<Cohort, { heading: string; sub: string; go: string; alt: string }> = {
  early: { heading: "Your space to play, learn and grow!", sub: "Pholo is here to play with you.", go: "Let’s go!",
    alt: "Pholo says “Hi, I am Pholo!” to Hlompho, a young child in a playground, waving, who says “Hi, I am Hlompho!”." },
  child: { heading: "Your space to explore, learn and grow.", sub: "Pholo is ready to explore with you.", go: "Let’s explore",
    alt: "Pholo says “Hi, I am Pholo!” to Hlompho, a child at school, who says “Hi, I am Hlompho!”." },
  teen: { heading: "Your space to explore, learn and grow.", sub: "Your ideas, at your own pace.", go: "Let’s explore",
    alt: "Pholo says “Hi, I am Pholo!” to Hlompho, a teenager, who says “Hi, I am Hlompho!”." },
  adult: { heading: "Your space to explore, learn and grow.", sub: "Learn your way, at your own pace.", go: "Start your journey",
    alt: "Pholo says “Hi, I am Pholo!” to Hlompho, a young adult in the city, with Table Mountain behind, who says “Hi, I am Hlompho!”." }
};

export function AgeWelcome({ cohort, say, onEnter }: { cohort: Cohort; say?: (t: string) => void; onEnter: () => void }) {
  const w = WELCOME[cohort], go = useRef<HTMLButtonElement>(null);
  // Read aloud follows My way (say only speaks when the learner has asked for it).
  useEffect(() => { say?.(`${w.heading} ${w.sub}`); go.current?.focus(); }, [cohort]); // eslint-disable-line react-hooks/exhaustive-deps -- once per welcome
  return (
    <div className="wl-full wa">
      <div className="wa-art"><img src={`/welcome/${cohort}.webp`} alt={w.alt} width={768} height={512} /></div>
      <div className="wa-panel">
        <Wordmark width={200} />
        <h1>{w.heading}</h1>
        <p>{w.sub}</p>
        <button ref={go} type="button" className="wf-go wa-go" onClick={onEnter}>{w.go}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
