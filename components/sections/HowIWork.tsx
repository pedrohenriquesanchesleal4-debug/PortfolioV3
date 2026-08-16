import { Reveal } from "@/components/animations/Reveal";
import { howIWork } from "@/data/how-i-work";
import { GhostNumber } from "@/components/ui/GhostNumber";

export function HowIWork() {
  return (
    <section className="relative overflow-hidden border-y border-border">
      <GhostNumber n="07" align="right" />
      <div className="relative mx-auto max-w-6xl px-6 py-32">
        <Reveal as="h2" className="font-mono text-xs font-normal text-accent">
          07 · como eu penso
        </Reveal>

        <div className="mt-12 grid gap-px sm:grid-cols-5">
          {howIWork.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.06} className="border-t border-border pt-6 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 first:sm:border-l-0">
              <p className="tabular font-mono text-xs text-accent">{item.step}</p>
              <p className="mt-3 font-semibold">{item.name}</p>
              <p className="mt-2 text-sm text-muted">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
