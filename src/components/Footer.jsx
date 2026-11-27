import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const contacts = [
  { label: 'EMAIL', value: 'adhivenkatdhanush@gmail.com', href: 'mailto:adhivenkatdhanush@gmail.com', icon: Mail },
  { label: 'GITHUB', value: 'github.com/dhanush296', href: 'https://github.com/dhanush296', icon: FaGithub, external: true },
  { label: 'LINKEDIN', value: 'Connect professionally', href: 'https://www.linkedin.com/in/dhanush-kaparthi-b7029b376/', icon: FaLinkedin, external: true },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();
  return (
    <footer id="contact" className="footer-section" data-reveal>
      <div className="section-wrap">
        <div className="footer-card">
          <motion.div
            className="footer-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">07 / CONTACT</p>
            <h2><span className="contact-line">Have an idea?</span><br/><span className="contact-line">Let&apos;s build it.</span></h2>
            <p>I&apos;m always open to meaningful conversations, learning opportunities, collaborations and interesting problems to solve.</p>
            <motion.a className="button button-primary" href="mailto:adhivenkatdhanush@gmail.com" whileHover={reduceMotion ? undefined : { y: -4 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
              Start a conversation <Send size={16}/>
            </motion.a>
          </motion.div>
          <div className="footer-links">
            {contacts.map(({ label, value, href, icon: Icon, external }, index) => (
              <motion.a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={reduceMotion ? undefined : { x: 6 }}
              >
                <Icon size={19}/>
                <span><small>{label}</small>{value}</span>
                <ArrowUpRight size={16}/>
              </motion.a>
            ))}
          </div>
        </div>
        <motion.div
          className="footer-bottom"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a className="brand" href="#home"><span className="brand-mark">D</span><span>DHANUSH<span className="brand-dot">.</span></span></a>
          <p>Designed &amp; built with curiosity. © {new Date().getFullYear()} Dhanush Kaparthi</p>
          <a href="#home" className="back-top">Back to top ↑</a>
        </motion.div>
      </div>
    </footer>
  );
}
