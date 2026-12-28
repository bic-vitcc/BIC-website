import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEMBERS } from '../data/clubData';
import anviPhoto from '../assets/board/anvi.jpg';
import srivatsPhoto from '../assets/board/srivats.jpg';
import dakshPhoto from '../assets/board/daksh.jpg';
import cedricPhoto from '../assets/team/cedric.jpg';
import hasiniPhoto from '../assets/team/hasini.jpg';
import ardhraPhoto from '../assets/team/ardhra.jpg';
import sharanPhoto from '../assets/team/sharan.jpg';
import advaithPhoto from '../assets/team/advaith.jpg';

gsap.registerPlugin(ScrollTrigger);

const OFFICE_BEARERS = ['President', 'Vice President', 'General Secretary'];
const CURRENT = MEMBERS[0]?.people ?? [];
const PAST = MEMBERS.slice(1);

// Board photos are matched by name, so a new officer never shows the wrong face.
const BOARD_PHOTOS = {
  'Anvi Wadhwa': anviPhoto,
  'Srivats': srivatsPhoto,
  'Daksh Sablok': dakshPhoto,
};
const BOARD = OFFICE_BEARERS
  .map((role) => CURRENT.find((p) => p.role === role))
  .filter(Boolean);

// Department blurbs. Keys = role name minus " Lead". Order here = order on the page.
const DEPT_INFO = {
  Events: {
    title: 'Make it Happen',
    body: 'Coordinate DeFy, Vibrance and every BIC event from logistics to execution.',
  },
  Curation: {
    title: 'Case Studies & Content',
    body: 'Curate case studies for Instagram — reels, carousels and the digital-marketing push behind them.',
  },
  Design: {
    title: 'Visual Identity',
    body: 'Own the look of BIC — from social assets to event branding. If it looks good, they made it.',
  },
  'R&D': {
    title: 'Research & Deep Dives',
    body: 'Runs "Know Your Entrepreneur," our founder-profile series, plus long-form blogs on startups, markets and business strategy.',
  },
  Software: {
    title: 'Build & Ship',
    body: 'Build projects, maintain the club website, and develop tools that make BIC run better.',
  },
};

// Lead photos by department — whoever is that department's lead in clubData.js gets the photo.
const DEPT_PHOTOS = {
  Events: sharanPhoto,
  Curation: ardhraPhoto,
  Design: hasiniPhoto,
  'R&D': cedricPhoto,
  Software: advaithPhoto,
};

const leadsFor = (dept) => CURRENT.filter((p) => p.role === `${dept} Lead`);
const DEPARTMENTS = Object.keys(DEPT_INFO).filter((d) => leadsFor(d).length > 0);

// Core = the board followed by every department lead, all in one group.
const CORE = [
  ...BOARD.map((p) => ({ person: p, photo: BOARD_PHOTOS[p.name], info: null })),
  ...DEPARTMENTS.flatMap((d) =>
    leadsFor(d).map((p) => ({ person: p, photo: DEPT_PHOTOS[d], info: DEPT_INFO[d] }))
  ),
];

export default function Members() {
  const [activePast, setActivePast] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 30 },
          {
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
            opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const pastGroup = PAST[activePast];

  return (
    <section className="members-section container" ref={sectionRef}>
      <div className="page-hero">
        <span className="section-tag reveal-up">Core Team</span>
        <h1 className="page-hero-title reveal-up">
          The People Who <em>Built</em> BIC
        </h1>
        <p className="page-hero-sub reveal-up">
          Not a single weak character.
        </p>
      </div>

      <div className="stats-banner reveal-up">
        <div className="stat-block">
          <div className="stat-number">4<sup>th</sup></div>
          <div className="stat-label">Year Running</div>
          <div className="stat-desc">BIC has been building the innovation culture at VIT Chennai since 2023.</div>
        </div>
        <div className="stat-block">
          <div className="stat-number">{CURRENT.length}</div>
          <div className="stat-label">Core Team 2026–27</div>
          <div className="stat-desc">The leads running BIC this year, listed below.</div>
        </div>
        <div className="stat-block">
          <div className="stat-number">{DEPARTMENTS.length}</div>
          <div className="stat-label">Departments</div>
          <div className="stat-desc">{DEPARTMENTS.join(' · ')}.</div>
        </div>
      </div>

      {/* Core — board + department leads together */}
      <div className="team-head reveal-up" style={{ marginTop: 0 }}>
        <span className="section-tag">Core</span>
        <h2 className="page-hero-title">The <em>Core</em></h2>
      </div>
      <div className="core-grid">
        {CORE.map((m, i) => (
          <div key={i} className="core-card reveal-up">
            <div className="core-photo">
              {m.photo && <img src={m.photo} alt={m.person.name} loading="lazy" />}
            </div>
            <div className="core-text">
              <div className="core-name">{m.person.name}</div>
              <div className="core-role">{m.person.role}</div>
              {m.info && <p className="core-desc"><b>{m.info.title}.</b> {m.info.body}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Past teams */}
      {PAST.length > 0 && (
        <>
          <div className="team-head reveal-up">
            <span className="section-tag">Alumni</span>
            <h2 className="page-hero-title">Past <em>Teams</em></h2>
          </div>
          <div className="cohort-tabs reveal-up">
            {PAST.map((g, i) => (
              <button
                key={i}
                className={`cohort-tab ${i === activePast ? 'active' : ''}`}
                onClick={() => setActivePast(i)}
              >
                {g.group}
              </button>
            ))}
          </div>
          <div className="member-grid">
            {pastGroup.people.map((person, i) => (
              <div key={i} className="member-card">
                <div className="member-name">{person.name}</div>
                <div className="member-role">{person.role}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}