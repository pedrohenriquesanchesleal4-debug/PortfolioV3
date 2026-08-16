import { oldPortfolio } from "@/data/stack";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Pedro Henrique Sanches Leal</p>
        <a
          href={oldPortfolio.href}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground"
        >
          {oldPortfolio.label} →
        </a>
      </div>
    </footer>
  );
}
