import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";

vi.mock("@tl/voice", () => ({ speak: vi.fn(() => new Promise<void>(() => {})), stopSpeaking: vi.fn() }));
const { speak, stopSpeaking } = await import("@tl/voice");
const { AgeWelcome, Entrance, FrontDoor } = await import("./index");

const problems = async () => (await axe.run(document.body, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false } } }))
  .violations.map(v => `${v.id}: ${v.help}`);

describe("the age-specific welcome", () => {
  const CASES = [
    ["early", "Your space to play, learn and grow!", "Let's go!", /peeking over the sign/],
    ["child", "Your space to explore, learn and grow.", "Let's explore", /astronaut/],
    ["teen", "Your space to explore, learn and grow.", "Let's explore", /headphones/],
    ["adult", "Your space to explore, learn and grow.", "Start your journey", /backpack/]
  ] as const;
  it("follows the learner's registered age band: its own heading, button and Pholo, and the button leads on", async () => {
    for (const [cohort, heading, button, pholo] of CASES) {
      const onEnter = vi.fn(), say = vi.fn();
      render(<AgeWelcome cohort={cohort} say={say} onEnter={onEnter} />);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(heading);
      expect(screen.getByRole("img", { name: pholo })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: button })).toHaveFocus(); // keyboard and switch users start on the way in
      expect(say).toHaveBeenCalledWith(`${heading} ${button}`); // spoken only if the learner chose read aloud in My way
      await userEvent.setup().click(screen.getByRole("button", { name: button }));
      expect(onEnter).toHaveBeenCalledOnce();
      expect(await problems(), cohort).toEqual([]);
      cleanup();
    }
  });
  it("uses the official wordmark and only decorative pictures besides Pholo", () => {
    render(<AgeWelcome cohort="teen" say={() => {}} onEnter={() => {}} />);
    const imgs = [...document.querySelectorAll("img")];
    expect(imgs.filter(i => i.alt).map(i => i.alt)).toEqual(["2to.iQ, powered by Pholoso Afrika Foundation", "Pholo wearing headphones, sitting on the steps above the city"]);
    expect(imgs.some(i => i.getAttribute("src") === "/brand/wordmark.png")).toBe(true);
  });
});

describe("the shared front door", () => {
  it("offers the learner first, then parents and educators, and privacy; nothing reads aloud until asked", async () => {
    const onLearner = vi.fn(), onAdults = vi.fn(), onPrivacy = vi.fn(), u = userEvent.setup();
    render(<FrontDoor textSize={<button type="button">Biggest text</button>} onLearner={onLearner} onAdults={onAdults} onPrivacy={onPrivacy} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Welcome to 2to.iQ");
    expect(screen.getByText(/Are you ready to learn something new\?/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Biggest text" })).toBeInTheDocument(); // the text-size control
    expect(speak).not.toHaveBeenCalled();
    await u.click(screen.getByRole("button", { name: "Read the welcome aloud" }));
    expect(speak).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "Read the welcome aloud" })).toHaveAttribute("aria-pressed", "true");
    await u.click(screen.getByRole("button", { name: "Read the welcome aloud" }));
    expect(stopSpeaking).toHaveBeenCalled();
    await u.click(screen.getByRole("button", { name: /I'm a learner/ }));
    expect(onLearner).toHaveBeenCalledOnce();
    expect(screen.getByRole("region", { name: "Parents & Educators" })).toHaveTextContent(/Parents & Guardians.*Support your learner’s journey.*Specialists & Teachers.*Access tools and resources to support learning/);
    await u.click(screen.getByRole("button", { name: "Sign in or register" }));
    await u.click(screen.getByRole("button", { name: "Parents & Educators" })); // phones and upright tablets
    expect(onAdults).toHaveBeenCalledTimes(2);
    await u.click(screen.getByRole("button", { name: "Privacy: how we look after your information" }));
    expect(onPrivacy).toHaveBeenCalledOnce();
    expect(await problems()).toEqual([]);
  });
  it("frames the learner entrance with the logo and the text-size control", async () => {
    render(<Entrance textSize={<button type="button">Biggest text</button>}><h1>Who is learning?</h1></Entrance>);
    expect(screen.getByRole("img", { name: /2to\.iQ/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Biggest text" })).toBeInTheDocument();
    expect(await problems()).toEqual([]);
  });
});
