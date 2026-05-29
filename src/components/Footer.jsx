import { socials } from '../data/socials';
import { motion } from 'framer-motion';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <span className="footer-logo">Hamza Ali</span>
        <span className="footer-email">hamxali817@gmail.com</span>
        <div className="footer-tagline">Full stack web developer</div>
      </div>
      <div className="footer-right">
        <div className="footer-heading">Media</div>
        <div className="footer-socials">
          {socials.map((s) => (
            <motion.a
              key={s.name}
              href={s.url}
              className="social-icon"
              aria-label={s.name}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg width="18" height="18" viewBox={s.viewBox} fill="currentColor">
                <path d={s.path} />
              </svg>
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
