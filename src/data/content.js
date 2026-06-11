export const content = {
  en: {
    nav: {
      about: 'About', skills: 'Skills', projects: 'Projects',
      exp: 'Experience', edu: 'Education', contact: 'Contact',
      langBtn: 'PT / EN', darkBtn: 'Dark', lightBtn: 'Light',
    },
    hero: {
      name: 'Lucas Rocha',
      status: 'Available for opportunities',
      bio: 'Back-end developer with full-stack experience spanning databases and front-end. 19 years old, based in Campina Grande, Paraíba. Currently pursuing a degree in Systems Analysis and Development at Uninassau — with a strong interest in technology, innovation, and building products that create real impact.',
      badges: ['Back-end', 'Full Stack', 'Mobile', 'Campina Grande, PB'],
    },
    skills: {
      label: 'Skills',
      rows: [
        { cat: 'Back-end',  tags: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Node.js'] },
        { cat: 'Front-end', tags: ['HTML', 'CSS', 'React', 'React Native'] },
        { cat: 'Database',  tags: ['MySQL', 'Oracle', 'Supabase', 'Prisma'] },
      ],
    },
    projects: { label: 'Projects', viewLabel: 'View on GitHub' },
    experience: {
      label: 'Experience',
      items: [{
        title: 'Software Developer — Student Projects',
        sub: 'Academic & Personal',
        date: '2023 — Present',
        desc: 'Building full-stack applications across mobile (React Native), web (Node.js / React), and data analysis (Python). Projects span healthcare scheduling, community networking, and public data APIs — all developed with production-quality architecture in mind.',
      }],
    },
    education: {
      label: 'Education',
      items: [{
        title: 'Systems Analysis and Development',
        sub: 'Uninassau — Campina Grande, PB',
        date: 'Feb 2024 — Nov 2026',
        desc: 'Undergraduate degree focused on software engineering, databases, back-end and front-end development, and systems design.',
      }],
    },
    contact: { label: 'Contact' },
    footer: 'Lucas Rocha · Campina Grande, PB',
  },
  pt: {
    nav: {
      about: 'Sobre', skills: 'Habilidades', projects: 'Projetos',
      exp: 'Experiência', edu: 'Formação', contact: 'Contato',
      langBtn: 'EN / PT', darkBtn: 'Escuro', lightBtn: 'Claro',
    },
    hero: {
      name: 'Lucas Rocha',
      status: 'Aberto a oportunidades',
      bio: 'Desenvolvedor back-end com experiências em full stack — banco de dados e front-end. 19 anos, morador de Campina Grande, Paraíba. Atualmente cursando Análise e Desenvolvimento de Sistemas na Uninassau, com forte interesse em tecnologia, inovação e construção de produtos com impacto real.',
      badges: ['Back-end', 'Full Stack', 'Mobile', 'Campina Grande, PB'],
    },
    skills: {
      label: 'Habilidades',
      rows: [
        { cat: 'Back-end',       tags: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Node.js'] },
        { cat: 'Front-end',      tags: ['HTML', 'CSS', 'React', 'React Native'] },
        { cat: 'Banco de Dados', tags: ['MySQL', 'Oracle', 'Supabase', 'Prisma'] },
      ],
    },
    projects: { label: 'Projetos', viewLabel: 'Ver no GitHub' },
    experience: {
      label: 'Experiência',
      items: [{
        title: 'Desenvolvedor de Software — Projetos Acadêmicos',
        sub: 'Acadêmico & Pessoal',
        date: '2023 — Presente',
        desc: 'Construção de aplicações full-stack em mobile (React Native), web (Node.js/React) e análise de dados (Python). Projetos em agendamento clínico, networking comunitário e APIs públicas — todos com arquitetura voltada para produção.',
      }],
    },
    education: {
      label: 'Formação',
      items: [{
        title: 'Análise e Desenvolvimento de Sistemas',
        sub: 'Uninassau — Campina Grande, PB',
        date: 'Fev 2024 — Nov 2026',
        desc: 'Graduação com foco em engenharia de software, banco de dados, desenvolvimento back-end e front-end, e design de sistemas.',
      }],
    },
    contact: { label: 'Contato' },
    footer: 'Lucas Rocha · Campina Grande, PB',
  },
}

// icon: tabler icon name | color: accent color for the placeholder
export const projects = [
  {
    name: '+Saúde',
    lang: 'TypeScript',
    tags: ['React Native', 'Expo', 'Supabase', 'TypeScript'],
    url: 'https://github.com/lucaspy2215/Sistema_Projeto_Portifolio_Faculdade_parte_I',
    icon: 'ti-heart-rate-monitor',
    color: '#3d7eff',
    bgPattern: 'mobile',
    desc: {
      en: 'Mobile app for clinical scheduling built with React Native and Expo Router. Features Supabase auth, appointment and exam booking, avatar upload, and a full user dashboard.',
      pt: 'Aplicativo mobile para agendamento clínico com React Native e Expo Router. Autenticação Supabase, agendamento de consultas e exames, upload de avatar e dashboard completo.',
    },
  },
  {
    name: 'CG.tech',
    lang: 'TypeScript',
    tags: ['Node.js', 'Prisma', 'Socket.io', 'TypeScript'],
    url: 'https://github.com/lucaspy2215',
    icon: 'ti-topology-star-3',
    color: '#a78bfa',
    bgPattern: 'network',
    desc: {
      en: 'Networking platform for the Campina Grande tech community. Node.js/Express backend with Prisma and Socket.io for real-time messaging, covering users, projects, and events.',
      pt: 'Plataforma de networking para a comunidade tech de Campina Grande. Backend com Node.js/Express, Prisma e Socket.io para mensagens em tempo real.',
    },
  },
  {
    name: 'Task Manager Full Stack',
    lang: 'Java',
    tags: ['Java', 'Spring Boot', 'Next.js', 'React'],
    url: 'https://github.com/lucaspy2215/Sistema-Full-Stack',
    icon: 'ti-layout-kanban',
    color: '#f59e0b',
    bgPattern: 'grid',
    desc: {
      en: 'First full-stack system integrating a Java/Spring Boot REST API with a Next.js and React front-end. End-to-end task management from persistence to UI.',
      pt: 'Primeiro sistema full stack integrando uma API REST em Java/Spring Boot com front-end em Next.js e React. Gerenciamento de tarefas de ponta a ponta.',
    },
  },
  {
    name: 'Sistema CRUD — Java',
    lang: 'Java',
    tags: ['Java', 'OOP', 'MySQL'],
    url: 'https://github.com/lucaspy2215/SistemaCRUD',
    icon: 'ti-database',
    color: '#f97316',
    bgPattern: 'dots',
    desc: {
      en: 'CRUD system built in Java focused on back-end logic, OOP, and relational database integration. A hands-on intro to enterprise-style architecture.',
      pt: 'Sistema CRUD em Java com foco em lógica back-end, POO e integração com banco relacional. Introdução prática à arquitetura estilo enterprise.',
    },
  },
  {
    name: 'Rainfall API — São João',
    lang: 'Python',
    tags: ['Python', 'API', 'Data Analysis'],
    url: 'https://github.com/lucaspy2215/ApiChuvaS-oJo-o',
    icon: 'ti-cloud-rain',
    color: '#00e5a0',
    bgPattern: 'wave',
    desc: {
      en: 'Python API analyzing 10 years of rainfall data in Campina Grande. Connects to public climate sources to surface local environmental insights.',
      pt: 'API em Python com análise de 10 anos de dados de chuva em Campina Grande. Conecta a fontes públicas de clima para insights ambientais locais.',
    },
  },
  {
    name: 'IPCA Analysis',
    lang: 'Python',
    tags: ['Python', 'Data Science', 'Pandas'],
    url: 'https://github.com/lucaspy2215/analise-ipca-python',
    icon: 'ti-chart-line',
    color: '#38bdf8',
    bgPattern: 'chart',
    desc: {
      en: "Data analysis project on Brazil's IPCA inflation index. Processes and visualizes historical trends using Python data science tools.",
      pt: 'Análise do índice de inflação IPCA brasileiro. Processa e visualiza tendências históricas com ferramentas de ciência de dados em Python.',
    },
  },
]

export const socialLinks = [
  { label: 'GitHub',   icon: 'ti-brand-github',  url: 'https://github.com/lucaspy2215' },
  { label: 'LinkedIn', icon: 'ti-brand-linkedin', url: 'https://www.linkedin.com/in/lucas-rocha-de-farias-88b837364/' },
  { label: 'lucasrocha2022r@gmail.com', icon: 'ti-mail', url: 'mailto:lucasrocha2022r@gmail.com' },
]
