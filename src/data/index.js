export const navLinks = [
  { title: 'Início',        slug: 'inicio' },
  { title: 'Sobre',         slug: 'sobre' },
  { title: 'Habilidades',   slug: 'habilidades' },
  { title: 'Projetos',      slug: 'projetos' },
  { title: 'Currículo',     slug: 'curriculo' },
  { title: 'Certificados',  slug: 'certificados' },
  { title: 'Eventos',       slug: 'eventos' },
  { title: 'Galeria',       slug: 'galeria' },
];

export const skillGroups = [
  {
    id: 'frontend', label: 'Frontend',
    skills: [
      { name: 'HTML',       slug: 'html5',      color: '#ff9100' },
      { name: 'CSS',        slug: 'css3',       color: '#3178C6' },
      { name: 'JavaScript', slug: 'javascript', color: '#fffb20' },
      { name: 'TypeScript', slug: 'typescript', color: '#3178C6' },
      { name: 'React',      slug: 'react',      color: '#61DAFB' },
      { name: 'Next.js',    slug: 'nextdotjs',  color: '#FFFFFF' },
      { name: 'Vite',       slug: 'vite',       color: '#646CFF' },
    ],
  },
  {
    id: 'backend', label: 'Backend',
    skills: [
      { name: 'Node.js', slug: 'nodedotjs', color: '#5FA04E' },
      { name: 'Java',    slug: 'java',      color: '#FBF0DF' },
      { name: 'Prisma',  slug: 'prisma',    color: '#5A67D8' },
      { name: 'Python',  slug: 'python',    color: '#EAB308' },
    ],
  },
  {
    id: 'database', label: 'Banco de Dados',
    skills: [
      { name: 'PostgreSQL', slug: 'postgresql', color: '#4169E1' },
      { name: 'MySQL',      slug: 'mysql',      color: '#3ECF8E' },
    ],
  },
  {
    id: 'infra', label: 'Infra & Deploy',
    skills: [
      { name: 'Vercel', slug: 'vercel', color: '#FFFFFF' },
      { name: 'GitHub', slug: 'github', color: '#FFFFFF' },
    ],
  },
  {
    id: 'design', label: 'Design & IA',
    skills: [
      { name: 'Figma',  slug: 'figma',     color: '#F24E1E' },
      { name: 'Canva',  slug: 'canva',     color: '#A78BFA' },
      { name: 'Claude', slug: 'anthropic', color: '#D97757' },
    ],
  },
];

export const softSkills = [
  { name: 'Trabalho em equipe',       desc: 'Colaboração ativa em projetos acadêmicos e profissionais.' },
  { name: 'Organização',              desc: 'Gestão de tarefas, prazos e prioridades com disciplina.' },
  { name: 'Resolução de problemas',   desc: 'Análise crítica e criatividade para encontrar soluções.' },
  { name: 'Comunicação',              desc: 'Clareza na troca de ideias técnicas e interpessoais.' },
  { name: 'Proatividade',             desc: 'Iniciativa para aprender e propor melhorias constantes.' },
  { name: 'Adaptabilidade',           desc: 'Flexibilidade diante de novos contextos e tecnologias.' },
];

