# What a learner sees after each answer

**Status: draft for clinician review.** This is the document PRD FR-3.5 asks for. It covers what is recorded on each response, which rule fires, and what the child sees. The rules that change help, choices or lesson length are in [adaptation-rules.md](adaptation-rules.md), and nothing here changes them. No AI is involved: every line below is fixed wording chosen by a fixed rule.

## Principles

1. **Straight away, in words.** Every response gets an answer on screen. A sound or an animation never says anything the words don't.
2. **What fits comes first.** If part of an answer is right, that is said before anything else.
3. **Help before the answer.** A learner who hasn't got it yet is told where to look. A lesson never shows the answer after a wrong try.
4. **No red crosses, buzzers or failure words.** No scores, streaks, rankings or comparison with others.
5. **Calm means calm.** Calm mode and "No movement" turn off both the sounds and the animations.

## In a lesson

| What the learner does | Rule | What they see | Recorded |
|---|---|---|---|
| Presses Check with nothing chosen | Not counted as a try | "Choose an answer first." | Nothing |
| Answers correctly, first try | The answer matches | "Yes." (the word varies by age), what they did ("You found the number."), then why | Answer, tries, hints used, level, score 1 |
| Answers correctly after another try | Tries is more than 1 | As above, with "You tried again and found it." | As above, and their first answer |
| Orders or sorts, partly right | At least one item fits | "The first 2 are in place." or "3 of 4 are in the right group.", then where to look | Tries, latest and first answer |
| Answers, not there yet | The answer doesn't match | Where to look: "Read each choice again. Which one fits the question?" | Tries, latest and first answer |
| Answers wrongly within 3 seconds, twice in a lesson | "Take your time" rule | "Take your time." before the line above, once | Quick answers |
| Two wrong tries (one, if "Help sooner" is on) | Help offer | "This one is tricky. What would help?" with a break, make it easier, a hint, or keep going | What they chose |
| Asks for a hint | Up to 3, least to most specific | The next hint | Number of hints |
| Shares an idea with no right answer | Open question | "You shared your choice.", then a thought about it | Answer, no score |
| Moves on without an answer | The learner's choice | The next question, with no comment | Moved on |

A learner can press **Hear this again** at any step, even with reading aloud off, and **Do this lesson again** at the end. Doing it again adds to the record and never replaces it.

## By age

| | 3 to 6 | 7 and up |
|---|---|---|
| Words | Short: "You got it!", "Count again, one at a time." | A short line, worded for the age |
| Symbol | A star when it fits, a light bulb to look again | None |
| Animation | The star pops, the bulb lifts | None |
| Sound | Two rising notes when it fits, one soft low note to look again. Off switch in My way: "Little sounds when I answer" | None |
| Read aloud | When it is on in My way | When it is on in My way |

## In the Thinking Lab games

Games show what happened (the light stopped at a rock, Bolt followed the step exactly) and ask a question about it. "How Sure Am I?" and Veld Balance show the answer, because comparing it with the prediction is the activity. They give one cue and a second try first. Ages 3 to 6 get the same symbols and sounds as in lessons.

## My path on the home screen

Ages 3 to 12 see a garden, 13 to 18 a unit map, and 19 to 25 a skills portfolio. Each activity has one of four states, always written in words:

| State | Rule (provisional) |
|---|---|
| **Not yet** | Fewer than half of the answers in a visit were shown |
| **With help** | At least half were shown, with or without help |
| **On my own** | At least 80% were shown without help. Ideas count as on their own |
| **I can teach it** | Never worked out by the platform. Only the learner can say it |

- **It never goes backwards.** An activity keeps the furthest state it has reached.
- **It decides nothing.** It doesn't choose activities or change levels. The numbers are in `apps/app/src/modules/learner/path.ts`.
- **The learner's own choice shows first,** and lasts until they leave the session. It isn't saved.

**My next step** is a lesson at the learner's level and a game from the same kind of thinking. The rule picks whichever was done longest ago, starting with ones they haven't tried. "Choose something else" moves to the next. An adult's plan for the session comes first.

## Questions for the clinicians

1. Is it right that the path never goes backwards, even after a harder visit?
2. Are half and 80% the right lines? Should they differ by age?
3. Should "I can teach it" and the other choices be saved, so the learner's own view is kept beside the record? Today they are not, and the app tells the learner so.
4. Is "3 of 4 are in the right group" helpful, or does it feel like a mark?
5. Should learners aged 7 and up be able to turn the sounds on?
6. Is the soft low note for "look again" comfortable for children who are sensitive to sound?
