import type { ExploreLook } from "./prefs";

export type AgeBand = "early" | "child" | "teen" | "adult";
type Look = Exclude<ExploreLook, "auto">;

// PRD F2. Only presentation can move. Target size always respects the learner's actual age.
const profiles = {
  early: { look: "playful", choices: ["playful"] },
  child: { look: "adventure", choices: ["playful", "adventure", "modern"] },
  teen: { look: "modern", choices: ["adventure", "modern", "mature"] },
  adult: { look: "mature", choices: ["modern", "mature"] },
} as const satisfies Record<AgeBand, { look: Look; choices: readonly Look[] }>;

export function bandPresentation(age: AgeBand, saved?: ExploreLook) {
  const profile = profiles[age];
  const choices: readonly Look[] = profile.choices;
  // Ignore a stale or out-of-band preference without overwriting it on a shared device.
  const selection: ExploreLook = saved && saved !== "auto" && choices.includes(saved) ? saved : "auto";
  const look = selection === "auto" ? profile.look : selection;
  return { choices, selection, look, minTargetPx: age === "early" || look === "playful" ? 64 : 44 };
}

/**
 * Puts a band's tokens (bands.css) on the page root, beside the My way settings, so they reach everything on the page.
 * null takes them off again for adults' screens. The look is left out until the learner is known.
 */
export function applyBand(band: { look?: Look | undefined; minTargetPx: number } | null, root: HTMLElement = document.documentElement) {
  if (band?.look) root.setAttribute("data-look", band.look); else root.removeAttribute("data-look");
  if (band) root.setAttribute("data-target", band.minTargetPx > 44 ? "large" : "usual"); else root.removeAttribute("data-target");
}
