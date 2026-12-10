# Pholo phone review

## December 10 painted study

The lab now defaults to an intact painted body with live SVG features and one independently painted arm. The arm drawings share a fixed shoulder. The older Rive version is available at `/lab/rig/?rig=rive` for comparison. The [artwork prompts](../../painted-pholo-artwork.md) and [phone and tablet recordings](../../painted-review/) show the current study.

Chrome verified the wave, interruption and still pose at 390 and 1024 CSS pixels. On one cold 390 px desktop Chrome run throttled to 400 kbps and 150 ms latency, the painted lab accepted a tap after 6.97 s and 295 KB. The older Rive lab took 60.29 s and 2.95 MB under the same profile. The 5-second welcome target remains open.

## December 10 triangle rig

The approved [triangle concept](../../triangle-neutral-v1.png) now runs at `/lab/rig/`. The gold triangle is the whole body. The face, arms, gloves, legs and shoes are separate, and the eyes lead the lean and wrist-led greeting. The [current recordings](../../triangle-rig/review/) cover all three modes at 390 and 1024 CSS pixels. The material below records the earlier hoodie study.

Rive verified the new source with zero warnings. The production build, all 277 platform tests, Chrome interaction checks and browser accessibility scans passed. Before the interruption change, one local 390 px sample transferred 2.95 MB before Pholo’s first tap at 320 ms, compared with 545 KB and 371 ms for the learner entrance click. To rebuild the rig, use `rive docs/design/pholo/triangle-rig --publish=local --output-dir="$PWD/apps/app/public/rig"`. The 3G test remains open.

Wave → Look now uses a persistent Rive state machine with a 155 ms blend. Gentle Look moves the pupils only. Still changes poses instantly. The current Rive export displays a roughly 2.3-second splash at the first animated action on a fresh artboard. The lab queues that action so it plays in full after the splash.

## Earlier hoodie rig

Open `/lab/rig/` on the local app preview. The six recordings cover Still, Gentle and Lively at 390 and 1024 CSS pixels. The retained cream background comes from the approved courtyard palette. Impeccable’s rendered detector flagged that color choice. The browser accessibility scan reported zero WCAG A/AA findings at both widths.

The revised rig uses separate upper sleeves, forearms and gloves. The raised sleeve stays attached to the hoodie underlay through the greeting. The wave begins with a small dip and glance, then lifts through the elbow and finishes with three decreasing wrist swings. `greeting.mp4` outside this folder is the earlier offline study.

Verify with `rive docs/design/pholo/rig-parts --verify`, `npm run platform:check` and `npm run app:build`. To regenerate the app asset with Rive CLI 1.14.0, run `rive docs/design/pholo/rig-parts --publish=local --output-dir="$PWD/apps/app/public/rig"` in a signed-in CLI session. The preview uses Canvas 2D and drives the artboard’s timelines directly so Still can apply a pose once and stop.

One cold 390 px local Chrome sample measured 545 KB and 552 ms to the learner entrance click. The revised rig took 4.14 MB and 417 ms to its first mascot tap. These timings depend on the local server. The 3G welcome budget still needs verification. Rive flagged the current account’s splash-screen plan at export.

Paxton’s phone review is the checkpoint before Hlompho and the courtyard. Timing comparison with reference recordings and the full welcome state machine remain for later milestones.

## REA comparison

At 1024 × 768, REA confirmed Pholo’s tap works in Gentle and in system-reduced Still. Both load the same 1,622,076-byte `pholo-rig.riv` and 2,397,117-byte Rive WASM before the mascot button responds. These are local file sizes. Evidence IDs `ev_4cdf704f243019cd365406d9a6cf1fe8a2d74103331ce71aa733e6fff4fdd0d0` and `ev_9033116effa13fd4c78e8b1346ff1735b59420c7c025c5f296052ca87a7b75d3`.

The CC BY Kabi viewer requested `rive.wasm` in both modes, but remained on its loading state. The bounded retry timed out before the interaction. The project’s published rig documents about 240 KB for `kabi.riv`, distributed elbow flexion, delayed wrists and about 500 ms pose transitions. That timing is author-reported. Duolingo’s published Lily case study documents independent head and body layers blended in a state machine. Its lesson animation also runs speech mouth shapes independently. Khan Kids describes feedback tied to the learner’s specific action. Ubbu’s published material identifies the character roles and lessons. Private runtime names, transfer size and reduced-motion behavior for those three apps remain unverified. [Kabi rig](https://github.com/bryllim/kabi-mascot) · [Lily case study](https://rive.app/blog/duolingo-s-ai-powered-video-call-brings-lily-to-life) · [Duolingo lesson animation](https://blog.duolingo.com/world-character-visemes/) · [Khan Kids characters](https://khankids.zendesk.com/hc/en-us/articles/360049358751-Learn-more-about-the-characters-inside-Khan-Academy-Kids) · [Ubbu Academy](https://ubbu.io/lang/en/academy)

The current player recreates the artboard on every action, which discards the live pose. The next motion proof is an interruption test. Blend Wave into Look from the live pose and check that the eyes react immediately while the arm settles. Test the same input sequence in Still and measure first action independently of the runtime download.
