import { speak } from "@tl/voice";
import { useEffect, useRef, useState } from "react";
import { BUDDY, CHAT, GUIDE, POINT, REACT, type BuddyEvent, type Cohort, type Place, type Target } from "./lines";
import "./buddies.css";

// Pholo (bottom left) and Hlompho (bottom right) on every page, cut from the welcome art, both facing the page. Their hands are separate
// pieces of the same art, so they can wave, point and gesture. Tapping Pholo explains the page while he points at the
// part he's talking about, which lights up. Tapping Hlompho opens a short chat with a friend the learner's age: the
// learner picks a reply and Hlompho answers from lines written in advance. They also react to what happens (finishing
// something, starting, coming back from a break). Every movement plays once, for under five seconds, then they stand
// still; now and then, while nothing is happening, one of them makes a small gesture (a few times per page). With a device
// set to reduce motion only the small hand movements play (no walking, jumping or bouncing). With the app's own "No
// movement" or calm mode, they never move.

const BASE = "/companions/";
type Who = "pholo" | Cohort;
const face = (w: Who) => `${BASE}${w === "pholo" ? "pholo" : `hlompho-${w}`}.webp`;
const part = (w: Who, p: string) => `${BASE}${w === "pholo" ? "pholo" : `hlompho-${w}`}-${p}.webp`;
/** Each figure's shape, and the wrist each hand turns around (percent of the figure). Teen and adult Hlompho rest their
 *  hands on their knees in the art, so they move as a whole. */
const RIG: Record<Who, { ratio: number; hands: { id: string; x: number; y: number }[] }> = {
  pholo: { ratio: 379 / 340, hands: [{ id: "a", x: 83, y: 46.2 }, { id: "b", x: 22.2, y: 57.4 }] },
  early: { ratio: 221 / 320, hands: [{ id: "a", x: 23.8, y: 37.3 }] },
  child: { ratio: 218 / 320, hands: [{ id: "a", x: 18.2, y: 53.6 }] },
  teen: { ratio: 284 / 320, hands: [] },
  adult: { ratio: 257 / 320, hands: [] },
};
/** Pholo's pointing hand points up and to the right in the art; the angle it turns from to point somewhere else. */
const HAND_REST = -37;
const peeked = new Set<string>(); // pages Pholo has already said hi on during this visit
const still = () => document.documentElement.getAttribute("data-motion") === "reduce" || !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

type Open = null | { who: "pholo"; more: boolean } | { who: "hlompho"; said: string; offer?: "stuck" };
type Bubble = null | { who: "pholo" | "hlompho"; text: string; hello?: boolean };
/** A movement for each of them, and a counter so the same movement can play again. */
type Move = { pholo: string; hlompho: string; n: number };

/** The part of the page a target names, outside Pholo and Hlompho themselves; the page heading if there's no match. */
function find(t: Target | undefined): HTMLElement | null {
  const all = t ? [...document.querySelectorAll<HTMLElement>(t.sel)].filter(e => !e.closest(".buddies") && (!t.text || t.text.test((e.textContent ?? "").trim()))) : [];
  const first = all[0], last = all[all.length - 1];
  if (!first || !last) return document.querySelector<HTMLElement>("main h1");
  if (!t?.group || first === last) return first;
  let box: HTMLElement | null = first.parentElement; // the smallest area holding the first and last match
  while (box && !box.contains(last)) box = box.parentElement;
  return box && box.tagName !== "MAIN" ? box : first;
}

