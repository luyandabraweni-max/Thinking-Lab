import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { fromAttemptRow, fromObservation, type Attempt, type Evidence, type Observation } from "@tl/data";
import { adult, as, freshDb } from "./db";

// The evidence record (PRD section 4): one record, the same for everyone allowed to read it, on the server and on the device.
const PARENT = "00000000-0000-4000-8000-000000000001", TEACHER = "00000000-0000-4000-8000-000000000002";
const CLINICIAN = "00000000-0000-4000-8000-000000000003", STRANGER = "00000000-0000-4000-8000-000000000004";
const uuid = (n: number) => `20000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const CONSENT = JSON.stringify({ relationship: "parent", purposes: ["learning records"], wording: "test" });
let db: PGlite, kid = "", n = 100;

const push = (who: string, table: string, row: unknown) => as(db, who, q => q<{ r: { applied: string[]; rejected: { reason: string }[] } }>("select public.sync_push($1::jsonb) as r", [JSON.stringify([{ id: uuid(n++), table, row }])])).then(r => r[0]!.r);
const pull = (who: string) => as(db, who, q => q<{ r: { changes: { attempts: Attempt[]; observations: Observation[] } } }>("select public.sync_pull(null) as r")).then(r => r[0]!.r.changes);
/** The one query. Names match the device's record; numbers come back as text from numeric columns. */
const evidence = (who: string) => as(db, who, q => q<{ e: Evidence }>(`select jsonb_build_object('id', id, 'learnerId', learner_id, 'kind', kind, 'activityId', activity_id, 'itemId', item_id, 'goalId', goal_id,
  'curriculumRef', curriculum_ref, 'domainId', domain_id, 'mode', mode, 'response', response, 'score', score, 'maxScore', max_score, 'level', level, 'support', support,
  'accommodations', accommodations, 'observedBy', observed_by, 'at', at, 'day', day) as e from public.evidence order by at, id`)).then(r => r.map(x => x.e));

const item = (): Attempt => ({ id: uuid(1), learnerId: kid, activityId: "m4-place", status: "support", mode: "chose", hints: 2, flags: { e: 1 }, reflection: "Hints", occurredAt: "2026-12-20T22:30:00+00:00",
  itemId: "q3", curriculumRef: "CAPS Mathematics Grade 4", domainId: "logical-analytical", response: { asked: "Which is bigger?", given: "402", firstGiven: "42", tries: 2 }, score: 1, maxScore: 1,
  support: { readAloud: true, adultPrompt: false }, accommodations: { speak: true, size: "large" }, day: "2026-12-21" });
/** What a device running the version before this one sends. */
const old = (): Attempt => ({ id: uuid(2), learnerId: kid, activityId: "light", status: "alone", mode: "placed mirrors", hints: 0, flags: null, reflection: "", occurredAt: "2026-11-12T08:00:00+00:00" });

beforeAll(async () => {
  db = await freshDb();
  await adult(db, PARENT, "Demo Parent"); await adult(db, TEACHER, "Demo Teacher"); await adult(db, CLINICIAN, "Demo Clinician"); await adult(db, STRANGER, "Stranger");
  kid = await as(db, PARENT, async q => (await q<{ id: string }>("select public.register_learner('Brave Meerkat', 'child', 'CAPS', 'Grade 4', '" + CONSENT + "'::jsonb) as id"))[0]!.id);
  await as(db, PARENT, async q => {
    await q("update public.learner_consent set share = true, updated_by = $2 where learner_id = $1", [kid, PARENT]);
    for (const who of [TEACHER, CLINICIAN]) await q("insert into public.learner_team (learner_id, user_id, granted_by) values ($1, $2, $3)", [kid, who, PARENT]);
  });
  expect((await push(PARENT, "attempts", item())).rejected).toEqual([]);
  expect((await push(PARENT, "attempts", old())).rejected).toEqual([]);
  expect((await push(TEACHER, "goals", { id: uuid(10), learnerId: kid, text: "Follows a plan", area: "Logical", status: "todo", target: "", createdAt: "2026-12-01T08:00:00Z" })).rejected).toEqual([]);
  expect((await push(TEACHER, "observations", { id: uuid(11), goalId: uuid(10), learnerId: kid, level: "support", note: "One picture prompt.", at: "2026-12-10T08:00:00Z" })).rejected).toEqual([]);
});

describe("the evidence record", () => {
  it("gives the same score and support for an item to the teacher marking, the family's report and the clinician", async () => {
    const [marking, report, clinician] = await Promise.all([TEACHER, PARENT, CLINICIAN].map(evidence));
    const found = marking!.find(e => e.id === uuid(1))!;
    expect(found).toMatchObject({ itemId: "q3", score: 1, maxScore: 1, level: "support", domainId: "logical-analytical", observedBy: PARENT, day: "2026-12-21",
      support: { hints: 2, easier: true, fewerChoices: false, readAloud: true, scribe: null, extraTime: null, adultPrompt: false }, accommodations: { speak: true, size: "large" } });
    expect(marking).toHaveLength(3);
    expect(report).toEqual(marking);
    expect(clinician).toEqual(marking);
  });
  it("is the same on a device after sync as in the database", async () => {
    const got = await pull(CLINICIAN);
    const device = [...got.attempts.map(fromAttemptRow), ...got.observations.map(fromObservation)].sort((a, b) => a.at.localeCompare(b.at));
    expect(device).toEqual(await evidence(CLINICIAN));
  });
  it("keeps work from older app versions, and says what wasn't recorded instead of guessing", async () => {
    expect((await evidence(PARENT)).find(e => e.id === uuid(2))).toMatchObject({ level: "alone", score: null, itemId: null, response: null, accommodations: null, day: "2026-11-12",
      support: { hints: 0, readAloud: null, scribe: null, extraTime: null, adultPrompt: null } });
  });
  it("names the adult who made an observation", async () => {
    expect((await evidence(PARENT)).find(e => e.kind === "observation")).toMatchObject({ goalId: uuid(10), level: "support", observedBy: TEACHER, response: { note: "One picture prompt." }, score: null });
  });
  it("records who synced it, whatever the device claims", async () => {
    await push(TEACHER, "attempts", { ...item(), id: uuid(3), occurredAt: "2026-12-21T09:00:00Z", recordedBy: STRANGER });
    expect((await evidence(TEACHER)).find(e => e.id === uuid(3))!.observedBy).toBe(TEACHER);
  });
  it("links to the daily record by learner and day", async () => {
    await db.query("insert into public.attendance (learner_id, school_day, mark, recorded_by) values ($1, '2026-12-21', 'late', $2)", [kid, TEACHER]);
    expect(await as(db, PARENT, q => q("select e.item_id, d.mark from public.evidence e join public.attendance d on d.learner_id = e.learner_id and d.school_day = e.day where e.id = $1", [uuid(1)]))).toEqual([{ item_id: "q3", mark: "late" }]);
  });
});

describe("access to the evidence record", () => {
  it("is refused to people who can't see the learner, and to anyone not signed in", async () => {
    expect(await evidence(STRANGER)).toEqual([]);
    await expect(db.transaction(async tx => { await tx.exec("set local role anon"); return tx.query("select * from public.evidence"); })).rejects.toThrow(/permission denied/);
  });
  it("can't be written to or changed", async () => {
    await expect(as(db, PARENT, q => q("delete from public.evidence"))).rejects.toThrow();
    await expect(as(db, PARENT, q => q("update public.attempts set score = 0 where id = $1", [uuid(1)]))).rejects.toThrow(/permission denied/);
  });
  it("ends for the team when the family stops sharing", async () => {
    await as(db, PARENT, q => q("update public.learner_consent set share = false, updated_by = $2 where learner_id = $1", [kid, PARENT]));
    expect(await evidence(CLINICIAN)).toEqual([]);
    await as(db, PARENT, q => q("update public.learner_consent set share = true, updated_by = $2 where learner_id = $1", [kid, PARENT]));
    expect((await evidence(CLINICIAN)).length).toBeGreaterThan(0);
  });
  it("never reads health records, even for people allowed to see them", async () => {
    const used = await db.query<{ t: string }>("select distinct table_schema || '.' || table_name as t from information_schema.view_table_usage where view_schema = 'public' and view_name = 'evidence' order by 1");
    expect(used.rows.map(r => r.t)).toEqual(["public.attempts", "public.goal_observations"]);
  });
  it("refuses a score above the maximum", async () => {
    const res = await push(PARENT, "attempts", { ...item(), id: uuid(4), score: 2 });
    expect(res.rejected[0]!.reason).toMatch(/attempts_score/);
  });
  it("takes no new records once consent is withdrawn", async () => {
    const before = (await evidence(PARENT)).length;
    await as(db, PARENT, q => q("select public.withdraw_consent($1, 'Moving schools')", [kid]));
    await push(PARENT, "attempts", { ...item(), id: uuid(5), occurredAt: "2026-12-22T09:00:00Z" });
    expect(await evidence(PARENT)).toHaveLength(before);
  });
});
