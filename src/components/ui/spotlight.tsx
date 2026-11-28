// Aceternity UI "Spotlight (new)": two slowly drifting light cones.
import { motion } from "motion/react";

type SpotlightProps = {
  gradientFirst?: string;
  gradientSecond?: string;
  gradientThird?: string;
  translateY?: number;
  width?: number;
  height?: number;
  smallWidth?: number;
  duration?: number;
  xOffset?: number;
};

export const Spotlight = ({
  gradientFirst = "radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(0, 0%, 85%, .08) 0, hsla(0, 0%, 55%, .02) 50%, hsla(0, 0%, 45%, 0) 80%)",
  gradientSecond = "radial-gradient(50% 50% at 50% 50%, hsla(0, 0%, 85%, .06) 0, hsla(0, 0%, 55%, .02) 80%, transparent 100%)",
  gradientThird = "radial-gradient(50% 50% at 50% 50%, hsla(0, 0%, 85%, .04) 0, hsla(0, 0%, 45%, .02) 80%, transparent 100%)",
  translateY = -350,
  width = 560,
  height = 1380,
  smallWidth = 240,
  duration = 7,
  xOffset = 100,
}: SpotlightProps = {}) => {
  const cone = (side: "left" | "right") => {
    const sign = side === "left" ? -1 : 1;
    const origin = side === "left" ? "origin-top-left left-0" : "origin-top-right right-0";
    return (
      <motion.div
        animate={{ x: [0, -sign * xOffset, 0] }}
        transition={{ duration, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        className={`pointer-events-none absolute top-0 h-screen w-screen ${side === "left" ? "left-0" : "right-0"}`}
      >
        <div
          style={{
            transform: `translateY(${translateY}px) rotate(${sign * 45}deg)`,
            background: gradientFirst,
            width,
            height,
          }}
          className={`absolute top-0 ${side === "left" ? "left-0" : "right-0"}`}
        />
        <div
          style={{
            transform: `rotate(${sign * 45}deg) translate(${sign * -5}%, -50%)`,
            background: gradientSecond,
            width: smallWidth,
            height,
          }}
          className={`absolute top-0 ${origin}`}
        />
        <div
          style={{
            transform: `rotate(${sign * 45}deg) translate(${sign * 180}%, -70%)`,
            background: gradientThird,
            width: smallWidth,
            height,
          }}
          className={`absolute top-0 ${origin}`}
        />
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
    >
      {cone("left")}
      {cone("right")}
    </motion.div>
  );
};
