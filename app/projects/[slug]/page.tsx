import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.problem,
    openGraph: { title: project.name, description: project.problem },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-32">
      <Link
        href="/#projetos"
        className="font-mono text-xs text-muted underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground"
      >
        ← voltar
      </Link>

      <p className="mt-8 font-mono text-xs text-accent">{project.kind}</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        {project.name}
      </h1>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="border border-border px-2 py-1 font-mono text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-12 space-y-8 text-base leading-relaxed">
        <section>
          <h2 className="font-mono text-xs text-accent">problema</h2>
          <p className="mt-2 text-muted">{project.problem}</p>
        </section>
        <section>
          <h2 className="font-mono text-xs text-accent">construído</h2>
          <p className="mt-2 text-muted">{project.built}</p>
        </section>
        <section>
          <h2 className="font-mono text-xs text-accent">decisões técnicas</h2>
          <p className="mt-2 text-muted">{project.decisions}</p>
        </section>
        <section>
          <h2 className="font-mono text-xs text-accent">resultado</h2>
          <p className="mt-2 text-foreground">{project.result}</p>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap gap-4 font-mono text-sm">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="border border-accent px-5 py-3 text-accent transition-colors hover:bg-accent hover:text-background"
          >
            {link.label} →
          </a>
        ))}
      </div>
    </main>
  );
}
