import { describe, expect, it } from 'vitest';
import { portfolioData } from '../data/portfolio';
import { filterProjects, validateContact } from './portfolio';

describe('filterProjects', () => {
  it('retorna todos os projetos sem filtro', () => {
    expect(filterProjects(portfolioData.projects, null)).toHaveLength(portfolioData.projects.length);
  });
  it('retorna somente projetos que usam a tecnologia selecionada', () => {
    const results = filterProjects(portfolioData.projects, 'React');
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((project) => project.technologies.includes('React'))).toBe(true);
  });
});

describe('validateContact', () => {
  const valid = { name: 'Kauan', email: 'kauan@exemplo.com', subject: 'Projeto', message: 'Gostaria de conversar sobre um projeto.' };
  it('aceita dados de contato válidos', () => expect(validateContact(valid)).toBeNull());
  it('rejeita nome curto', () => expect(validateContact({ ...valid, name: 'K' })).toMatch(/nome/i));
  it('rejeita e-mail inválido', () => expect(validateContact({ ...valid, email: 'invalido' })).toMatch(/e-mail/i));
  it('rejeita mensagem curta', () => expect(validateContact({ ...valid, message: 'curta' })).toMatch(/mensagem/i));
});
