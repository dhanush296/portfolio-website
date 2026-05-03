import React from 'react';
import { motion } from 'framer-motion';
import { Folder } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "AlgoScope",
      description: "Interactive visualization platform for Design and Analysis of Algorithms. Demonstrates sortings, graph theories, DP with dynamic animations.",
      techStack: ["JavaScript", "React", "D3.js"],
      github: "https://github.com/dhanush296/DAA-Algorithm-Visualizer",
      image: "/Output/DAA_AlgoScope.jpeg",
      featured: true
    },
    {
      title: "Functional Blockchain Simulator",
      description: "Simulates block creation, hashing, proof-of-work, and blockchain validation using purely functional programming paradigms.",
      techStack: ["Haskell", "REST API", "React"],
      github: "https://github.com/dhanush296/functional-blockchain-simulator-haskell",
      image: "/Output/Haskell_FBS.jpeg",
      featured: true
    },
    {
      title: "Ramayana Leadership Framework",
      description: "An interactive portal analyzing 20+ Ramayana characters and extracting leadership insights using custom ethical frameworks.",
      techStack: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/dhanush296/Battle-of-Traditions.git",
      image: "/image.png",
      featured: true
    },
    {
      title: "Arduino Weather Station",
      description: "A hyperlocal environmental monitoring system built with Arduino hardware for measuring temperature, humidity, and atmospheric data.",
      techStack: ["C", "Arduino", "Hardware"],
      github: "https://github.com/dhanush296/Arduino-Based-Digital-Weather-Station-for-Hyperlocal-Environmental-Monitoring.git",
      image: "/Output/Arduino Weather Station.jpeg",
      featured: true
    },
    {
      title: "Movie Recommendation App",
      description: "A web application that curates and recommends movies leveraging external APIs, and features an engaging user interface.",
      techStack: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/dhanush296/Movie-Recommendation-App..git",
      image: "/Output/FrontEnd_Movie Recomend.jpeg",
      featured: false
    },
    {
      title: "Travel Planner",
      description: "Console-based travel planning system built in Java to manage itineraries, budget tracking, and destination routing efficiently.",
      techStack: ["Java", "OOP", "Scanner"],
      github: "https://github.com/dhanush296/Travel-Planner.git",
      image: "/Output/Java_Travel Recomend.jpeg",
      featured: false
    },
    {
      title: "Logic-Based Movie Recommender",
      description: "Logic-based recommendation system that suggests films to users based on weighted preference parameters and category matching.",
      techStack: ["Python", "Pandas", "Logic Models"],
      github: "https://github.com/dhanush296",
      image: "/Output/Py_Movie Recomend.jpeg",
      featured: false
    },
    {
      title: "OS Replacement Algorithms",
      description: "C implementation of memory management architectures, particularly focusing on OS page replacement algorithms like FIFO, LRU, and Optimal.",
      techStack: ["C", "GCC", "OS Concepts"],
      github: "https://github.com/dhanush296",
      image: "/Output/OS_ Replace Algo.jpeg",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 flex flex-col items-start"
        >
          <span className="text-primary font-mono mb-4 text-sm tracking-widest uppercase">Selected Works</span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Projects.</span>
          </h2>
        </motion.div>

        {/* Featured Projects Stack */}
        <div className="space-y-32 mb-32">
          {projects.filter(p => p.featured).map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center group`}
            >
              {/* Project Image Showcase */}
              <div className="w-full lg:w-3/5 aspect-video relative rounded-3xl overflow-hidden glass-card neon-border group cursor-pointer">
                <div className="absolute inset-0 bg-surface/20 z-10 transition-all duration-500 group-hover:bg-transparent"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover object-center scale-105 group-hover:scale-100 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Content */}
              <div className="w-full lg:w-2/5 flex flex-col">
                <h3 className="text-3xl md:text-5xl font-bold text-slate-100 mb-6 tracking-tight leading-none group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                
                <div className="bg-surface/80 border border-white/5 p-6 rounded-2xl mb-8 backdrop-blur-md shadow-2xl relative">
                  <div className="absolute -left-px top-10 bottom-10 w-[2px] bg-gradient-to-b from-primary to-secondary"></div>
                  <p className="text-slate-300 text-lg leading-relaxed">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-3 mb-8">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="text-xs font-mono text-slate-400 px-3 py-1 bg-surface2 rounded-md border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 text-slate-300">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors border border-white/10 px-4 py-2 rounded-full bg-surface2 hover:bg-surface">
                      <FaGithub size={18} /> <span className="text-sm font-medium">Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div className="pt-20 border-t border-white/10">
          <div className="flex justify-between items-end mb-12">
            <h3 className="text-3xl font-bold tracking-tight text-slate-200">Other <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Explorations</span></h3>
            <a href="https://github.com/dhanush296" target="_blank" rel="noopener noreferrer" className="text-sm font-mono text-slate-400 hover:text-primary transition-colors">
              View full archive →
            </a>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.filter(p => !p.featured).map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-surface/30 border border-white/5 hover:border-white/20 rounded-3xl overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-2 hover:bg-surface/50 shadow-xl"
              >
                <div className="h-48 w-full relative overflow-hidden border-b border-white/5">
                  <div className="absolute inset-0 bg-surface/20 z-10 transition-all duration-500 group-hover:bg-transparent"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover object-center scale-105 group-hover:scale-100 transition-transform duration-700 ease-out"
                  />
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-2xl font-bold text-slate-100 group-hover:text-secondary transition-colors leading-snug">{project.title}</h4>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors bg-surface2 p-2 rounded-full border border-white/5">
                      <FaGithub size={18} />
                    </a>
                  </div>
                  
                  <p className="text-slate-400 text-sm mb-8 flex-grow leading-relaxed">{project.description}</p>
                  
                  <ul className="flex flex-wrap gap-2 text-xs font-mono text-slate-500 mt-auto">
                    {project.techStack.map((tech, i) => (
                      <li key={i} className="px-3 py-1 bg-surface2 border border-white/5 rounded-full">{tech}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
