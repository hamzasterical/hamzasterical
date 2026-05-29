import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './SectionHome.css';

const TITLE = 'Hamza Ali';
const ROLES = ['Web designer', 'Front-end developer', 'Creative coder'];
const WORDS = ['creativity', 'technology', 'simplicity', 'performance'];

export default function SectionHome() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [word, setWord] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = WORDS[wordIndex % WORDS.length];
    let timeout;

    if (!deleting) {
      if (word.length < currentWord.length) {
        timeout = setTimeout(() => setWord(currentWord.slice(0, word.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (word.length > 0) {
        timeout = setTimeout(() => setWord(word.slice(0, -1)), 40);
      } else {
        setDeleting(false);
        setWordIndex((i) => i + 1);
      }
    }

    return () => clearTimeout(timeout);
  }, [word, deleting, wordIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="section-home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.p
          className="hero-greeting"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Hi all. I am
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {TITLE}
        </motion.h1>

        <motion.p
          className="hero-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          &gt; <span className="accent">{ROLES[roleIndex]}</span>
        </motion.p>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          I craft responsive websites where <span className="highlight">{word}</span>
          <span className="cursor">|</span> meet
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <motion.a
            href="#contacts"
            className="cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact me
          </motion.a>
          <motion.a
            href="#works"
            className="cta cta-outline"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            See my work
          </motion.a>
        </motion.div>

        <motion.div
          className="hero-code"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="comment">// find my profile on Github:</span>
          <span className="code-line">
            <span className="keyword">const</span>{' '}
            <span className="var">githubLink</span> ={' '}
            <a href="https://github.com/hamzasterical" target="_blank" rel="noopener noreferrer" className="string">
              &quot;https://github.com/hamzasterical&quot;
            </a>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
