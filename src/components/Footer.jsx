import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer id="contact" className="relative pt-32 pb-12 px-6 lg:px-8 border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-primary/20 blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.7 }}
        >
          <h2 className="text-sm font-mono text-secondary mb-4 tracking-widest uppercase">What's Next?</h2>
          <h3 className="text-5xl md:text-7xl font-black text-slate-100 mb-8 tracking-tighter">Get In Touch</h3>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to connect, my inbox is always open.
          </p>
          
          <a href="mailto:adhivenkatdhanush@gmail.com" className="group relative inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-background bg-white rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] mb-24">
            <span className="relative z-10 flex items-center">
              Say Hello
              <Mail size={20} className="ml-3 group-hover:rotate-12 transition-transform" />
            </span>
          </a>
        </motion.div>

        <div className="flex justify-between items-center flex-col md:flex-row gap-6 mt-10 border-t border-white/10 pt-10">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs text-white font-bold">K</span>
            <span className="text-slate-400 font-bold tracking-tight">KAPARTHI ADHI VENKATA DHANUSH.</span>
          </div>



          <div className="flex space-x-4">
            <a href="https://github.com/dhanush296" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface border border-white/5 rounded-full text-slate-400 hover:text-white hover:border-primary transition-all hover:-translate-y-1">
              <FaGithub size={18} />
            </a>
            <a href="https://www.linkedin.com/in/dhanush-kaparthi-b7029b376/" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface border border-white/5 rounded-full text-slate-400 hover:text-white hover:border-secondary transition-all hover:-translate-y-1">
              <FaLinkedin size={18} />
            </a>
            <a href="mailto:adhivenkatdhanush@gmail.com" className="p-3 bg-surface border border-white/5 rounded-full text-slate-400 hover:text-white hover:border-accent transition-all hover:-translate-y-1">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
