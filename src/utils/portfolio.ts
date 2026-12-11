import type { ProjectItem } from '../types/portfolio';

export interface ContactInput { name: string; email: string; subject: string; message: string; }

export function filterProjects(projects: ProjectItem[], technology: string | null) {
  return projects.filter((project) => !technology || project.technologies.includes(technology));
}

export function validateContact(input: ContactInput): string | null {
  if (input.name.trim().length < 2 || input.name.length > 80) return 'Informe um nome entre 2 e 80 caracteres.';
  if (!/^\S+@\S+\.\S+$/.test(input.email) || input.email.length > 120) return 'Informe um e-mail válido.';
  if (input.subject.length > 120) return 'O assunto deve ter no máximo 120 caracteres.';
  if (input.message.trim().length < 10 || input.message.length > 2000) return 'A mensagem deve ter entre 10 e 2000 caracteres.';
  return null;
}
