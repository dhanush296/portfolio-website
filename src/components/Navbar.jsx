import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Navbar = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Research', id: 'research' },
    { name: 'Certs', id: 'certifications' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full px-4 pt-6 pointer-events-none">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`pointer-events-auto flex items-center justify-between transition-all duration-500 ease-in-out ${
          scrolled 
          ? 'w-full md:w-[85%] max-w-5xl bg-surface/80 backdrop-blur-xl border border-white/10 rounded-full py-3 px-6 md:px-8 shadow-[0_10px_40px_rgba(0,0,0,0.5)]' 
          : 'w-full max-w-7xl bg-transparent border border-transparent rounded-full py-4 px-2 md:px-4'
        }`}
      >
        {/* Logo / Name */}
        <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home'); }} className="group flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all duration-300">
            <span className="text-white font-bold text-sm tracking-widest">K</span>
          </div>
          <span className={`font-bold tracking-tight text-slate-100 group-hover:text-white transition-all duration-300 ${scrolled ? 'text-sm' : 'text-base'}`}>
            <span className="hidden lg:inline">KAPARTHI ADHI VENKATA DHANUSH</span>
            <span className="hidden sm:inline lg:hidden">DHANUSH KAPARTHI</span>
            <span className="sm:hidden">DHANUSH</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-1 bg-white/5 backdrop-blur-md px-2 py-1 rounded-full border border-white/5">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.id)}
              className={`relative px-5 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
                activeSection === link.id 
                ? 'text-white' 
                : 'text-slate-400 hover:text-white'
              }`}
            >
              {activeSection === link.id && (
                <motion.div 
                  layoutId="activeNavIndicator"
                  className="absolute inset-0 bg-white/10 rounded-full border border-white/10"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.name}</span>
            </button>
          ))}
        </div>
        
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a href="https://github.com/dhanush296" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-primary/20 hover:border-primary/50 transition-all duration-300">
            <FaGithub size={18} />
          </a>
          <a href="https://www.linkedin.com/in/dhanush-kaparthi-b7029b376/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-secondary/20 hover:border-secondary/50 transition-all duration-300">
            <FaLinkedin size={18} />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-slate-200 focus:outline-none p-2 rounded-full bg-white/5 border border-white/10" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[80px] left-4 right-4 bg-surface2/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-2 md:hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-40 pointer-events-auto"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.id)}
                  className={`text-left text-sm font-bold uppercase tracking-wider px-4 py-4 rounded-xl transition-all ${
                    activeSection === link.id 
                    ? 'bg-primary/20 text-primary border border-primary/20' 
                    : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              
              <div className="flex items-center gap-4 px-4 py-4 mt-2 border-t border-white/10">
                <a href="https://github.com/dhanush296" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-colors">
                  <FaGithub size={20} />
                </a>
                <a href="https://www.linkedin.com/in/dhanush-kaparthi-b7029b376/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-colors">
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
