import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';
import useTypewriter from '../hooks/useTypewriter';
import resumeData from '../data/resumeData';

export default function Hero() {
  const [glitch, setGlitch] = useState(true);
  const typed = useTypewriter(resumeData.roles);

  useEffect(() => {
    const timer = setTimeout(() => setGlitch(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero" id="hero">
      <ParticleCanvas />
      <div className="hero-radial" aria-hidden="true" />

      <div className="hero-content">
        <motion.h1
          className={`hero-name ${glitch ? 'glitch' : ''}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {resumeData.name}
        </motion.h1>

        <motion.p
          className="hero-typewriter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {typed}
          <span className="cursor">|</span>
        </motion.p>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          "{resumeData.tagline}"
        </motion.p>

        <motion.div
          className="hero-cta-row"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, type: 'spring', stiffness: 200 }}
        >
          <a href="#projects" className="btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
            View Projects
          </a>
          <a href="#" className="btn-outline">
            Download Resume
          </a>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>SCROLL</span>
        </motion.div>
      </div>
    </section>
  );
}
