# Thinking Lab (2to.iQ): welcome screen and mascot motion, final brief

Read all of this before touching code. It replaces every earlier instruction about how Pholo and Hlompho
move. Save it in the repo root as `AGENTS.md`, or paste it as the first message of the session.

---

## 1. Findings (what is wrong, with evidence)

1. **The art is baked.** The welcome pictures (`apps/app/public/welcome/*.webp`, and the concept boards in
   `docs/design/pholo/`) are single flattened images. Pholo and Hlompho are painted into the scene. The only way
   to move them is to deform the whole bitmap, which is what the WebGL face and wrist-anchor warp did. Stretching
   skin and cloth is not animation, and it is why the result looks wrong.
2. **The in-app buddies are one piece.** `apps/app/src/modules/buddies` draws one body bitmap plus rotating hand
   sprites (`pholo-hand-a/b.webp`, `hlompho-*-hand-a.webp`). Head, eyes, mouth, hair and torso never move
   independently. Teen and adult Hlompho have no separate hands at all.
3. **There is no animation tooling.** `apps/app` has no animation library. Everything is hand-written CSS
   keyframes.
4. **The sprites are small.** The companion bitmaps are about 340 px tall. They will look soft on tablets and
   retina screens.
5. **The welcome code never reached GitHub.** The calm tree-courtyard welcome lives on a local branch
   (`feat/tree-courtyard-welcome`) described in `docs/handoffs`. `main` and `platform` still show the older bright
   `front.webp`. Push the branch, or say where the code is.
6. **The competitor research failed for fixable reasons.** The plan says REA tried five whole sites at 390x844
   with reduced motion on and every attempt timed out. That was too broad, and with reduced motion on it could
   not see the motion anyway.
7. **The approved look is strong.** The courtyard direction (jacaranda-like tree, brick school, purple arch,
   protea, mountain, dappled light) is the right target. The problem is production, not taste.

**Hard rule: do not ship a warp, a whole-image squash or a "safe basic fallback" in place of real layered
animation.** If a layer you need does not exist, stop and list exactly which layers you need.

## 2. Target

Calm, premium, hand-made-miniature look (`docs/design/pholo/welcome-under-the-tree.png`). The quality bar is
Duolingo, Khan Academy Kids and Ubbu. Characters feel acted, not decorated. Built for neurodivergent children:
predictable, gentle, never startling, and always controllable. Every screen is interactive in every motion
level.

## 3. Install and use (do this first)

Codex reads skills from `.agents/skills` in the repo (a folder with a `SKILL.md`). Install curated ones with
`$skill-installer <name>`. **Read any third-party skill before installing it.**

| Tool | Use it for |
|---|---|
| `$imagegen` | Generating the separated character parts and clean scene layers. Keep prompts reusable. |
| `$playwright-interactive`, `$playwright` | Open the real build, tap through it, record video. Do not describe motion you have not watched. |
| `$screenshot` | Before/after captures at 390 px and 1024 px for every change. |
| **Impeccable** (`npx impeccable install`, then `/impeccable init`) | Design quality. Run `init` first so the courtyard look is recorded in `DESIGN.md`. Then use `critique`, `audit`, `polish`, `animate`, `bolder`, `quieter`. It improves taste and consistency. It will not fix animation. |
| **Rive CLI** (rive.app/cli, official) | Build `.riv` character rigs and scene state machines from plain-text `.rml`, preview, render frames without a window, and verify. Duolingo is a published Rive case study. |
| **REA** (`npx rea-agents setup`) | The focused research task in section 9. Read its `DISCLAIMER.md` first. |
| `/brag` (latent-spaces/brag) | Later only: a short launch video for the client demo. It does nothing for character animation. |

## 4. Asset pipeline (layers, not pictures)

Everything that moves is its own transparent layer, authored at 2x its largest display size (hero characters at
least 1024 px tall), exported as WebP or AVIF with true alpha and no baked shadows.

