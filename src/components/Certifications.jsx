
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Cpu,
  ShieldCheck,
  Trophy,
  FileBadge
} from 'lucide-react';

const achievements = [
  {
    title: 'Bharatiya Antariksh Hackathon 2026',
    org: 'ISRO · Hack2skill',
    type: 'Hackathon',
    note: 'Successful idea submission',
    file: '/Achievements/Bharatiya-Antariksh-Hackathon-2026.pdf',
    icon: Trophy,
    featured: true
  },
  {
    title: 'Prodex Hackathon',
    org: 'Scaler School of Technology · Navera',
    type: 'Hackathon',
    note: 'Hackathon semifinalist',
    file: '/Achievements/Prodex-Hackathon-Semifinalist.jpeg',
    icon: Trophy,
    featured: true
  },
  {
    title: 'National AI/ML Hackathon',
    org: 'IIT Hyderabad · YUVAAN',
    type: 'Hackathon',
    note: 'Participant · Team adhivenkatdhanush',
    file: '/Achievements/National-AI-ML-Hackathon-IIT-Hyderabad.pdf',
    icon: Cpu,
    featured: true
  },
  {
    title: 'Frontend Developer Internship',
    org: 'Alfido Tech',
    type: 'Internship',
    note: 'One-month internship · Oct–Nov 2025',
    file: '/Achievements/Alfido-Tech-Frontend-Internship.pdf',
    icon: BriefcaseBusiness,
    featured: true
  },
  {
    title: 'Google Cloud Cybersecurity',
    org: 'Google Cloud',
    type: 'Certification',
    note: 'Cybersecurity learning credential',
    file: '/Achievements/Google-Cloud-Cybersecurity.jpeg',
    icon: ShieldCheck,
    featured: true
  },
  {
    title: 'Introduction to Internet of Things',
    org: 'NPTEL',
    type: 'Certification',
    note: '12-week course · Jul–Oct 2026 · Score: 81% · 4 credits recommended',
    details: 'Assignment: 24.56/25 | Exam: 55.5/75',
    file: '/Achievements/IOT_NPTEL.pdf',
    icon: Cpu,
    featured: true
  },
  {
    title: 'AI Safety Conclave 2025',
    org: 'Amrita Vishwa Vidyapeetham · Amritapuri',
    type: 'Conference',
    note: 'India AI Impact Summit 2026 pre-summit event',
    file: '/Achievements/AI-Safety-Conclave-2025.pdf',
    icon: Award,
    featured: true
  },
  {
    title: 'Research Opportunities in Computer Science',
    org: 'ACM India Council · Amrita Amritapuri',
    type: 'Research',
    note: 'Workshop participant · 19 October 2024',
    file: '/Achievements/ACM-Research-Opportunities-Workshop.pdf',
    icon: BookOpen,
    featured: true
  },
  {
    title: 'Hack Devengers 2.0',
    org: 'Devengers',
    type: 'Hackathon',
    note: 'Hackathon participant',
    file: '/Achievements/Hack-Devengers-2.pdf',
    icon: Trophy,
    featured: false
  },
  {
    title: 'H7TEX 2026',
    org: 'H7TEX',
    type: 'Hackathon',
    note: 'Hackathon participant',
    file: '/Achievements/H7TEX-2026-Hackathon.jpeg',
    icon: Trophy,
    featured: false
  },
  {
    title: 'India AI Impact Festival 2026',
    org: 'India AI Impact Festival',
    type: 'Conference',
    note: 'Participant',
    file: '/Achievements/India-AI-Impact-Festival-2026.jpeg',
    icon: Award,
    featured: false
  }
];

const filters = [
  'All',
  'Hackathon',
  'Internship',
  'Certification',
  'Research',
  'Conference'
];

export default function Certifications() {
  const [filter, setFilter] = useState('All');
  const reduceMotion = useReducedMotion();

  const visible = achievements.filter(
    item => filter === 'All' || item.type === filter
  );

  return (
    <section id="certifications" className="section-wrap content-section" data-reveal>

      <motion.div
        className="section-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65 }}
      >
        <p className="section-label">06 / MILESTONES</p>
        <h2>Achievements & <span>credentials.</span></h2>
        <p className="section-subtitle">
          Selected certifications, internships, hackathons and academic
          engagements. Open any item to view its supporting document.
        </p>
      </motion.div>

      <div className="achievement-toolbar">
        <div className="achievement-filters" role="group" aria-label="Filter achievements">
          {filters.map(item => (
            <motion.button
              key={item}
              className={filter === item ? 'selected' : ''}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              layout
            >
              {item}
            </motion.button>
          ))}
        </div>

        <span className="achievement-total" aria-live="polite" aria-atomic="true">
          {visible.length} ITEMS
        </span>
      </div>

      <motion.div className="achievement-grid" layout>
        <AnimatePresence mode="popLayout" initial={false}>
        {visible.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.a
              className={`achievement-card ${item.featured ? 'achievement-featured' : ''}`}
              data-reveal
              href={item.file}
              target="_blank"
              rel="noopener noreferrer"
              key={item.title}
              layout
              initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.045, 0.36), layout: { duration: 0.25 } }}
              whileHover={reduceMotion ? undefined : { y: -5, scale: 1.01 }}
            >
              <span className="achievement-preview" aria-hidden="true">
                {item.file.endsWith('.jpeg')
                  ? <img src={item.file} alt="" loading="lazy" decoding="async" />
                  : <><FileBadge size={18}/><span>DOCUMENT</span></>}
              </span>
              <div className="achievement-card-top">
                <span className="achievement-icon">
                  <Icon size={19} />
                </span>
                <span className="achievement-type">
                  {item.type}
                </span>
              </div>

              <p className="achievement-org">{item.org}</p>

              <h3>{item.title}</h3>

              <p className="achievement-note">{item.note}</p>

              {item.details && (
                <p className="achievement-note">{item.details}</p>
              )}

              <span className="achievement-open">
                View credential <ArrowUpRight size={15} />
              </span>
            </motion.a>
          );
        })}
        </AnimatePresence>
      </motion.div>

      <p className="achievement-footnote">
        <FileBadge size={15} />
        A focused selection of credentials and experiences relevant to
        professional opportunities.
      </p>

    </section>
  );
}