export function Buddies({ place, cohort, calm, say, onHelp, onBreak, event }: {
  place: Place;
  /** The learner's age group; without one (adults), only Pholo appears. */
  cohort?: Cohort;
  calm?: boolean;
  /** The app's own read-aloud and captions, so lines also follow My way. */
  say?: (t: string) => void;
  onHelp?: () => void;
  onBreak?: () => void;
  /** Something that just happened, for them to react to; `n` changes each time. */
  event?: { kind: BuddyEvent; n: number };
}) {
  const [open, setOpen] = useState<Open>(null), [bubble, setBubble] = useState<Bubble>(null), [move, setMove] = useState<Move>({ pholo: "", hlompho: "", n: 0 });
  const [aim, setAim] = useState(0);
  const pholoBtn = useRef<HTMLButtonElement>(null), hlomphoBtn = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null), spot = useRef<HTMLElement | null>(null);
  const buddy = cohort ? BUDDY[place] : undefined, guide = GUIDE[place];
  const act = (pholo: string, hlompho = "") => setMove(m => ({ pholo, hlompho, n: m.n + 1 }));
  const unspot = () => { spot.current?.classList.remove("buddy-spot"); spot.current = null; };

  /** Light up the part of the page Pholo is explaining and turn his hand towards it. */
  const point = (t: Target | undefined) => {
    unspot();
    const el = find(t); if (!el) { act("talk"); return; }
    const r0 = el.getBoundingClientRect();
    if (r0.top < 60 || r0.bottom > innerHeight - 220) el.scrollIntoView({ block: "center", behavior: still() ? "auto" : "smooth" });
    el.classList.add("buddy-spot"); spot.current = el;
    setTimeout(() => {
      const hand = pholoBtn.current?.querySelector(".buddy-body")?.getBoundingClientRect(), r = el.getBoundingClientRect();
      if (hand) {
        const px = hand.left + hand.width * 0.83, py = hand.top + hand.height * 0.462;
        const angle = (Math.atan2(r.top + r.height / 2 - py, r.left + r.width / 2 - px) * 180) / Math.PI;
        let turn = angle - HAND_REST; turn = ((turn + 540) % 360) - 180;
        setAim(Math.max(-55, Math.min(40, Math.round(turn))));
      }
      act("point");
    }, still() ? 0 : 350);
  };

  // A new page closes any open chat. The first time on a page, Pholo walks in, waves and says hi. (Worked out while
  // rendering, as React recommends for state that follows a prop, rather than in an effect.)
  const [at, setAt] = useState<Place | null>(null);
  if (at !== place) {
    const hello = !calm && !peeked.has(place);
    setAt(place); setOpen(null);
    setBubble(hello ? { who: "pholo", text: "Hi! Tap me if you'd like to know what to do here.", hello: true } : null);
    setMove(m => ({ pholo: hello ? "arrive" : "", hlompho: "pop", n: m.n + 1 }));
  }
  useEffect(() => { unspot(); if (!calm) peeked.add(place); }, [place, calm]);
  // Something happened: the one it suits reacts, unless a chat is open or the learner wants things calm. Only what
  // happens while they're on screen counts, not something from before they appeared.
  const [seen, setSeen] = useState(event?.n);
  if (event && event.n !== seen) {
    setSeen(event.n);
    if (!calm && !open) {
      const r = REACT[event.kind], who = r.who === "hlompho" && !cohort ? "pholo" : r.who;
      setBubble({ who, text: r.say[cohort ?? "adult"] });
      setMove(m => event.kind === "done" ? { pholo: "cheer", hlompho: "cheer", n: m.n + 1 } : who === "pholo" ? { pholo: r.move, hlompho: "", n: m.n + 1 } : { pholo: "", hlompho: r.move, n: m.n + 1 });
    }
  }
  // A message bubble goes away by itself after a few seconds.
  useEffect(() => {
    if (!bubble) return;
    const t = setTimeout(() => setBubble(null), bubble.hello ? 7000 : 6000);
    return () => clearTimeout(t);
  }, [bubble]);
  // While nothing is happening, a small gesture now and then: three on each page, then they rest.
  useEffect(() => {
    if (calm) return;
    const ts = [9000, 19000, 30000].map((ms, i) => setTimeout(() => {
      if (i % 2 === 1 && cohort) act("", RIG[cohort].hands.length ? "wave" : "nod"); else act(i === 2 ? "talk" : "wave");
    }, ms));
    return () => ts.forEach(clearTimeout);
  }, [place, calm, cohort]);
  useEffect(() => { if (open) panel.current?.querySelector<HTMLElement>("h2")?.focus(); }, [open]);
  useEffect(() => () => unspot(), []);

  const close = () => { const who = open?.who; setOpen(null); unspot(); (who === "hlompho" ? hlomphoBtn : pholoBtn).current?.focus(); };
  const read = (t: string) => { say?.(t); void speak(t, "en-ZA", 0.95); };
  const show = (o: Open, how?: string) => {
    setBubble(null); setOpen(o);
    if (o?.who === "pholo") point(o.more ? POINT[place]?.more ?? POINT[place]?.say : POINT[place]?.say);
    else if (o) { unspot(); act("", how ?? "talk"); }
  };
  const text = open?.who === "pholo" ? (open.more ? `${guide.say} ${guide.more}` : guide.say) : open?.who === "hlompho" ? open.said : "";

  const inside = (who: Who, kind: "pholo" | "hlompho", label: string) => <>
    <span key={`${kind}${move.n}`} className="buddy-body" data-move={move[kind] || undefined} style={{ ["--aim" as string]: `${aim}deg` }}>
      <img src={part(who, "body")} alt="" />
      {RIG[who].hands.map(h => <img key={h.id} className={`buddy-hand hand-${h.id}`} src={part(who, `hand-${h.id}`)} alt="" style={{ transformOrigin: `${h.x}% ${h.y}%` }} />)}
    </span>
    <span className="buddy-label">{label}</span>
  </>;

  const panelFor = (who: "pholo" | "hlompho") => open?.who !== who ? null : (
    <div ref={panel} className={`buddy-panel ${who}`} role="group" aria-labelledby="buddyName">
      <div className="buddy-head">
        <img src={face(who === "pholo" ? "pholo" : cohort!)} alt="" />
        <h2 id="buddyName" tabIndex={-1}>{who === "pholo" ? "Pholo" : "Hlompho"}</h2>
        <button className="buddy-x" aria-label="Close" onClick={close}>×</button>
      </div>
      <p className="buddy-says" aria-live="polite">{text}</p>
      <div className="buddy-replies">
        <button className="buddy-chip" onClick={() => read(text)}><span aria-hidden="true">🔊</span>Read it to me</button>
        {open.who === "pholo" ? <>
          {!open.more ? <button className="buddy-chip" onClick={() => show({ who: "pholo", more: true })}>Tell me more</button> : null}
          {buddy ? <button className="buddy-chip" onClick={() => show({ who: "hlompho", said: buddy.hi[cohort!] }, "wave")}>Talk to Hlompho</button> : null}
        </> : <>
          <button className="buddy-chip" onClick={() => show({ who: "hlompho", said: buddy?.tip[cohort!] ?? CHAT.bored.answer[cohort!] }, "think")}>What should I try?</button>
          <button className="buddy-chip" onClick={() => show({ who: "hlompho", said: CHAT.stuck.answer[cohort!], offer: "stuck" }, "nod")}>{CHAT.stuck.ask}</button>
          <button className="buddy-chip" onClick={() => { show({ who: "hlompho", said: CHAT.proud.answer[cohort!] }); act("cheer", "cheer"); }}>{CHAT.proud.ask}</button>
          {open.offer === "stuck" && onBreak ? <button className="buddy-chip go" onClick={() => { setOpen(null); onBreak(); }}><span aria-hidden="true">🌿</span>Take a break</button> : null}
          {open.offer === "stuck" && onHelp ? <button className="buddy-chip go" onClick={() => { setOpen(null); onHelp(); }}><span aria-hidden="true">🙋</span>I need help</button> : null}
          <button className="buddy-chip" onClick={() => show({ who: "pholo", more: false })}>Ask Pholo</button>
        </>}
      </div>
    </div>
  );
  const bubbleFor = (who: "pholo" | "hlompho") => open || bubble?.who !== who ? null : (
    <p className={`buddy-peek ${who}`} aria-live="polite"><span>{bubble.text}</span>
      <button className="buddy-x" aria-label={`Hide ${who === "pholo" ? "Pholo" : "Hlompho"}'s message`} onClick={() => setBubble(null)}>×</button></p>
  );

  return (
    <aside className="buddies" aria-label="Pholo and Hlompho" style={{ ["--hl-ratio" as string]: cohort ? RIG[cohort].ratio : 0 }}
      onKeyDown={e => { if (e.key === "Escape" && open) close(); }}>
      <div className="buddy-corner left">
        {panelFor("pholo")}{bubbleFor("pholo")}
        <button ref={pholoBtn} className="buddy-fig pholo" aria-expanded={open?.who === "pholo"} onClick={() => (open?.who === "pholo" ? close() : show({ who: "pholo", more: false }))}>
          {inside("pholo", "pholo", "Pholo: what's this page?")}</button>
      </div>
      {buddy ? <div className="buddy-corner right">
        {panelFor("hlompho")}{bubbleFor("hlompho")}
        <button ref={hlomphoBtn} className="buddy-fig hlompho" aria-expanded={open?.who === "hlompho"} onClick={() => (open?.who === "hlompho" ? close() : show({ who: "hlompho", said: buddy.hi[cohort!] }, "wave"))}>
          {inside(cohort!, "hlompho", "Talk to Hlompho")}</button>
      </div> : null}
    </aside>
  );
}
