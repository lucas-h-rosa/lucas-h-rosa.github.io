export type ProjectGroup = "Web" | "Integração" | "Robótica e IoT" | "IA" | "Desktop";

export type Project = {
  slug: string;
  name: string;
  group: ProjectGroup;
  tagline: string;
  problem: string;
  solution: string;
  detail: string;
  stack: string[];
  repo?: string;
  demo?: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  status?: string;
};

export const projectGroups: ProjectGroup[] = [
  "Web",
  "Integração",
  "Robótica e IoT",
  "IA",
  "Desktop",
];

// Lista local: serve de reserva quando o GitHub não responde e para projetos
// ainda sem repositório publicado. A lista final vem de getProjects().
export const localProjects: Project[] = [
  {
    slug: "ftc-buzz-simulator",
    image: "/projects/ftc-buzz-simulator.webp",
    imageAlt: "Página inicial do Buzz Simulator com a arena 3D da temporada BIOBUZZ e os robôs em campo.",
    name: "Buzz Simulator",
    group: "Robótica e IoT",
    tagline:
      "Simulador 3D da temporada FTC BIOBUZZ para treinar estratégia, pilotagem e programação direto do navegador.",
    problem:
      "Equipes de FTC dependem do robô físico para treinar, e o acesso a ele é limitado.",
    solution:
      "Simulador 3D com as medidas do manual oficial, física real, pontuação e faltas automáticas, e execução de código Java do Android Studio na partida.",
    detail:
      "Roda no navegador sem instalação, conta ou servidor, e funciona offline depois do primeiro acesso. Criado em parceria com a WestSharksFTC #24823.",
    stack: ["TypeScript", "Three.js", "Vite"],
    repo: "ftc-buzz-simulator",
    featured: true,
    status: "Versão de testes",
  },
  {
    slug: "garden-monitor-web",
    image: "/projects/garden-monitor.webp",
    imageAlt: "Painel do Garden Monitor Web com as plantas monitoradas, umidade do solo, pH e alertas.",
    name: "Garden Monitor Web",
    group: "Robótica e IoT",
    tagline:
      "Monitoramento de horta com ESP8266, leituras de sensores, histórico e interface web.",
    problem:
      "Acompanhar as condições da horta e integrar sensores físicos a uma aplicação.",
    solution:
      "Next.js com Postgres e firmware ESP8266 enviando leituras de umidade, pH e clima.",
    detail:
      "Área administrativa e demonstração pública separadas; as alterações na demonstração ficam só no navegador.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "ESP8266"],
    repo: "garden-monitor-web",
    demo: "https://garden-monitor-web.vercel.app/demo",
    featured: true,
  },
  {
    slug: "pac-checklist-web",
    image: "/projects/pac-checklist.webp",
    imageAlt: "Tela inicial do PAC Checklist Web com os atalhos para itens, checklists e checklists disponíveis.",
    name: "PAC Checklist Web",
    group: "Web",
    tagline:
      "Cadastro e execução de checklists de autocontrole com registro de conformidade.",
    problem:
      "Organizar itens de verificação, preparar checklists e registrar a execução deles.",
    solution:
      "Frontend Vue 3 e API Fastify em TypeScript, com PostgreSQL, validação Zod e Docker Compose.",
    detail:
      "Camadas separadas, tratamento central de erros e testes de regras de negócio documentados.",
    stack: ["Vue 3", "TypeScript", "Fastify", "PostgreSQL"],
    repo: "pac-checklist-web",
    demo: "https://pac-checklist-web.vercel.app",
    featured: true,
  },
  {
    slug: "intelbras-lpr-webhook",
    image: "/projects/intelbras-lpr-webhook.webp",
    imageAlt: "Terminal com o banner do Intelbras LPR Webhook, a configuração inicial e as URLs do dashboard, da API e dos webhooks.",
    name: "Intelbras LPR Webhook",
    group: "Integração",
    tagline:
      "Recepção e consulta de leituras de placas por webhook, com painel web e persistência em PostgreSQL.",
    problem:
      "Transformar eventos de uma câmera em registros consultáveis e evitar leituras repetidas.",
    solution:
      "Aplicação Flask organizada em rotas, serviços e persistência com SQLAlchemy.",
    detail:
      "Deduplicação em janela de 30 segundos, filtros por placa e período e logs estruturados.",
    stack: ["Python", "Flask", "PostgreSQL", "Webhooks"],
    repo: "intelbras-lpr-webhook",
    featured: true,
  },
  {
    slug: "barber-shop-suite",
    name: "Barber Shop Suite",
    group: "Desktop",
    tagline:
      "Gestão de barbearia com agenda, catálogo, histórico e relatórios em interfaces desktop e web.",
    problem:
      "Compartilhar regras de negócio entre interfaces diferentes e organizar a operação da barbearia.",
    solution:
      "Monorepo com núcleo Java, desktop Swing, API Spring Boot e frontend web conectados ao MySQL.",
    detail:
      "Validação de conflitos de horário, preservação de histórico e relatórios por período.",
    stack: ["Java", "Spring Boot", "Swing", "MySQL"],
    repo: "barber-shop-suite",
    image: "/projects/barber-web.png",
    imageAlt:
      "Tela da agenda do projeto Barber Shop Suite, com dados de demonstração.",
  },
  {
    slug: "whatsapp-web-api",
    image: "/projects/whatsapp-web-api.webp",
    imageAlt: "Painel da WhatsApp API com formulário de envio de mensagem e cartão de status da conexão.",
    name: "WhatsApp API",
    group: "Integração",
    tagline:
      "API REST e WebSocket para controlar uma sessão do WhatsApp via HTTP, com Swagger e dashboard de testes.",
    problem:
      "Automatizar mensagens, conversas, grupos e contatos sem abrir um navegador.",
    solution:
      "Servidor Node.js sobre o protocolo multi-device nativo (Baileys), com eventos persistidos em SQLite.",
    detail:
      "Documentação OpenAPI completa em /docs. Depende de uma biblioteca não oficial, com limitações documentadas.",
    stack: ["Node.js", "Baileys", "SQLite", "OpenAPI"],
    repo: "whatsapp-web-api",
  },
  {
    slug: "signalrgb-redragon-k626-plugin",
    name: "SignalRGB — Redragon K626",
    group: "Robótica e IoT",
    tagline:
      "Plugin JavaScript que integra o teclado Redragon Ashe K626 ABNT2 ao SignalRGB.",
    problem:
      "Mapear a disposição física das teclas e controlar a iluminação por software.",
    solution:
      "Mapeamento de 79 LEDs e envio de relatórios HID, a partir da observação do tráfego USB.",
    detail:
      "Modos Canvas e cor fixa. Compatibilidade documentada para o modelo ABNT2 específico.",
    stack: ["JavaScript", "USB HID", "SignalRGB"],
    repo: "signalrgb-redragon-k626-plugin",
    image: "/projects/keyboard.png",
    imageAlt:
      "Teclado Redragon Ashe K626 usado no projeto de integração com o SignalRGB.",
  },
  {
    slug: "youtube-transcriber-web",
    image: "/projects/youtube-transcriber.webp",
    imageAlt: "Tela do YouTube Transcriber com seleção de ação, campo de URLs e painel de resultado.",
    name: "YouTube Transcriber",
    group: "IA",
    tagline: "Transcrição local de áudio com exportação em texto e Markdown.",
    problem:
      "Transformar áudio em texto consultável mantendo o processamento na própria máquina.",
    solution:
      "FastAPI com faster-whisper e revisão opcional com Ollama local.",
    detail:
      "Segmentos com marcação temporal, exportação e alternativa por regras quando o Ollama está indisponível.",
    stack: ["Python", "FastAPI", "Whisper", "Ollama"],
    repo: "youtube-transcriber-web",
  },
  {
    slug: "auction-house-desktop",
    image: "/projects/auction-house-desktop.webp",
    imageAlt: "Telas de cadastro de produto e de lista de produtos da Casa de Leilões, em Java Swing.",
    name: "Casa de Leilões",
    group: "Desktop",
    tagline:
      "Sistema Java para cadastrar produtos e acompanhar vendas de uma casa de leilões.",
    problem:
      "Praticar versionamento com Git e GitHub em um projeto Java do curso técnico.",
    solution:
      "Aplicação Java Swing com formulários do NetBeans e persistência em MySQL.",
    detail:
      "Cadastro, listagem, marcação de vendidos e tela dedicada aos produtos vendidos.",
    stack: ["Java", "Swing", "MySQL"],
    repo: "auction-house-desktop",
    status: "Em desenvolvimento",
  },
  {
    slug: "romantic-experience-web",
    image: "/projects/romantic-experience-web.webp",
    imageAlt: "Tela de abertura da experiência romântica, com uma frase e o botão Começar sobre fundo escuro.",
    name: "Romantic Experience",
    group: "Web",
    tagline:
      "Uma história contada em página interativa, com galeria, linha do tempo e carta.",
    problem:
      "Transformar memórias pessoais em uma experiência digital personalizada.",
    solution:
      "Site estático com HTML, SCSS e JavaScript, organizado por seções e dados JSON.",
    detail: "Contador, navegação por capítulos e animações de abertura.",
    stack: ["HTML", "SCSS", "JavaScript"],
    repo: "romantic-experience-web",
  },
];

