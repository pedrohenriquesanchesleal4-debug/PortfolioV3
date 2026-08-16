import { Reveal } from "@/components/animations/Reveal";
import { certifications, education } from "@/data/experience";
import { GhostNumber } from "@/components/ui/GhostNumber";

export function EducationCerts() {
  const primary = certifications.find((c) => c.primary);
  const rest = certifications.filter((c) => !c.primary);

  return (
    <section aria-label="Formação e certificações" className="relative overflow-hidden border-y border-border">
      <GhostNumber n="09" align="right" />
      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 py-32 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-mono text-xs font-normal text-accent">09 · formação</h2>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight">
            {education.course}
          </h3>
          <p className="mt-1 text-muted">{education.institution}</p>
          <p className="mt-1 font-mono text-sm text-muted">{education.period}</p>
          <p className="mt-4 inline-block border border-border px-2 py-1 font-mono text-xs text-muted">
            {education.note}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            certificações
          </p>

          {primary && (
            <div className="mt-4">
              <p className="text-lg font-medium">{primary.items[0]}</p>
              <p className="mt-1 font-mono text-xs text-muted">{primary.issuer}</p>
            </div>
          )}

          <ul className="mt-6 space-y-4">
            {rest.map((cert) => (
              <li key={cert.issuer}>
                <p className="font-mono text-xs text-foreground">{cert.issuer}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {cert.items.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
