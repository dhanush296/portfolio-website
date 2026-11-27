import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BriefcaseBusiness, FileBadge } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const roles = [
  { role: 'Frontend Developer Intern', company: 'Alfido Tech', period: 'Oct – Nov 2025', detail: 'One-month internship focused on frontend web development with HTML, CSS and JavaScript.', file: '/Achievements/Alfido-Tech-Frontend-Internship.pdf', skills: ['HTML', 'CSS', 'JavaScript'] },
];

export default function Experience() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo('.experience-track-fill', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.experience-list',
          start: 'top 78%',
          end: 'bottom 52%',
          scrub: 0.6,
        },
      });
    }, sectionRef);
    return () => context.revert();
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} id="experience" className="section-wrap content-section experience-section" data-reveal>
      <motion.div
        className="section-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65 }}
      >
        <p className="section-label">05 / EXPERIENCE</p>
        <h2>Learning by <span>doing.</span></h2>
        <p className="section-subtitle">Early professional experiences that helped me connect academic foundations with practical development.</p>
      </motion.div>
      <div className="experience-list">
        <div className="experience-track" aria-hidden="true"><span className="experience-track-fill" /></div>
        {roles.map((item, index) => (
          <motion.article
            className="experience-card"
            key={item.company}
            initial={reduceMotion ? false : { opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.14 }}
          >
            <motion.div className="experience-marker" initial={reduceMotion ? false : { scale: 0.7 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 220, delay: index * 0.14 + 0.15 }}>
              <BriefcaseBusiness size={20}/>
            </motion.div>
            <div className="experience-main">
              <div className="experience-heading">
                <div>
                  <motion.p className="project-type" initial={reduceMotion ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.14 + 0.1 }}>INTERNSHIP · {item.period}</motion.p>
                  <motion.h3 initial={reduceMotion ? false : { opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.14 + 0.17 }}>{item.role}</motion.h3>
                  <motion.p className="experience-company" initial={reduceMotion ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.14 + 0.24 }}>{item.company}</motion.p>
                </div>
                <a className="document-link" href={item.file} target="_blank" rel="noopener noreferrer"><FileBadge size={16}/> Certificate <ArrowUpRight size={14}/></a>
              </div>
              <p className="body-copy">{item.detail}</p>
              <div className="project-tags">{item.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
            </div>
            <span className="experience-number">0{index + 1}</span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
