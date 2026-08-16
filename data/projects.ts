export type Project = {
  slug: string;
  name: string;
  kind: string;
  problem: string;
  built: string;
  decisions: string;
  result: string;
  stack: string[];
  links: { label: string; href: string }[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "pulsar",
    name: "PULSAR",
    kind: "Plataforma SaaS",
    problem:
      "Pequenas empresas operam CRM, estoque e financeiro em planilhas soltas, sem um lugar único que amarre venda, produto e caixa.",
    built:
      "Um centro operacional único: CRM com pipeline kanban e captura de leads por link público, gestão de estoque por SKU/variação, financeiro com fluxo de caixa projetado e DRE, automações com notificações em tempo real via SSE, e API com webhooks assinados (HMAC-SHA256) para Zapier, n8n ou backend próprio.",
    decisions:
      "Isolamento de dados por organização com RBAC (OWNER/ADMIN/MEMBER), senhas com Argon2id e refresh tokens rotativos: segurança multi-tenant desde a base, não como camada adicionada depois.",
    result: "Produto em operação, com plano gratuito público e conta criável sem cartão de crédito.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: [{ label: "Ver produto", href: "https://pulsar-saas.vercel.app" }],
    featured: true,
  },
  {
    slug: "dataflow",
    name: "DataFlow Automation",
    kind: "Automação",
    problem:
      "Tarefa manual e repetitiva de digitação de dados consumindo tempo que deveria ir para trabalho de maior valor.",
    built:
      "Automatizador que lê, transforma e escreve dados entre planilhas sem intervenção manual repetida.",
    decisions:
      "Python + Pandas para transformação de dados, PyAutoGUI onde não havia API disponível para automatizar a interface diretamente.",
    result: "~85% menos tempo gasto na tarefa manual original.",
    stack: ["Python", "Pandas", "PyAutoGUI"],
    links: [
      {
        label: "Ver código",
        href: "https://github.com/pedrohenriquesanchesleal4-debug/Automatizador-de-tabelas",
      },
    ],
    featured: true,
  },
  {
    slug: "bookmanager",
    name: "BookManager",
    kind: "Sistema desktop",
    problem: "Cadastro, consulta e controle de acervo de livros sem planilha nem sistema pago.",
    built: "Sistema de cadastro com CRUD completo: cadastro, consulta, edição, remoção e persistência em banco.",
    decisions: "C# sobre .NET 8, com SQL Server como camada de persistência.",
    result: "Sistema funcional, CRUD completo operando sobre banco relacional.",
    stack: ["C#", ".NET 8", "SQL Server"],
    links: [
      {
        label: "Ver código",
        href: "https://github.com/pedrohenriquesanchesleal4-debug/Sistema-de-Cadastro-de-Livros",
      },
    ],
    featured: false,
  },
];
