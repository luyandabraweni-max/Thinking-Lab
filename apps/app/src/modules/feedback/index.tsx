import { createContext, useContext } from "react";
import { SymbolIcon } from "@tl/ui";
import { play, type Tone } from "./sound";
import "./feedback.css";

// Feedback after each response (PRD FR-3.4; the rules are in docs/feedback-rules.md). Shared by lessons and games.
export type { Tone } from "./sound";

/** Whether the little sounds are on. The learner's space decides (ages 3 to 6, and not in calm mode or "No movement"). */
export const FeedbackSound = createContext(false);
const silent = () => {};
export const useChime = (): ((tone: Tone) => void) => (useContext(FeedbackSound) ? play : silent);

/** The symbol for ages 3 to 6: a star when it fits, a light bulb to look again. The words beside it always say the same. */
export const Mark = ({ done }: { done?: boolean | undefined }) =>
  <span className={`fb-mark ${done ? "yes" : "again"}`} aria-hidden="true">{done ? "★ " : <SymbolIcon name="hint" />}</span>;
