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
    body: 'Coordinate DeFy, TechnoVIT and every BiC event from logistics to execution.',
  },
  Curation: {
    title: 'Case Studies & Content',
    body: 'Curate case studies for Instagram — reels, carousels and the digital-marketing push behind them.',
  },
  Design: {
    title: 'Visual Identity',
    body: 'Own the look of BiC — from social assets to event branding. If it looks good, they made it.',
  },
  'R&D': {
    title: 'Research & Deep Dives',
    body: 'Runs "Know Your Entrepreneur," our founder-profile series, plus long-form blogs on startups, markets and business strategy.',
  },
  Software: {
    title: 'Build & Ship',
    body: 'Build projects, maintain the club website, and develop tools that make BiC run better.',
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

export default function Members() {
  const [activePast, setActivePast] = useState(0);
  const [openDept, setOpenDept] = useState(null);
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
          The People Who <em>Build</em> BiC
        </h1>
        <p className="page-hero-sub reveal-up">
          Every great idea needs obsessed people to execute it. Meet the core behind BiC.
        </p>
      </div>

      <div className="stats-banner reveal-up">
        <div className="stat-block">
          <div className="stat-number">4<sup>th</sup></div>
          <div className="stat-label">Year Running</div>
          <div className="stat-desc">BiC has been building the innovation culture at VIT Chennai since 2023.</div>
        </div>
        <div className="stat-block">
          <div className="stat-number">{CURRENT.length}</div>
          <div className="stat-label">Core Team 2026–27</div>
          <div className="stat-desc">The leads running BiC this year, listed below.</div>
        </div>
        <div className="stat-block">
          <div className="stat-number">{DEPARTMENTS.length}</div>
          <div className="stat-label">Departments</div>
          <div className="stat-desc">{DEPARTMENTS.join(' · ')}.</div>
        </div>
      </div>

      {/* Board */}
      <div className="team-head reveal-up" style={{ marginTop: 0 }}>
        <span className="section-tag">Board</span>
        <h2 className="page-hero-title">The <em>Board</em></h2>
      </div>
      <div className="board-grid">
        {BOARD.map((person, i) => (
          <div key={i} className="board-card reveal-up">
            <div className="board-frame">
              <span className="tape" />
              <div className="board-photo">
                {BOARD_PHOTOS[person.name] && <img src={BOARD_PHOTOS[person.name]} alt={person.name} loading="lazy" />}
              </div>
            </div>
            <div className="board-info">
              <div className="board-name">{person.name}</div>
              <div className="board-role">{person.role}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Departments */}
      <div className="team-head reveal-up">
        <span className="section-tag">Departments</span>
        <h2 className="page-hero-title">Our <em>Departments</em></h2>
        <p className="page-hero-sub">Tap a department to see what it does and who leads it.</p>
      </div>
      <div className="dept-list">
        {DEPARTMENTS.map((dept, i) => {
          const info = DEPT_INFO[dept];
          const leads = leadsFor(dept);
          const open = openDept === dept;
          return (
            <div key={dept} className={`dept-item reveal-up ${open ? 'open' : ''}`}>
              <button
                className="dept-head"
                onClick={() => setOpenDept(open ? null : dept)}
                aria-expanded={open}
                aria-controls={`dept-panel-${i}`}
              >
                <span className="dept-name">{dept}</span>
                <span className="dept-lead-preview">
                  {DEPT_PHOTOS[dept] && <img className="dept-lead-mini" src={DEPT_PHOTOS[dept]} alt="" />}
                  <span>Led by {leads.map((l) => l.name).join(' & ')}</span>
                </span>
                <span className="dept-toggle" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
              <div className="dept-panel" id={`dept-panel-${i}`} inert={!open}>
                <div className="dept-panel-inner">
                  <div className="dept-panel-body">
                    <div>
                      <div className="fc-title">{info.title}</div>
                      <p className="fc-body">{info.body}</p>
                    </div>
                    <div>
                      {leads.map((lead, j) => (
                        <div key={j} className="dept-lead">
                          {DEPT_PHOTOS[dept] && (
                            <img className="dept-lead-photo" src={DEPT_PHOTOS[dept]} alt={lead.name} loading="lazy" />
                          )}
                          <div>
                            <div className="dept-lead-name">{lead.name}</div>
                            <div className="dept-lead-role">{lead.role}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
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