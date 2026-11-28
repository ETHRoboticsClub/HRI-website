import { Handle, type NodeProps } from "@xyflow/react";
import { Activity, Cpu, Hand, User, Vibrate, type LucideIcon } from "lucide-react";
import type { LoopStep } from "@/content/site";
import { cn } from "@/lib/utils";
import { usePhase } from "./choreography";
import { sides, type StepNode as StepNodeType } from "./layout";

const icons: Record<LoopStep["id"], LucideIcon> = {
  user: User,
  detect: Activity,
  decode: Cpu,
  actuate: Hand,
  feel: Vibrate,
};

export function StepNode({ data: { step } }: NodeProps<StepNodeType>) {
  const phase = usePhase(step.id);
  const active = phase === "active";
  const Icon = icons[step.id];

  return (
    <div
      className={cn(
        "w-64 rounded-2xl border bg-ink p-5 text-white transition-[border-color,box-shadow,opacity] duration-500",
        active
          ? "border-white/60 shadow-[0_0_0_4px_rgba(255,255,255,.06),0_0_48px_-8px_rgba(255,255,255,.35)]"
          : phase === "visited"
            ? "border-white/25"
            : "border-white/12 opacity-70",
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium tracking-wider text-white/50 uppercase">{step.label}</span>
        <span
          className={cn(
            "size-1.5 rounded-full transition-colors duration-500",
            active
              ? "bg-white shadow-[0_0_8px_2px_rgba(255,255,255,.6)]"
              : phase === "visited"
                ? "bg-white/50"
                : "bg-white/15",
          )}
        />
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span
          className={cn(
            "grid size-9 place-items-center rounded-lg border transition-colors duration-500",
            active ? "border-white bg-white text-ink" : "border-white/15 text-white",
          )}
        >
          <Icon className="size-4.5" strokeWidth={1.75} />
        </span>
        <h3 className="text-xl tracking-tight">{step.title}</h3>
      </div>
      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-sm text-white/60">
        {step.specs.map((spec) => (
          <li key={spec}>{spec}</li>
        ))}
      </ul>

      {/* Connection points on every side; the layout picks which ones edges use. */}
      {sides.map(({ side, position }) => (
        <span key={side}>
          <Handle id={`${side}-source`} type="source" position={position} className="opacity-0" />
          <Handle id={`${side}-target`} type="target" position={position} className="opacity-0" />
        </span>
      ))}
    </div>
  );
}
