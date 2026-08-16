# Portfólio v3 · Pedro Henrique Sanches Leal

Portfólio profissional de Pedro Henrique Sanches Leal: desenvolvedor full stack, criador do
[Izanagi AI](https://izanagi-ai.vercel.app/pt).

Site em produção: https://pedrohsl-dev.vercel.app

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + TypeScript
- Tailwind CSS 4
- GSAP + ScrollTrigger (motion e pipeline scroll-scrubbed do case study do Izanagi)
- [Lenis](https://github.com/darkroomengineering/lenis) (smooth scroll)

## Estrutura

```
app/                 rotas (home, /projects/[slug], /projects/izanagi, sitemap, robots, OG image, ícone)
components/sections/ uma seção por bloco da narrativa da home
components/ui/       nav, footer
components/animations/ Reveal (scroll reveal via GSAP) e SmoothScroll (Lenis)
data/                conteúdo real (projetos, experiência, stack, Izanagi) — nada hardcoded em JSX
```

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Build

```bash
npm run build
```
