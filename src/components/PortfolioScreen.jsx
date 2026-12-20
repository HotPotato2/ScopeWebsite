import React, { useState } from 'react';
import { Html } from '@react-three/drei';
import { SCREEN } from '../config.js';

const projects = [
  {
    number: '01',
    title: 'Project name goes here',
    type: 'MECHANICAL DESIGN / CAD',
    summary: 'A short explanation of the engineering problem, your approach, and what you built.',
    tags: ['Fusion 360', 'Prototyping', 'Testing'],
  },
  {
    number: '02',
    title: 'Another engineering project',
    type: 'ELECTRONICS / PROGRAMMING',
    summary: 'Describe the system, the technical decisions you made, and the result you achieved.',
    tags: ['Circuits', 'Python', 'Analysis'],
  },
  {
    number: '03',
    title: 'Research or team project',
    type: 'RESEARCH / DESIGN TEAM',
    summary: 'Explain your individual contribution and include a measurable outcome where possible.',
    tags: ['Research', 'Teamwork', 'Design'],
  },
];

function ScreenContent() {
  const [activeTab, setActiveTab] = useState('WORK');

  return (
    <div className="screen-ui">
      <div className="screen-topline">
        <span className="screen-brand"><span className="live-dot" /> FIELD / NOTES</span>
        <span className="screen-index">ENGINEERING PORTFOLIO&nbsp;&nbsp;—&nbsp;&nbsp;001</span>
      </div>

      <div className="screen-scroll">
        <section className="screen-hero">
          <div className="eyebrow">ENGINEERING STUDENT&nbsp; / &nbsp;2026</div>
          <h1>YOUR NAME<span className="blue-period">.</span></h1>
          <p className="hero-role">DESIGNING · BUILDING · TESTING</p>
          <p className="hero-copy">I turn ideas into working systems through thoughtful design, hands-on experimentation, and iteration.</p>
          <div className="hero-wave" aria-hidden="true">
            <svg viewBox="0 0 640 72" preserveAspectRatio="none">
              <defs>
                <linearGradient id="waveLine" x1="0" x2="1">
                  <stop offset="0" stopColor="#2878df" />
                  <stop offset="1" stopColor="#72c5ff" />
                </linearGradient>
              </defs>
              <path d="M0 36 H90 L108 36 L124 12 L141 60 L158 36 H220 L238 36 L255 21 L272 51 L290 36 H380 L397 36 L414 5 L432 67 L450 36 H520 L538 36 L555 23 L571 49 L589 36 H640" fill="none" stroke="url(#waveLine)" strokeWidth="2.5" />
              <path d="M0 36 H640" stroke="#2a5f9b" strokeWidth="0.7" strokeDasharray="3 8" opacity="0.55" />
            </svg>
          </div>
        </section>

        <nav className="screen-tabs" aria-label="Portfolio sections">
          {['WORK', 'ABOUT', 'CONTACT'].map((tab) => (
            <button key={tab} className={activeTab === tab ? 'screen-tab active' : 'screen-tab'} onClick={() => setActiveTab(tab)}>{tab}</button>
          ))}
        </nav>

        {activeTab === 'WORK' && (
          <section className="screen-section">
            <div className="section-heading"><span>SELECTED WORK</span><span>03 ENTRIES</span></div>
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-type">{project.type}</div>
                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <span className="project-arrow">↗</span>
              </article>
            ))}
          </section>
        )}

        {activeTab === 'ABOUT' && (
          <section className="screen-section text-section">
            <div className="section-heading"><span>ABOUT</span><span>PROFILE / 001</span></div>
            <h2>Curious by design.</h2>
            <p>I'm an engineering student interested in the space between analysis and making: understanding how systems work, designing solutions, and validating them through experiments.</p>
            <div className="about-grid">
              <div><span>FOCUS</span><strong>Product design<br/>Mechatronics<br/>Prototyping</strong></div>
              <div><span>TOOLS</span><strong>Fusion 360<br/>MATLAB / Python<br/>Lab equipment</strong></div>
            </div>
          </section>
        )}

        {activeTab === 'CONTACT' && (
          <section className="screen-section text-section">
            <div className="section-heading"><span>CONTACT</span><span>OPEN CHANNEL</span></div>
            <h2>Let's build something.</h2>
            <p>For engineering opportunities, collaborations, or questions about a project, get in touch.</p>
            <a className="contact-link" href="mailto:hello@example.com">hello@example.com <span>↗</span></a>
            <div className="contact-links"><a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div>
          </section>
        )}

        <footer className="screen-footer"><span>DESIGNED / BUILT / DOCUMENTED</span><span>© 2026 YOUR NAME</span></footer>
      </div>
    </div>
  );
}

export default function PortfolioScreen() {
  return (
    <group position={SCREEN.position} rotation={SCREEN.rotationDegrees.map((degrees) => degrees * Math.PI / 180)}>
      <Html transform occlude distanceFactor={SCREEN.distanceFactor} zIndexRange={[50, 0]}>
        <div
          className="screen-html-shell"
          style={{ width: `${SCREEN.htmlWidth}px`, height: `${SCREEN.htmlHeight}px` }}
          onPointerDown={(event) => event.stopPropagation()}
          onWheel={(event) => event.stopPropagation()}
        >
          <ScreenContent />
        </div>
      </Html>
    </group>
  );
}
