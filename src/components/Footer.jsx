import React from 'react';
import { SOCIALS } from '../data/clubData';

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-inner">
        <div className="footer-lead">
          <span className="footer-eyebrow">Get in touch</span>
          <span className="footer-brand">
            <span className="footer-wm">BiC</span>
            <span className="footer-vit">— VIT Chennai</span>
          </span>
          <span className="footer-tagline">Business Innovation Community · EST. 2023</span>
        </div>
        <div className="footer-socials">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label={`BiC on ${s.label}`}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} Business Innovation Community, VIT Chennai.</span>
        <span>Built by the BiC tech team.</span>
      </div>
    </footer>
  );
}
