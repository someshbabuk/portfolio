import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import WebDecor from './WebDecor';
import useScrollReveal from '../hooks/useScrollReveal';
import resumeData from '../data/resumeData';

export default function Skills() {
  const { ref, inView } = useScrollReveal();

  return (
    <section className="skills" id="skills">
      <WebDecor position="top-right" />
      <div className="skills-header" ref={ref}>
        <SectionLabel text="SKILLS" />
        <h2 className="skills-title">SKILLS & tech</h2>
      </div>

      <div className="skills-grid">
        {resumeData.skills.map((cat, i) => (
          <motion.div
            key={cat.category}
            className="skill-card"
            style={{ '--skill-glow': cat.glow }}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <WebDecor position="top-right" />
            <h3 className="skill-category">{cat.category}</h3>
            <div className="skill-pills">
              {cat.items.map((skill) => (
                <span key={skill} className="skill-pill">{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
