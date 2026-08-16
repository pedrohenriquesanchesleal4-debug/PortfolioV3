export const izanagi = {
  name: "Izanagi AI",
  tagline: "O runtime, não um prompt.",
  pitch:
    "Framework open source de engenharia de software orientado por agentes de IA. Não é um wrapper de prompt: é um runtime que roteia, planeja, executa, avalia e recupera de falha, com memória entre sessões.",
  npm: {
    package: "izanagi-ai",
    version: "3.0.0",
    license: "MIT",
    install: "npm install -g izanagi-ai",
    init: "npx izanagi init",
    run: 'npx izanagi run --task "..."',
  },
  stats: [
    { value: "21", label: "agentes especializados" },
    { value: "103", label: "skills compostas" },
    { value: "v3.0.0", label: "release atual, npm" },
    { value: "MIT", label: "open source" },
  ],
  pipeline: [
    {
      step: "01",
      name: "Roteamento",
      description: "A tarefa entra. O sistema classifica intenção e escolhe o agente certo: não o primeiro disponível.",
    },
    {
      step: "02",
      name: "Planejamento",
      description: "Um grafo executável é montado: dependências, ordem, agentes envolvidos.",
    },
    {
      step: "03",
      name: "Execução",
      description: "Agentes especializados rodam a tarefa, sozinhos ou em swarm paralelo.",
    },
    {
      step: "04",
      name: "Avaliação",
      description: "Métricas ponderadas checam o resultado antes de considerá-lo pronto.",
    },
    {
      step: "05",
      name: "Recuperação + memória",
      description: "Se falha, o sistema reage e corrige. O que funcionou fica registrado entre sessões.",
    },
  ],
  useCases: [
    "Lançamento de feature completa",
    "Bugfix intermitente com causa raiz",
    "Auditoria de segurança OWASP",
    "Design de um novo agente especializado",
  ],
  links: {
    site: "https://izanagi-ai.vercel.app/pt",
    repo: "https://github.com/pedrohenriquesanchesleal4-debug/izanagi-ai",
    siteRepo: "https://github.com/pedrohenriquesanchesleal4-debug/SiteIzanagi",
  },
} as const;
