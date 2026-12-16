export const diary = {
  title: "Daily diary",
  prompt: "Add what you noticed today. Skip anything you prefer to leave out.",
  sleep: "Sleep",
  eating: "Eating",
  change: ["Less than usual", "As usual", "More than usual"],
  mood: "Mood",
  feelings: "Big feelings",
  before: "What happened just before?",
  happened: "What happened?",
  helped: "What helped?",
  hard: "What was hard?",
  medicines: "Record medicines with “Given now” below. Each dose appears in the history.",
  save: "Save diary entry",
  saved: "Diary entry saved.",
  busy: "Saving…",
  skip: "Skip",
  timeline: "Health history",
  sharing: "Your diary follows the health permissions on the Sharing tab.",
  failed: "Could not save the entry. Your notes are still here."
};

export const daily = {
  attendance: "Attendance",
  date: "School day",
  present: "Present",
  absent: "Absent",
  late: "Late",
  saved: "Attendance saved.",
  export: "Download attendance CSV",
  empty: "No attendance recorded yet.",
  note: "Record an observation",
  helped: "What helped in that moment?",
  prompt: "Describe what you noticed and how the learner responded. Include any strengths or support that helped.",
  save: "Save observation",
  observed: "Observation saved.",
  sharing: "The family and people with health access can see these observations."
};

export const sorting = {
  instructions: "Tap an item, then its group. You can also drag it there.",
  complete: "All sorted.",
  undo: (item: string, group: string) => `${item}, in ${group}. Tap to take it out`
};

export const together = {
  title: "Together",
  review: "Demo for review. These pairings are awaiting clinician approval.",
  choose: "What would you like to practise today?",
  concerns: { transitions: "Changing activities", focus: "Focus", feelings: "Big feelings", screens: "Screen-off time" },
  move: "A movement break",
  activity: "An activity away from the screen",
  choice: "Do as much as feels comfortable. You can skip the movement or stop at any time.",
  flip: "Show the home activity",
  back: "Show the movement",
  finish: "Finish for now",
  done: "You can return to today’s card whenever you like.",
  again: "Return to today’s card"
};
