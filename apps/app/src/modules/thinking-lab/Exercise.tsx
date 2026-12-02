import type { GameChallenge } from "@tl/data";
import { useState, type ComponentType } from "react";
import { ChallengeChoice } from "./ChallengeChoice";
import { GAMES, type GameId } from "./catalogue";
import { DescribeGame } from "./games/describe/DescribeGame";
import { InventGame } from "./games/invent/InventGame";
import { LightGame } from "./games/light/LightGame";
import { LiteralGame } from "./games/literal/LiteralGame";
import { RuleGame } from "./games/rule/RuleGame";
import { StoryGame } from "./games/story/StoryGame";
import { SureGame } from "./games/sure/SureGame";
import { VeldGame } from "./games/veld/VeldGame";
import { BAND_OF, DrawPad, matchedFeedback, toAttempts, type GameItem, type GameProps, type GameResult, type LabRun, type LabSetup } from "./kit";

// One game from start to finish: intro, play, reflect (choose or draw), then feedback that names what the learner did.
export const PLAYABLE: Partial<Record<GameId, ComponentType<GameProps>>> = { light: LightGame, rule: RuleGame, story: StoryGame, invent: InventGame, literal: LiteralGame, describe: DescribeGame, veld: VeldGame, sure: SureGame };

type Step = { at: "intro" } | { at: "play" } | { at: "reflect"; r: GameResult } | { at: "draw"; r: GameResult } | { at: "done"; items: GameItem[] };

/** backTo: where the return buttons lead, in words, when the game wasn't opened from Thinking Lab (an Explore domain). */
export function Exercise({ setup, onSave, onBack, backTo }: { setup: LabSetup; onSave: (attempts: ReturnType<typeof toAttempts>) => Promise<void>; onBack: () => void; backTo?: string }) {
  const info = GAMES[setup.id], Game = PLAYABLE[setup.id], { W } = setup;
  const back = backTo ? `Back to ${backTo}` : `Back to ${W("games", "activities")}`;
  const [step, setStep] = useState<Step>({ at: "intro" }), [saveError, setSaveError] = useState("");
  // The adult's setting for this game, else for all games; with none, the learner chooses (or asks a grown-up) each time.
  const [challenge, setChallenge] = useState<GameChallenge | null>(setup.challenge);
  if (challenge === null) return <ChallengeChoice gameName={info.name} W={W} say={setup.say} onChoose={setChallenge} onBack={onBack} backLabel={back} />;
  const run: LabRun = { id: setup.id, learnerName: setup.learnerName, W, reduceMotion: setup.reduceMotion, say: setup.say, band: BAND_OF[challenge] };
  const finish = (r: GameResult, reflection: string) => {
    setStep({ at: "done", items: r.items });
    onSave(toAttempts(run.id, r.items, reflection)).catch((e: Error) => setSaveError(e.message));
  };
  if (step.at === "intro") return (
    <section className="card">
      <p className="eyebrow">{info.cat}</p>
      <h1>{info.name}</h1>
      <p className="lead">{info.intention}</p>
      <p className="muted">Nothing is timed. You can use a hint, or move on whenever you like.</p>
      <div className="row">
        <button className="btn primary" autoFocus disabled={!Game} onClick={() => { setStep({ at: "play" }); run.say(info.purpose); }}>Begin</button>
        <button className="btn quiet" onClick={onBack}>{back}</button>
      </div>
      {Game ? null : <p className="muted">This {W("game", "activity")} is being moved to the new app. It's still on the current site.</p>}
    </section>);
  if (step.at === "play" && Game) return <Game run={run} onFinish={r => setStep({ at: "reflect", r })} />;
  if (step.at === "reflect") return (
    <section className="card">
      <p className="eyebrow">{info.name} · Think back</p>
      <h2>{step.r.reflect.q}</h2>
      <div className="choices">{step.r.reflect.options.map((o, i) => <button key={o} className="choice" autoFocus={i === 0} onClick={() => finish(step.r, o)}><span className="lbl">{o}</span></button>)}</div>
      <div className="row"><button className="btn" onClick={() => setStep({ at: "draw", r: step.r })}><span className="em" aria-hidden="true">🎨</span><span>Draw it instead</span></button></div>
    </section>);
  if (step.at === "draw") return <DrawPad title={step.r.reflect.q} note="Draw anything you like. There is no right answer." onDone={n => finish(step.r, n ? "Drew a picture" : "Chose to draw, left it blank")} />;
  if (step.at === "done") {
    const [text, achieve] = matchedFeedback(step.items);
    return (
      <section className="card">
        <h1 className="as-h2">{info.name}</h1>
        <p className="eyebrow">{achieve}</p>
        <div className="feedback" role="status">{text}</div>
        <p>{W("Thank you for playing.", "Thank you for taking part.")}</p>
        {saveError ? <p className="tl-error" role="alert">Your work couldn't be saved on this device: {saveError}</p> : null}
        <div className="row"><button className="btn primary" autoFocus onClick={onBack}>{backTo ? back : `Choose another ${W("game", "activity")}`}</button></div>
      </section>);
  }
  return null;
}
