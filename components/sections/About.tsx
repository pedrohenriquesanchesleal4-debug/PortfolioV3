import { Reveal } from "@/components/animations/Reveal";
import { GhostNumber } from "@/components/ui/GhostNumber";

export function About() {
  return (
    <section className="relative overflow-hidden">
      <GhostNumber n="06" align="left" />
      <div className="relative mx-auto max-w-4xl px-6 py-32 text-right">
        <Reveal as="h2" className="font-mono text-xs font-normal text-accent">
          06 · sobre
        </Reveal>
        <Reveal delay={0.1}>
          <p className="ml-auto mt-6 max-w-2xl text-xl leading-relaxed text-muted sm:text-2xl">
            Passo mais tempo abrindo sistemas pra entender como funcionam por
            dentro do que lendo sobre eles. O Izanagi nasceu assim: uma pergunta
            sobre como eu mesmo trabalhava virou{" "}
            <span className="text-accent">um framework que outras pessoas usam</span>.
            Fora do teclado, moro em Brasília e ainda estou no começo. Gosto que
            esteja assim.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
