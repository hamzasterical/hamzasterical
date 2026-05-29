import { motion } from 'framer-motion';
import './SectionAbout.css';

const skills = [
  { name: 'JavaScript / TypeScript', level: 90 },
  { name: 'React & Next.js', level: 85 },
  { name: 'HTML & CSS / Tailwind', level: 95 },
  { name: 'Node.js & Express', level: 75 },
  { name: 'Git & GitHub', level: 88 },
  { name: 'Figma & UI Design', level: 70 },
];

export default function SectionAbout() {
  return (
    <section id="about-me" className="section-about">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="heading-accent">#</span>about-me
      </motion.h2>
      <div className="about-content">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p>
            Hello! I&apos;m Hamza, a web designer and front-end developer based
            in Pakistan. I have a passion for crafting clean, responsive, and
            user-friendly websites that blend aesthetics with functionality.
          </p>
          <p>
            With experience in modern JavaScript frameworks like React and
            Next.js, I focus on building performant applications with a
            strong attention to detail. I believe great code is both readable
            and maintainable.
          </p>
          <p>Here are some technologies I work with:</p>
          <div className="skills-bars">
            {skills.map((skill, i) => (
              <div key={i} className="skill-row">
                <span className="skill-name">{skill.name}</span>
                <div className="skill-bar-track">
                  <motion.div
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                  />
                </div>
                <span className="skill-level">{skill.level}%</span>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="about-avatar"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="avatar-frame">
            <div className="avatar-placeholder">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
