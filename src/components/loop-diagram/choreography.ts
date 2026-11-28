import { useInView, useReducedMotion } from "motion/react";
import { createContext, useContext, useEffect, useState, type RefObject } from "react";
import { loopSignals } from "@/content/site";
import { edgeId } from "./layout";

/** Milliseconds a step stays lit, and the time a signal takes to travel. */
export const STEP_MS = 1300;
export const SIGNAL_MS = 900;

/** The loop as alternating steps and signals: user, user→detect, detect, … feel→user. */
const sequence = loopSignals.flatMap(({ from, to }) => [
  { kind: "step" as const, id: from },
  { kind: "signal" as const, id: edgeId(from, to) },
]);

export type Phase = "active" | "visited" | "idle";

/**
 * Position in the loop: `index` into the sequence, or `null` to show the
 * whole loop at rest (reduced motion).
 */
export const LoopContext = createContext<number | null>(null);

/** Whether a step or signal is the one lit now, already passed this cycle, or still ahead. */
export function usePhase(id: string): Phase {
  const index = useContext(LoopContext);
  if (index === null) return "visited";
  const position = sequence.findIndex((item) => item.id === id);
  if (position === index) return "active";
  return position < index ? "visited" : "idle";
}

/**
 * Walks the loop while the diagram is on screen. Hovering a step pauses
 * on it, and the walk resumes from there.
 */
export function useLoopChoreography(ref: RefObject<Element | null>, hovered: string | null) {
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { margin: "-20% 0px" });
  const [index, setIndex] = useState(0);

  // Jump to the hovered step and hold there.
  useEffect(() => {
    if (hovered) setIndex(sequence.findIndex((item) => item.id === hovered));
  }, [hovered]);

  useEffect(() => {
    if (reduceMotion || !inView || hovered) return;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % sequence.length),
      sequence[index].kind === "step" ? STEP_MS : SIGNAL_MS,
    );
    return () => clearTimeout(timer);
  }, [index, inView, hovered, reduceMotion]);

  return reduceMotion ? null : index;
}
