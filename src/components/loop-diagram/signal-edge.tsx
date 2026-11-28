import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath, type EdgeProps } from "@xyflow/react";
import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { SIGNAL_MS, usePhase } from "./choreography";
import type { SignalEdge as SignalEdgeType } from "./layout";

export function SignalEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  markerEnd,
  data,
}: EdgeProps<SignalEdgeType>) {
  const [path, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    borderRadius: 18,
    offset: data?.offset,
  });
  const phase = usePhase(id);
  const travelling = phase === "active";
  const trail = useRef<SVGPathElement>(null);
  const pulse = useRef<SVGCircleElement>(null);

  // Send a pulse along the edge, drawing a fading trail behind it.
  useEffect(() => {
    const line = trail.current;
    const dot = pulse.current;
    if (!travelling || !line || !dot) return;
    const length = line.getTotalLength();
    line.style.strokeDasharray = `${length}`;
    const controls = animate(0, 1, {
      duration: SIGNAL_MS / 1000,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (t) => {
        const point = line.getPointAtLength(t * length);
        dot.setAttribute("cx", `${point.x}`);
        dot.setAttribute("cy", `${point.y}`);
        line.style.strokeDashoffset = `${length * (1 - t)}`;
      },
    });
    return () => controls.stop();
  }, [travelling, path]);

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        markerEnd={markerEnd}
        style={{
          stroke: phase === "visited" ? "#ffffff80" : "#ffffff30",
          strokeWidth: phase === "visited" ? 1.5 : 1.25,
          transition: "stroke 500ms",
        }}
      />
      {travelling && (
        <g>
          <path ref={trail} d={path} fill="none" stroke="#ffffff" strokeWidth={1.75} strokeLinecap="round" />
          <circle ref={pulse} r={4} fill="#fff" className="drop-shadow-[0_0_6px_#fff]" />
        </g>
      )}
      <EdgeLabelRenderer>
        <div
          style={{ transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)` }}
          className={cn(
            "nodrag nopan pointer-events-none absolute rounded-full border bg-ink px-3 py-1 text-[13px] whitespace-nowrap transition-colors duration-500",
            phase === "active"
              ? "border-white/60 text-white"
              : phase === "visited"
                ? "border-white/25 text-white/75"
                : "border-white/10 text-white/45",
          )}
        >
          {data?.label}
        </div>
      </EdgeLabelRenderer>
    </>
  );
}
