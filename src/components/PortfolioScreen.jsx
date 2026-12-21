import React, { useState } from 'react';
import { Html } from '@react-three/drei';
import { SCREEN } from '../config.js';

const projects = [
  {
    number: '01',
    title: 'Volumetric Display; Creates 3D Images',
    type: 'Mechatronics Project',
    summary: 'Over a couple weeks, I prototyped and built an ESP32-controlled volumetric display prototype using a rotating LED matrix, see some of the process and CAD files inside.',
    image: '/images/VDisplayIRL.jpeg',
    tags: ['CAD', 'Prototyping', 'Testing'],
  },
  {
    number: '02',
    title: 'Low Profile System for ACDF',
    type: 'Biomedical Engineering Internship Project',
    summary: 'I worked with spine surgeons to identify challenges with accessing certain levels of the cervical spine during ACDF procedures and designed thinner, more accessible plates to make implantation easier without compromising stability.',
    image: '/images/ACDFCover.png',
    tags: ['Arduino', 'Circuits', 'Soldering'],
  },
  {
    number: '03',
    title: "Chua's Circuit",
    type: 'ROBOTICS',
    summary: 'A short description of the robot or system and the main challenge you solved.',
    image: 'https://placehold.co/180x130/e5e7e4/4b5563?text=Project+03',
    tags: ['Controls', 'Motors', 'CAD'],
  },
  {
    number: '04',
    title: 'Software or Programming Project',
    type: 'SOFTWARE',
    summary: 'A short description of the program, tool, or process you built.',
    image: 'https://placehold.co/180x130/e5e7e4/4b5563?text=Project+04',
    tags: ['Python', 'Data', 'Automation'],
  },
  {
    number: '05',
    title: 'Research Project',
    type: 'RESEARCH',
    summary: 'A short description of the question you explored and what you found.',
    image: 'https://placehold.co/180x130/e5e7e4/4b5563?text=Project+05',
    tags: ['Research', 'Analysis', 'Writing'],
  },
  {
    number: '06',
    title: 'Personal Build',
    type: 'PERSONAL PROJECT',
    summary: 'A short description of something you built or experimented with on your own.',
    image: 'https://placehold.co/180x130/e5e7e4/4b5563?text=Project+06',
    tags: ['Fabrication', 'Design', 'Testing'],
  },
];

