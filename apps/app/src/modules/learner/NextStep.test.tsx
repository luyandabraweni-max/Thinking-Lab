import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { lessonSummary } from "@tl/content";
import { defaultSettings, type Learner } from "@tl/data";
import { expect, it, vi } from "vitest";
import { lessonsFor } from "../learning";
import { GAME_ACTIVITIES } from "../thinking-lab";
import NextStep from "./NextStep";

const learner: Learner = { id: "l", orgId: "o", nickname: "Thandi", cohort: "child", curriculum: "CAPS", level: "Grade 4", guardianIds: [], team: [],
  consent: { guardian: true, support: false, share: false, health: false, law: "POPIA", updatedAt: "" } };

it("opens a level-eligible lesson and a game from the same domain", async () => {
  const user = userEvent.setup(), lesson = vi.fn(), game = vi.fn(), settings = defaultSettings("l");
  render(<NextStep learner={learner} settings={settings} lesson={lesson} game={game} />);
  await user.click(screen.getByText("Choose something else"));
  expect(lesson).not.toHaveBeenCalled();
  expect(game).not.toHaveBeenCalled();
  await user.click(screen.getByText("1 · Learn"));
  await user.click(screen.getByText("2 · Thinking Lab"));
  const unit = lessonsFor(learner, settings).areas.flatMap(a => a.units).find(u => u.id === lesson.mock.calls[0]![0]);
  expect(unit).toBeDefined();
  expect(GAME_ACTIVITIES.find(g => g.id === game.mock.calls[0]![0])?.primaryDomain).toBe(lessonSummary(unit!).primaryDomain);
});
