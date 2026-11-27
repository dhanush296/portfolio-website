
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Layers3, BrainCircuit, Wrench, Network, ShieldCheck, Cpu, Languages } from 'lucide-react';
import {
  SiPython, SiC, SiJavascript, SiHaskell, SiHtml5, SiCss,
  SiReact, SiFlask, SiGit, SiGithub, SiDocker
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { VscCode } from 'react-icons/vsc';

const groups = [
  {
    icon: Code2,
    title: 'Programming Languages',
    desc: 'Languages used across coursework and projects.',
    skills: [
      ['Python', SiPython], ['Java', FaJava], ['C', SiC],
      ['JavaScript', SiJavascript], ['Haskell', SiHaskell],
      ['Compiler Design', Languages]
    ]
  },
  {
    icon: Layers3,
    title: 'Web & Application Development',
    desc: 'Building responsive interfaces and web applications.',
    skills: [
      ['HTML', SiHtml5], ['CSS', SiCss], ['React', SiReact], ['Flask', SiFlask],
      ['Software Engineering', Code2]
    ]
  },
  {
    icon: BrainCircuit,
    title: 'Computer Science & AI',
    desc: 'Core foundations, software engineering and intelligent systems.',
    skills: [
      ['Machine Learning', BrainCircuit], ['Deep Learning', BrainCircuit],
      ['Data Structures & Algorithms', Code2], ['Computer Networks', Layers3],
      ['Database Management Systems', Layers3], ['Distributed Systems', Network],
      ['Foundations of Cyber Security', ShieldCheck], ['Internet of Things', Cpu]
    ]
  },
  {
    icon: Wrench,
    title: 'Tools & Platforms',
    desc: 'Tools used to develop, test and manage projects.',
    skills: [['Git', SiGit], ['GitHub', SiGithub], ['Docker', SiDocker], ['VS Code', VscCode]]
  }
];

export default function Skills() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="skills" className="section-wrap content-section" data-reveal>
      <motion.div
        className="section-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65 }}
      >
        <p className="section-label">02 / TOOLKIT</p>
        <h2>Tools of the <span>trade.</span></h2>
        <p className="section-subtitle">
          A growing toolkit built through coursework, experimentation and hands-on projects.
        </p>
      </motion.div>

      <div className="skills-grid">
        {groups.map(({ icon: Icon, title, desc, skills }, groupIndex) => (
          <motion.article
            className="skill-card"
            key={title}
            data-reveal
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: groupIndex * 0.06 }}
            whileHover={reduceMotion ? undefined : { y: -6, rotateX: 1.5, scale: 1.01 }}
            style={{ transformPerspective: 900 }}
          >
            <div className="skill-card-top">
              <span className="skill-icon">
                <Icon size={20} />
              </span>
              <span className="skill-count">
                {String(skills.length).padStart(2, '0')}
              </span>
            </div>

            <h3>{title}</h3>
            <p>{desc}</p>

            <div className="skill-icon-grid">
              {skills.map(([skill, SkillIcon], skillIndex) => (
                <motion.div
                  className="technology-item"
                  key={skill}
                  initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.35, delay: groupIndex * 0.04 + skillIndex * 0.055 }}
                  whileHover={reduceMotion ? undefined : { y: -3, scale: 1.04 }}
                  data-brand={skill.toLowerCase().replace(/[^a-z]/g, '')}
                >
                  <SkillIcon aria-hidden="true" />
                  <span>{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
