import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="min-h-[90vh] flex flex-col justify-center pt-32 pb-12 px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto w-full relative">
        {/* Background Accent Lines */}
        <div className="absolute -left-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden lg:block"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span className="text-xs font-mono text-slate-300 tracking-wider uppercase">Open to Opportunities</span>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] mb-6">
            <span className="block text-slate-100">KAPARTHI ADHI</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent pb-4">VENKATA DHANUSH.</span>
          </h1>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <motion.div 
            className="md:col-span-7 lg:col-span-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed mb-10">
              Computer Science student building intelligent systems, scalable architectures, and impactful digital experiences.
            </p>
          </motion.div>
          
          <motion.div 
            className="md:col-span-5 lg:col-span-6 flex flex-wrap md:justify-end gap-4 pb-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <a href="#projects" className="group relative inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-background bg-slate-100 rounded-full overflow-hidden transition-all hover:scale-105">
              <span className="relative z-10 flex items-center">
                Explore Work
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a href="https://github.com/dhanush296" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center w-14 h-14 bg-surface2 border border-white/10 rounded-full text-slate-300 hover:text-white hover:border-primary transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              <FaGithub size={22} />
            </a>
            <a href="https://www.linkedin.com/in/dhanush-kaparthi-b7029b376/" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center w-14 h-14 bg-surface2 border border-white/10 rounded-full text-slate-300 hover:text-white hover:border-primary transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              <FaLinkedin size={22} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
