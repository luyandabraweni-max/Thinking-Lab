import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { lessonSummary } from "@tl/content";
import { defaultSettings, type Learner } from "@tl/data";
import { describe, expect, it, vi } from "vitest";
import { lessonsFor } from "../learning";
import { GAME_ACTIVITIES } from "../thinking-lab";
import NextStep from "./NextStep";
import { pathStates, visitState } from "./path";

const learner: Learner = { id: "l", orgId: "o", nickname: "Thandi", cohort: "child", curriculum: "CAPS", level: "Grade 4", guardianIds: [], team: [],
  consent: { guardian: true, support: false, share: false, health: false, law: "POPIA", updatedAt: "" } };

it("opens a level-eligible lesson and a game from the same domain", async () => {
  const user = userEvent.setup(), lesson = vi.fn(), game = vi.fn(), settings = defaultSettings("l");
  render(<NextStep space={{ history: async () => [] }} look="adventure" ratings={{}} rate={vi.fn()} learner={learner} settings={settings} lesson={lesson} game={game} />);
  await user.click(await screen.findByText("Choose something else"));
  expect(lesson).not.toHaveBeenCalled();
  expect(game).not.toHaveBeenCalled();
  await user.click(screen.getByText("1 · Learn"));
  await user.click(screen.getByText("2 · Thinking Lab"));
  const unit = lessonsFor(learner, settings).areas.flatMap(a => a.units).find(u => u.id === lesson.mock.calls[0]![0]);
  expect(unit).toBeDefined();
  expect(GAME_ACTIVITIES.find(g => g.id === game.mock.calls[0]![0])?.primaryDomain).toBe(lessonSummary(unit!).primaryDomain);
});

it("keeps the most recent eligible practice, filters past levels and lets the learner reflect or replay", async () => {
  const user = userEvent.setup(), lesson = vi.fn(), game = vi.fn(), rate = vi.fn();
  const rows = ["light", "rule", "story", "invent", "light", "retired-unit"].map((activityId, i) => ({
    id: String(i), activityId, learnerId: learner.id, occurredAt: `2026-12-0${i + 1}T08:00:00Z`,
    status: "alone" as const, hints: 0, reflection: "", flags: null, mode: "tap",
  }));
  render(<NextStep space={{ history: async () => rows }} look="mature" ratings={{}} rate={rate}
    learner={learner} settings={defaultSettings("l")} lesson={lesson} game={game} />);
  await user.click(await screen.findByRole("button", { name: /My skills portfolio.*4/ }));
  expect(screen.getAllByRole("article")).toHaveLength(3);
  expect(screen.getAllByRole("heading", { level: 3 })[0]).toHaveTextContent("Light the Village");
  await user.click(screen.getByText("Show more practice"));
  expect(screen.getAllByRole("article")).toHaveLength(4);
  await user.click(screen.getAllByRole("button", { name: "I can teach it" })[0]!);
  expect(rate).toHaveBeenCalledWith("light", "I can teach it");
  expect(game).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: /Play again.*Light the Village/ }));
  expect(game).toHaveBeenCalledWith("light");
});

it("keeps a planned activity first and offers no competing suggestion", async () => {
  render(<NextStep space={{ history: async () => [] }} look="playful" ratings={{}} rate={vi.fn()} plan={<p>My chosen plan</p>}
    learner={learner} settings={defaultSettings("l")} lesson={vi.fn()} game={vi.fn()} />);
  await userEvent.setup().click(screen.getByRole("button", { name: /My garden/ }));
  expect(screen.getByText("My chosen plan")).toBeVisible();
  expect(screen.queryByText("My next step")).toBeNull();
  expect(screen.queryByText(/Start with/)).toBeNull();
});

describe("the path (FR-3.2)", () => {
  const at = (activityId: string, day: number, ...statuses: ("alone" | "support" | "notyet" | "open")[]) => statuses.map((status, i) => ({
    id: `${activityId}${day}${i}`, activityId, learnerId: learner.id, occurredAt: `2026-12-0${day}T08:00:00Z`, status, hints: 0, reflection: "", flags: null, mode: "tap" }));
  it("works out a state from a visit, and never goes backwards or claims the learner can teach it", () => {
    expect(visitState(["alone", "alone", "alone", "alone", "support"])).toBe(2);
    expect(visitState(["alone", "support"])).toBe(1);
    expect(visitState(["alone", "notyet", "notyet"])).toBe(0);
    expect(visitState(["open"])).toBe(2);
    expect(visitState([])).toBe(0);
    expect(pathStates([...at("light", 1, "alone"), ...at("light", 2, "notyet")]).get("light")).toBe(2);
  });
  const show = (look: "playful" | "adventure" | "modern" | "mature", ratings: Record<string, string> = {}) => render(<NextStep look={look} ratings={ratings} rate={vi.fn()} learner={learner}
    space={{ history: async () => [...at("light", 1, "alone", "alone"), ...at("rule", 2, "support"), ...at("story", 3, "notyet")] }} settings={defaultSettings("l")} lesson={vi.fn()} game={vi.fn()} />);
  it("shows a garden with every state in words, and what comes next", async () => {
    show("adventure");
    const items = within(await screen.findByRole("list", { name: "My discovery garden" })).getAllByRole("listitem").map(x => x.textContent);
    expect(items.slice(0, 3)).toEqual(["Light the VillageOn my own", "The Secret Rule MachineWith help", "Story WeaverNot yet"]);
    expect(items[3]).toMatch(/Next$/);
  });
  it("keeps the garden short for ages 3 to 6", async () => {
    show("playful");
    expect(within(await screen.findByRole("list", { name: "My garden" })).getAllByRole("listitem")).toHaveLength(3);
  });
  it("shows teens the next lesson among its subject's lessons", async () => {
    show("modern");
    const stops = within(await screen.findByRole("list", { name: "My unit map" })).getAllByRole("listitem");
    expect(stops.length).toBeLessThanOrEqual(5);
    expect(stops.filter(s => s.textContent!.endsWith("Next"))).toHaveLength(1);
  });
  it("shows adults their practice by kind of thinking, with what they say about it", async () => {
    show("mature", { light: "I can teach it" });
    const skills = within(await screen.findByRole("list", { name: "My skills portfolio" })).getAllByRole("listitem").map(x => x.textContent);
    expect(skills).toHaveLength(4);
    expect(skills.join()).toContain("I can teach it: 1");
    expect(skills.join()).toContain("Nothing here yet");
  });
});
