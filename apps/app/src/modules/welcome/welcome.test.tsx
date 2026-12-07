import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AgeWelcome, FrontDoor, WELCOME, type Cohort } from "./index";

describe("welcome", () => {
  it("the front door offers the learner route, the grown-ups route, read aloud and privacy", async () => {
    const user = userEvent.setup(), onLearner = vi.fn(), onAdults = vi.fn(), onPrivacy = vi.fn();
    render(<FrontDoor onLearner={onLearner} onAdults={onAdults} onPrivacy={onPrivacy} />);
    expect(screen.getByRole("heading", { level: 1, name: "Everyone is welcome here" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Hi, I am Pholo!/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Read aloud" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /^Let.s go!/ }));
    await user.click(screen.getByRole("button", { name: "Grown-ups: sign in" }));
    await user.click(screen.getByRole("button", { name: "Privacy: how we look after your information" }));
    expect([onLearner, onAdults, onPrivacy].map(f => f.mock.calls.length)).toEqual([1, 1, 1]);
  });

  it("shows each age band its own picture, heading and button, then goes on", async () => {
    for (const cohort of ["early", "child", "teen", "adult"] as Cohort[]) {
      const user = userEvent.setup(), onEnter = vi.fn(), say = vi.fn();
      const { unmount } = render(<AgeWelcome cohort={cohort} say={say} onEnter={onEnter} />);
      const w = WELCOME[cohort];
      expect(screen.getByRole("heading", { level: 1, name: w.heading })).toBeInTheDocument();
      expect(screen.getByRole("img", { name: w.alt })).toHaveAttribute("src", `/welcome/${cohort}.webp`);
      expect(say).toHaveBeenCalledWith(`${w.heading} ${w.sub}`); // read aloud follows My way
      const go = screen.getByRole("button", { name: w.go });
      expect(go).toHaveFocus();
      await user.click(go);
      expect(onEnter).toHaveBeenCalledTimes(1);
      unmount();
    }
  });
});
