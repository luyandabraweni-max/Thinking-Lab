# The four learning domains

The 2to.iQ Learning Framework organises learning into four interconnected domains. They are ways of thinking, not school subjects. The authoritative source is **2to.iQ Learning Framework and Pilot Curriculum Concept V0.5**.

| Permanent ID | Official name (reports, stored data) | Short label (learner screens only) |
|---|---|---|
| `communication-expression` | Communication and Expression | Communication & Expression |
| `logical-analytical` | Logical and Analytical Thinking | Logical & Analytical |
| `inquiry-systems` | Inquiry and Systems Thinking | Inquiry & Systems |
| `creativity-metacognition` | Creativity and Metacognition | Creativity & Metacognition |

The domains are defined once, in `packages/content/src/domains.ts`. Everything else (lessons, Thinking Lab games, goal areas, reports) refers to that list.

## Rules

- **IDs are permanent.** They never change and never depend on a display name. Lessons store the official name; the ID is looked up from it.
- **Framework wording is quoted, not rewritten.** Each piece names the V0.5 section it comes from. Anything not in V0.5 must be marked as a draft awaiting specialist validation.
- **Learning intentions and outcomes are empty.** V0.5 does not set them out per domain. They stay empty until they are developed and reviewed by specialists. Nothing is invented in their place.
- **Every activity has one primary domain.** At the time the domains were introduced (2 December 2026): 94 lessons in Communication and Expression, 114 in Logical and Analytical Thinking, 107 in Inquiry and Systems Thinking and 31 in Creativity and Metacognition, plus two Thinking Lab games in each. Tests guard these associations.

## Activity records

Every activity, whatever its kind, has one record (`packages/content/src/activities.ts`): a short summary for lists, and a full record with the fields the domains brief asks for.

| Field | Lessons | Thinking Lab games |
|---|---|---|
| Title and description | Lesson title and topic | Game name and purpose |
| Primary domain | From the lesson | From the game catalogue |
| Secondary domains | Empty until reviewed | Empty until reviewed |
| Learning intention | The lesson's intention | The game's intention |
| Curriculum level | The levels it is written for | None |
| Age suitability | Not reviewed for any band | Not reviewed for any band |
| Ways of responding | From the question types (choosing, arranging, writing) | Those the game brief states; ways seen only on the game's screens are kept apart as "to confirm" |
| Instructions and prompts | The lesson prompt | What the learner does, and the thinking prompt |
| Hints and support | Hints per question, worked example, word help, make it easier (only where a question has more than two choices), move on, spoken answers | Hints, move on, nothing timed, a gentler and a more challenging version |
| Reflection | The lesson's question, answered by choosing or drawing | Asked at the end, by choosing or drawing |
| Feedback | Explanation after each answer, and a closing message | A closing message naming what the learner did |
| What it shows | The lesson's note for teachers | What the game records, from the brief |
| Automatic adaptation rules | The lesson rules (`docs/adaptation-rules.md`) | None implemented yet |
| What is saved | One record per question | One record per round |
| Developmental considerations, accessibility requirements, learner profile contributions | Empty, listed as awaiting review | Empty, listed as awaiting review |

**Curriculum level is not age.** A lesson's curriculum level is never converted into an age, and age suitability is never worked out from it. Suitability is unknown for every activity until specialists review it, band by band, and that is recorded as awaiting review. Age never hides an activity: the lessons a learner sees depend only on their level and curriculum (a test checks that learners in every band at the same level see the same lessons).

**"None implemented yet" (game adaptation)** means no automatic adaptation rules have been built or validated for games. It does not mean a game is unsuitable for learners who need different support; the game's own supports and the platform's still apply.

Every activity also gets the platform's own supports: read aloud, text size, calm screen, switch scanning, choosing by resting the pointer, the talk board, breaks and asking for help.

Game records use the game's own ID (for example `light`), the same ID its saved attempts already carry, so past records link up without any change.

### Adding to a record after review

