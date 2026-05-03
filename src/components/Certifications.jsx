import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star, ArrowUpRight, FileCheck } from 'lucide-react';

const Certifications = () => {
  const achievements = [
    {
      title: "Frontend Web Development",
      organization: "Alfido Tech",
      type: "Internship",
      highlight: true,
      file: "/Certificates/Alfido Intern.pdf",
      icon: <Star size={24} />
    },
    {
      title: "AI/ML Hackathon",
      organization: "IIT Hyderabad",
      type: "Achievement",
      file: "/Certificates/Dhanush_National AI ML.pdf",
      icon: <Award size={24} />
    },
    {
      title: "TATA Crucible Campus Quiz",
      organization: "TATA Group",
      type: "Participation",
      file: "/Certificates/Tata Crucible.pdf",
      icon: <Award size={24} />
    },
    {
      title: "EM-BA RK Analytics Case Study",
      organization: "RK Analytics",
      type: "Case Study",
      file: "/Certificates/Dhanush_EMBARK.pdf",
      icon: <FileCheck size={24} />
    },
    {
      title: "Ideathon / Solvathon",
      organization: "Amrita InnoSpark",
      type: "Participation",
      file: "/Certificates/Solvathon.pdf.jpeg",
      icon: <Award size={24} />
    }
  ];

  return (
    <section id="certifications" className="w-full px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row items-start md:items-end justify-between"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Proof of Work</span>
            </h2>
            <p className="text-slate-400 max-w-2xl text-lg font-light tracking-wide">
              Verified certifications, hackathon participations, and internships.
            </p>
          </div>
          <div className="hidden md:block h-px flex-grow bg-gradient-to-r from-transparent via-white/10 to-transparent ml-12 mb-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, idx) => (
             <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group h-full"
             >
               <a 
                 href={item.file} 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className={`block h-full glass-card p-8 rounded-2xl relative overflow-hidden neon-border cursor-pointer flex flex-col justify-between`}
               >
                 {item.highlight && (
                   <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/40 transition-colors duration-700"></div>
                 )}
                 
                 <div>
                   <div className="flex justify-between items-start mb-8 relative z-10">
                     <div className={`p-4 rounded-xl backdrop-blur-md ${item.highlight ? 'bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(112,0,255,0.3)]' : 'bg-surface2 text-slate-300 border border-white/5'}`}>
                       {item.icon}
                     </div>
                     <span className="text-xs font-mono px-4 py-1.5 rounded-full bg-background/80 text-slate-300 border border-white/10 shadow-sm backdrop-blur-sm">
                       {item.type}
                     </span>
                   </div>
                   
                   <div className="relative z-10 mb-6">
                     <h3 className="text-2xl font-bold text-slate-100 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all duration-300 tracking-tight leading-snug">{item.title}</h3>
                     <p className="text-secondary/80 font-mono text-sm tracking-wide">{item.organization}</p>
                   </div>
                 </div>

                 <div className="relative z-10 flex items-center text-sm font-medium text-slate-500 group-hover:text-primary transition-colors mt-4">
                   <span className="mr-2">View Document</span>
                   <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                 </div>
               </a>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
