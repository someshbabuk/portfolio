import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import useScrollReveal from '../hooks/useScrollReveal';
import resumeData from '../data/resumeData';

export default function Education() {
  const { ref, inView } = useScrollReveal();
  const { cgpa, maxCgpa } = resumeData.education;

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progress = cgpa / maxCgpa;
  const offset = circumference * (1 - progress);

  return (
    <section className="education web-bg" id="education">
      <div className="education-header" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel text="EDUCATION" />
          <h2 className="education-title">ACADEMIC RECORD</h2>
        </motion.div>
      </div>

      <motion.div
        className="education-card"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div>
          <h3 className="edu-degree">{resumeData.education.degree}</h3>
          <p className="edu-institution">{resumeData.education.institution}</p>
          <p className="edu-period">{resumeData.education.period}</p>
        </div>

        <div className="cgpa-arc">
          <svg viewBox="0 0 120 120" aria-label={`CGPA: ${cgpa} out of ${maxCgpa}`}>
            <circle className="cgpa-arc-bg" cx="60" cy="60" r={radius} />
            <circle
              className="cgpa-arc-fill"
              cx="60"
              cy="60"
              r={radius}
              strokeDasharray={circumference}
              strokeDashoffset={inView ? offset : circumference}
            />
          </svg>
          <div className="cgpa-value">
            <span className="cgpa-number">{cgpa}</span>
            <span className="cgpa-label">CGPA</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="education-card course-card"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div>
          <span className="course-label">COURSE</span>
          <h3 className="edu-degree">{resumeData.course.title}</h3>
          <p className="edu-institution">{resumeData.course.institution}</p>
          <p className="edu-period">{resumeData.course.period}</p>
        </div>

        <div className="course-skills">
          {resumeData.course.skills.map((skill, i) => (
            <motion.span
              key={skill}
              className="course-skill-chip"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.5 + i * 0.08 }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
