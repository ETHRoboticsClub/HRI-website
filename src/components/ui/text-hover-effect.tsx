// Aceternity UI "Text Hover Effect": outlined text that draws itself in, with a
// gradient revealed under the cursor. Adapted so that:
// - ids are unique per instance,
// - the `automatic` sweep (declared but unimplemented upstream) works, so touch
//   screens see the effect too,
// - the SVG viewBox hugs the glyphs themselves (not the font's line box), so
//   the CSS height sets the letter height directly.
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  /** Sweep the highlight across the text while it isn't hovered. */
  automatic?: boolean;
  /** Gradient stops revealed by the highlight. */
  colors?: string[];
};

export function TextHoverEffect({
  text,
  className,
  automatic = true,
  colors = ["#ffffff", "#7dd3fc", "#3b82f6", "#a5b4fc", "#ffffff"],
}: Props) {
  const id = useId().replace(/:/g, "");
  const svg = useRef<SVGSVGElement>(null);
  const measure = useRef<SVGTextElement>(null);
  // The viewBox hugs the glyphs, so its origin is not (0, 0).
  const [box, setBox] = useState({ x: 0, y: 0, w: 300, h: 100 });
  const boxRef = useRef(box);
  boxRef.current = box;
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  // Highlight position in percent of the box, converted to SVG user units
  // (percentages in userSpaceOnUse would be measured from 0, not the origin).
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const smoothX = useSpring(x, { stiffness: 300, damping: 40 });
  const smoothY = useSpring(y, { stiffness: 300, damping: 40 });
  const cx = useTransform(smoothX, (v) => boxRef.current.x + (boxRef.current.w * v) / 100);
  const cy = useTransform(smoothY, (v) => boxRef.current.y + (boxRef.current.h * v) / 100);

  // Fit the viewBox to the glyph outlines once the web font has loaded.
  // Canvas metrics give the ink bounds; SVG's getBBox only gives the line box.
  useLayoutEffect(() => {
    const fit = () => {
      const element = measure.current;
      const context = document.createElement("canvas").getContext("2d");
      if (!element || !context) return;
      const style = getComputedStyle(element);
      context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      if ("letterSpacing" in context) context.letterSpacing = style.letterSpacing;
      const ink = context.measureText(text);
      const pad = 2; // room for the stroke
      const left = ink.actualBoundingBoxLeft + pad;
      const top = ink.actualBoundingBoxAscent + pad;
      const width = ink.actualBoundingBoxLeft + ink.actualBoundingBoxRight + pad * 2;
      const height = ink.actualBoundingBoxAscent + ink.actualBoundingBoxDescent + pad * 2;
      setBox({ x: -left, y: -top, w: width, h: height });
    };
    fit();
    document.fonts?.ready.then(fit);
  }, [text]);

  // Idle sweep from left to right.
  useEffect(() => {
    if (!automatic || hovered || reduceMotion) return;
    y.set(55);
    const sweep = animate(x, [-30, 130], { duration: 3.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 2.5 });
    return () => sweep.stop();
  }, [automatic, hovered, reduceMotion, x, y]);

  const shared = {
    x: 0,
    y: 0,
    className: "font-sans text-[100px] font-bold tracking-tight",
  };

  return (
    <svg
      ref={svg}
      aria-hidden="true"
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={(event) => {
        if (!hovered || !svg.current) return;
        const rect = svg.current.getBoundingClientRect();
        x.set(((event.clientX - rect.left) / rect.width) * 100);
        y.set(((event.clientY - rect.top) / rect.height) * 100);
      }}
    >
      <defs>
        <linearGradient id={`${id}-gradient`} x1="0%" x2="100%" y1="0%" y2="0%">
          {colors.map((color, i) => (
            <stop key={i} offset={`${(i / (colors.length - 1)) * 100}%`} stopColor={color} />
          ))}
        </linearGradient>
        <motion.radialGradient id={`${id}-reveal`} gradientUnits="userSpaceOnUse" r={box.w * 0.3} cx={cx} cy={cy}>
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id={`${id}-mask`}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={`url(#${id}-reveal)`} />
        </mask>
      </defs>

      {/* Invisible copy used only to measure the text. */}
      <text ref={measure} {...shared} className={cn(shared.className, "invisible")}>
        {text}
      </text>
      {/* Faint resting outline. */}
      <text {...shared} strokeWidth={0.6} className={cn(shared.className, "fill-white/[0.03] stroke-white/20")}>
        {text}
      </text>
      {/* Outline that draws itself in on load. */}
      <motion.text
        {...shared}
        strokeWidth={0.6}
        className={cn(shared.className, "fill-transparent stroke-white/70")}
        initial={{ strokeDashoffset: reduceMotion ? 0 : 1000, strokeDasharray: 1000 }}
        animate={{ strokeDashoffset: 0, strokeDasharray: 1000 }}
        transition={{ duration: 3.5, ease: "easeInOut" }}
      >
        {text}
      </motion.text>
      {/* Gradient outline and glow, visible only under the highlight. */}
      <g mask={`url(#${id}-mask)`}>
        <text {...shared} fill={`url(#${id}-gradient)`} fillOpacity={0.18} stroke={`url(#${id}-gradient)`} strokeWidth={1.2}>
          {text}
        </text>
      </g>
    </svg>
  );
}
