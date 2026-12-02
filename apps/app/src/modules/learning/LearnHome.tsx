import { AREAS, curriculumShort, levelName } from "@tl/content";
import type { Learner } from "@tl/data";
import { lessonsFor } from "./logic";

/** Lessons at the learner's level, grouped by learning area. Subjects without a level wait for an adult to choose one. */
export function LearnHome({ learner, levels = {}, mathsSubject, curriculum, onPick, onBack }: { learner: Learner; levels?: Partial<Record<string, number>>; mathsSubject?: "maths" | "lit" | null; curriculum?: string | null; onPick: (unitId: string) => void; onBack: () => void }) {
  // Each learning area can be at its own level (set by the adults, for example from a level suggestion).
  const view = lessonsFor(learner, { levels, mathsSubject, curriculum }), level = view.level;
  return (
    <section className="card">
      <p className="eyebrow">{level === null ? "Learn" : `Learn · ${levelName(level)}`}</p>
      <h1>Choose a lesson</h1>
      {view.areas.length ? view.areas.map(a => (
        <div key={a.area} className="tl-stack">
          <h2>{AREAS[a.area][0]}{a.level !== level ? <span className="tl-muted"> · {levelName(a.level)}</span> : null}</h2>
          {a.standIn ? <p className="tl-muted">{curriculumShort(view.curriculum)} lessons for this are on their way. Until then, these are the CAPS lessons for the same grade.</p> : null}
          <div className="grid">{a.units.map(u =>
            <button key={u.id} className="tile" onClick={() => onPick(u.id)}><span className="tile-t">{u.title}</span><span className="muted">{u.topic}</span></button>)}</div>
        </div>)) : view.waiting.length ? null : <p className="muted">No lessons at this level yet.</p>}
      {view.waiting.length ? <p className="lead" role="status">{view.areas.length ? "Some lessons are waiting" : "Your lessons are waiting"} until a level is chosen for them.</p> : null}
      <div className="row"><button className="btn quiet" onClick={onBack}>Back</button></div>
    </section>
  );
}
