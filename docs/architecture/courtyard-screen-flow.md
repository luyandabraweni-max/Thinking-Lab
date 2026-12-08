# Courtyard entrance and screen flow

The React platform starts in `App.tsx`. The shared entrance owns the greeting and sign-in choices. The learner’s age band becomes available after learner selection. The reference for Pholo at every age is the [original character sheet](../design/pholo/four-ages.png). Preserve the dark green back rim, green gloves, golden face and purple shoes. On the entrance artwork, the clothing label belongs on the shoe tongue. Hlompho wears a sleeve patch.

```mermaid
flowchart TD
  Launch --> Session{Existing session?}
  Session -->|No| Courtyard
  Session -->|Adult| Team
  Courtyard -->|Learner| Device[Choose a learner on this device]
  Device -->|Known learner| Pictures[Picture password]
  Device -->|Empty device| Setup[Adult signs in and hands over device]
  Setup --> Roles
  Courtyard -->|Grown-ups| Roles[Guardian or specialist / teacher]
  Roles --> Auth[Email code, password or configured provider]
  Auth -->|New account| Register[Register and choose role]
  Register --> Team
  Auth --> Team[Adult home by role]
  Courtyard -->|Demo accounts| Team
  Team --> Admin[Organisation or site admin home]
  Team --> Roster[Your children or your learners]
  Roster --> Add[Add child]
  Add --> Roster
  Roster --> Profile[Learner page]
  Roster --> Tools[Professional tools: support tracker and rule review]
  Tools -->|Tracker| Profile
  Profile --> Tabs[Messages, goals, intake, progress, next session, levels, adapting, report, health and sharing]
  Profile --> Staff[Professional notes and school profile]
  Roster --> Hand[Hand over device]
  Hand --> Check
  Pictures --> Check[Feelings check-in]
  Check --> Home[Learner home and daily plan]
  Home --> Learn[Learn: select subject and lesson]
  Home --> Lab[Thinking Lab: select game and challenge]
  Home --> Explore[Explore: select learning domain]
  Explore --> Domain[Domain activities]
  Domain --> Exercise[Game]
  Domain --> Lesson[Lesson]
  Learn --> Lesson
  Lab --> Exercise
  Lesson -->|Return to source| Learn
  Exercise -->|Return to source| Lab
  Lesson -->|From Explore| Domain
  Exercise -->|From Explore| Domain
  Home --> Prefs[My way and appearance]
  Home --> Avatar[Character editor]
  Home --> Support[Break, help and communication]
  Prefs --> Home
  Avatar --> Home
  Support --> Home
  Home -->|End session| Courtyard
  Team -->|Sign out| Courtyard
```

## Artwork and interaction

| Screen | Artwork and placement | Interaction |
|---|---|---|
| Public entrance on tablet | Landscape tree, bench and arch opposite a paper panel. Daylight or lantern-lit night follows the app theme or device. | A two-line greeting is available immediately. Animation is opt-in for the tab. Enabling it introduces the lines in order and gently moves the canopy for four seconds. Replay changes the conversation. |
| Public entrance on phone | Two separate portrait illustrations bring the faces together. The heading sits in the canopy, with a two-button action area immediately below the scene and the conversation below the actions. | Same choices, reading order within the dialogue and motion preference. A system reduced-motion preference, Calm or No movement keeps the scene still. |
| Picture password and adult authentication | Existing forms and controls. | Preserve authentication steps and the current role-specific guidance. |
| Learner home, Learn, Explore and Thinking Lab | Planned age treatment moves from a play garden at 3–6 to a field lab at 7–12, a print studio at 13–18 and a courtyard studio at 19–25. | Keep gesture and text equivalents, learner appearance choices and return paths. These screens currently retain their existing UI. |
| Adult team, safeguarding and reports | Existing adult layouts keep records and actions prominent. | Preserve role permissions and focus order. |

The new entrance uses four locally served WebP images and HTML for all copy and controls. The canopy uses a softly masked copy of the selected scene. Both characters lean, blink in turn and gesture with one hand during the opening exchange. A short WebGL deformation uses separate face and hand anchors for each artwork. It returns to the still after 3.2 seconds. Devices without WebGL keep the illustrated greeting and captions. No sound is required.

## Production image prompts

All four illustrations were generated with the built-in imagegen tool.

### day

[Runtime artwork](../../apps/app/public/courtyard/day.webp)

Quality: highest, final production asset, crisp fine detail, no compression artefacts. Largest 4:3 landscape full bleed illustration ONLY, no interface or typography. South African courtyard beneath original giant dark indigo-green leafy tree, muted cream brick and dusty plum arch with visible clear path and quiet workshop in background. Two friendly characters in lower central half, both fully visible inside middle 65% for portrait framing. EXACT Pholo from first reference: sunny rounded triangle with dark green back rim, teal-green gloves and legs, exposed golden body, purple sneakers with tiny 2to.iQ woven tag, no hoodie. Pholo looks toward Hlompho, same brown child with coiled hair and cream and teal hoodie with tiny stitched sleeve patch from second reference. Both sit on a low courtyard bench talking, tree canopy frames top. Rich tactile paper and clay architectural miniature, gentle light, inviting and calm. No extra people, signs, words, labels, frames, or controls.

### night

[Runtime artwork](../../apps/app/public/courtyard/night.webp)

Quality: highest, final production asset, crisp fine detail, no compression artefacts. Largest 4:3 landscape. Relight this exact illustration as a serene clear night. Preserve every character, silhouette, costume and composition. Deep midnight teal canopy, indigo twilight sky, restrained soft amber pools from the workshop windows and a little lantern at the arch, warm reflected light on both faces. The night feels safe, characters clearly readable. No UI, text or new people.

### phone-day

[Runtime artwork](../../apps/app/public/courtyard/phone-day.webp)

Quality: highest, final production asset, crisp fine detail, no compression artefacts. Portrait 4:5 smartphone illustration, largest available. Recompose the supplied day illustration for a narrow screen. Preserve exactly both mascots and their distinctive facial anatomy, green Pholo rim and gloves, purple sneakers with tiny stitched 2to.iQ tag, boy's cream star hoodie with its woven mark. An intimate eye-level view from beside the tree: canopy overhead, both friends sitting close together in conversation, Pholo on left and Hlompho on right, shoes visible, faces side by side in middle horizontal band. Path curls behind them toward freestanding lilac arch. Put minimal background detail at top left for a small live HTML heading. Same lighting and sky as source. No UI, lettering or collage. Entire composition fills portrait canvas.

### phone-night

[Runtime artwork](../../apps/app/public/courtyard/phone-night.webp)

Quality: highest, final production asset, crisp fine detail, no compression artefacts. Portrait 4:5 smartphone illustration, largest available. Recompose the supplied night illustration for a narrow screen. Preserve exactly both mascots and their distinctive facial anatomy, green Pholo rim and gloves, purple sneakers with tiny stitched 2to.iQ tag, boy's cream star hoodie with its woven mark. An intimate eye-level view from beside the tree: canopy overhead, both friends sitting close together in conversation, Pholo on left and Hlompho on right, shoes visible, faces side by side in middle horizontal band. Path curls behind them toward freestanding lilac arch. Put minimal background detail at top left for a small live HTML heading. Same lighting and sky as source. No UI, lettering or collage. Entire composition fills portrait canvas.
