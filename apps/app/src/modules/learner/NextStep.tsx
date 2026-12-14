import { useState } from "react";
import { lessonSummary } from "@tl/content";
import type { Learner, LearnerSettings } from "@tl/data";
import { Button } from "@tl/ui";
import { lessonsFor } from "../learning";
import { GAME_ACTIVITIES, type GameId } from "../thinking-lab";

// FR-3.1. Respect the team's levels. Pair only primary domains, in catalogue order.
// Changing the suggestion is local to this view and records no learning evidence.
export default function NextStep({ learner, settings, lesson, game }: {
  learner: Learner; settings: LearnerSettings; lesson: (id: string) => void; game: (id: GameId) => void;
}) {
  const [index, setIndex] = useState(0);
  const units = lessonsFor(learner, settings).areas.flatMap(area => area.units);
  const unit = units.length ? units[index % units.length] : undefined;
  const domain = unit && lessonSummary(unit).primaryDomain;
  const games = domain ? GAME_ACTIVITIES.filter(g => g.primaryDomain === domain) : GAME_ACTIVITIES;
  const linked = games[index % games.length];
  if (!linked) return null;
  return <section className="next-step" aria-labelledby="next-heading">
    <h2 id="next-heading">My next step</h2>
    <div className="step-pair" aria-live="polite">
      {unit && <Button variant="primary" onClick={() => lesson(unit.id)}><span>1 · Learn</span>{unit.title}</Button>}
      <Button variant={unit ? undefined : "primary"} onClick={() => game(linked.id as GameId)}><span>{unit ? "2 · Thinking Lab" : "Try a game"}</span>{linked.title}</Button>
    </div>
    <Button variant="quiet" onClick={() => setIndex(i => i + 1)}>Choose something else</Button>
  </section>;
}
