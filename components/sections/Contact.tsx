import { socialLinks } from "@/data/stack";
import { Reveal } from "@/components/animations/Reveal";
import { GhostNumber } from "@/components/ui/GhostNumber";

const LINKS = [
  { label: "GitHub", href: socialLinks.github },
  { label: "LinkedIn", href: socialLinks.linkedin },
  { label: "E-mail", href: socialLinks.email ? `mailto:${socialLinks.email}` : "" },
  { label: "Currículo", href: socialLinks.resume },
].filter((link) => link.href);

export function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden">
      <GhostNumber n="10" align="left" />
      <div className="relative mx-auto max-w-4xl px-6 py-32">
        <Reveal>
          <p className="font-mono text-xs text-accent">10 · contato</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Vamos construir <span className="text-accent">algo.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
