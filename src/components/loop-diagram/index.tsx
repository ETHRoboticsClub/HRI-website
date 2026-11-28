import { ReactFlow, useReactFlow, type EdgeTypes, type FitViewOptions, type NodeTypes } from "@xyflow/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { loopSignals, loopSteps } from "@/content/site";
import { LoopContext, useLoopChoreography } from "./choreography";
import { buildGraph } from "./layout";
import { SignalEdge } from "./signal-edge";
import { StepNode } from "./step-node";

const nodeTypes: NodeTypes = { step: StepNode };
const edgeTypes: EdgeTypes = { signal: SignalEdge };

// fitView frames nodes only, so the narrow layout reserves room on the left
// for the feedback lane that runs back up beside the column.
const fitWide: FitViewOptions = { padding: { x: "56px", y: "48px" } };
const fitNarrow: FitViewOptions = { padding: { top: "24px", right: "16px", bottom: "24px", left: "128px" } };

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

/** Keeps the whole loop in frame when the container is resized. */
function FitOnResize({ target, options }: { target: React.RefObject<HTMLElement | null>; options: FitViewOptions }) {
  const { fitView } = useReactFlow();
  useEffect(() => {
    if (!target.current) return;
    const observer = new ResizeObserver(() => fitView(options));
    observer.observe(target.current);
    return () => observer.disconnect();
  }, [fitView, target, options]);
  return null;
}

/**
 * The closed control loop drawn with React Flow: a static, non-interactive
 * diagram whose highlight walks from step to step. Hover a step to hold it.
 */
export default function LoopDiagram() {
  const container = useRef<HTMLDivElement>(null);
  const isWide = useMediaQuery("(min-width: 1024px)");
  const { nodes, edges } = useMemo(() => buildGraph(isWide), [isWide]);
  const [hovered, setHovered] = useState<string | null>(null);
  const position = useLoopChoreography(container, hovered);

  return (
    <>
      <div ref={container} aria-hidden="true" className="size-full [&_.react-flow\_\_attribution]:bg-transparent [&_.react-flow\_\_attribution_a]:text-white/30">
        <LoopContext.Provider value={position}>
          <ReactFlow
            key={isWide ? "wide" : "narrow"}
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            fitViewOptions={isWide ? fitWide : fitNarrow}
            minZoom={0.2}
            maxZoom={1}
            nodesDraggable={false}
            nodesConnectable={false}
            nodesFocusable={false}
            edgesFocusable={false}
            elementsSelectable={false}
            panOnDrag={false}
            panOnScroll={false}
            zoomOnScroll={false}
            zoomOnPinch={false}
            zoomOnDoubleClick={false}
            preventScrolling={false}
            onNodeMouseEnter={(_, node) => setHovered(node.id)}
            onNodeMouseLeave={() => setHovered(null)}
          >
            <FitOnResize target={container} options={isWide ? fitWide : fitNarrow} />
          </ReactFlow>
        </LoopContext.Provider>
      </div>

      {/* The same loop as text for screen readers. */}
      <ol className="sr-only">
        {loopSteps.map((step, index) => (
          <li key={step.id}>
            {step.title}: {step.specs.join(", ")}. Sends {loopSignals[index].label.toLowerCase()} to{" "}
            {loopSteps.find((s) => s.id === loopSignals[index].to)?.title}.
          </li>
        ))}
      </ol>
    </>
  );
}
