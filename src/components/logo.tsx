import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** The ETHRC wordmark (linking to the main club site) followed by the project name. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex items-center gap-3">
      <a href={site.clubUrl} aria-label={site.club}>
        <img
          src="/assets/ethrc-wordmark.png"
          alt=""
          width={500}
          height={101}
          className={cn("h-5 w-auto md:h-6", tone === "dark" && "invert")}
        />
      </a>
      <span aria-hidden="true" className={cn("h-5 w-px", tone === "dark" ? "bg-ink/30" : "bg-white/30")} />
      <a
        href="#top"
        className={cn("text-lg font-medium tracking-tight", tone === "dark" ? "text-ink" : "text-white")}
      >
        HRI
      </a>
    </span>
  );
}
