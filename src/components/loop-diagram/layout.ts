import { MarkerType, Position, type Edge, type Node } from "@xyflow/react";
import { loopSignals, loopSteps, type LoopStep } from "@/content/site";

export type StepNode = Node<{ step: LoopStep }, "step">;
export type SignalEdge = Edge<{ label: string; offset: number }, "signal">;

type Side = "top" | "right" | "bottom" | "left";
type Layout = {
  positions: Record<LoopStep["id"], { x: number; y: number }>;
  /** Which side of the source and target each signal leaves and enters. */
  handles: Record<string, [Side, Side]>;
  /** How far edges run out from a node before turning. */
  offset: number;
};

export const edgeId = (from: string, to: string) => `${from}-${to}`;

/** Wide screens: forward path on top, feedback path returning underneath. */
const wide: Layout = {
  positions: {
    user: { x: 0, y: 180 },
    detect: { x: 470, y: 0 },
    decode: { x: 940, y: 0 },
    actuate: { x: 1410, y: 0 },
    feel: { x: 940, y: 370 },
  },
  handles: {
    "user-detect": ["right", "left"],
    "detect-decode": ["right", "left"],
    "decode-actuate": ["right", "left"],
    "actuate-feel": ["bottom", "right"],
    "feel-user": ["left", "bottom"],
  },
  offset: 36,
};

/** Narrow screens: one column, with feedback running back up the left side. */
const narrow: Layout = {
  positions: {
    user: { x: 0, y: 0 },
    detect: { x: 0, y: 280 },
    decode: { x: 0, y: 560 },
    actuate: { x: 0, y: 870 },
    feel: { x: 0, y: 1180 },
  },
  handles: {
    "user-detect": ["bottom", "top"],
    "detect-decode": ["bottom", "top"],
    "decode-actuate": ["bottom", "top"],
    "actuate-feel": ["bottom", "top"],
    "feel-user": ["left", "left"],
  },
  offset: 64,
};

export function buildGraph(isWide: boolean): { nodes: StepNode[]; edges: SignalEdge[] } {
  const layout = isWide ? wide : narrow;
  return {
    nodes: loopSteps.map((step) => ({
      id: step.id,
      type: "step",
      position: layout.positions[step.id],
      data: { step },
    })),
    edges: loopSignals.map(({ from, to, label }) => {
      const id = edgeId(from, to);
      const [source, target] = layout.handles[id];
      return {
        id,
        type: "signal",
        source: from,
        target: to,
        sourceHandle: `${source}-source`,
        targetHandle: `${target}-target`,
        markerEnd: { type: MarkerType.ArrowClosed, width: 14, height: 14, color: "#ffffff66" },
        data: { label, offset: layout.offset },
      };
    }),
  };
}

export const sides: { side: Side; position: Position }[] = [
  { side: "top", position: Position.Top },
  { side: "right", position: Position.Right },
  { side: "bottom", position: Position.Bottom },
  { side: "left", position: Position.Left },
];
