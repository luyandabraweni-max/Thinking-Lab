import { Wordmark } from "@tl/ui";
import { speak, stopSpeaking } from "@tl/voice";
import { useEffect, useState, type ReactNode } from "react";
import "./welcome.css";

// The shared front door: the approved front-door picture shown whole, with the real buttons laid exactly over the
// painted ones (picture coordinates, in the picture's own pixels: 1448 × 1086). On upright screens the words move into
// real text above the picture, which then shows just Pholo and Hlompho. Read aloud plays only when pressed.

const HEADING = "Everyone is welcome here";
const SUB = "Every child thinks in their own way. Your way is a good way.";
const ART_ALT = "Pholo, a yellow character in a purple 2to.iQ hoodie, says “Hi, I am Pholo!”. A smiling child sitting on the ground waves and says “Hi, I am Hlompho!”.";

/** Whether the screen is upright (phones, portrait tablets): the words then sit above the picture. */
function useUpright() {
  const q = "(max-aspect-ratio: 1.15)";
  const [upright, setUpright] = useState(() => !!globalThis.matchMedia?.(q).matches);
  useEffect(() => {
    const m = globalThis.matchMedia?.(q);
    if (!m) return;
    const on = () => setUpright(m.matches);
    m.addEventListener?.("change", on);
    return () => m.removeEventListener?.("change", on);
  }, []);
  return upright;
}

const Arrow = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>;

export function FrontDoor({ onLearner, onAdults, onPrivacy, textSize, extra }: {
  onLearner: () => void;
  onAdults: () => void;
  onPrivacy: () => void;
  /** The text-size control. */
  textSize?: ReactNode;
  /** Shown under the picture (demo accounts in demo mode). */
  extra?: ReactNode;
}) {
  const upright = useUpright();
  useEffect(() => () => stopSpeaking(), []);
  const readAloud = () => { stopSpeaking(); void speak(`${HEADING}. ${SUB} Press Let's go to start.`, "en-ZA", 0.95); };
  const grownUps = <button type="button" className="wf-grown" onClick={onAdults}>Grown-ups: sign in</button>;

  return (
    <div className="wl-full wf">
      {upright ? (
        <div className="wf-top">
          <div className="wf-bar"><Wordmark width={150} />{grownUps}</div>
          <h1>{HEADING}</h1>
          <p>{SUB}</p>
        </div>
      ) : null}
      <div className={`wf-stage${upright ? " upright" : ""}`}>
        <img className="wf-art" src="/welcome/front.webp" alt={ART_ALT} width={1448} height={1086} />
        {upright ? null : <><h1 className="tl-visually-hidden">{HEADING}</h1><p className="tl-visually-hidden">{SUB}</p>{grownUps}</>}
        <button type="button" className="wf-go" onClick={onLearner}>Let’s go! <Arrow /></button>
        <button type="button" className="wf-speak" aria-label="Read aloud" onClick={readAloud}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>
        </button>
      </div>
      <footer className="wf-foot">
        {textSize ? <div className="wf-size">{textSize}</div> : null}
        <button type="button" className="wf-link" onClick={onPrivacy}>Privacy: how we look after your information</button>
        {extra}
      </footer>
    </div>
  );
}
