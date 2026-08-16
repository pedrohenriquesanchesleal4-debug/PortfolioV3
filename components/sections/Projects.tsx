import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { projects } from "@/data/projects";
import { GhostNumber } from "@/components/ui/GhostNumber";

export function Projects() {
  return (
    <section id="projetos" className="relative overflow-hidden">
      <GhostNumber n="04" align="left" />
      <div className="relative mx-auto max-w-6xl px-6 py-32">
      <Reveal>
        <p className="font-mono text-xs text-accent">04 · projetos</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Poucos projetos. <span className="text-accent">Todos reais.</span>
        </h2>
      </Reveal>

      <div className="mt-16 space-y-px">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.06}>
            <article className="grid gap-6 border-t border-border py-10 lg:grid-cols-[1fr_2fr]">
              <div>
                <p className="font-mono text-xs text-muted">{project.kind}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  {project.name}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-border px-2 py-1 font-mono text-xs text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 text-sm leading-relaxed">
                <p>
                  <span className="text-accent">problema · </span>
                  <span className="text-muted">{project.problem}</span>
                </p>
                <p>
                  <span className="text-accent">construído · </span>
                  <span className="text-muted">{project.built}</span>
                </p>
                <p>
                  <span className="text-accent">decisão · </span>
                  <span className="text-muted">{project.decisions}</span>
                </p>
                <p>
                  <span className="text-accent">resultado · </span>
                  <span className="text-foreground">{project.result}</span>
                </p>

                <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                  >
                    case study →
                  </Link>
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                    >
                      {link.label} →
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  );
}
