import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ArrowUpRight } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="w-full px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <span className="text-primary font-mono mb-4 text-sm tracking-widest uppercase block">Career Journey</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-white">Experience.</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical Glowing Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-[2px] bg-white/5">
            <div className="absolute top-0 w-full h-1/3 bg-gradient-to-b from-primary via-secondary to-transparent animate-pulse"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative pl-8 md:pl-24 mb-16"
          >
            {/* Timeline Node */}
            <div className="absolute left-[-5px] md:left-[27px] top-8 w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_rgba(112,0,255,0.8)] z-10"></div>
            
            <div className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                <Briefcase size={120} />
              </div>
              
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 relative z-10">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 tracking-tight group-hover:text-primary transition-colors">Software Intern</h3>
                  <div className="text-xl font-medium text-slate-400">Alfido Tech</div>
                </div>
                <div className="mt-4 md:mt-0 px-4 py-2 rounded-full bg-surface2 border border-white/10 text-sm font-mono text-slate-300">
                  Frontend Focus
                </div>
              </div>
              
              <ul className="space-y-6 text-slate-300 text-lg leading-relaxed relative z-10 font-light">
                <li className="flex items-start">
                  <span className="text-primary mr-4 mt-2 text-sm">▹</span>
                  <span>Spearheaded Frontend Development initiatives using core technologies including HTML, CSS, and modern JavaScript methodologies.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-4 mt-2 text-sm">▹</span>
                  <span>Architected and built highly responsive user interfaces ensuring cross-device compatibility and seamless user experiences.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-4 mt-2 text-sm">▹</span>
                  <span>Engineered complex interactive elements and state management logic through extensive DOM manipulation and event generation.</span>
                </li>
              </ul>
              
              <div className="mt-10 pt-8 border-t border-white/5 relative z-10">
                <a href="/Certificates/Alfido Intern.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-slate-200 hover:text-white group/btn">
                  View Internship Certificate
                  <ArrowUpRight size={16} className="ml-2 text-slate-500 group-hover/btn:text-primary group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-all" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
