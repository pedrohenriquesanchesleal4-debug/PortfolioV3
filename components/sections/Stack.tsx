import { Reveal } from "@/components/animations/Reveal";
import { stackGroups } from "@/data/stack";
import { GhostNumber } from "@/components/ui/GhostNumber";

export function Stack() {
  return (
    <section className="relative overflow-hidden">
      <GhostNumber n="08" align="left" />
      <div className="relative mx-auto max-w-6xl px-6 py-32">
        <Reveal as="h2" className="font-mono text-xs font-normal text-accent">
          08 · stack
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {stackGroups.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.05}>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                {group.group}
              </p>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-foreground/90 transition-colors hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