export const projects = [
  {
    title: 'TCC — Taiadinho, Além dos Corredores',
    description: 'Consistia num jogo com o objetivo apresentar a novos alunos da Etec o ambiente escolar, professores, dinâmica dos cursos e regras de funcionamento da escola.',
    problem: 'Criação de uma ferramenta que reunisse todas as linguagens de programação estudadas durante o curso.',
    solution: 'Desenvolvimento de um jogo em C#, integrado a banco de dados SQL.',
    tags: ['C#', 'GameMaker', 'MySQL', 'GML'],
    participation: 'Responsável pelo desenvolvimento da parte visual do jogo e pela modelagem e implementação do banco de dados.',
    experience: 'Desenvolvimento de um jogo educacional utilizando C#, GML, GameMaker e MySQL, integrando conceitos de programação, banco de dados e design em uma única solução. A participação no projeto envolveu a criação da identidade visual do jogo, elaboração das interfaces e modelagem do banco de dados responsável pelo armazenamento das informações. A experiência contribuiu para o fortalecimento da criatividade, organização e autonomia na execução de tarefas, além de aprimorar a capacidade de resolução de problemas e planejamento de projetos. O desenvolvimento do TCC também permitiu aplicar na prática os conhecimentos adquiridos ao longo do curso técnico, desde a análise de requisitos até a entrega final do produto.',
    href: 'https://drive.google.com/drive/folders/1qdw8836eY6AC4JYGF2s7dBvqA6xNg3El?usp=drive_link',
    status: 'Concluído',
  },
  {
    title: 'API 1 — FATEC',
    description: 'Projeto Integrador do 1º semestre da FATEC. Ferramenta de monitoramento de tendências do mercado de importação e exportação no estado de São Paulo.',
    problem: 'Dificuldade em monitorar tendências de mercado de maneira clara e objetiva, devido ao acesso a planilhas extensas e descentralizadas.',
    solution: 'Fornecer uma solução eficiente para monitorar as tendências de mercado, permitindo que usuários acessem e analisem dados de forma intuitiva e prática.',
    tags: ['HTML', 'CSS', 'Flask', 'Python', 'Colab', 'MySQL'],
    participation: 'Responsável pelo desenvolvimento do Front-End e pelo design da aplicação, criando interfaces intuitivas para visualização e análise de dados.',
    experience: 'Aplicação prática de HTML, CSS, Python, Flask e MySQL na construção de uma plataforma para monitoramento de tendências do mercado de importação e exportação. A atuação foi focada no desenvolvimento do Front-End e no design da aplicação, buscando transformar grandes volumes de dados em informações acessíveis e intuitivas para os usuários. O projeto proporcionou experiência na criação de interfaces responsivas e na colaboração com diferentes áreas da equipe, fortalecendo competências como organização, comunicação, trabalho em equipe e resolução de problemas. Além disso, contribuiu para o desenvolvimento da visão centrada no usuário e para a compreensão da importância da experiência do usuário em sistemas voltados à análise de dados.',
    href: 'https://github.com/Team-Chronos/API-DSM-1SEMESTRE-2025.git',
    status: 'Concluído',
  },
  {
    title: 'API 2 — NeweLog',
    description: 'Projeto Integrador do 2º semestre da FATEC. Plataforma única que centralize e padronize processos administrativos, comerciais e operacionais.',
    problem: 'Inexistência de uma plataforma única que centralize e padronize processos administrativos, comerciais e operacionais, facilitando a visualização das informações, notificações e relatórios da empresa.',
    solution: 'Sistema que visa a centralização de dados e processos em uma única plataforma que permite um maior controle e acompanhamento de processos além de relatórios precisos e em tempo real.',
    tags: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'MySQL', 'React', 'NodeJS'],
    participation: 'Atuação no desenvolvimento Front-End e Back-End da plataforma, além da função de Scrum Master, coordenando reuniões, acompanhamento de tarefas e comunicação da equipe.',
    experience: 'Atuação no desenvolvimento Front-End e Back-End de uma plataforma corporativa voltada à centralização de processos administrativos, comerciais e operacionais, utilizando React, Node.js, JavaScript, TypeScript e MySQL. Além das atividades técnicas, a experiência como Scrum Master proporcionou contato direto com metodologias ágeis, gestão de tarefas, acompanhamento de entregas e facilitação da comunicação entre os membros da equipe. O projeto contribuiu para o desenvolvimento de competências em liderança, organização, adaptabilidade e tomada de decisões, além de fortalecer habilidades relacionadas ao trabalho colaborativo e à resolução de problemas. A participação em diferentes etapas do desenvolvimento permitiu ampliar a visão sobre arquitetura de sistemas, integração entre Front-End e Back-End e construção de soluções voltadas às necessidades reais do cliente.',
    results: 'Sistema aprovado com destaque na apresentação final da equipe.',
    href: 'https://github.com/Team-Chronos/API-DSM-2SEMESTRE-2025.git',
    status: 'Concluído',
  },
  {
    title: 'API 3 — GSW',
    description: 'Projeto Integrador do 3º semestre. Plataforma de controle de apontamento de horas e processos administrativos.',
    problem: 'Dificuldade de organizar e gerir a equipe de forma eficiente diante do crescente volume de demandas. A falta de um processo centralizado e a lentidão no fluxo de informações geram gargalos operacionais que quebram a dinâmica do trabalho diário.',
    solution: 'Sistema centralizado que permite organizar e padronizar o registro de atividades, projetos, clientes e recursos em um único ambiente. Permite que colaboradores registrem de forma simples as horas dedicadas às tarefas, enquanto gestores terão uma visão clara do esforço, custo e faturamento em cada projeto.',
    tags: ['HTML', 'CSS', 'JavaScript', 'NodeJS', 'TypeScript', 'MySQL', 'React', 'Java', 'SpringBoot', 'Docker'],
    participation: 'Atuação como Scrum Master, auxiliando na gestão do projeto, organização das entregas e alinhamento entre equipe e cliente durante o desenvolvimento da plataforma.',
    experience: 'Vivência em um ambiente de desenvolvimento full stack utilizando React, Node.js, TypeScript, Java, Spring Boot, Docker e MySQL para a construção de uma plataforma voltada ao controle de apontamento de horas e gestão de processos administrativos. A atuação como Scrum Master proporcionou experiência prática na aplicação de metodologias ágeis, organização de sprints, acompanhamento de entregas e alinhamento entre equipe e cliente. O projeto contribui para o desenvolvimento de habilidades de liderança, comunicação interpessoal, resolução de problemas e tomada de decisões, além de fortalecer a capacidade de adaptação diante de mudanças de requisitos e desafios técnicos. A constante interação entre os membros da equipe favorece o trabalho colaborativo, o compartilhamento de conhecimento e a construção de soluções eficientes, proporcionando uma visão ampla do ciclo completo de desenvolvimento de software, desde o levantamento de requisitos até a entrega do produto.'
,
    href: 'https://github.com/Team-Chronos/API-DSM-3SEMESTRE-2026.git',
    status: 'Concluído',
  },
    {
    title: 'API 4 — AgriTech (Vulture API)',
    description: 'Projeto Integrador do 4º semestre da FATEC. Solução IoT de monitoramento meteorológico composta por estação de baixo custo, datalogger e plataforma web para áreas agrícolas.',
    problem: 'Dificuldade em coletar, processar e disponibilizar, de forma confiável e quase em tempo real, os grandes volumes de dados climáticos gerados por uma quantidade crescente de sensores distribuídos em áreas agrícolas extensas, mantendo disponibilidade e precisão das informações.',
    solution: 'Plataforma que integra estações meteorológicas, ingestão de dados via MQTT e interface web, permitindo cadastrar estações, sensores, usuários e propriedades, acompanhar dados atuais e históricos, configurar alertas e identificar falhas de comunicação, com foco em escalabilidade e integridade dos dados.',
    tags: ['Next.js', 'React', 'TypeScript', 'NodeJS', 'Fastify', 'Python', 'MQTT', 'Redis', 'PostgreSQL', 'Docker', 'Tailwind'],
    participation: 'Atuação como Product Owner e responsável pela documentação, definindo e priorizando o backlog, escrevendo as User Stories e mantendo a rastreabilidade entre requisitos, Jira, Confluence e entregas.',
    experience: 'Vivência em um projeto de arquitetura moderna que combina frontend em Next.js, backend em Node.js com Fastify estruturado como monólito modular, serviços de ingestão em Python, comunicação IoT via MQTT, Redis e PostgreSQL. A atuação como Product Owner proporcionou experiência prática na gestão do Product Backlog, refinamento de User Stories, definição de critérios de aceite e priorização de entregas junto à equipe e ao cliente. A responsabilidade pela documentação fortaleceu a organização, a comunicação e a visão de rastreabilidade entre Jira, branches, commits e Pull Requests. O projeto também ampliou a compreensão sobre escalabilidade, disponibilidade, integração de dispositivos IoT e boas práticas de CI/CD em um ambiente colaborativo.',
    href: 'https://github.com/Vulture-API/API-DSM-4SEMESTRE-2026.git',
    status: 'Concluído',
  },
];

