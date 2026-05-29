import { useState, useEffect } from 'react';

const sections = ['home', 'works', 'about-me', 'contacts'];

export function useActiveSection() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observers = [];

    for (const id of sections) {
      const el = document.getElementById(id);
      if (!el) continue;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        { rootMargin: '-40% 0px -55% 0px' }
      );

      observer.observe(el);
      observers.push(observer);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return active;
}
