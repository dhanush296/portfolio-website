import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, MapPin, Lightbulb, Target } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const facts = [
  { icon: GraduationCap, label: 'EDUCATION', title: 'B.Tech · Computer Science', detail: 'Amrita Vishwa Vidyapeetham' },
  { icon: MapPin, label: 'CAMPUS', title: 'Nagercoil, India', detail: 'School of Computing' },
  { icon: Lightbulb, label: 'INTERESTS', title: 'Software · AI · Research', detail: 'Building and learning continuously' },
  { icon: Target, label: 'APPROACH', title: 'Practical problem solving', detail: 'From concept to implementation' },
];

export default function About() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo('.about-timeline-fill', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-facts',
          start: 'top 78%',
          end: 'bottom 60%',
          scrub: 0.6,
        },
      });
    }, sectionRef);
    return () => context.revert();
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} id="about" className="section-wrap content-section about-section" data-reveal>
      <motion.div
        className="section-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">01 / ABOUT</p>
        <h2>A little about <span>me.</span></h2>
      </motion.div>
      <div className="about-grid">
        <motion.div
          className="about-intro"
          initial={reduceMotion ? false : { opacity: 0, x: -26 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          <p className="about-lead">I enjoy turning complex ideas into <span>useful, reliable software.</span></p>
          <p className="body-copy">I’m pursuing Computer Science at Amrita Vishwa Vidyapeetham, Nagercoil Campus. My interests span software engineering, AI/ML, cybersecurity, computer networks and intelligent systems.</p>
          <p className="body-copy">I learn by building practical applications and exploring research problems: experimenting with technologies and developing projects end-to-end to address real challenges.</p>
          <div className="education-note">
            <span className="education-pulse" />
            <div><small>EDUCATION</small><strong>Computer Science and Engineering</strong><span>Amrita Vishwa Vidyapeetham · Nagercoil</span></div>
          </div>
        </motion.div>
        <div className="about-facts">
          <div className="about-timeline" aria-hidden="true"><span className="about-timeline-fill" /></div>
          {facts.map(({ icon: Icon, label, title, detail }, index) => (
            <motion.div
              className="fact-card"
              key={label}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <span className="fact-icon"><Icon size={19}/></span>
              <div><small>{label}</small><strong>{title}</strong><p>{detail}</p></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