export const curriculum = {
  academic: [
    {
      period: '2025 — Atual',
      title: 'Desenvolvimento de Software Multiplataforma',
      institution: 'FATEC São José dos Campos',
      desc: 'Ênfase no desenvolvimento de aplicações web, mobile e desktop, com foco em qualidade, escalabilidade e experiência do usuário.',
    },
    {
      period: '2022 — 2024',
      title: 'Desenvolvimento de Sistemas',
      institution: 'ETEC',
      desc: 'Formação voltada ao desenvolvimento de sistemas, modelagem de dados, lógica de programação e integração de soluções tecnológicas.',
    },
  ],
  courses: [
    { name: 'Inglês',institution: 'KNN Idiomas',  year: '2025' },
    { name: 'Arduíno',institution: 'Centro Paula Souza',  year: '2024' },
    { name: 'Escola de Inovadores',institution: 'Centro Paula Souza',  year: '2024' },
  ],
};

export const certificates = [
  { name: 'Design Patterns Básico',       institution: 'Fatec',     year: '2026', category: 'Técnico'  },
  { name: 'Desenvolvedor FrontEnd',       institution: 'Fatec',     year: '2025', category: 'Técnico' },
  { name: 'FrontEnd básico',              institution: 'Fatec',     year: '2025', category: 'Técnico'  },
  { name: 'Excel Avançado ',              institution: 'Fundação Bradesco',  year: '2025', category: 'Técnico' },
  { name: 'Excel Intermediário',          institution: 'Fundação Bradesco',  year: '2025', category: 'Técnico' },
  { name: 'Excel Básico',                 institution: 'Fundação Bradesco',  year: '2025', category: 'Técnico' },
  { name: 'Desenvolvedora de Sistemas JR',institution: 'Centro Paula Souza',  year: '2024', category: 'Técnico' },
  { name: 'Arduíno',                      institution: 'Centro Paula Souza',  year: '2024', category: 'Técnico' },
  { name: 'Escola de Inovadores',         institution: 'Centro Paula Souza',  year: '2024', category: 'Técnico' },
  { name: 'Inglês C2',   institution: 'KNN Idiomas', year: '2025', category: 'Idioma' },
];

