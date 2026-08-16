export function GhostNumber({
  n,
  align = "right",
}: {
  n: string;
  align?: "left" | "right";
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute top-4 select-none font-mono font-bold leading-none text-foreground/[0.04] text-[32vw] sm:text-[22vw] ${
        align === "right" ? "right-0 translate-x-[15%]" : "left-0 -translate-x-[15%]"
      }`}
    >
      {n}
    </span>
  );
}
