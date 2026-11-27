import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Blocks, Sprout, BookOpen, MonitorCog, Network, Clapperboard } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Crop Monitoring System',
    type: 'AI-Powered Agriculture',
    description: 'An intelligent crop monitoring platform that combines image analysis, soil assessment and weather information to evaluate crop health and identify potential agricultural risks.',
    stack: ['Python', 'Flask', 'Machine Learning', 'HTML', 'CSS', 'JavaScript'],
    image: '/Output/Crop.jpeg',
    repo: 'https://github.com/dhanush296/crop-monitoring-system',
    icon: Sprout,
  },
  {
    title: 'NetJourney',
    type: 'Computer Networks Visualization',
    description: 'An interactive visual simulator demonstrating how a web request travels from a browser to a server, exploring networking stages and the request-response lifecycle.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Computer Networks'],
    image: '/Output/NetJourney.jpeg',
    repo: 'https://github.com/dhanush296/NetJourney',
    icon: Network,
  },
  {
    title: 'AlgoScope',
    type: 'Algorithm Visualization',
    description: 'An interactive platform for exploring Design and Analysis of Algorithms through visual demonstrations of sorting, graph algorithms and dynamic programming.',
    stack: ['JavaScript', 'React', 'Algorithms'],
    image: '/Output/DAA_AlgoScope.jpeg',
    repo: 'https://github.com/dhanush296/DAA-Algorithm-Visualizer',
    icon: MonitorCog,
  },
  {
    title: 'Functional Blockchain Simulator',
    type: 'Blockchain Development',
    description: 'A blockchain simulation built using functional programming concepts, featuring cryptographic hashing, proof-of-work mining, block validation and an interactive interface.',
    stack: ['Haskell', 'React', 'Blockchain', 'Cryptography'],
    image: '/Output/Haskell_FBS.jpeg',
    repo: 'https://github.com/dhanush296/functional-blockchain-simulator-haskell',
    icon: Blocks,
  },
  {
    title: 'Ramayana Leadership Framework',
    type: 'Interactive Knowledge Platform',
    description: 'An interactive framework exploring leadership principles, decision-making approaches and character traits through the analysis of more than 20 characters from the Ramayana.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: '/image.png',
    repo: 'https://github.com/dhanush296/Ramayana-Leadership-Framework',
    icon: BookOpen,
  },
  {
    title: 'Movie Recommendation System',
    type: 'Movie Discovery · Frontend',
    description: 'A movie discovery interface with genre-based browsing, movie recommendations, ratings and a dedicated sign-in experience.',
    stack: ['HTML', 'CSS', 'JavaScript', 'TMDb API'],
    image: '/Output/FrontEnd_Movie Recomend.jpeg',
    repo: 'https://github.com/dhanush296/Pick-and-Flick',
    icon: Clapperboard,
  },
];

function ProjectCard({ project, index, active, onActiveChange }) {
  const [expanded, setExpanded] = useState(false);
  const isOpen = active || expanded;
  const detailsId = `project-details-${index + 1}`;

  return (
    <article
      className={`project-card ${isOpen ? 'is-open' : ''}`}
      data-reveal
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') onActiveChange(index);
      }}
      onPointerLeave={event => {
        if (event.pointerType === 'mouse' && !event.currentTarget.matches(':focus-within')) onActiveChange(null);
      }}
      onFocusCapture={() => onActiveChange(index)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) onActiveChange(null);
      }}
    >
      <button
        className="project-summary"
        type="button"
        aria-expanded={isOpen}
        aria-controls={detailsId}
        onClick={() => {
          if (expanded) {
            setExpanded(false);
            onActiveChange(null);
          } else {
            setExpanded(true);
          }
        }}
      >
        <span className="project-index">0{index + 1}</span>
        <span className="project-summary-title">{project.title}</span>
        <span className="project-summary-action">
          {expanded ? 'Hide details' : 'Know more'} <ArrowUpRight size={15} />
        </span>
      </button>
      <div className="project-details" id={detailsId} aria-hidden={!isOpen} inert={!isOpen}>
        <div className="project-media">
          {project.image && <img src={project.image} alt={`${project.title} preview`} loading="lazy" decoding="async" />}
          <span className="project-image-caption">{project.type}</span>
        </div>
        <div className="project-info">
          <p className="project-type">{project.type}</p>
          <p className="project-description">{project.description}</p>
          <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
          {project.repo && (
            <a className="project-link" href={project.repo} target="_blank" rel="noopener noreferrer">
              <FaGithub size={16}/> View source code <ArrowUpRight size={15}/>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const gridRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.matchMedia('(max-width: 760px)').matches;
    if (reduceMotion || mobile || !gridRef.current) return undefined;

    const cards = [...gridRef.current.querySelectorAll('.project-card')];
    const context = gsap.context(() => {
      gsap.set(cards, { transformPerspective: 1400, transformOrigin: 'center 70%' });
      cards.forEach((card, index) => {
        gsap.fromTo(card,
          { opacity: 0.15, z: -420, y: 90, rotateX: 12, rotateY: index % 2 ? 5 : -5, scale: 0.92 },
          {
            opacity: 1, z: 0, y: 0, rotateX: 0, rotateY: 0, scale: 1,
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              end: 'top 48%',
              scrub: 0.8,
            },
          }
        );
      });
    }, gridRef);

    return () => context.revert();
  }, []);

  useEffect(() => {
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 550);
    return () => window.clearTimeout(refreshTimer);
  }, [activeProject]);

  return (
    <section id="projects" className="section-wrap content-section" data-reveal>
      <div className="section-heading">
        <p className="section-label">03 / SELECTED WORK</p>
        <h2>Things I've <span>built.</span></h2>
        <p className="section-subtitle">Hover, focus or tap a project title to see its preview, summary and source link.</p>
      </div>
      <div className="projects-grid" ref={gridRef}>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            active={activeProject === index}
            onActiveChange={setActiveProject}
          />
        ))}
      </div>
      <div className="projects-footer" data-reveal>
        <p>Want to explore more experiments and prototypes?</p>
        <a className="text-link" href="https://github.com/dhanush296" target="_blank" rel="noopener noreferrer">Explore all repositories <ArrowUpRight size={16}/></a>
      </div>
    </section>
  );
}
