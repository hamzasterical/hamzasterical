import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import './SectionProjects.css';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function SectionProjects() {
  return (
    <section id="works" className="section-projects">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="heading-accent">#</span>projects
      </motion.h2>
      <motion.div
        className="projects-grid"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-50px' }}
      >
        {projects.map((p, i) => (
          <motion.div
            className="project-card"
            key={i}
            variants={item}
            whileHover={{ y: -6, borderColor: 'var(--accent)' }}
          >
            <div className="project-card-header">
              <div className="project-dots">
                <span /><span /><span />
              </div>
              <span className="project-filename">
                {p.title.toLowerCase().replace(/\s+/g, '-')}.tsx
              </span>
            </div>
            <div className="project-card-body">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="project-tags">
                {p.tags.map((t, j) => (
                  <span key={j} className="tag">{t}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={p.github} className="project-link" target="_blank" rel="noopener noreferrer">
                  <svg width="16" height="16" viewBox="0 0 19 19" fill="currentColor">
                    <path d="M9.356 1.85C5.05 1.85 1.57 5.356 1.57 9.694a7.84 7.84 0 0 0 5.324 7.44c.387.079.528-.168.528-.376 0-.182-.013-.805-.013-1.454-2.165.467-2.616-.935-2.616-.935-.349-.91-.864-1.143-.864-1.143-.71-.48.051-.48.051-.48.787.051 1.2.805 1.2.805.695 1.194 1.817.857 2.268.649.064-.507.27-.857.49-1.052-1.728-.182-3.545-.857-3.545-3.87 0-.857.31-1.558.8-2.104-.078-.195-.349-1 .077-2.078 0 0 .657-.208 2.14.805a7.5 7.5 0 0 1 1.946-.26c.657 0 1.328.092 1.946.26 1.483-1.013 2.14-.805 2.14-.805.426 1.078.155 1.883.078 2.078.502.546.799 1.247.799 2.104 0 3.013-1.818 3.675-3.558 3.87.284.247.528.714.528 1.454 0 1.052-.012 1.896-.012 2.156 0 .208.142.455.528.377a7.84 7.84 0 0 0 5.324-7.441c.013-4.338-3.48-7.844-7.773-7.844" />
                  </svg>
                  _code
                </a>
                <a href={p.live} className="project-link" target="_blank" rel="noopener noreferrer">
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 10h10M10 5l5 5-5 5" />
                  </svg>
                  _live
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
