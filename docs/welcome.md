# Welcome screens

The first screens a visitor sees, built from the approved artwork (December 2026). Code: `apps/app/src/modules/welcome`.
Artwork: `apps/app/public/welcome` (WebP copies of the approved pictures; nothing is drawn in code).

## The journey

1. **Front door** (everyone, signed out): the front-door picture shown whole, with real buttons laid over the painted
   ones. "Let's go!" leads learners to "Who is learning?"; "Grown-ups: sign in" leads to **Parents & Educators**
   (Parents and guardians, Specialists and teachers, then the usual sign-in or registration). Underneath: the text-size
   control, the privacy notice and, in demo mode, the demo accounts. Read aloud plays only when its button is pressed.
   On upright screens (phones, portrait tablets) the heading and line move into real text above the picture, which is
   cropped to Pholo and Hlompho.
2. **Who is learning?** and the **picture password**: unchanged.
3. **Age welcome**: after the picture password (or a hand-over), each learner sees the welcome for their registered age
   band, then "How are you feeling?" and their home.

| Age band | Heading | Line | Button |
|---|---|---|---|
| 3–6 | Your space to play, learn and grow! | Pholo is here to play with you. | Let's go! |
| 7–12 | Your space to explore, learn and grow. | Pholo is ready to explore with you. | Let's explore |
| 13–18 | Your space to explore, learn and grow. | Your ideas, at your own pace. | Let's explore |
| 19–25 | Your space to explore, learn and grow. | Learn your way, at your own pace. | Start your journey |

The age welcome is presentation only: nothing about levels, difficulty or taking part follows from it. It reads aloud
only when the learner's My way says so, and the Talk board stays in reach.

## Notes

- The front door and age welcomes fill the page edge to edge, so the page padding and the top bar step aside on the front
  door. Adult screens keep the usual top bar.
- Pholo and Hlompho (the companions) don't appear on the front door or the age welcomes, because the artwork already shows
  them; they appear from the next screen.
- Button positions on the front door are in the picture's own pixels (1448 × 1086), in `welcome.css`. If the picture is
  replaced, update those coordinates.
- Dark, high-contrast and greyscale modes recolour the surroundings; the artwork itself stays as painted (greyscale makes
  it grey).
