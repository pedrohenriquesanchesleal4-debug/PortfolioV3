"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { izanagi } from "@/data/izanagi";
import { Reveal } from "@/components/animations/Reveal";
import { NodeField } from "@/components/animations/NodeField";
import { GhostNumber } from "@/components/ui/GhostNumber";

gsap.registerPlugin(ScrollTrigger);

export function IzanagiCase() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const pinTarget = pinRef.current;
    if (!pinTarget) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const steps = izanagi.pipeline.length;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinTarget,
        start: "top top",
        end: `+=${steps * 380}`,
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const idx = Math.min(steps - 1, Math.floor(self.progress * steps));
          setActive(idx);
        },
      });
    }, pinTarget);

    return () => ctx.revert();
  }, []);

  return (
    <section id="izanagi" className="relative overflow-hidden bg-background-raised">
      <GhostNumber n="03" align="right" />
      <div className="relative mx-auto max-w-6xl px-6 pt-24">
        <Reveal>
          <p className="font-mono text-xs text-accent">03 · o grande momento</p>
        </Reveal>
        <Reveal delay={0.05} as="h2" className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Eu construí minha <span className="text-accent">própria forma</span> de construir software.
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-xl text-muted">{izanagi.pitch}</p>
        </Reveal>
      </div>

      <div
        ref={pinRef}
        className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-16"
      >
        <div className="grid gap-10 lg:grid-cols-2">
          <ol className="space-y-1 font-mono text-sm">
            {izanagi.pipeline.map((step, i) => (
              <li
                key={step.step}
                className={`flex gap-4 border-l-2 py-4 pl-6 transition-all duration-300 ${
                  i === active
                    ? "border-accent opacity-100"
                    : "border-border opacity-40"
                }`}
              >
                <span className="tabular text-accent">{step.step}</span>
                <div>
                  <p className="text-foreground">{step.name}</p>
                  <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="relative flex items-center justify-center">
            <NodeField className="absolute inset-0 h-full w-full opacity-40" />
            <div className="relative grid w-full max-w-sm grid-cols-2 gap-4">
              {izanagi.stats.map((stat) => (
                <div key={stat.label} className="border border-border p-5">
                  <p className="tabular font-mono text-2xl font-semibold text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal className="flex flex-wrap gap-4 font-mono text-sm">
          <Link
            href="/projects/izanagi"
            className="border border-foreground px-5 py-3 text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            case study completo →
          </Link>
          <a
            href={izanagi.links.site}
            target="_blank"
            rel="noreferrer"
            className="border border-accent px-5 py-3 text-accent transition-colors hover:bg-accent hover:text-background"
          >
            explorar izanagi →
          </a>
          <a
            href={izanagi.links.repo}
            target="_blank"
            rel="noreferrer"
            className="border border-border px-5 py-3 text-muted transition-colors hover:border-foreground hover:text-foreground"
          >
            ver código no github
          </a>
        </Reveal>
      </div>
    </section>
  );
}
