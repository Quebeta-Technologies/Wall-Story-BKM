import { useEffect, useState } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: "#philosophy", label: "Studio" },
    { href: "#services", label: "Services" },
    { href: "#portfolio", label: "Work" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="nav-mark">
        <span className="the">The</span> Wall <em>Story</em>
      </div>
      <ul className="nav-links">
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href}>
              <span className="orig">{l.label}</span>
              <span className="copy">{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