export const events = [
  {
    type: 'Feira Tecnológica',
    name: 'Feira de Soluções FATEC 2025 (1)',
    role: 'Participante - Equipe Chronos',
    desc: 'Apresentação ao público dos resultados após 6 meses de desenvolvimento do API 1.',
    year: '2025',
    highlight: false,
  },
  {
    type: 'Feira Tecnológica',
    name: 'Feira de Soluções FATEC 2025 (2)',
    role: 'Participante - Equipe Chronos',
    desc: 'Apresentação ao público dos resultados após 6 meses de desenvolvimento do API 2.',
    year: '2025',
    highlight: true,
  },
  {
    type: 'Congresso Tecnológico',
    name: 'Science & Business Connection 2025',
    role: 'Participante',
    desc: 'Workshops de Inteligência Artificial, Programção e Desenvolvimento. Palestras com profissionais da indústria tech.',
    year: '2025',
    highlight: false,
  },
  {
    type: 'Congresso Tecnológico',
    name: 'Inovation Week 2025',
    role: 'Participante',
    desc: 'Workshops de Inovações Tecnológicas, novidades na área Tech. Palestras com profissionais da área.',
    year: '2025',
    highlight: false,
  },
];

export const LINKS = {
  github:    'https://github.com/anajrubim',
  linkedin:  'https://linkedin.com/in/ana-júlia-rubim',
  email:     'anajrbcosta25@gmail.com',
  whatsapp:  'https://wa.me/5512996664754',
  instagram: 'https://www.instagram.com/anajrubim',
};

