import { Reveal } from "@/components/animations/Reveal";
import { izanagi } from "@/data/izanagi";

const NUMBERS = [
  { value: "01", label: "framework open source" },
  { value: izanagi.stats[0].value, label: izanagi.stats[0].label },
  { value: izanagi.stats[1].value, label: izanagi.stats[1].label },
  { value: "85%", label: "menos tempo em automação de dados" },
];

export function ProofNumbers() {
  return (
    <section aria-label="Números em prova" className="border-y border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-16 sm:grid-cols-4">
        {NUMBERS.map((n, i) => (
          <Reveal key={n.label} delay={i * 0.08}>
            <p className="tabular font-mono text-4xl font-semibold text-foreground sm:text-5xl">
              {n.value}
            </p>
            <p className="mt-2 text-sm text-muted">{n.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