**Scene (clean plate with no characters, heads or baked text):** sky + mountain, mid buildings + arch, tree
trunk, canopy in 3 or 4 leaf clumps (each with a pivot where it meets the branch), foreground protea/aloe left
and right, dappled-light overlay (multiply), optional bird. Separate phone composition. The arch shows both feet
on one paved level.

**Pholo parts (back to front):** shadow, legs and shoes (L/R), torso/hoodie with label, arm + glove (L/R, pivot
at shoulder), head base with no face, eye whites (L/R), pupils (L/R), eyelids (L/R), brows (L/R), mouth set
(closed smile, open smile, "o"), cheeks.

**Hlompho parts per age band (early, child, teen, adult):** hair (2 or 3 curl clusters so hair can lag), ears,
head base with no face, eye whites, pupils, lids, brows, mouth set, neck, torso, near arm (upper, fore, hand),
far arm, legs, shoes, hoodie strings.

**How to get the layers:** start from the existing cutouts (`hlompho-welcome-cutout.png`,
`hlompho-four-age-bands.png`, the Pholo body). Make a neutral rest pose with the arms away from the body.
Generate "same character, face blank" for the base head, then each feature on its own. For anything hidden behind
an arm or hand, generate "remove the hand and complete the hoodie underneath". Check true alpha with a Pillow
script and view every layer on a checkerboard. Record prompt, source and rights beside each kept file.

## 5. The rig

**Preferred: Rive.** Build each character as a Rive artboard from the layered parts, with bones or pivots at
the joints, and a state machine with these inputs: `motionLevel` (0 Still, 1 Gentle, 2 Lively), `talking`,
`lookX/lookY`, and triggers for each clip. Load it with the Rive web runtime. **Fallback:** if the CLI cannot
load the layered parts, build the code rig below and tell me why.

**Code rig (fallback):** one reusable `<Mascot who age pose level />` in `packages/ui`.
- A JSON spec per character: parts, parent hierarchy, pivot points (x/y as % of the part), z-order, default pose.
- Each part is its own element. Animate `transform` and `opacity` only. Joints rotate about real pivots.
- Clips are data (keyframes per part), so they port to Rive.
- Use one animation library (Motion or GSAP). Pause when the tab is hidden or the character is off screen.

Either way, secondary motion is what makes it feel alive: head lags the torso by about 120 ms, hair overshoots
and settles, a hand overshoots and settles, eyes lead the head.

## 6. Motion vocabulary

| Clip | Shape |
|---|---|
| Idle | Torso breathe at most 1.5% over about 4 s. Blink every 3 to 6 s at random. Pupils drift to the other character or the pointer. Idle stops after a few seconds and rests. |
| Greeting wave | Small anticipation (arm dips about 6 degrees), lift, three wags with decaying amplitude, settle with a little overshoot. Mouth opens on the wave and closes after. |
| Look and react | Eyes first, then head, then torso turn toward whatever was tapped. |
| Talk | Mouth swaps between 3 shapes while a line plays or shows. Tiny head nods. |
| Celebrate | Two small hops with squash and stretch on the torso only. Face stays crisp. Under 2 s. |
| Point | Arm rotates to a target, holds, returns. |

Every clip is user-triggered or very slow ambient motion, under 5 s, then rest. No flashing. No sudden large
movement. No loud unprompted sound (sound is off by default). No parallax or tilt effects.

## 7. Three motion levels (one control, visible on the first screen)

1. **Lively:** all clips and ambient scene motion (canopy sway, light drift).
2. **Gentle:** only small local movement (blinks, hand gestures). No travel, no scene motion.
3. **Still:** nothing moves on its own. **Still is a designed mode, not the absence of one.**

Default to Still when the device asks for reduced motion. Remember the choice per device. Use the existing
`motionAllowed` / `data-motion` in `packages/ui/src/prefs.ts` as the single source, and fix the buddy CSS that
still animates hands under reduced motion.

