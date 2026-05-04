import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Domů', to: '/' },
  { label: 'Workshopy', to: '/workshopy' },
  { label: 'Kalendář akcí', to: '/kalendar-akci' },
  { label: 'Proběhlé akce', to: '/probehle-akce' },
  { label: 'O klubu', to: '/o-klubu' },
  { label: 'Kontakt', to: '/kontakt' },
];

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">Hřebíček Community Club</div>
        <nav className="main-nav" aria-label="Hlavní navigace">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
