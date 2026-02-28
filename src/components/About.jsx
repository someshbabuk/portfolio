import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import WebDecor from './WebDecor';
import useScrollReveal from '../hooks/useScrollReveal';
import useCounter from '../hooks/useCounter';
import resumeData from '../data/resumeData';

function StatCard({ value, label, suffix, decimals }) {
  const { ref, display } = useCounter(value, 1500, decimals);
  return (
    <div className="stat-card" ref={ref}>
      <div className="stat-number">
        {display}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function About() {
  const { ref, inView } = useScrollReveal();

  return (
    <section className="about web-bg" id="about">
      <WebDecor position="top-right" />
      <motion.div
        className="about-grid"
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div>
          <SectionLabel text="ABOUT_ME" />
          <h2 className="about-heading">{resumeData.about.heading}</h2>
          <p className="about-bio">{resumeData.about.bio}</p>
          <div className="stats-row">
            {resumeData.about.stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>

        <div className="about-avatar-wrap">
          <div className="avatar-hex">
            <svg className="avatar-hex-border" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <polygon
                points="150,10 285,85 285,215 150,290 15,215 15,85"
                fill="none"
                stroke="#E8192C"
                strokeWidth="1.5"
                strokeDasharray="12 6"
              />
            </svg>
            <div className="avatar-hex-inner" title="Friendly Neighborhood Developer">
              SBK
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
