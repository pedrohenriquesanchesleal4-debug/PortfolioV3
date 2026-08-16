import type { Metadata } from "next";
import Link from "next/link";
import { izanagi } from "@/data/izanagi";

export const metadata: Metadata = {
  title: izanagi.name,
  description: izanagi.pitch,
  openGraph: { title: izanagi.name, description: izanagi.pitch },
};

export default function IzanagiPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-32">
      <Link
        href="/#izanagi"
        className="font-mono text-xs text-muted underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground"
      >
        ← voltar
      </Link>

      <p className="mt-8 font-mono text-xs text-accent">framework open source</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
        {izanagi.name}
      </h1>
      <p className="mt-2 font-mono text-lg text-muted">{izanagi.tagline}</p>
      <p className="mt-6 max-w-2xl text-muted">{izanagi.pitch}</p>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {izanagi.stats.map((stat) => (
          <div key={stat.label} className="border border-border p-5">
            <p className="tabular font-mono text-2xl font-semibold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="font-mono text-xs text-accent">instalação</h2>
        <pre className="mt-3 overflow-x-auto border border-border bg-background-raised p-4 font-mono text-sm text-foreground">
{`${izanagi.npm.install}
${izanagi.npm.init}
${izanagi.npm.run}`}
        </pre>
        <p className="mt-2 font-mono text-xs text-muted">
          {izanagi.npm.package}@{izanagi.npm.version} · {izanagi.npm.license}
        </p>
      </section>

      <section className="mt-16">
        <h2 className="font-mono text-xs text-accent">arquitetura em 5 camadas</h2>
        <ol className="mt-4 space-y-6">
          {izanagi.pipeline.map((step) => (
            <li key={step.step} className="flex gap-4 border-l-2 border-border pl-6">
              <span className="tabular font-mono text-accent">{step.step}</span>
              <div>
                <p className="font-semibold">{step.name}</p>
                <p className="mt-1 text-sm text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="font-mono text-xs text-accent">casos de uso</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {izanagi.useCases.map((useCase) => (
            <li key={useCase} className="border border-border px-4 py-3 text-sm">
              {useCase}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 flex flex-wrap gap-4 font-mono text-sm">
        <a
          href={izanagi.links.site}
          target="_blank"
          rel="noreferrer"
          className="border border-accent px-5 py-3 text-accent transition-colors hover:bg-accent hover:text-background"
        >
          visitar site do izanagi →
        </a>
        <a
          href={izanagi.links.repo}
          target="_blank"
          rel="noreferrer"
          className="border border-border px-5 py-3 text-muted transition-colors hover:border-foreground hover:text-foreground"
        >
          código do framework
        </a>
        <a
          href={izanagi.links.siteRepo}
          target="_blank"
          rel="noreferrer"
          className="border border-border px-5 py-3 text-muted transition-colors hover:border-foreground hover:text-foreground"
        >
          código do site
        </a>
      </div>
    </main>
  );
}
