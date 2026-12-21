import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { bandPresentation } from "./bands";

describe("FR-2.2 and FR-2.3", () => {
  const looks = ["playful", "adventure", "modern", "mature"] as const;
  const ages = ["early", "child", "teen", "adult"] as const;
  ages.forEach((age, i) => {
    it(`limits ${age} choices to the permitted neighbours`, () => {
      const allowed = i === 0 ? ["playful"] : looks.slice(i - 1, i + 2);
      expect(bandPresentation(age).choices).toEqual(allowed);
      expect(bandPresentation(age, "auto").look).toBe(looks[i]);
      for (const saved of looks) {
        const result = bandPresentation(age, saved);
        expect(result.selection).toBe(allowed.includes(saved) ? saved : "auto");
        expect(result.look).toBe(allowed.includes(saved) ? saved : looks[i]);
        expect(result.minTargetPx).toBe(result.look === "playful" ? 64 : 44);
      }
    });
  });
});

// The band tokens (bands.css), read from the file as domain-colours.test.ts does.
const read = (f: string) => readFileSync(new URL(f, import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const css = read("./bands.css"), theme = read("./theme.css"), tokens = read("./tokens.css");
const varsIn = (body: string) => Object.fromEntries([...body.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)].map(m => [m[1]!, m[2]!.trim()]));
const rules = (text: string) => [...text.matchAll(/([^{};]+)\{([^{}]*)\}/g)].map(m => ({ selector: m[1]!.trim(), vars: varsIn(m[2]!) }));
const LOOKS = ["playful", "adventure", "modern", "mature"], PLAIN = ":not([data-contrast],[data-grey],[data-palette])";
const lum = (h: string) => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [number, number, number]; return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p) as [number, number]; return (x + 0.05) / (y + 0.05); };
const one = (text: string, selector: string) => { const found = rules(text).filter(r => r.selector === selector).map(r => r.vars); expect(found.length, selector).toBeGreaterThan(0); return Object.assign({}, ...found) as Record<string, string>; };

describe("band tokens (FR-2.1)", () => {
  it("give every look its own type scale, spacing, corners and movement", () => {
    const sets = LOOKS.map(l => one(css, `:root[data-look="${l}"]`));
    for (const [i, v] of sets.entries()) for (const k of ["--text", "--h1", "--h2", "--h3", "--label", "--radius", "--card-pad", "--card-gap", "--stack-gap", "--choice-gap", "--move", "--lift-by", "--press-to"]) expect(v[k], `${LOOKS[i]} ${k}`).toBeTruthy();
    const text = sets.map(v => parseFloat(v["--text"]!));
    expect(text).toEqual([...text].sort((a, b) => b - a)); // youngest largest
    for (const v of sets) expect(v["--text"]).toMatch(/rem$/); // so the learner's own text size still applies
  });
  for (const look of LOOKS) for (const mode of ["light", "dark"]) it(`keep text readable: ${look}, ${mode}`, () => {
    const base = mode === "light"
      ? { ...one(tokens, ":root"), ...one(theme, `:root${PLAIN}`) }
      : { ...one(tokens, ':root[data-theme="dark"]'), ...one(theme, `:root[data-theme="dark"]${PLAIN}`) };
    const own = one(css, mode === "light" ? `:root[data-look="${look}"]${PLAIN}` : `:root[data-look="${look}"][data-theme="dark"]${PLAIN}`);
    if (mode === "dark") expect(one(css, `:root[data-look="${look}"]:not([data-theme="light"],[data-contrast],[data-grey],[data-palette])`)).toEqual(own); // chosen and system dark are the same
    const v: Record<string, string> = { ...base, ...own };
    for (const on of ["--bg", "--surface", "--brand-soft"]) for (const t of ["--ink", "--muted", "--brand"]) expect(contrast(v[t]!, v[on]!), `${t} on ${on}`).toBeGreaterThanOrEqual(4.5);
    for (const on of ["--bg", "--surface"]) for (const t of ["--ok", "--dom-1", "--dom-2", "--dom-3", "--dom-4"]) expect(contrast(v[t]!, v[on]!), `${t} on ${on}`).toBeGreaterThanOrEqual(4.5);
  });
});

describe("accessibility settings beat the band (FR-2.2)", () => {
  it("sets no colour or shadow that high contrast, greyscale or the colour-vision palettes would have to fight", () => {
    for (const r of rules(css).filter(r => r.selector.includes("data-look"))) {
      if (Object.values(r.vars).some(x => x.startsWith("#"))) for (const a of ["data-contrast", "data-grey", "data-palette"]) expect(r.selector).toMatch(new RegExp(`:not\\([^)]*\\[${a}\\]`));
      if ("--shadow" in r.vars) expect(r.selector).toContain(":not([data-contrast])");
    }
  });
  it("stops movement and keeps calm mode roomy, after every look so they win", () => {
    const last = Math.max(...LOOKS.map(l => css.indexOf(`:root[data-look="${l}"] {`)));
    expect(css.indexOf(':root[data-look][data-motion="reduce"]')).toBeGreaterThan(last);
    expect(one(css, ':root[data-look][data-motion="reduce"]')).toEqual({ "--move": "0s", "--lift-by": "0px", "--press-to": "1" });
    const calm = one(css, ":root[data-look][data-calm]");
    for (const l of LOOKS) expect(parseFloat(calm["--stack-gap"]!)).toBeGreaterThanOrEqual(parseFloat(one(css, `:root[data-look="${l}"]`)["--stack-gap"]!));
  });
  it("uses 64px targets for ages 3 to 6 and 44px elsewhere", () => {
    expect(one(css, ":root")["--target"]).toBe("44px");
    expect(one(css, ':root[data-target="large"]')["--target"]).toBe("64px");
  });
});
