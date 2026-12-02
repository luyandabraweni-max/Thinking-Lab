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

## Ages

The platform serves learners aged **3 to 25** in four provisional bands: **3–6, 7–12, 13–18 and 19–25**. The V0.5 pilot focuses on **ages 8 to 12**.

- The four domains and their framework wording are the same for every band.
- That wording was framed for the 8–12 pilot. It is not presented as validated for other ages. The 7–12 band is only partly inside the pilot; the other bands are outside it.
- Language, presentation, complexity and ways of taking part may adapt by band. Any band-specific wording is a proposal until specialists validate it. None has been written yet.
- A learner's band is chosen by the adults who know them. It does not decide their level, abilities or preferred ways of taking part, which are set separately.

## Future integration: real-world skills

`packages/content/data/skills.json` holds 13 real-world skills (156 activities across the age bands), carried over from the live app. Each already names a learning domain, and a test checks that all of them map to the four domains. They are **not yet connected to the new app**. Connecting them is a planned task, not an exclusion.

## Notes for the next revision of V0.5

These were found while implementing the domains. The implementation does not change the framework or use the inconsistent wording.

1. **Section 6.2 uses different domain names.** It lists "Communication & Expression, Analytical Thinking, Inquiry & Exploration, Creativity & Innovation". Sections 5.2 and 7 use the official names: Communication and Expression, Logical and Analytical Thinking, Inquiry and Systems Thinking, Creativity and Metacognition. Section 6.2 should be brought in line.
2. **A heading number repeats.** "5.3 Conceptual Learning Model" sits inside section 6, after 6.2. Section 5 already has a 5.3 (Communication and Expression Learning Experiences).
3. **"Why Ages 8–12?" has no number.** It sits in section 5 before 5.2, so it is cited as section 5.
4. **No per-domain learning intentions or outcomes.** The framework gives purposes, what is observed, and "What Progress Looks Like" (section 7.6, marked illustrative), but no learning intentions or outcomes for each domain.
5. **Typo in section 7.6:** "complementaty" should be "complementary".