Reviewed additions go in `packages/content/data/activity-meta.json`, keyed by activity ID, never in the lesson packs (which the export tool rewrites). Secondary domains must name who reviewed them and when (`reviewedBy`, `reviewedOn`). A test rejects unknown activities, unknown domains, a primary domain repeated as secondary, and secondary domains without a review.

## Ages

The platform serves learners aged **3 to 25** in four provisional bands: **3–6, 7–12, 13–18 and 19–25**. The V0.5 pilot focuses on **ages 8 to 12**.

- The four domains and their framework wording are the same for every band.
- That wording was framed for the 8–12 pilot. It is not presented as validated for other ages. The 7–12 band is only partly inside the pilot; the other bands are outside it.
- Language, presentation, complexity and ways of taking part may adapt by band. Any band-specific wording is a proposal until specialists validate it. None has been written yet.
- A learner's band is chosen by the adults who know them. It does not decide their level, abilities or preferred ways of taking part, which are set separately.

**Outstanding product decisions.** These existing behaviours were found while building the activity records. They are unchanged, and will be addressed as a separate, tested piece of work before Explore is built. The principle: *age can guide presentation and design, but it must not determine a learner's ability, curriculum level or support needs.*

1. **Thinking Lab games set difficulty by age band.** Learners in the 13–18 and 19–25 bands get the more challenging version of every game, with older wording; learners aged 3 to 12 get the gentler version. This lets age decide complexity. Proposed: the adults who know the learner, or the learner's agreed support profile, decide the difficulty, not age alone.
2. **When a child is added, the level list is limited to their age band** (3–6: early years and Grade R; 7–12: Grades 1 to 7; 13–18: Grades 7 to 12; 19–25: adult learning). A 15-year-old working at a Grade 3 level cannot be given Grade 3 when added. The list starts at the band's default level. Proposed: the adult chooses any curriculum level, whatever the age band.
3. **A learner with no level set starts at their band's default level** (3–6: Grade R, 7–12: Grade 5, 13–18: Grade 9, 19–25: adult learning). Proposed: ask the adult to choose a level, or leave it unassigned until one is chosen.

## Future integration: real-world skills

`packages/content/data/skills.json` holds 13 real-world skills (156 activities across the age bands), carried over from the live app. Each already names a learning domain, and a test checks that all of them map to the four domains. They are **not yet connected to the new app**. Connecting them is a planned task, not an exclusion.

## Ways of responding still to confirm

The game brief (`docs/thinking-lab-games.md`) does not yet say how learners respond in five places. The records keep these as "to confirm", apart from the confirmed ways:

- The Secret Rule Machine: how learners predict (the game offers choices).
- Veld Balance: how learners predict and run experiments (choices).
- Describe It: how learners follow Bolt's clues (choices).
- Invention Workshop: how learners name and judge their invention (a choice of names or typing one; choices for judging).
- How Sure Am I?: how learners answer and say how sure they are (choices).

## Notes for the next revision of V0.5

These were found while implementing the domains. The implementation does not change the framework or use the inconsistent wording.

1. **Section 6.2 uses different domain names.** It lists "Communication & Expression, Analytical Thinking, Inquiry & Exploration, Creativity & Innovation". Sections 5.2 and 7 use the official names: Communication and Expression, Logical and Analytical Thinking, Inquiry and Systems Thinking, Creativity and Metacognition. Section 6.2 should be brought in line.
2. **A heading number repeats.** "5.3 Conceptual Learning Model" sits inside section 6, after 6.2. Section 5 already has a 5.3 (Communication and Expression Learning Experiences).
3. **"Why Ages 8–12?" has no number.** It sits in section 5 before 5.2, so it is cited as section 5.
4. **No per-domain learning intentions or outcomes.** The framework gives purposes, what is observed, and "What Progress Looks Like" (section 7.6, marked illustrative), but no learning intentions or outcomes for each domain.
5. **Typo in section 7.6:** "complementaty" should be "complementary".
