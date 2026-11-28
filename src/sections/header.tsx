import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/section";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { navLinks, site } from "@/content/site";
import { cn } from "@/lib/utils";

/** The id of the section currently crossing the upper part of the viewport. */
function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const ids = navLinks.map((link) => link.id);
const number = (index: number) => String(index + 1).padStart(2, "0");

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  return (
    <header
      className="sticky top-0 z-40 bg-canvas/85 backdrop-blur-md"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <Container className="flex h-20 items-center gap-10">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
          {navLinks.map(({ id, label }, index) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={cn(
                "relative flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors",
                active === id ? "border-transparent text-ink" : "border-ink/20 text-ink/50 hover:text-ink",
              )}
            >
              {active === id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full border border-ink"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span>{number(index)}</span>
              {label}
            </a>
          ))}
        </nav>

        <a
          href={site.contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "solid" }), "ml-auto hidden lg:inline-flex")}
        >
          Get in touch <ArrowUpRight />
        </a>

        <button
          type="button"
          className="ml-auto grid size-10 place-items-center rounded-full border border-ink/20 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-b border-line md:hidden"
          >
            <Container className="flex flex-col pb-4">
              {navLinks.map(({ id, label }, index) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="flex gap-3 border-t border-line py-3.5 text-sm font-medium tracking-wider uppercase"
                >
                  <span className="text-muted">{number(index)}</span>
                  {label}
                </a>
              ))}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
