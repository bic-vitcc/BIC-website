import React, { useState, useEffect } from 'react';
import { DEFY_NEXT, SOCIALS } from '../data/clubData';

const SHORT = { defy: 'DeFy' }; // phones: not enough room for the long label
const NAV_ITEMS = ['home', 'posts', 'members', 'defy', 'events'];
const LABELS = {
  home: 'Home',
  posts: 'Library',
  members: 'Team',
  defy: 'Hackathons',
  events: 'Events',
};

export default function Navbar({ activePage, onNavigate }) {
  // Phones: swap "Hackathons" for the short "DeFy" so the tabs still fit.
  const [narrow, setNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 700px)');
    const onChange = (e) => setNarrow(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="island" id="island">
          <button className="island-logo" onClick={() => onNavigate('home')} aria-label="BiC — Business Innovation Community">
            <svg className="logo-bulb" viewBox="0 0 24 24" fill="rgba(245,166,35,0.14)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 17h6M9.7 20.2h4.6" />
              <path d="M12 3a5.5 5.5 0 0 0-3.2 10c.7.6 1.2 1.3 1.2 2.2h4c0-.9.5-1.6 1.2-2.2A5.5 5.5 0 0 0 12 3Z" />
            </svg>
            <span className="logo-stack">
              <span className="logo-mark">B<i>i</i>C</span>
              <span className="logo-sub">Business Innovation Community</span>
            </span>
          </button>
          <div className="nav-links">
            {NAV_ITEMS.map(page => (
              <button
                key={page}
                className={`nav-pill ${activePage === page ? 'active' : ''}`}
                onClick={() => onNavigate(page)}
                aria-current={activePage === page ? 'page' : undefined}
              >
                {narrow && SHORT[page] ? SHORT[page] : LABELS[page]}
              </button>
            ))}
          </div>
          <a
            className="btn btn-amber nav-cta"
            href={DEFY_NEXT.link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register for DeFy{DEFY_NEXT.year} ↗
          </a>
        </div>
      </nav>

      {/* Side rails — fill the margins on wide screens */}
      <aside className="side-rail right">
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
        ))}
      </aside>
    </>
  );
}