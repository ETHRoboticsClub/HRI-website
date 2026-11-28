// Aceternity UI "Timeline": a rail that fills as the reader scrolls past.
import { motion, useScroll, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

export type TimelineEntry = { title: ReactNode; content: ReactNode };

export function Timeline({ data }: { data: TimelineEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setHeight(entry.contentRect.height),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 50%"],
  });
  const fill = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div ref={ref} className="relative">
      {data.map((item, index) => (
        <div
          key={index}
          className="flex justify-start pt-10 first:pt-0 md:gap-10 md:pt-24"
        >
          <div className="sticky top-32 z-10 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
            <div className="absolute left-0 flex size-10 items-center justify-center rounded-full bg-canvas">
              <div className="size-3.5 rounded-full border border-ink/40 bg-panel" />
            </div>
            <div className="hidden md:block md:pl-16">{item.title}</div>
          </div>
          <div className="relative w-full pl-16 md:pl-4">
            <div className="mb-3 md:hidden">{item.title}</div>
            {item.content}
          </div>
        </div>
      ))}
      <div
        aria-hidden="true"
        style={{ height }}
        className="absolute top-0 left-5 w-px -translate-x-1/2 overflow-hidden bg-linear-to-b from-transparent via-ink/20 to-transparent mask-[linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
      >
        <motion.div
          style={{ height: fill, opacity }}
          className="absolute inset-x-0 top-0 w-px rounded-full bg-linear-to-t from-ink via-ink/60 to-transparent"
        />
      </div>
    </div>
  );
}
