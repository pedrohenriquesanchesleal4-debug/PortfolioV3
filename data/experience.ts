export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  context: string;
  responsibilities: string[];
  stack: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Estagiário de Tecnologia da Informação",
    org: "ANASPS",
    period: "Agosto 2026 · atual",
    context:
      "Desenvolvimento e manutenção de sistemas corporativos web utilizados internamente pela associação, transitando entre front-end e back-end.",
    responsibilities: [
      "Front-end reativo com React e TypeScript",
      "APIs RESTful em PHP e Laravel, incluindo novas APIs internas",
      "Modelagem e otimização de consultas e schemas em MySQL",
      "Diagnóstico e correção de bugs em produção",
      "Colaboração via Git/GitHub em fluxo de trabalho diário",
    ],
    stack: ["React", "TypeScript", "PHP", "Laravel", "MySQL", "Git"],
  },
];

export const education = {
  course: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
  institution: "Universidade Católica de Brasília (UCB)",
  period: "Fev 2026 · Jul 2028",
  note: "Bolsista ProUni",
};

export type Certification = {
  issuer: string;
  items: string[];
  primary: boolean;
};

export const certifications: Certification[] = [
  {
    issuer: "Microsoft Certified",
    items: ["Azure AI Fundamentals (AI-900)"],
    primary: true,
  },
  {
    issuer: "Alura",
    items: [
      "Trilhas Inovação & Gestão e Inteligência Artificial (116h): Scrum, Kanban, Gestão Ágil, Comunicação, Oratória, Engenharia de Prompt para IA Generativa",
    ],
    primary: false,
  },
  {
    issuer: "Fundação Bradesco",
    items: [
      "Análise de Dados com Power BI",
      "Administração de Banco de Dados Relacional",
      "Desenvolvimento Web Completo (HTML, CSS e JavaScript)",
      "Fundamentos de TI: Hardware e Software",
    ],
    primary: false,
  },
  {
    issuer: "Trilhas Católica (UCB)",
    items: ["Engenharia de Prompt (Nível Básico)"],
    primary: false,
  },
  {
    issuer: "Santander Imersão Digital",
    items: ["Skills do Futuro e IA"],
    primary: false,
  },
  {
    issuer: "Anthropic",
    items: ["AI Fluency: Framework & Foundations", "Claude Platform 101", "Claude Code 101"],
    primary: false,
  },
];
