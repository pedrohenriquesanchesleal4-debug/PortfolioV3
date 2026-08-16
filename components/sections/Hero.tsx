"use client";

import { useEffect, useRef, useState } from "react";

const BOOT_LINES = [
  "sistema iniciando",
  "carregando experiência",
  "compilando produtos reais",
];

export function Hero() {
  const [bootIndex, setBootIndex] = useState(0);
  const [showName, setShowName] = useState(false);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShowName(true);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      if (i >= BOOT_LINES.length) {
        clearInterval(interval);
        setTimeout(() => setShowName(true), 500);
        return;
      }
      setBootIndex(i);
    }, 550);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60vw] w-[60vw] max-h-[600px] max-w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        {!showName && (
          <p className="font-mono text-sm text-muted">
            <span className="text-accent">&gt;</span> {BOOT_LINES[bootIndex]}
            <span ref={cursorRef} className="animate-pulse text-accent">
              _
            </span>
          </p>
        )}

        {showName && (
          <div className="animate-[fadeIn_0.8s_ease-out]">
            <p className="mb-4 font-mono text-sm text-accent">
              <span className="text-muted">&gt;</span> pronto.
            </p>
            <h1 className="text-[13vw] font-semibold leading-[0.88] tracking-tight sm:text-[9vw] lg:text-[7.5vw]">
              PEDRO
              <br />
              HENRIQUE
            </h1>
            <p className="mt-8 max-w-xl font-mono text-base text-muted sm:text-lg">
              software developer. <span className="text-accent">constrói sistemas</span>, não só telas.
            </p>
          </div>
        )}
      </div>

      <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between font-mono text-xs text-muted">
        <span>Brasília, DF</span>
        <span className="hidden sm:inline">scroll</span>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
