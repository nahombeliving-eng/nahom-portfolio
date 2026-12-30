import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import TheStudySection from './components/TheStudySection';
import DispatchesSection from './components/DispatchesSection';
import ContactFooter from './components/ContactFooter';
import SundaySection from './components/SundaySection';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('nk-theme');
      return saved === 'vespers' ? 'vespers' : 'vellum';
    } catch {
      return 'vellum';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('nk-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'vellum' ? 'vespers' : 'vellum'));
  };

  return (
    <>
      <div className="paper-grain" aria-hidden="true" />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <TheStudySection />
        <DispatchesSection />
        <ContactFooter />
        <SundaySection />
      </main>
      <footer className="site-colophon">
        <div className="container colophon-bar">
          <span>© {new Date().getFullYear()} Nahom Ketsela</span>
          <span>Set in Instrument Serif, Plus Jakarta Sans &amp; Source Serif 4</span>
        </div>
      </footer>
    </>
  );
}
