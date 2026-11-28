// shadcn/ui-style button variants, matching the outlined pill buttons on ethrobotics.ch.
import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border text-xs font-medium tracking-wider uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // For dark surfaces.
        light: "border-white/80 text-white hover:bg-white hover:text-ink focus-visible:outline-white",
        // For the light canvas.
        dark: "border-ink text-ink hover:bg-ink hover:text-white focus-visible:outline-ink",
        solid: "border-ink bg-ink text-white hover:bg-transparent hover:text-ink focus-visible:outline-ink",
        // Primary action on dark surfaces.
        white: "border-white bg-white text-ink hover:bg-transparent hover:text-white focus-visible:outline-white",
      },
      size: {
        default: "h-9 px-4",
        lg: "h-11 px-5",
      },
    },
    defaultVariants: { variant: "dark", size: "default" },
  },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
