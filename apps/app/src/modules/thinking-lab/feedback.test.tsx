import { render } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { FeedbackSound } from "../feedback";
import { Feedback, type LabRun } from "./kit";

// A stand-in for the device's sound: it only counts the notes.
const notes = vi.fn(), param = () => ({ value: 0, setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() });
vi.stubGlobal("AudioContext", class {
  currentTime = 0; destination = {};
  resume = () => Promise.resolve();
  createGain = () => ({ gain: param(), connect: (x: unknown) => x });
  createOscillator = () => ({ type: "", frequency: param(), connect: (x: unknown) => x, start: notes, stop: vi.fn() });
});
beforeEach(() => notes.mockClear());
const run = (cohort: LabRun["cohort"]) => ({ cohort }) as LabRun;

it("marks each response with a symbol and a sound for ages 3 to 6", () => {
  const ui = (text: string, done: boolean) => <FeedbackSound value><Feedback run={run("early")} text={text} done={done} /></FeedbackSound>;
  const view = render(ui("Look again.", false));
  expect(notes).toHaveBeenCalledTimes(1); // one soft note: look again
  view.rerender(ui("You found it.", true));
  expect(notes).toHaveBeenCalledTimes(3); // and two rising notes when it fits
  expect(view.container).toHaveTextContent("★ You found it.");
});
it("makes no sound when sounds are off, from age 7, or with nothing to say", () => {
  render(<FeedbackSound value={false}><Feedback run={run("early")} text="Yes." done /></FeedbackSound>);
  render(<FeedbackSound value><Feedback run={run("child")} text="Yes." done /></FeedbackSound>);
  render(<FeedbackSound value><Feedback run={run("early")} text="" /></FeedbackSound>);
  expect(notes).not.toHaveBeenCalled();
});
