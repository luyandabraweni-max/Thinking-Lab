import { speak, stopSpeaking } from "@tl/voice";
import { useState, type ReactNode } from "react";
import "./welcome.css";

// The shared front door: what every visitor sees first. The original front-door artwork with its painted interface
// removed; every word, the logo and every button are real elements. On wide screens each sits where the reference put
// its painted one (the Parents & Educators panel stands where the learning-area signposts were). Tall screens have
// their own composition. Read aloud only when pressed; nothing moves or plays by itself.
const SPOKEN = ["Welcome to 2to.iQ.", "Explore. Learn. Grow.", "A world of learning awaits you. Let's discover it together!",
  "Hi! I'm Pholo. Are you ready to learn something new?",
  "If you are a learner, choose I'm a learner. Parents and educators can sign in or register."].join(" ");

export function FrontDoor({ textSize, onLearner, onAdults, onPrivacy, extra }: {
  textSize: ReactNode; onLearner: () => void; onAdults: () => void; onPrivacy: () => void; extra?: ReactNode;
}) {
  const [reading, setReading] = useState(false);
  const read = () => {
    if (reading) { stopSpeaking(); setReading(false); return; }
    setReading(true);
    void speak(SPOKEN).catch(() => {}).finally(() => setReading(false));
  };
  return (
    <div className="wl-full wl-front-wrap">
      <section className="wl-front" aria-labelledby="wl-front-title">
        <div className="wl-top">
          <div className="wl-logo"><img src="/brand/wordmark.png" alt="2to.iQ, powered by Pholoso Afrika Foundation" width={420} height={127} /></div>
          <div className="wl-tools">
            {textSize}
            <button className="wl-read" type="button" aria-pressed={reading} aria-label="Read the welcome aloud" onClick={read}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>
            </button>
          </div>
        </div>
        <div className="wl-copy">
          <h1 id="wl-front-title"><span className="wl-welcome">Welcome to</span> <span className="wl-name">2to.iQ</span></h1>
          <p className="wl-tagline">Explore. Learn. Grow.</p>
          <img className="wl-underline" src="/welcome/front/underline.png" alt="" width={182} height={22} />
          <p className="wl-lines">A world of learning awaits you.<br />Let’s discover it together!</p>
        </div>
        <div className="wl-scene">
          <img className="wl-art wl-bg" src="/welcome/front/scene.jpg" alt="Pholo, wearing a purple backpack, waving hello on a stone path, with a treehouse, Table Mountain and the arched 2to.iQ doorway behind" width={1672} height={941} />
          <img className="wl-art wl-g-bubble" src="/welcome/front/spark-bubble.png" alt="" width={54} height={42} />
          <img className="wl-art wl-g-heading" src="/welcome/front/spark-heading.png" alt="" width={64} height={96} />
          <img className="wl-art wl-g-button" src="/welcome/front/spark-button.png" alt="" width={68} height={152} />
          <p className="wl-bubble"><b>Hi! I’m Pholo.</b> Are you ready to learn something new?</p>
        </div>
        <div className="wl-choices">
          <button className="wl-go wl-learner" type="button" onClick={onLearner}>I'm a learner <span className="wl-arr" aria-hidden="true">→</span></button>
          <button className="wl-adults-btn wl-tall-only" type="button" onClick={onAdults}>Parents &amp; Educators</button>
        </div>
        <section className="wl-adults wl-wide-only" aria-labelledby="wl-adults-title">
          <h2 id="wl-adults-title">Parents &amp; Educators</h2>
          <div className="wl-route"><h3>Parents &amp; Guardians</h3><p>Support your learner’s journey.</p></div>
          <div className="wl-route"><h3>Specialists &amp; Teachers</h3><p>Access tools and resources to support learning.</p></div>
          <button className="wl-adults-btn" type="button" onClick={onAdults}>Sign in or register</button>
        </section>
        <div className="wl-privacy-slot"><button className="wl-privacy" type="button" onClick={onPrivacy}>Privacy: how we look after your information</button></div>
      </section>
      {extra}
    </div>);
}

/** "Who is learning?" and the picture password: the front door's sky and logo box around the existing cards. */
export function Entrance({ textSize, children }: { textSize: ReactNode; children: ReactNode }) {
  return (
    <div className="wl-full wl-entrance">
      <div className="wl-top">
        <div className="wl-logo"><img src="/brand/wordmark.png" alt="2to.iQ, powered by Pholoso Afrika Foundation" width={420} height={127} /></div>
        <div className="wl-tools">{textSize}</div>
      </div>
      <div className="wl-entrance-body">{children}</div>
    </div>);
}
