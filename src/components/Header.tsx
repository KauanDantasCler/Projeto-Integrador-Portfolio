import { useEffect, useState } from 'react';

interface NavItem {
  href: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#curriculo', label: 'Currículo' },
  { href: '#contato', label: 'Contato' },
];

interface HeaderProps {
  authorName: string;
}

/**
 * Cabeçalho fixo com navegação principal e menu recolhível para telas menores.
 */
export function Header({ authorName }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio">
          {authorName}
        </a>

        <nav aria-label="Navegação principal">
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? 'Fechar' : 'Menu'}
          </button>

          <ul
            id="primary-navigation"
            className={`nav-list ${isMenuOpen ? 'is-open' : ''}`}
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  className="nav-link"
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
