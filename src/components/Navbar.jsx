import { useState, useEffect } from 'react';

const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
      <a className="nav-brand" href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <img src="/spider-logo.svg" alt="" width="36" height="36" />
        SOMESH.DEV
      </a>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={(e) => { e.preventDefault(); scrollTo(l.toLowerCase()); }}>
            {l}
          </a>
        ))}
      </div>

      <button
        className="nav-cta"
        onClick={() => scrollTo('contact')}
        aria-label="Go to contact section"
      >
        Hire Me &rarr;
      </button>

      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
