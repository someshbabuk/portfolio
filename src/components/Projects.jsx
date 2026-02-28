import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import useScrollReveal from '../hooks/useScrollReveal';
import useTilt from '../hooks/useTilt';
import resumeData from '../data/resumeData';

function ProjectCard({ project, index }) {
  const { ref, inView } = useScrollReveal(0.15);
  const { style, onMouseMove, onMouseLeave } = useTilt(8);
  const num = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      className="project-card"
      ref={ref}
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <span className="project-number" aria-hidden="true">{num}</span>
      <div className="project-diagonal" aria-hidden="true" />
      <h3 className="project-name">{project.name}</h3>
      <p className="project-desc">{project.description}</p>
      <div className="project-stack">
        {project.stack.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="project-links">
        <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${project.name}`}>Live &rarr;</a>
        <a href={project.code} target="_blank" rel="noopener noreferrer" aria-label={`Source code of ${project.name}`}>Code &rarr;</a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useScrollReveal();

  return (
    <section className="projects" id="projects">
      <div className="projects-header" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel text="PROJECTS" />
          <h2 className="projects-title">FEATURED WORK</h2>
        </motion.div>
      </div>

      <div className="projects-grid">
        {resumeData.projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
