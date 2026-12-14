import { useEffect, useState, type ReactNode } from "react";
import { domainById, lessonSummary } from "@tl/content";
import type { Attempt, Learner, LearnerSettings, LearnerSpace } from "@tl/data";
import { Button, type ExploreLook } from "@tl/ui";
import { lessonsFor } from "../learning";
import { GAME_LIST, type GameId } from "../thinking-lab";

type Look = Exclude<ExploreLook, "auto">;
const paths = {
  playful: ["My garden", "See what I tried"],
  adventure: ["My discovery garden", "Follow my trail"],
  modern: ["My unit map", "Review my practice"],
  mature: ["My skills portfolio", "Review my work"],
};
const reflections = ["Not yet", "With help", "On my own", "I can teach it"];
type Visit = Pick<Attempt, "activityId" | "occurredAt">;

interface Props {
  learner: Learner; settings: LearnerSettings; lesson: (id: string) => void; game: (id: GameId) => void;
  space: Pick<LearnerSpace, "history">; look: Look; plan?: ReactNode;
  ratings: Record<string, string>; rate: (id: string, response: string) => void;
}

// Order eligible activities by least recent use, keeping catalogue order for unseen activities.
// Several responses from one session have the same activity ID. Never count them as separate visits.
function leastRecent<T extends { id: string }>(items: readonly T[], seen: Map<string, string>) {
  return [...items].sort((a, b) => (seen.get(a.id) ?? "").localeCompare(seen.get(b.id) ?? ""));
}

export default function NextStep({ learner, settings, lesson, game, space, look, plan, ratings, rate }: Props) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(look === "playful" ? 1 : 3);
  const [visits, setVisits] = useState<Visit[] | null>();
  useEffect(() => {
    let current = true;
    void space.history().then(rows => {
      if (current) setVisits(rows.map(({ activityId, occurredAt }) => ({ activityId, occurredAt })));
    }, () => { if (current) setVisits(null); });
    return () => { current = false; };
  }, [space]);

  const seen = new Map<string, string>();
  for (const { activityId, occurredAt } of visits ?? []) {
    if (occurredAt > (seen.get(activityId) ?? "")) seen.set(activityId, occurredAt);
  }
  const units = leastRecent(lessonsFor(learner, settings).areas.flatMap(area => area.units), seen);
  const unit = units.length ? units[index % units.length] : undefined;
  const domain = unit && lessonSummary(unit).primaryDomain;
  const games = leastRecent(GAME_LIST, seen);
  const matches = games.filter(g => !domain || g.domainId === domain);
  const linked = matches[matches.length ? index % matches.length : 0];
  const recent = [
    ...units.filter(u => seen.has(u.id)).map(u => ({
      id: u.id, title: u.title, skill: lessonSummary(u).primaryDomain, start: () => lesson(u.id)
    })),
    ...games.filter(g => seen.has(g.id)).map(g => ({
      id: g.id, title: g.name, skill: g.domainId, start: () => game(g.id)
    })),
  ].sort((a, b) => seen.get(b.id)!.localeCompare(seen.get(a.id)!));
  const first = linked ?? games[0];
  const invitation = {
    playful: "Let’s plant a seed. Pick a game to start.",
    adventure: "Your first stop is a game. Finish it to add it to your trail.",
    modern: "Complete an activity to add it to your unit map.",
    mature: "Your portfolio will show activities by skill as you practise.",
  };
  const [title, action] = paths[look];
  return (
    <section className="path-hero" aria-label={title}>
      <button className="path-art" aria-expanded={open} aria-controls="practice-path" onClick={() => setOpen(!open)}>
        <img src={`/courtyard/${look}.webp`} width="768" height="512" alt="" />
        <span>{title} <span aria-hidden="true">{open ? "−" : "+"}</span></span>
        <small>{open ? "Close" : action}{recent.length ? ` · ${recent.length}` : ""}</small>
      </button>
      <section id="practice-path" hidden={!open} className="practice-path" aria-label="Recent practice">
        <h2>{look === "playful" ? "I tried" : "Recent practice"}</h2>
        {visits === undefined ? <p>Loading…</p> : visits === null ? <p>Practice history is unavailable. You can still choose an activity.</p>
          : !recent.length ? <>
            <p>{plan ? "Finish an activity in your plan to see it here." : invitation[look]}</p>
            {first && !plan && <Button onClick={() => game(first.id)}>Start with {first.name}</Button>}
          </> : <>
            <p>How did it feel? Your choices stay here until you leave this session.</p>
            {recent.slice(0, limit).map(item => <article key={item.id}>
              {(look === "mature" || look === "modern") && <p className="tl-muted">{domainById(item.skill).shortLabel} · {seen.get(item.id)?.slice(0, 10)}</p>}
              <div className="tl-row"><h3>{item.title}</h3><Button onClick={item.start}>Play again<span className="tl-visually-hidden"> · {item.title}</span></Button></div>
              <div className="tl-row" role="group" aria-label={`How I feel about ${item.title}`}>
                {reflections.map(r => <Button key={r} aria-pressed={ratings[item.id] === r} onClick={() => rate(item.id, ratings[item.id] === r ? "" : r)}>{r}</Button>)}
              </div>
            </article>)}
            {limit < recent.length && <Button onClick={() => setLimit(n => n + 3)}>Show more practice</Button>}
          </>}
      </section>
      <div className="next-step">
        {plan ?? (visits === undefined ? <p role="status">Finding your next step…</p> : <>
          <h2>My next step</h2>
          <div className="step-pair" aria-live="polite">
            {unit && <Button variant="primary" onClick={() => lesson(unit.id)}><span>1 · Learn</span>{unit.title}</Button>}
            {linked && <Button variant={unit ? undefined : "primary"} onClick={() => game(linked.id)}><span>{unit ? "2 · Thinking Lab" : "Try a game"}</span>{linked.name}</Button>}
          </div>
          <Button variant="quiet" onClick={() => setIndex(i => i + 1)}>Choose something else</Button>
        </>)}
      </div>
    </section>
  );
}
