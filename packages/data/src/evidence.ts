import type { Attempt, Observation } from "./types";

// The evidence record (PRD section 4): the one shape that marking, reports and the clinician view read, so a score or the
// support used is the same everywhere. It mirrors the database view public.evidence (20261221090000_evidence.sql) for
// offline use; supabase/tests/evidence.test.ts checks that both give the same record. Health records are never in it.

/** Help the learner had on one item. null means it was not recorded, which is never the same as "not used". */
export interface SupportUsed {
  hints: number | null; easier: boolean | null; fewerChoices: boolean | null;
  readAloud: boolean | null; scribe: boolean | null; extraTime: boolean | null; adultPrompt: boolean | null;
}
export interface Evidence {
  id: string; learnerId: string;
  /** item: a question or game round. observation: what an adult saw, against a goal. */
  kind: "item" | "observation";
  activityId: string | null; itemId: string | null; goalId: string | null;
  curriculumRef: string | null; domainId: string | null;
  /** How it was answered: chose, ordered, placed mirrors… */
  mode: string | null;
  response: Record<string, unknown> | null;
  /** null: open-ended, not answered, or recorded before scores were kept. */
  score: number | null; maxScore: number | null;
  level: Attempt["status"];
  support: SupportUsed;
  accommodations: Record<string, unknown> | null;
  /** The adult whose session recorded it, or who made the observation. */
  observedBy: string | null;
  at: string;
  /** The learner's local day (YYYY-MM-DD): matches a daily record's day. */
  day: string;
}

export const fromAttemptRow = (a: Attempt): Evidence => ({
  id: a.id, learnerId: a.learnerId, kind: "item", activityId: a.activityId, itemId: a.itemId ?? null, goalId: null,
  curriculumRef: a.curriculumRef ?? null, domainId: a.domainId ?? null, mode: a.mode, response: a.response ?? null,
  score: a.score ?? null, maxScore: a.maxScore ?? null, level: a.status,
  support: {
    hints: a.hints, easier: !!a.flags?.e, fewerChoices: !!a.flags?.a, readAloud: a.support?.readAloud ?? null,
    scribe: a.support?.scribe ?? null, extraTime: a.support?.extraTime ?? null, adultPrompt: a.support?.adultPrompt ?? null
  },
  accommodations: a.accommodations ?? null, observedBy: a.recordedBy ?? null, at: a.occurredAt, day: a.day ?? a.occurredAt.slice(0, 10)
});

export const fromObservation = (o: Observation): Evidence => ({
  id: o.id, learnerId: o.learnerId, kind: "observation", activityId: null, itemId: null, goalId: o.goalId, curriculumRef: null, domainId: null, mode: null,
  response: { note: o.note }, score: null, maxScore: null, level: o.level,
  support: { hints: null, easier: null, fewerChoices: null, readAloud: null, scribe: null, extraTime: null, adultPrompt: null },
  accommodations: null, observedBy: o.by, at: o.at, day: o.at.slice(0, 10)
});