**Still must be just as fun.** Interactions change state instead of moving:
- Tap Pholo or Hlompho: they swap to one of four expressive poses (wave, point, thumbs up, thinking) in place,
  with a caption in the same spot and optional voice.
- Tap the arch: it lights up and the path continues. Tap the tree: a bird appears on a branch.
- Rewards appear as a sticker or stamp that is placed, not flown in.
- Drag, tap and sort interactions still work, because the child is the one moving things.
Same choices, same feedback and same reward in every level. Touch, pointer, keyboard and switch all work.

## 8. Welcome screen spec

- **First paint:** a still poster of the scene with the real buttons ("Let's go", "Grown-ups: sign in") and the
  Motion control, poster under 60 KB. Layers load after first paint. First screen usable on 3G under 5 s
  (NFR-1). Touch targets at least 64 CSS px for ages 3 to 6 and 44 px for others (FR-2.2).
- **Lively:** canopy clumps sway slightly out of phase, light dapple drifts, Pholo and Hlompho idle, greet each
  other once, then rest.
- Tapping a mascot, the arch or the tree gives a response in every level.
- **The welcome is the seed for the whole app.** Pull the palette from the plate into design tokens (plum,
  cream, moss, ochre, brick). Reuse `<Mascot>` (or the `.riv` files) on home, Learn, Explore and Thinking Lab
  with age-band props, so every screen inherits the same calm look and the same characters.
- Keep the existing four age-band concepts (`courtyard-four-age-welcomes.png`) as the next screens.

## 9. Research task (replaces the old "reverse engineer competitors" step)

Use REA with **one narrow question per target**, never "analyze the competitor". Targets: the public web apps
of Duolingo, Ubbu and Khan Academy. Viewport 1024x768. Run each **twice: reduced motion OFF, then ON.**

Question: how is the main character animated? Report the runtime and format (Rive, Lottie, video or canvas),
file names and sizes, when each loads, and (if Rive) artboard, state machine and input names. Then list exactly
what changes with reduced motion on. Also record bytes loaded before the first screen is usable.

Rules: study structure and technique only. **Do not extract or copy any art, audio or code.** Check each app's
terms and REA's `DISCLAIMER.md`. Output one short table per target. Android package inventory (formats, counts,
sizes only) is optional.

Timing and feel: I will supply 3 to 5 screen recordings. Extract frames with ffmpeg and write a timing table
(duration, easing, overshoot, rest time) for idle, tap response, success and transitions. Build the clips from
those numbers, then compare side by side with the recordings.

## 10. Acceptance tests (must pass before you say "done")

1. Each mascot is made of separate parts. Read the transforms at two moments in the greeting: head, arm and eyes
   all differ, and the torso is not the whole-figure transform.
2. No WebGL, mesh or shader code touches a mascot. No full-scene bitmap is transformed (canopy layers excepted).
3. In Still, `document.getAnimations().length === 0` (or the Rive state machine is idle) while pose-swap
   interactions still work.
4. With system reduced motion on, the app starts in Still.
5. Record a 6 s video of Lively, Gentle and Still at 390 px and 1024 px, and attach it for review.
6. Measure bytes and time to first action against the current learner route on the same device.
7. Run `/impeccable audit` and fix what it flags, or explain why not.

## 11. Process rules

- Build a sandbox route (`/lab/rig`) with Pholo only: the 6 clips, the 3 levels, and a debug panel for speed
  and pivots. I approve the feel on a real phone. Then Hlompho, then the scene layers, then the full welcome.
- Stop writing planning documents, review boards and handoffs. One short `STATUS.md` at most.
- Each milestone ends with a screen recording and a list of anything you could not do and why.
- If you disagree with this brief, say so before building. Do not quietly build something simpler.

## 12. First message to Codex

"Read AGENTS.md fully. Install the skills and tools in section 3. Do not write code yet. Reply with: (a) the
exact layer list you still need me to generate for Pholo, (b) whether Rive CLI can load layered WebP parts, and
(c) your plan for `/lab/rig`, in under 150 words."
