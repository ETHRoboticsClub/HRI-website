import { useRef, useState } from "react";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="header-navigation"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav
        className={open ? "nav nav-open" : "nav"}
        id="site-nav"
        aria-label="Main navigation"
      >
        <a href="#mission" onClick={() => setOpen(false)}>
          Mission
        </a>
        <a href="#system" onClick={() => setOpen(false)}>
          Technology
        </a>
        <a href="#progress" onClick={() => setOpen(false)}>
          Progress
        </a>
        <a href="#team" onClick={() => setOpen(false)}>
          Team
        </a>
        <a href="#team-leads" onClick={() => setOpen(false)}>
          Team leads
        </a>
        <a className="nav-cta" href="#partner" onClick={() => setOpen(false)}>
          Partner with us <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </div>
  );
}
