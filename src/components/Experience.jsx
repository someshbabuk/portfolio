import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import useScrollReveal from '../hooks/useScrollReveal';
import resumeData from '../data/resumeData';

function TimelineCard({ item, index }) {
  const { ref, inView } = useScrollReveal(0.2);
  const isOdd = index % 2 === 0;

  return (
    <motion.div
      className="timeline-item"
      ref={ref}
      initial={{ opacity: 0, x: isOdd ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, type: 'spring', stiffness: 80 }}
    >
      <div className="timeline-dot" />
      <div className="timeline-card">
        <p className="timeline-date">{item.date}</p>
        <h3 className="timeline-role">{item.role}</h3>
        <p className="timeline-company">{item.company} — {item.location}</p>
        <ul className="timeline-bullets">
          {item.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { ref, inView } = useScrollReveal();

  return (
    <section className="experience web-bg" id="experience">
      <div className="experience-header" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel text="EXPERIENCE" />
          <h2 className="experience-title">WORK TIMELINE</h2>
        </motion.div>
      </div>

      <div className="timeline">
        {resumeData.experience.map((item, i) => (
          <TimelineCard key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
