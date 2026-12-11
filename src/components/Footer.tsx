import type { ProfileData } from '../types/portfolio';

interface FooterProps {
  profile: ProfileData;
}

/**
 * Rodapé institucional com links profissionais vindos da camada de dados.
 */
export function Footer({ profile }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>{profile.name} — Portfólio Profissional</p>

        <ul className="footer-links">
          <li>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`}>E-mail</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
