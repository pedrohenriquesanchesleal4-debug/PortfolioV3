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
      "Desenvolvimento e manutenção de sistemas internos, com front-end reativo e integração entre serviços.",
    responsibilities: [
      "Desenvolvimento de front-end reativo",
      "Construção e consumo de APIs RESTful",
      "Integração entre sistemas",
      "Modelagem e manutenção de banco de dados",
      "Diagnóstico e correção de bugs",
      "Colaboração via Git/GitHub",
    ],
    stack: ["React", "TypeScript", "PHP", "Laravel", "MySQL", "Git"],
  },
];

export const education = {
  course: "Análise e Desenvolvimento de Sistemas",
  institution: "Universidade Católica de Brasília (UCB)",
  period: "2026 · 2028",
};

export const certifications = [
  { name: "Microsoft Azure AI Fundamentals: AI-900", primary: true },
  { name: "Power BI", primary: false },
  { name: "Banco de Dados", primary: false },
  { name: "Desenvolvimento Web", primary: false },
  { name: "Engenharia de Prompt", primary: false },
  { name: "AI Fluency", primary: false },
  { name: "Claude Platform", primary: false },
  { name: "Claude Code", primary: false },
  { name: "Skills do Futuro / IA", primary: false },
];
