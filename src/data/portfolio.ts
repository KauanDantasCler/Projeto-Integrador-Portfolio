import type { PortfolioData } from '../types/portfolio';

/** Conteúdo centralizado: atualize estes dados sem alterar os componentes. */
export const portfolioData: PortfolioData = {
  profile: {
    name: 'Kauan Dantas Clemente',
    role: 'Estudante de Análise e Desenvolvimento de Sistemas',
    summary: 'Reúno projetos e minha trajetória acadêmica em Análise e Desenvolvimento de Sistemas.',
    about: 'Sou estudante de Análise e Desenvolvimento de Sistemas, interessado em desenvolvimento web, engenharia de software e em criar produtos claros, acessíveis e úteis.',
    email: 'seu-email@exemplo.com', githubUrl: 'https://github.com/', linkedinUrl: 'https://www.linkedin.com/',
  },
  projects: [
    { id: 'iot-control', title: 'IoT Control', shortDescription: 'Painel para monitorar e controlar dispositivos conectados.', description: 'Interface central para acompanhar o estado de dispositivos, eventos e controles de um ambiente conectado.', problem: 'Centralizar o acompanhamento de dispositivos IoT para reduzir a complexidade da operação.', role: 'Requisitos, experiência e interface.', technologies: ['React', 'TypeScript', 'CSS', 'IoT'], repositoryUrl: 'https://github.com/', date: '2026-11', featured: true, accent: 'violet' },
    { id: 'portfolio', title: 'Portfólio profissional', shortDescription: 'Portfólio responsivo com dados organizados e foco na experiência do recrutador.', description: 'Aplicação para apresentar projetos, competências e canais profissionais em um único lugar.', problem: 'Tornar evidências técnicas fáceis de encontrar em uma triagem rápida.', role: 'Design, implementação e documentação.', technologies: ['React', 'TypeScript', 'Vite', 'Acessibilidade'], repositoryUrl: 'https://github.com/', date: '2026-10', featured: true, accent: 'cyan' },
    { id: 'requirements', title: 'Engenharia de Requisitos', shortDescription: 'Documentação e rastreabilidade para uma solução orientada a necessidades reais.', description: 'Conjunto de artefatos com visão, histórias de usuário, requisitos e backlog priorizado.', problem: 'Dar clareza ao escopo e reduzir ambiguidades antes da implementação.', role: 'Análise, especificação e priorização.', technologies: ['UML', 'Scrum', 'Documentação'], date: '2026-09', accent: 'orange' },
  ],
  skills: [
    { name: 'React', category: 'Front-end', level: 'Intermediário' }, { name: 'TypeScript', category: 'Linguagens', level: 'Intermediário' }, { name: 'CSS', category: 'Front-end', level: 'Intermediário' }, { name: 'Git', category: 'Ferramentas', level: 'Intermediário' }, { name: 'Acessibilidade', category: 'Qualidade', level: 'Básico' }, { name: 'Engenharia de Requisitos', category: 'Qualidade', level: 'Intermediário' },
  ],
  timeline: [
    { id: 'ads', title: 'Análise e Desenvolvimento de Sistemas', institution: 'Formação superior tecnológica', period: 'Em andamento', type: 'formacao' },
    { id: 'projects', title: 'Projetos pessoais e acadêmicos', institution: 'Desenvolvimento web e engenharia de software', period: '2026 - atual', type: 'trajetoria' },
  ],
  resumeUpdatedAt: 'Dezembro de 2026',
};
