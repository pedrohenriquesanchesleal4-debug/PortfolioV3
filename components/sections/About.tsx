import { Reveal } from "@/components/animations/Reveal";

export function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-32">
      <Reveal as="h2" className="font-mono text-xs font-normal text-accent">
        06 · sobre
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 text-xl leading-relaxed text-muted sm:text-2xl">
          Passo mais tempo abrindo sistemas pra entender como funcionam por
          dentro do que lendo sobre eles. O Izanagi nasceu assim: uma pergunta
          sobre como eu mesmo trabalhava virou um framework que outras pessoas
          usam. Fora do teclado, moro em Brasília e ainda estou no começo. Gosto que
          esteja assim.
        </p>
      </Reveal>
    </section>
  );
}