function ScreenContent() {
  const [activeTab, setActiveTab] = useState('WORK');
  const [selectedProject, setSelectedProject] = useState(null);

  function changeTab(tab) {
    setActiveTab(tab);
    setSelectedProject(null);
  }

  return (
    <div className="screen-ui">
      <div className="screen-topline">
        <span className="screen-brand">A Simple Engineering Portfolio - Zachary Aaron</span>
        <span className="screen-index">Last Updated December 2026ish</span>
      </div>

      <div className="screen-scroll">
        <section className="screen-hero">
          <div className="eyebrow">Cornell Duffield Engineering - ECE/MechE</div>
          <h1>Zachary Aaron</h1>
          <p className="hero-copy">
            Hi everyone! I built this website around a CAD model of my oscilloscope that I designed in Fusion for fun; this is a collection of some projects I've 
            worked on over the past couple years. Currently working on some more interesting projects! <b>Click on them to learn more.</b>
          </p>
        </section>

        <nav className="screen-tabs" aria-label="Portfolio sections">
          {['WORK', 'ABOUT', 'CONTACT'].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? 'screen-tab active' : 'screen-tab'}
              onClick={() => changeTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>

        {activeTab === 'WORK' && !selectedProject && (
          <section className="screen-section">
            <div className="section-heading">
              <span>PROJECTS</span>
              <span>06 ENTRIES</span>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <button
                  className="project-row"
                  key={project.number}
                  onClick={() => setSelectedProject(project)}
                >
                  <img className="project-thumb" src={project.image} alt={`${project.title} placeholder`} />
                  <span className="project-main">
                    <span className="project-type">{project.type}</span>
                    <span className="project-title">{project.title}</span>
                    <span className="project-summary">{project.summary}</span>
                  </span>
                  <span className="project-arrow">›</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'WORK' && selectedProject && (
          <section className="screen-section project-detail">
            <button className="back-button" onClick={() => setSelectedProject(null)}>
              ← Back to projects
            </button>
            <div className="section-heading">
              <span>PROJECT {selectedProject.number}</span>
              <span>{selectedProject.type}</span>
            </div>
            <h2>{selectedProject.title}</h2>
            <img className="detail-image" src={selectedProject.image} alt={`${selectedProject.title} placeholder`} />
            <p>{selectedProject.summary}</p>
            <h3>About this project</h3>
            <p>
              Over my internship at Mount Sinai’s BioDesign Engineering Lab, I was tasked with speaking with surgeons to identify areas of unmet clinical need and opportunities to improve existing medical devices. One case that stood out to me involved Anterior Cervical Discectomy and Fusion (ACDF), a procedure used to treat conditions such as degenerative disc disease, spinal stenosis, and cervical radiculopathy.

During conversations with spine surgeons, I learned that although ACDF is commonly performed in the middle of the cervical spine, operating at the upper and lower cervical levels can be particularly challenging. At these levels, surrounding anatomy, such as the mandible and sternum, can obstruct the surgeon’s view and limit access to the vertebrae. This makes it difficult to properly position and secure traditional anterior cervical plates, particularly in patients with short necks, barrel chests, or severe cervical lordosis.

Existing solutions, including low-profile and zero-profile implants, can make insertion easier by reducing the amount of space needed for instrumentation. However, these devices often rely on fewer fixation points, potentially compromising stability compared to traditional four-screw plates. This presented an opportunity to develop a hybrid implant that combined the accessibility of low-profile systems with the stability of a traditional cervical plate.

I worked on designing ACDF plates specifically for difficult-to-access cervical levels, including C2–C3 and C6–T1. My work involved determining the overall plate geometry and optimizing screw trajectories and insertion angles to accommodate the anatomical limitations surgeons encounter at these levels. I also collaborated with spine surgeons to refine the designs, focusing on making the implants thinner and easier to position and install using standard surgical instruments.

The goal of the project was to develop a plate that would allow surgeons to maintain stable fixation while improving accessibility at the upper and lower cervical spine, ultimately making technically challenging ACDF procedures easier to perform.
            </p>
            <h3>What I worked on</h3>
            <p>
              Describe your part in the project, the tools or materials you used, and anything you learned along the way.
            </p>
            <div className="project-tags">
              {selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </section>
        )}

        {activeTab === 'ABOUT' && (
          <section className="screen-section text-section">
            <div className="section-heading"><span>ABOUT</span><span>PROFILE</span></div>
            <h2>A little about me</h2>
            <p>
              Write a short introduction here. You can talk about what you study, what interests you,
              and the kinds of problems or projects you like working on.
            </p>
            <div className="about-grid">
              <div><span>INTERESTS</span><strong>Product design<br />Robotics<br />Prototyping</strong></div>
              <div><span>TOOLS</span><strong>CAD software<br />Python / Arduino<br />Workshop tools</strong></div>
            </div>
          </section>
        )}

        {activeTab === 'CONTACT' && (
          <section className="screen-section text-section">
            <div className="section-heading"><span>CONTACT</span><span>GET IN TOUCH</span></div>
            <h2>Contact</h2>
            <p>For questions, opportunities, or collaborations, send me an email.</p>
            <a className="contact-link" href="mailto:hello@example.com">hello@example.com ↗</a>
            <div className="contact-links">
              <a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN</a>
            </div>
          </section>
        )}

        <footer className="screen-footer">
          <span>MADE BY YOUR NAME</span>
          <span>© 2026</span>
        </footer>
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
