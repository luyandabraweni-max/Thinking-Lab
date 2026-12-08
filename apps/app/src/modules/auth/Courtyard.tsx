import { useState } from "react";
import "./courtyard.css";
import { CompanionMotion } from "./CompanionMotion";

const greetings = [
  ["Come sit with us.", "There’s room for you under the tree."],
  ["Shall we explore?", "I wonder what we’ll find in the courtyard."],
];

export function Courtyard({ enter, adults }: { enter: () => void; adults: () => void }) {
  const [motion, setMotion] = useState(() => {
    try { return sessionStorage.getItem("courtyard-motion") === "on"; }
    catch { return false; }
  });
  const toggleMotion = () => {
    const enabled = !motion;
    setMotion(enabled);
    try { sessionStorage.setItem("courtyard-motion", enabled ? "on" : "off"); }
    catch { /* Keep the selection for this screen when storage is unavailable. */ }
  };
  const [turn, setTurn] = useState(0);
  const lines = greetings[turn % greetings.length]!;
  return <section className="yard-welcome" data-play={motion || undefined} aria-labelledby="yard-title">
    <div className="yard-heading"><h1 id="yard-title">Come on in.</h1><p>Your way is a good way.</p></div>
    <div className="yard-scene" role="img" aria-label="Green-gloved Pholo and Hlompho sit together beneath the courtyard tree.">{motion && <CompanionMotion key={turn} />}<i key={`leaves-${turn}`} /></div>
    <div className="yard-chat">
      <div aria-live="polite"><div key={turn}>
              <p><b>Pholo</b> {lines[0]}</p>
        <p><b>Hlompho</b> {lines[1]}</p>
      </div></div>
      <button type="button" onClick={() => setTurn(turn + 1)}>Say hello again</button>
    </div>
    <div className="yard-actions">
      <button className="yard-enter" onClick={enter}>I'm a learner <span aria-hidden="true">→</span></button>
      <button onClick={adults}>Grown-ups: sign in</button>
      <button className="yard-motion" aria-pressed={motion} onClick={toggleMotion}>Animation {motion ? "on" : "off"}</button>
    </div>
  </section>;
}
