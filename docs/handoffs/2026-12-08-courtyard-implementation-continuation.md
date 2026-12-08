# Courtyard welcome implementation · 8 December 2026

The React platform entrance is on the local branch `feat/tree-courtyard-welcome`, based on `c43956a`. Paxton approved implementation and locked the original green-accented four-age Pholo. The reference in docs/design/pholo/four-ages.png matches the supplied image byte for byte. New welcome art preserves the golden body, green rim and gloves, and purple trainers. The existing in-app buddy artwork is a separate asset set.

The [screen flow and asset record](../architecture/courtyard-screen-flow.md) maps authentication, learner navigation and team pages. It records the four production asset paths and their exact prompts. The phone has its own day and night art and action placement. The opening exchange uses captions. Tab-scoped opt-in enables a short canopy sway and staggered captions. Still mode retains the full conversation and replay. The previously bundled age-specific courtyards are separate work.

## Verify

Run `npm ci`, `npm run platform:check` and `npm run app:build`. Run `npm run preview -w @tl/app` for the platform build. In Chrome verify 320 and 390 pixel phones and a 1024 pixel landscape tablet. Check night art with dark appearance, immediate text with reduced motion, both sign-in routes and keyboard access to the greeting and navigation. The headless Chrome smoke test exercised the production build and those sizes, the learner and specialist entry points, art selection, overflow, opt-in animation, greeting replay and reduced-motion cancellation.

## State

Use `git log --oneline c43956a..HEAD` for the local commit list. No push or merge. No new code bugs recorded. Paxton can review on physical devices. The next implementation slice is the signed-in welcome after check-in, carrying the age-specific settings into the learner’s first activity.

## Companion movement

Pholo and Hlompho now lean, blink independently and gesture with a hand during the optional greeting. Replay restarts it. The four compositions each use face and wrist anchors on the locally loaded illustration. Reduced motion, Calm and the default still state retain the captions. A browser without WebGL displays the still characters. Chrome returned twelve distinct character-frame samples in each composition during the production browser check. All 277 platform tests passed. Physical-device motion review remains open.
