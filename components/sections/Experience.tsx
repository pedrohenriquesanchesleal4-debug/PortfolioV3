import { Reveal } from "@/components/animations/Reveal";
import { experience } from "@/data/experience";
import { GhostNumber } from "@/components/ui/GhostNumber";

export function Experience() {
  return (
    <section id="experiencia" className="relative overflow-hidden">
      <GhostNumber n="05" align="right" />
      <div className="relative mx-auto max-w-4xl px-6 py-32">
        <Reveal>
          <p className="font-mono text-xs text-accent">05 · experiência</p>
        </Reveal>

        <div className="mt-12 space-y-12">
          {experience.map((entry) => (
            <Reveal key={entry.org}>
              <div className="border-l-2 border-accent pl-6">
                <p className="font-mono text-xs text-muted">{entry.period}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  {entry.role}
                </h3>
                <p className="text-muted">{entry.org}</p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                  {entry.context}
                </p>

                <ul className="mt-6 grid grid-cols-2 gap-2 font-mono text-xs text-muted sm:grid-cols-3">
                  {entry.responsibilities.map((r) => (
                    <li key={r}>· {r}</li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {entry.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-border px-2 py-1 font-mono text-xs text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
