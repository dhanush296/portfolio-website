import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const links = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'],
  ['Projects', 'projects'], ['Research', 'research'], ['Experience', 'experience'],
  ['Achievements', 'certifications'], ['Contact', 'contact']
];

export default function Navbar({ activeSection }) {
  const [open, setOpen] = useState(false);
  const menuToggle = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        menuToggle.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <header className="nav-wrap">
      <nav className="nav-bar" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Dhanush Kaparthi home">
          <span className="brand-mark">D</span><span>DHANUSH<span className="brand-dot"></span></span>
        </a>
        <div className="nav-links">
          {links.map(([label, id]) => <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <a className="icon-link" href="https://github.com/dhanush296" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub size={17} /></a>
          <a className="icon-link" href="https://www.linkedin.com/in/dhanush-kaparthi-b7029b376/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin size={17} /></a>
          <a className="nav-contact" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        </div>
        <button ref={menuToggle} className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X /> : <Menu />}</button>
      </nav>
      <div className="mobile-menu" id="mobile-navigation" hidden={!open}>{links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>)}<div className="mobile-social"><a href="https://github.com/dhanush296" target="_blank" rel="noopener noreferrer"><FaGithub size={18}/> GitHub</a><a href="https://www.linkedin.com/in/dhanush-kaparthi-b7029b376/" target="_blank" rel="noopener noreferrer"><FaLinkedin size={18}/> LinkedIn</a></div></div>
    </header>
  );
}