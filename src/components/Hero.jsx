import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Mail, Code2, BrainCircuit, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
  const visualRef = useRef(null);
  const pointerFrame = useRef(0);
  const reduceMotion = useReducedMotion();
  const firstName = [...'KAPARTHI ADHI'];
  const lastName = [...'VENKATA DHANUSH'];

  function handlePointerMove(event) {
    if (event.pointerType !== 'mouse' || reduceMotion) return;
    const visual = visualRef.current;
    if (!visual) return;
    const bounds = visual.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
    window.cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = window.requestAnimationFrame(() => {
      visual.style.setProperty('--parallax-x', `${x.toFixed(2)}px`);
      visual.style.setProperty('--parallax-y', `${y.toFixed(2)}px`);
    });
  }

  function resetPointer() {
    window.cancelAnimationFrame(pointerFrame.current);
    visualRef.current?.style.setProperty('--parallax-x', '0px');
    visualRef.current?.style.setProperty('--parallax-y', '0px');
  }

  return (
    <section id="home" className="hero-section section-wrap" data-reveal>
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <span className="status-dot" /> COMPUTER SCIENCE ENGINEER <span className="eyebrow-line" />
          </motion.div>
          <motion.h1 aria-label="Kaparthi Adhi Venkata Dhanush">
            {[firstName, lastName].map((line, lineIndex) => (
              <span className={`hero-name-line ${lineIndex ? 'hero-name-last' : 'hero-name-first'}`} key={lineIndex} aria-hidden="true">
                {line.map((letter, letterIndex) => (
                  <motion.span
                    className="hero-letter"
                    key={`${lineIndex}-${letterIndex}`}
                    initial={reduceMotion ? false : { opacity: 0, y: '110%', rotateX: -45 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.68, delay: 0.24 + lineIndex * 0.28 + letterIndex * 0.035, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {letter === ' ' ? '\u00a0' : letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>
          <motion.h2 className="hero-role" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.55 }}>
            Building intelligent software and exploring ideas through technology.
          </motion.h2>
          <motion.div className="hero-role-tags" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>
            <span>Software Developer</span><i /><span>AI/ML Enthusiast</span><i /><span>Computer Science Student</span>
          </motion.div>
          <motion.div className="hero-cta" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15 }}>
            <motion.a className="button button-primary" href="#projects" whileHover={reduceMotion ? undefined : { y: -4 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>Explore my work <ArrowUpRight size={17}/></motion.a>
            <motion.a className="button button-secondary" href="#contact" whileHover={reduceMotion ? undefined : { y: -4 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>Get in touch <Mail size={16}/></motion.a>
          </motion.div>
          <motion.div className="hero-socials" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            <a href="https://github.com/dhanush296" target="_blank" rel="noopener noreferrer"><FaGithub size={17}/> GitHub</a>
            <a href="https://www.linkedin.com/in/dhanush-kaparthi-b7029b376/" target="_blank" rel="noopener noreferrer"><FaLinkedin size={17}/> LinkedIn</a>
          </motion.div>
        </div>
        <div ref={visualRef} className="hero-visual" aria-hidden="true" onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
          <span className="hero-visual-index">PORTFOLIO / 001</span>
          <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
          <motion.div
            className="hero-terminal-entrance"
            initial={reduceMotion ? false : { opacity: 0, y: 22, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="terminal-card">
              <div className="terminal-top">
                <div className="terminal-dots"><i/><i/><i/></div>
                <span>dhanush / profile</span>
                <span className="terminal-lock">●</span>
              </div>
              <div className="terminal-body">
                <div className="terminal-line"><span className="line-no">01</span><span className="syntax-purple">const</span> <span className="syntax-blue">developer</span> = {'{'}</div>
                <div className="terminal-line indent"><span className="line-no">02</span><span className="syntax-cyan">name</span>: <span className="syntax-green">&apos;Dhanush&apos;</span>,</div>
                <div className="terminal-line indent"><span className="line-no">03</span><span className="syntax-cyan">focus</span>: [</div>
                <div className="terminal-line indent2"><span className="line-no">04</span><span className="syntax-green">&apos;Software Engineering&apos;</span>,</div>
                <div className="terminal-line indent2"><span className="line-no">05</span><span className="syntax-green">&apos;Applied AI &amp; ML&apos;</span>,</div>
                <div className="terminal-line indent2"><span className="line-no">06</span><span className="syntax-green">&apos;Computer Science&apos;</span></div>
                <div className="terminal-line indent"><span className="line-no">07</span>],</div>
                <div className="terminal-line indent"><span className="line-no">08</span><span className="syntax-cyan">mindset</span>: <span className="syntax-green">&apos;Learn. Build. Iterate.&apos;</span></div>
                <div className="terminal-line"><span className="line-no">09</span>{'}'};</div>
                <div className="terminal-cursor"><span/> <span className="cursor-text">Ideas into working systems</span></div>
              </div>
            </div>
          </motion.div>
          <div className="floating-chip chip-ai"><BrainCircuit size={16}/> AI / ML</div>
          <div className="floating-chip chip-code"><Code2 size={16}/> Software Development</div>
          <div className="visual-caption"><Terminal size={14}/> <span>Curious by nature. Builder by practice.</span></div>
          <div className="hero-particle particle-a" /><div className="hero-particle particle-b" /><div className="hero-particle particle-c" />
        </div>
      </div>
      <div className="hero-bottom">
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        <div className="hero-discipline"><span>SOFTWARE</span><i /><span>APPLIED AI</span><i /><span>RESEARCH</span></div>
        <span className="hero-coordinate">NAGERCOIL, INDIA</span>
      </div>
    </section>
  );
}
