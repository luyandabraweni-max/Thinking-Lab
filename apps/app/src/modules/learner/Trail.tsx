import { reflections, trail } from "../../locales/en";
import type { PathState } from "./path";
import "./trail.css";

export interface Stop { id: string; title: string; state: PathState; next?: boolean }

/** Ages 3 to 12: a seed, a sprout, a plant, a flower. The state is always written beside it. */
function Plant({ state }: { state: PathState }) {
  return <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">
    <path className="tr-soil" d="M6 40q18-8 36 0v4H6z" />
    {state === 0 ? <ellipse className="tr-seed" cx="24" cy="35" rx="4.5" ry="3" /> : <path className="tr-stem" d={`M24 38V${[0, 26, 18, 18][state]}`} />}
    {state >= 1 ? <path className="tr-leaf" d="M24 30q-10 0-11-8 10 0 11 8zM24 27q9 0 11-8-10 0-11 8z" /> : null}
    {state >= 2 ? <path className="tr-leaf" d="M24 20q-8-1-8-9 8 1 8 9zM24 20q8-1 8-9-8 1-8 9z" /> : null}
    {state === 3 ? <><circle className="tr-petal" cx="24" cy="12" r="8" /><circle className="tr-seed" cx="24" cy="12" r="3" /></> : null}
  </svg>;
}
/** Ages 13 and up: a circle that fills. */
function Dot({ state }: { state: PathState }) {
  return <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
    <circle className="tr-ring" cx="12" cy="12" r="9" />
    {state === 1 ? <path className="tr-fill" d="M12 3a9 9 0 0 0 0 18z" /> : state >= 2 ? <circle className="tr-fill" cx="12" cy="12" r="9" /> : null}
    {state === 3 ? <path className="tr-star" d="m12 6 1.8 3.8 4.2.5-3.1 2.8.8 4.1-3.7-2-3.7 2 .8-4.1L6 10.3l4.2-.5z" /> : null}
  </svg>;
}

/** The garden and the unit map: what the learner has done, and what comes next. */
export function Trail({ label, stops, garden }: { label: string; stops: Stop[]; garden: boolean }) {
  if (!stops.length) return null;
  return <ol className={`trail ${garden ? "garden" : "map"}`} aria-label={label}>{stops.map(s =>
    <li key={s.id} data-next={s.next || undefined}>
      {garden ? <Plant state={s.state} /> : <Dot state={s.state} />}
      <span className="tr-title">{s.title}</span>
      <span className="tr-state">{s.next ? trail.next : reflections[s.state]}</span>
    </li>)}</ol>;
}

/** Ages 19 to 25: what they have practised, by kind of thinking. */
export function Portfolio({ label, skills }: { label: string; skills: { id: string; name: string; states: PathState[] }[] }) {
  return <ul className="trail portfolio" aria-label={label}>{skills.map(s =>
    <li key={s.id}>
      <Dot state={Math.max(0, ...s.states) as PathState} />
      <span className="tr-title">{s.name}</span>
      <span className="tr-state">{s.states.length ? ([3, 2, 1, 0] as const).flatMap(k => { const n = s.states.filter(x => x === k).length; return n ? [`${reflections[k]}: ${n}`] : []; }).join(" · ") : trail.nothing}</span>
    </li>)}</ul>;
}
