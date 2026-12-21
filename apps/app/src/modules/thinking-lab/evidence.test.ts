import { describe, expect, it } from "vitest";
import { accommodationsOf, DEFAULT_PREFS } from "@tl/ui";
import { newRec, toAttempts } from "./kit";

const save = (...items: Parameters<typeof toAttempts>[1]) => toAttempts("light", items, "", { domainId: "logical-analytical", curriculumRef: "CAPS" });

describe("what a question or round saves for the evidence record", () => {
  it("scores by level, and leaves ideas and unanswered items without a score", () => {
    const got = save(
      newRec("Alone", { checks: 1, firstMatched: true, latestMatched: true }),
      newRec("Helped", { checks: 2, hints: 1, firstMatched: false, latestMatched: true }),
      newRec("Not yet", { checks: 1, firstMatched: false, movedOn: true }),
      newRec("Unanswered", { movedOn: true }),
      newRec("Idea", { open: true, checks: 1 }),
      newRec("Idea skipped", { unscored: true, movedOn: true }));
    expect(got.map(a => [a.status, a.score, a.maxScore])).toEqual([["alone", 1, 1], ["support", 1, 1], ["notyet", 0, 1], ["notyet", null, 1], ["open", null, null], ["notyet", null, null]]);
    expect(got.map(a => a.itemId)).toEqual(["r1", "r2", "r3", "r4", "r5", "r6"]);
    expect(got[0]).toMatchObject({ domainId: "logical-analytical", curriculumRef: "CAPS" });
  });
  it("keeps a game's counts, but never words the learner made up", () => {
    const [a] = save(newRec("My story", { open: true, checks: 1, tests: 3, ownName: "Thandi", feelings: ["sad"], conf: "very" }));
    expect(a!.response).toEqual({ asked: "My story", tries: 1, work: { tests: 3, conf: "very" } });
  });
});

describe("accommodationsOf", () => {
  it("lists only what is on, and leaves out matters of taste", () => {
    expect(accommodationsOf(DEFAULT_PREFS)).toEqual({});
    expect(accommodationsOf({ ...DEFAULT_PREFS, theme: "dark", look: "modern", buddies: !DEFAULT_PREFS.buddies, speak: true, size: "large" })).toEqual({ speak: true, size: "large" });
  });
});
