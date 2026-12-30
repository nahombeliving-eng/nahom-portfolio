import { useEffect, useState } from 'react';

export default function Navbar({ theme, onToggleTheme }) {
  const [addisTime, setAddisTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Addis_Ababa',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setAddisTime(`${formatted} EAT`);
      } catch {
        setAddisTime('Addis Ababa');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark" aria-label="Nahom Ketsela, Home">
          <span className="brand-name">Nahom Ketsela</span>
          <span className="brand-meta">Addis Ababa</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#works">Works</a>
          <a href="#ledger">Curriculum</a>
          <a href="#study">The Study</a>
          <a href="#dispatches">Dispatches</a>
          <a href="#correspondence">Correspondence</a>
        </nav>

        <div className="header-controls">
          {addisTime && <span className="clock-pill">{addisTime}</span>}
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'vellum' ? 'Vespers dark' : 'Vellum light'} reading mode`}
          >
            <span aria-hidden="true">{theme === 'vellum' ? '◐' : '◑'}</span>
            <span>{theme === 'vellum' ? 'Vespers' : 'Vellum'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
