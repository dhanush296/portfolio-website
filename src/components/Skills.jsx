import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const categories = [
    {
      title: "Programming",
      skills: ["Python", "Java", "C", "Haskell"]
    },
    {
      title: "Web Development",
      skills: ["React", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"]
    },
    {
      title: "Core Architecture",
      skills: ["Data Structures", "Algorithms", "System Design", "DBMS", "OOP", "OS"]
    },
    {
      title: "Ecosystem & Tools",
      skills: ["Git", "GitHub", "VS Code", "Vite", "Figma"]
    }
  ];

  return (
    <section id="skills" className="w-full px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center"
        >
          <span className="text-secondary font-mono mb-4 text-sm tracking-widest uppercase block">Capabilities</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Arsenal.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-3xl relative overflow-hidden group h-full"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:via-primary transition-all duration-500"></div>
              
              <h3 className="text-xl font-bold text-white mb-8 tracking-tight">{category.title}</h3>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 text-sm font-medium text-slate-300 bg-surface border border-white/5 rounded-lg group-hover:border-white/10 hover:!border-primary hover:!text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
