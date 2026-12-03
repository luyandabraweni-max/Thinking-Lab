# The welcome experience

Approved December 2026. Code: `apps/app/src/modules/welcome/`. Artwork: `apps/app/public/welcome/`.

## The journey

Shared front door → I'm a learner → Who is learning? → Picture password → age-specific welcome → (its button) →
How are you feeling? → Learner home.

Adults: front door → Parents & Educators (desktop: the panel; phones: the button under "I'm a learner") → the
Parents & Educators screen with the two adult doors → sign in or register, unchanged. Learners never see adult sign-in
after the front door, and adults never pass through learner screens.

## Screens

- **Front door** (`FrontDoor`): the 2to.iQ wordmark, Pholo and the speech bubble, "Welcome to 2to.iQ / Explore. Learn.
  Grow. / A world of learning awaits you. Let's discover it together!", "I'm a learner", Parents & Educators
  (Parents & Guardians: "Support your learner's journey."; Specialists & Teachers: "Access tools and resources to
  support learning."; "Sign in or register"), the text-size control, read aloud (only when pressed) and the privacy
  notice. In demo mode the demo accounts sit below it.
- **Entrance** (`Entrance`): "Who is learning?" and the picture password, unchanged, framed with the front door's sky,
  logo box and text-size control.
- **Age-specific welcome** (`AgeWelcome`): shown once after the picture password. It follows the learner's registered
  age band, never their Explore look, and changes only presentation:

  | Band | Heading | Button | Reference |
  |---|---|---|---|
  | 3–6 | Your space to play, learn and grow! | Let's go! | Image 2, top left (treehouse, rainbow) |
  | 7–12 | Your space to explore, learn and grow. | Let's explore | Image 3, top right (space) |
  | 13–18 | Your space to explore, learn and grow. | Let's explore | Image 3, bottom left (city steps) |
  | 19–25 | Your space to explore, learn and grow. | Start your journey | Image 2, bottom right (sunset) |

  My way applies as on every learner screen (text size, calm mode, contrast, read aloud), and the Talk board stays in
  the top corner every design leaves free.

## Artwork and layout

Each screen uses its own original reference image, cut into pieces around the painted words, buttons and cards (which
are rebuilt as real elements). Nothing was drawn or generated: the only edits are cuts, softened edges, gold
decorations lifted off by colour, and areas behind removed text filled smoothly from the colours at their edges. Wide
screens place every piece where the reference has it (`bands.ts` holds the numbers); phones and upright tablets have
their own composition. Every font size grows with the chosen text size. Fredoka (SIL Open Font Licence) is bundled
locally because the app's security policy only loads fonts from itself.

Known limits: the reference images are small (about 765 × 507 per age band, 1672 × 941 for the front door), so the
art is soft on large screens; higher-resolution clean artwork can replace the files in `public/welcome/` without code
changes if each piece keeps its proportions.
