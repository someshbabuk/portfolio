import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import useScrollReveal from '../hooks/useScrollReveal';
import resumeData from '../data/resumeData';

export default function Contact() {
  const { ref, inView } = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const to = resumeData.contact.email;
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    const mailtoLink = `mailto:${to}?subject=${subject}&body=${body}`;
    const a = document.createElement('a');
    a.href = mailtoLink;
    a.click();
    setForm({ name: '', email: '', message: '' });
  };

  const socials = [
    { icon: '\u2709', label: 'Email', value: resumeData.contact.email, href: `mailto:${resumeData.contact.email}` },
    { icon: 'in', label: 'LinkedIn', value: resumeData.contact.linkedin, href: `https://${resumeData.contact.linkedin}` },
    { icon: '<>', label: 'GitHub', value: resumeData.contact.github, href: `https://${resumeData.contact.github}` },
  ];

  return (
    <section className="contact" id="contact">
      <div className="contact-header" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel text="CONTACT" />
          <h2 className="contact-title">GET IN TOUCH</h2>
        </motion.div>
      </div>

      <motion.div
        className="contact-grid"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {/* Terminal */}
        <form className="terminal" onSubmit={handleSubmit}>
          <div className="terminal-chrome">
            <span className="terminal-dot red" />
            <span className="terminal-dot yellow" />
            <span className="terminal-dot green" />
            <span className="terminal-title">contact@somesh ~ mail</span>
          </div>
          <div className="terminal-body">
            <div className="terminal-line">
              <span className="terminal-prompt">$ name:</span>
              <input
                className="terminal-input"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                aria-label="Your name"
              />
            </div>
            <div className="terminal-line">
              <span className="terminal-prompt">$ email:</span>
              <input
                className="terminal-input"
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                aria-label="Your email"
              />
            </div>
            <div className="terminal-line" style={{ alignItems: 'flex-start' }}>
              <span className="terminal-prompt" style={{ marginTop: 6 }}>$ message:</span>
              <textarea
                className="terminal-textarea"
                placeholder="Write your message here..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                aria-label="Your message"
              />
            </div>
            <button type="submit" className="terminal-submit">Send Message &#8629;</button>
          </div>
        </form>

        {/* Social */}
        <div>
          <div className="social-stack">
            {socials.map((s) => (
              <a key={s.label} className="social-link" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <span className="social-icon">{s.icon}</span>
                <div>
                  <div className="social-label">{s.label}</div>
                  <div className="social-value">{s.value}</div>
                </div>
              </a>
            ))}
          </div>
          <p className="contact-tagline">"Let's build something amazing together."</p>
        </div>
      </motion.div>
    </section>
  );
}
