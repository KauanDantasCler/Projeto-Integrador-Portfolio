import type { PortfolioData } from '../types/portfolio';

/**
 * Dados estruturados do portfólio separados dos componentes (RF14 / PB16).
 * Substitua os valores de exemplo pelos seus dados reais antes da publicação.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: 'Kauan Dantas Clemente',
    role: 'Estudante de Análise e Desenvolvimento de Sistemas',
    summary:
      'Estrutura base do portfólio profissional para apresentação de projetos, competências técnicas, formação e contato.',
    email: 'seu-email@exemplo.com',
    githubUrl: 'https://github.com/seu-usuario',
    linkedinUrl: 'https://www.linkedin.com/in/seu-perfil',
  },
  projects: [
    {
      id: 'projeto-base-1',
      title: 'Projeto de Exemplo 1',
      shortDescription:
        'Descrição resumida do projeto para validar a estrutura de dados do portfólio.',
      technologies: ['TypeScript', 'React'],
      repositoryUrl: 'https://github.com/seu-usuario/projeto-exemplo',
      date: '2026-01',
      featured: true,
    },
  ],
  skills: [
    {
      name: 'TypeScript',
      category: 'Linguagens',
      level: 'Intermediário',
    },
    {
      name: 'React',
      category: 'Frontend',
      level: 'Intermediário',
    },
  ],
  timeline: [
    {
      id: 'formacao-ads',
      title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      institution: 'Instituição de Ensino (a preencher)',
      period: 'Em andamento',
      type: 'formacao',
    },
  ],
  resumeUpdatedAt: 'A definir',
};