export const galleryItems = [
  {
    id: 1,
    title: 'API 1',
    category: 'UI/UX',
    tool: 'Figma',
    desc: 'Ferramenta de monitoramento de tendências do mercado de importação e exportação no estado de São Paulo.',
    color: '#7c3aed',
    img: './gallery/api1.png',   
  },
  {
    id: 2,
    title: 'Slow',
    category: 'Web Design',
    tool: 'Canva',
    desc: 'Rede social com proposta de diminuir o tempo de tela de seus usuários',
    color: '#0ea5e9',
    img: './gallery/slow.png',
  },
  {
    id: 3,
    title: 'API 2 - NeweLOG',
    category: 'UI/UX',
    tool: 'Canva',
    desc: 'Plataforma única que centralize e padronize processos administrativos, comerciais e operacionais.',
    color: '#10b981',
    img: './gallery/api2.png',
  },
  {
    id: 4,
    title: 'Identidade Visual - Tá Quente!',
    category: 'Branding',
    tool: 'Canva',
    desc: 'Branding desenvolvido para a cafeteria fictícia Tá Quente!',
    color: '#f59e0b',
    img: './gallery/taquente.png',
  },
  {
    id: 5,
    title: 'API 3 - GSW',
    category: 'UI/UX',
    tool: 'Figma',
    desc: 'Plataforma de controle de apontamento de horas e processos administrativos.',
    color: '#ec4899',
    img: './gallery/api3.jpeg',
  },
  {
    id: 6,
    title: 'Apresentação - API GSW',
    category: 'Design Gráfico',
    tool: 'Canva',
    desc: 'Material visual para apresentação do API desenvolvido para a empresa GSW',
    color: '#6366f1',
    img: './gallery/gsw.png',
  },
    {
    id: 7,
    title: 'Apresentação - API NeweLog',
    category: 'Design Gráfico',
    tool: 'Canva',
    desc: 'Material visual para apresentação do API desenvolvido para a empresa NeweLog',
    color: '#6366f1',
    img: './gallery/newe.png',
  },
  {
    id: 8,
    title: 'Turismo BH',
    category: 'Web Design',
    tool: 'Figma',
    desc: 'Site de Turismo da cidade de Belo Horizonte',
    color: '#0ea5e9',
    img: './gallery/turismo.png',
  },
  {
    id: 9,
    title: 'Bubbleguppie',
    category: 'Web Design',
    tool: 'Figma',
    desc: 'Site de vendas de artigos de bolha de sabão',
    color: '#0ea5e9',
    img: './gallery/bolhas.png',
  },
  {
    id: 10,
    title: 'Techplace',
    category: 'Web Design',
    tool: 'Figma',
    desc: 'Site de cursos gratuitos de tecnologia',
    color: '#0ea5e9',
    img: './gallery/curso.png',
  },
  {
    id: 11,
    title: 'WOW',
    category: 'Web Design',
    tool: 'Figma',
    desc: 'Portal de concentração de lojas de diversos segmentos',
    color: '#0ea5e9',
    img: './gallery/portal.png',
  },
  {
    id: 12,
    title: 'PrimeFlix',
    category: 'Web Design',
    tool: 'Canva',
    desc: 'Serviço de Streaming de filmes e séries.',
    color: '#0ea5e9',
    img: './gallery/series.png',
  },
  {
    id: 13,
    title: 'Viagem',
    category: 'Web Design',
    tool: 'Canva',
    desc: 'Site voltado ao compartilhamento de uma experiência de viagem pessoal',
    color: '#0ea5e9',
    img: './gallery/viagem.png',
  },
  
];
