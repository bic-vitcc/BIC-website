import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EVENTS, DEFY_EDITIONS } from '../data/clubData';
import g01 from '../assets/gallery/event-01.jpg';
import g02 from '../assets/gallery/event-02.jpg';
import g03 from '../assets/gallery/event-03.jpg';
import g04 from '../assets/gallery/event-04.jpg';
import g05 from '../assets/gallery/event-05.jpg';
import g06 from '../assets/gallery/event-06.jpg';
import g07 from '../assets/gallery/event-07.jpg';
import g08 from '../assets/gallery/event-08.jpg';
import g09 from '../assets/gallery/event-09.jpg';
import g10 from '../assets/gallery/event-10.jpg';
import g11 from '../assets/gallery/event-11.jpg';
import g12 from '../assets/gallery/event-12.jpg';
import g13 from '../assets/gallery/event-13.jpg';
import g14 from '../assets/gallery/event-14.jpg';

gsap.registerPlugin(ScrollTrigger);

// Polaroid filmstrip. `portrait` just picks the frame shape (sizes are fixed in CSS
// so the loop width is known before the images load). Reorder or delete freely.
const GALLERY = [
  { src: g02 }, { src: g12 }, { src: g13, portrait: true }, { src: g14 },
  { src: g08, portrait: true }, { src: g03 }, { src: g09 }, { src: g11, portrait: true },
  { src: g10, portrait: true }, { src: g07 },
  { src: g01, portrait: true }, { src: g04, portrait: true },
  { src: g05, portrait: true }, { src: g06, portrait: true },
];

// Draggable, infinitely looping strip: the set is rendered three times and the
// scroll position silently wraps into the middle copy.
function EventGallery({ items }) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);
  const rafId = useRef(null);
  const setWidth = useRef(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const measure = () => { setWidth.current = track.scrollWidth / 3; };
    measure();
    wrap.scrollLeft = setWidth.current;

    const AUTO_SPEED = 0.55;
    const loop = () => {
      if (!dragging.current) wrap.scrollLeft += AUTO_SPEED;
      const w = setWidth.current;
      if (w > 0) {
        if (wrap.scrollLeft >= w * 2) wrap.scrollLeft -= w;
        else if (wrap.scrollLeft <= 0) wrap.scrollLeft += w;
      }
      rafId.current = requestAnimationFrame(loop);
    };
    rafId.current = requestAnimationFrame(loop);

    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const beginDrag = (x) => {
    dragging.current = true;
    startX.current = x;
    startScroll.current = wrapRef.current.scrollLeft;
    wrapRef.current.classList.add('dragging');
  };
  const moveDrag = (x) => {
    if (!dragging.current) return;
    wrapRef.current.scrollLeft = startScroll.current - (x - startX.current);
  };
  const endDrag = () => {
    dragging.current = false;
    wrapRef.current?.classList.remove('dragging');
  };

  return (
    <div
      className="gallery-track-wrap"
      ref={wrapRef}
      onMouseDown={(e) => beginDrag(e.clientX)}
      onMouseMove={(e) => moveDrag(e.clientX)}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      onTouchStart={(e) => beginDrag(e.touches[0].clientX)}
      onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
      onTouchEnd={endDrag}
    >
      <div className="gallery-track" ref={trackRef}>
        {[...items, ...items, ...items].map((it, i) => (
          <div className={`gallery-item ${it.portrait ? 'portrait' : 'landscape'}`} key={i}>
            <img src={it.src} alt="" draggable={false} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Events() {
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
    <section className="events-section container" ref={sectionRef}>
      <div className="page-hero">
        <span className="section-tag reveal-up">Events</span>
        <h1 className="page-hero-title reveal-up">What We <em>Run</em></h1>
        <p className="page-hero-sub reveal-up">
          From the flagship hackathon to the Vibrance lineup — if there's something to build, learn or pitch, BIC is running it.
        </p>
      </div>

      <div className="stats-banner reveal-up">
        <div className="stat-block">
          <div className="stat-number">{DEFY_EDITIONS.length}</div>
          <div className="stat-label">DeFy Editions</div>
          <div className="stat-desc">Three years of BIC's flagship Web3 × entrepreneurship hackathon.</div>
        </div>
        <div className="stat-block">
          <div className="stat-number">24<sup>h</sup></div>
          <div className="stat-label">Build Sprint</div>
          <div className="stat-desc">The onsite round at DeFy runs a full 24 hours, start to finish.</div>
        </div>
        <div className="stat-block">
          <div className="stat-number">{EVENTS.technovit.length}</div>
          <div className="stat-label">Vibrance '27 Events</div>
          <div className="stat-desc">Flagship entries in this year's Vibrance lineup.</div>
        </div>
      </div>

      <h2 className="page-hero-title reveal-up" style={{ fontSize: 'clamp(42px,5.4vw,80px)', marginBottom: 26 }}>
        Vibrance <em>'27</em>
      </h2>
      <div className="events-main-grid reveal-up">
        {EVENTS.technovit.map((ev, i) => (
          <div key={i} className="event-card">
            <div>
              {ev.chips.map((c, j) => <span key={j} className="event-chip">{c.replace('TechnoVIT', 'Vibrance').replace("'26", "'27")}</span>)}
            </div>
            <div className="event-title">{ev.title}</div>
            <div className="event-lead">Student Coordinator: {ev.lead}</div>
            <p className="event-blurb">{ev.blurb}</p>
          </div>
        ))}
      </div>

      <div className="feature-grid feature-grid-3 reveal-up" style={{ marginBottom: 56 }}>
        {[
          { tag: 'Hackathon', title: 'DeFy', body: 'Our flagship. An online ideation round, then a 24-hour onsite build and a top-ten pitch finale.' },
          { tag: 'Event', title: 'Clash Royale', body: 'Build your deck. Master your strategy, outplay your opponents, and claim victory in the arena.' },
          { tag: 'Pitch', title: 'Ridiculous Pitches', body: 'Put your ideas to the test. Build the pitch, refine your vision, and take on the challenge of innovation.' },
        ].map((d, i) => (
          <div key={i} className="feature-card">
            <div className="fc-eyebrow">{d.tag}</div>
            <div className="fc-title">{d.title}</div>
            <div className="fc-body">{d.body}</div>
          </div>
        ))}
      </div>

      <div className="reveal-up" style={{ marginBottom: 10 }}>
        <span className="section-tag">Gallery</span>
        <h2 className="page-hero-title" style={{ fontSize: 'clamp(42px,5.4vw,80px)' }}>
          Event <em>Highlights</em>
        </h2>
        <p className="page-hero-sub" style={{ marginTop: 14 }}>
          A glimpse into the moments, ideas, and experiences that made our events memorable.
        </p>
      </div>
      <EventGallery items={GALLERY} />
    </section>
  );
}