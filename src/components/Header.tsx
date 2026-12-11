import { useEffect, useState } from 'react';

const navItems = [
  { href: '#projetos', label: 'Projetos' }, { href: '#habilidades', label: 'Estudos' },
  { href: '#sobre', label: 'Sobre' }, { href: '#curriculo', label: 'Currículo' },
];

interface HeaderProps { authorName: string; isDark: boolean; onToggleTheme: () => void; }

export function Header({ authorName, isDark, onToggleTheme }: HeaderProps) {
  const [open, setOpen] = useState(false);
  useEffect(() => { const close = () => setOpen(false); window.addEventListener('resize', close); return () => window.removeEventListener('resize', close); }, []);
  return <header className="site-header"><div className="container header-inner">
    <a className="brand" href="#inicio"><span className="brand-mark">KD</span>{authorName}</a>
    <nav aria-label="Navegação principal">
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? 'Fechar' : 'Menu'}</button>
      <ul id="primary-navigation" className={`nav-list ${open ? 'is-open' : ''}`}>{navItems.map((item) => <li key={item.href}><a className="nav-link" href={item.href} onClick={() => setOpen(false)}>{item.label}</a></li>)}<li><button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label="Alternar tema">{isDark ? '☼' : '◐'}</button></li><li><a className="nav-contact" href="#contato" onClick={() => setOpen(false)}>Contato <span aria-hidden="true">↗</span></a></li></ul>
    </nav>
  </div></header>;
}
