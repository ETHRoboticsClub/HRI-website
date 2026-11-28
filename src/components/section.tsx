import type { ReactNode } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1400px] px-4 md:px-8", className)}>{children}</div>;
}

export function Section({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-20 md:py-32", className)}>
      <Container>{children}</Container>
    </section>
  );
}

/** Section title in the ethrobotics.ch style: a numbered label above a large, regular-weight heading. */
export function SectionHeading({
  id,
  number,
  label,
  title,
  children,
}: {
  id: string;
  number: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <BlurFade inView className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <p className="mb-5 flex items-center gap-3 text-xs font-medium tracking-wider text-muted uppercase">
          <span className="rounded-full border border-ink/30 px-2.5 py-0.5 text-ink">{number}</span>
          {label}
        </p>
        <h2 id={`${id}-title`} className="max-w-3xl text-4xl leading-[1.05] tracking-tight text-balance md:text-6xl">
          {title}
        </h2>
      </div>
      {children && <p className="max-w-sm text-base leading-relaxed text-muted md:pb-2">{children}</p>}
    </BlurFade>
  );
}
