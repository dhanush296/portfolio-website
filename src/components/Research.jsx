import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Network } from 'lucide-react';

const papers = [
  {
    number: '01',
    title: 'Hybrid Swin Vision Transformer with Multi-Scale Feature Fusion and Adaptive Attention for Robust Road Damage Detection',
    authors: ['Dr. Siva Raja P M', 'Kaparthi Adhi Venkata Dhanush', 'Koneti Swaraj Varma'],
    affiliation: ['School of Computing', 'Amrita Vishwa Vidyapeetham, Nagercoil Campus, India'],
    icon: Network,
    tone: 'road',
  },
  {
    number: '02',
    title: 'Convolutional Neural Networks for Early-Stage Alzheimer’s Disease Detection',
    authors: ['Dr. Sasikala T S', 'Kaparthi Adhi Venkata Dhanush', 'Gopagani Rithvikesh', 'Koneti Swaraj Varma'],
    affiliation: ['Department of Computer Science', 'Amrita Vishwa Vidyapeetham, Nagercoil Campus'],
    icon: BrainCircuit,
    tone: 'medical',
  },
  {
    number: '03',
    title: "Explainability and Stability Evaluation of Deep Learning Models for Early Alzheimer's Detection",
    authors: ['Kaparthi Adhi Venkata Dhanush', 'Dr. Siva Raja P M'],
    authorAffiliations: [
      {
        author: 'Kaparthi Adhi Venkata Dhanush',
        affiliation: 'School of Computing, Amrita Vishwa Vidyapeetham, Nagercoil Campus',
        email: 'adhivenkatdhanush@gmail.com',
      },
      {
        author: 'Dr. Siva Raja P M',
        affiliation: 'School of Computing, Amrita Vishwa Vidyapeetham, Nagercoil Campus',
        email: 'pm sivaraja@nc.amrita.edu',
      },
    ],
    icon: BrainCircuit,
    tone: 'stability',
    wide: true,
    description: 'Ongoing MRI image-classification research using ResNet18, Grad-CAM explanations, model evaluation and stability analysis.',
    technologies: ['MRI Classification', 'ResNet18', 'Grad-CAM', 'Stability Evaluation'],
  },
];

export default function Research() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="research" className="section-wrap content-section research-section" data-reveal>
      <motion.div
        className="section-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">04 / RESEARCH & EXPLORATION</p>
        <h2>Questions worth <span>exploring.</span></h2>
        <p className="section-subtitle">Three ongoing research papers at Amrita Vishwa Vidyapeetham.</p>
      </motion.div>
      <div className="research-papers">
        {papers.map(({ number, title, authors, affiliation, authorAffiliations, icon: Icon, tone, wide, description, technologies }, index) => (
          <motion.article
            className={`research-paper research-paper-${tone} ${wide ? 'research-paper-wide' : ''}`}
            key={title}
            initial={reduceMotion ? false : { opacity: 0, y: 26, rotateX: -2 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: index * 0.16 }}
          >
            <div className="research-paper-top">
              <span className="research-paper-number">RESEARCH / {number}</span>
              <motion.span
                className="research-paper-icon"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.8, rotate: -8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.16 + 0.18 }}
              >
                <Icon size={25} strokeWidth={1.5} />
              </motion.span>
            </div>
            <h3>{title}</h3>
            <div className="research-paper-status"><span aria-hidden="true" /> Ongoing Research</div>
            {description && <p className="research-paper-description">{description}</p>}
            {technologies && (
              <div className="research-paper-tags">
                {technologies.map(technology => <span key={technology}>{technology}</span>)}
              </div>
            )}
            <div className="research-paper-meta">
              <div>
                <span className="research-meta-label">AUTHORS</span>
                <p>{authors.join(' · ')}</p>
              </div>
              <div>
                <span className="research-meta-label">{authorAffiliations ? 'AUTHOR AFFILIATIONS & EMAILS' : 'AFFILIATION'}</span>
                <p>
                  {authorAffiliations
                    ? authorAffiliations.map((entry, entryIndex) => (
                      <span className="research-author-affiliation" key={entry.author}>
                        <strong>{entry.author}</strong><br />
                        {entry.affiliation}<br />
                        Email: {entry.email}
                        {entryIndex < authorAffiliations.length - 1 ? <br /> : null}
                      </span>
                    ))
                    : affiliation.map((line, lineIndex) => (
                      <span key={line}>{line}{lineIndex < affiliation.length - 1 ? <br /> : null}</span>
                    ))}
                </p>
              </div>
            </div>
            {wide && <p className="research-note">Ongoing research prototype for academic exploration — not a clinical diagnostic system.</p>}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
