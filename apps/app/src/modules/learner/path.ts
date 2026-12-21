import type { Attempt } from "@tl/data";

// The learner's path (PRD FR-3.2). A state describes what the learner showed in an activity, from the work already saved.
// It never goes backwards, is never compared with anyone, and changes nothing about what the learner is offered.
export type PathState = 0 | 1 | 2 | 3; // Not yet, With help, On my own, I can teach it
/** PROVISIONAL until the clinicians review them (docs/feedback-rules.md). */
export const PATH = { shown: 0.5, alone: 0.8 } as const;
type Row = Pick<Attempt, "activityId" | "occurredAt" | "status">;

/** One visit: "On my own" and "With help" need enough of the answers to have been shown that way. */
export function visitState(statuses: Attempt["status"][]): PathState {
  const share = (...of: Attempt["status"][]) => statuses.filter(s => of.includes(s)).length / statuses.length;
  if (!statuses.length || share("alone", "support", "open") < PATH.shown) return 0;
  return share("alone", "open") >= PATH.alone ? 2 : 1;
}

/** The furthest each activity has reached. "I can teach it" is never worked out: only the learner can say it. */
export function pathStates(rows: Row[]): Map<string, PathState> {
  const visits = new Map<string, { id: string; statuses: Attempt["status"][] }>();
  for (const r of rows) {
    const key = `${r.activityId}|${r.occurredAt}`, v = visits.get(key) ?? { id: r.activityId, statuses: [] };
    v.statuses.push(r.status); visits.set(key, v);
  }
  const out = new Map<string, PathState>();
  for (const { id, statuses } of visits.values()) out.set(id, Math.max(out.get(id) ?? 0, visitState(statuses)) as PathState);
  return out;
}
