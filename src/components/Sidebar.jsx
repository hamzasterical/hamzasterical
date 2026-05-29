import { navLinks, socials } from '../data/socials';
import { useActiveSection } from '../hooks/useActiveSection';
import { useThemeContext } from '../hooks/ThemeContext';
import { motion } from 'framer-motion';
import './Sidebar.css';

export default function Sidebar() {
  const active = useActiveSection();
  const { theme, toggleTheme } = useThemeContext();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Hamza</div>
      <nav className="sidebar-nav">
        {navLinks.map((link) => {
          const id = link.href.slice(1);
          return (
            <a
              key={id}
              href={link.href}
              className={`nav-link ${active === id ? 'active' : ''}`}
            >
              {link.label}
            </a>
          );
        })}
      </nav>
      <div className="sidebar-theme">
        <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
          {theme === 'dark' ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </div>
      <div className="sidebar-socials">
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
            <svg width="20" height="20" viewBox={s.viewBox} fill="currentColor">
              <path d={s.path} />
            </svg>
          </motion.a>
        ))}
      </div>
    </aside>
  );
}
