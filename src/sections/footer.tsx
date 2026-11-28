import { Container } from "@/components/section";
import { Logo } from "@/components/logo";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <Logo />
        <p>{site.name} · Student project · Zurich, Switzerland · © 2026</p>
        <div className="flex gap-6">
          <a
            href={site.joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            Join the team
          </a>
          <a href={site.clubUrl} className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            ethrobotics.ch
          </a>
        </div>
      </Container>
    </footer>
  );
}
