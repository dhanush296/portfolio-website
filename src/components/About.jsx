import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="w-full px-6 lg:px-8 pt-32 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center md:text-left"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-slate-300 leading-tight md:leading-[1.1] tracking-tight">
            I am a Computer Science student driven by the desire to solve complex problems and build <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">impactful software.</span>
          </h2>
        </motion.div>

        <div className="mt-16 md:mt-24 grid md:grid-cols-12 gap-8 md:gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4"
          >
            <div className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-6">The Journey</div>
            <p className="text-slate-400 text-lg leading-relaxed font-light">
              My interest in software engineering sparked from the realization that lines of code could be transformed into scalable, interactive solutions that live on the internet.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="bg-surface/50 border border-white/5 p-8 rounded-3xl backdrop-blur-sm">
              <div className="text-primary mb-4 text-sm font-mono uppercase tracking-widest">Engineering</div>
              <p className="text-slate-300 leading-relaxed font-light">
                Strong proficiency in <span className="text-white font-medium">Python, Java</span>, and modern <span className="text-white font-medium">Web Development</span> stacks.
              </p>
            </div>
            
            <div className="bg-surface/50 border border-white/5 p-8 rounded-3xl backdrop-blur-sm">
              <div className="text-secondary mb-4 text-sm font-mono uppercase tracking-widest">Architecture</div>
              <p className="text-slate-300 leading-relaxed font-light">
                Deep diving into <span className="text-white font-medium">System Design</span> and <span className="text-white font-medium">Data Structures</span> to build robust architectures.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
