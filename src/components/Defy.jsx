import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DEFY_NEXT, DEFY_EDITIONS, VOID_EVENT } from '../data/clubData';

gsap.registerPlugin(ScrollTrigger);

// DeFy'27 ticket details. clubData's DEFY_NEXT overrides any of these if it defines them.
const NEXT = {
  year: "'27",
  when: '9–10 Jan 2027',
  prize: '₹20 Lakh+',
  entry: 'Free entry',
  tracks: 'DeFi · Public Goods · Open Innovation',
  ...DEFY_NEXT,
};

export default function Defy() {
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

  return (
    <section className="container" ref={sectionRef} style={{ paddingBottom: 80 }}>
      <div className="page-hero">
        <span className="section-tag reveal-up">Flagship Event</span>
        <h1 className="page-hero-title reveal-up"><em>DeFy</em> — Where Ideas Compete</h1>
        <p className="page-hero-sub reveal-up">
          24 hours. Two rounds. Ten finalists. BiC's Web3 × Entrepreneurship hackathon brings the brightest minds in VIT Chennai to build, pitch, and win.
        </p>
      </div>

      <div className="stats-banner reveal-up">
        <div className="stat-block">
          <div className="stat-number">24<sup>h</sup></div>
          <div className="stat-label">Build Sprint</div>
          <div className="stat-desc">Uninterrupted building at VIT Chennai campus. No sleep, just momentum.</div>
        </div>
        <div className="stat-block">
          <div className="stat-number">₹20<sup>L+</sup></div>
          <div className="stat-label">Prize Pool</div>
          <div className="stat-desc">Free entry for every team, with a winner and runner-up in each track.</div>
        </div>
        <div className="stat-block">
          <div className="stat-number">10</div>
          <div className="stat-label">Finalist Teams</div>
          <div className="stat-desc">The top 10 teams pitch for a winner and runner-up in each track.</div>
        </div>
      </div>

      {/* Next edition — ticket */}
      <div className="ticket reveal-up">
        <div className="ticket-left">
          <span className="section-tag">↯ {NEXT.label}</span>
          <div className="defy-hero-num">{NEXT.title}<span>{NEXT.year}</span></div>
          <p className="ticket-blurb">{NEXT.blurb}</p>
        </div>
        <div className="ticket-right">
          <div>
            <div className="ticket-label">when</div>
            <div className="ticket-value">{NEXT.when}</div>
          </div>
          <div>
            <div className="ticket-label">prize pool</div>
            <div className="ticket-value">{NEXT.prize}</div>
          </div>
          <div>
            <div className="ticket-label">entry</div>
            <div className="ticket-value">{NEXT.entry}</div>
          </div>
          <div>
            <div className="ticket-label">tracks</div>
            <div className="ticket-value">{NEXT.tracks}</div>
          </div>
          <a className="ticket-link" href={NEXT.link.href} target="_blank" rel="noopener noreferrer">
            {NEXT.link.text}
          </a>
        </div>
      </div>

      {/* VOID */}
      <div className="void-card reveal-up">
        <div>
          <span className="section-tag">↯ {VOID_EVENT.label}</span>
          <div className="defy-hero-num">{VOID_EVENT.title}</div>
          <div className="void-when">{VOID_EVENT.when}</div>
          <div className="chips">
            {VOID_EVENT.chips.map((c, i) => <span key={i} className="chip">{c}</span>)}
          </div>
          <a className="inline-link" href={VOID_EVENT.link.href} target="_blank" rel="noopener noreferrer">
            {VOID_EVENT.link.text}
          </a>
        </div>
        <p className="void-blurb">{VOID_EVENT.blurb}</p>
      </div>

      {/* How it works */}
      <div className="feature-grid feature-grid-2 reveal-up" style={{ borderTop: 'none', marginBottom: 56 }}>
        <div className="feature-card">
          <div className="fc-eyebrow">Round 01</div>
          <div className="fc-title">Ideate Online</div>
          <div className="fc-body">
            Pick a track, form a team of 4–6, and submit your idea online via Unstop. No code yet — this round filters for teams who can <em style={{ color: 'var(--amber)' }}>think</em>, not just build.
          </div>
        </div>
        <div className="feature-card">
          <div className="fc-eyebrow">Round 02</div>
          <div className="fc-title">Build for 24 Hours</div>
          <div className="fc-body">
            Shortlisted teams arrive on campus and build for 24 hours straight. Checkpoint evaluations through the night. The top 10 teams go to the finale to pitch.
          </div>
        </div>
      </div>

      {/* Past editions */}
      <h2 className="page-hero-title reveal-up" style={{ fontSize: 'clamp(42px,5.4vw,80px)' }}>
        Past <em>Editions</em>
      </h2>
      <div className="editions-list">
        {DEFY_EDITIONS.map((ed, i) => (
          <div key={i} className="edition-card reveal-up">
            <div>
              <div className="edition-name">{ed.ed}</div>
              <div className="edition-when">{ed.when}</div>
            </div>
            <div>
              <p className="edition-theme">{ed.theme}</p>
              <div className="edition-facts">
                {ed.facts.map((f, j) => <span key={j} className="edition-fact">{f}</span>)}
              </div>
              {ed.winners && ed.winners.length > 0 && (
                <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {ed.winners.map((w, j) => (
                    <div key={j} style={{ display: 'flex', gap: 12, alignItems: 'baseline', fontSize: 14 }}>
                      <span style={{ fontFamily: 'var(--script)', color: 'var(--amber)', fontSize: 18, minWidth: 30 }}>{w.pos}</span>
                      <span style={{ flex: 1 }}>{w.team}</span>
                      {w.prize && <span style={{ color: 'var(--txt-2)', fontSize: 13 }}>{w.prize}</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}