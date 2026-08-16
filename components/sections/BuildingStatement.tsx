import { Reveal } from "@/components/animations/Reveal";
import { GhostNumber } from "@/components/ui/GhostNumber";

export function BuildingStatement() {
  return (
    <section className="relative overflow-hidden">
      <GhostNumber n="02" align="right" />
      <div className="relative mx-auto max-w-4xl px-6 py-32">
        <Reveal>
          <p className="font-mono text-xs text-accent">02 · o construtor</p>
        </Reveal>
        <Reveal
          delay={0.1}
          as="h2"
          className="mt-6 text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        >
          Gosto de entender como um sistema funciona por dentro.
          <span className="text-accent"> Depois, gosto de construir uma versão melhor.</span>
        </Reveal>
      </div>
    </section>
  );
}
