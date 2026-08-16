import { Reveal } from "@/components/animations/Reveal";
import { certifications, education } from "@/data/experience";

export function EducationCerts() {
  const primary = certifications.filter((c) => c.primary);
  const rest = certifications.filter((c) => !c.primary);

  return (
    <section aria-label="Formação e certificações" className="border-y border-border">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-32 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-mono text-xs font-normal text-accent">09 · formação</h2>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight">
            {education.course}
          </h3>
          <p className="mt-1 text-muted">{education.institution}</p>
          <p className="mt-1 font-mono text-sm text-muted">{education.period}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">certificações</p>
          <ul className="mt-4 space-y-2">
            {primary.map((c) => (
              <li key={c.name} className="text-lg font-medium">
                {c.name}
              </li>
            ))}
          </ul>
          <ul className="mt-4 flex flex-wrap gap-2">
            {rest.map((c) => (
              <li
                key={c.name}
                className="border border-border px-2 py-1 font-mono text-xs text-muted"
              >
                {c.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
