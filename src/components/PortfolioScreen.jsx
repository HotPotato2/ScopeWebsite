import React, { useState } from 'react';
import { Html } from '@react-three/drei';
import { SCREEN } from '../config.js';
const projects = [
  {
    number: '01',
    title: 'Volumetric Display',
    type: 'Mechatronics Project',
    summary: 'Over a couple weeks in my dorm, I prototyped and built an ESP32-controlled volumetric display prototype using a rotating LED matrix.',
    image: `/images/VDisplayIRL.jpeg`,

    content: [
      {
        heading: 'Overview',
        text: 'A volumetric display is a type of display that creates the illusion of a 3D image by projecting light at different positions in physical space. For this project, I built a spinning LED display using an 8x8 LED matrix, motors, and a slip ring. By rotating the matrix at high speeds and using an ESP32 to precisely control when each LED flashes, I could display different slices of an image as the matrix moved through space. When timed correctly, these flashes combine to create the appearance of a three-dimensional image floating in the air, even though the display itself is just a single two-dimensional LED matrix.'
      },
      {
        heading: 'First Prototype and some parts',
        text: 'The CAD model of my first prototype that completely fell apart when I tried to spin it. Realized I had to redesign everything with better tolerance, add a top support with bearings, and add a mechanism to tighten the pulley belt. The image on the right is the top support bracket in the next design I made.',
        mediaColumns: 3,
        media: [
          {
            type: 'image',
            src: '/images/VDisplayV1.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/VDisplayV1IRL.jpeg',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/StabilityRing.png',
            width: '100%', 
          }
        ]
      },
      {
        heading: 'Most Recent CAD Prototype',
        text: "Going into this project, I had no prior experience with C++, so a big part of the process was teaching myself how to program the ESP32 and communicate with the LED matrices. I used VSCode with PlatformIO for all of the programming. Before jumping straight into the volumetric display, I decided to start using a couple of joysticks to program the classic game Snake onto one of the LED matrices. This ended up being a great way to learn the language and understanding how the matrix worked. One of the biggest problems I ran into was figuring out why the LED matrices weren't consistently responding to the ESP32. After a lot of troubleshooting, I eventually realized that the matrices and ESP32 needed to share a common ground. Without it, the signals were unreliable, which caused all sorts of problems that took me a while to track down. I ended up soldering the wires together to make the connections more reliable. Since the initial prototype, I've made several mechanical improvements as well. I added bearings to the top and bottom sections of the assembly to reduce friction and make the rotation smoother and quieter. I also redesigned the mounting brackets to better secure the motors, electronics, and other components. Each iteration involved a lot of testing and small adjustments, since even minor issues with vibration, alignment, or wiring became much more noticeable once everything was spinning.",
        image: `/images/VDisplayAssembly.png`
      },
      {
        mediaColumns: 3,
        media: [
          {
            type: 'image',
            src: '/images/VDisplaySectionAnalysis.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/VDisplayLEDClamp.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/VDisplayBase.png',
            width: '100%', 
          }
        ]
      },
      {
        heading: 'Most Recent Assembly',
        text: "I know it looks like a bit of a mess of wires, but as it is still in the prototyping phase, I haven't yet soldered the wires onto the buck converter and I still need the breadboard on the left to make 3 voltage dividers so I can feed the 5V signal from the BLDC motor driver into the input pins of my ESP32 which expect a 3.3V signal." ,
        image: `/images/VDisplayIRL.jpeg`
      },
      {
        heading: 'Video of First Static Image (click)',
        media: [
          {
            type: "video",
            src: "/videos/VDisplay.mp4",
            width: "100%"
          }
        ]
      }
    ],

    tags: ['']
  },

  {
    number: '02',
    title: 'Low Profile System for ACDF',
    type: 'Biomedical Engineering Internship Project',
    summary: 'I worked with spine surgeons to identify challenges with accessing certain levels of the cervical spine during ACDF procedures.',

    image: `/images/ACDFCover.png`,

    content: [
      {
        heading: 'Background',
        text: "Over my internship at Mount Sinai's BioDesign Engineering Lab, I was tasked with speaking with surgeons to identify opportunities to improve existing medical devices. One case that stood out to me was about a procedure called Anterior Cervical Discectomy and Fusion (ACDF), where multiple vertebrae of the spine are fused together. It is used to treat conditions such as degenerative disc disease, spinal stenosis, and other issues with the discs. During conversations with spine surgeons, I learned that although ACDF is commonly performed in the middle of the cervical spine, operating at the upper and lower cervical levels can be particularly challenging. At these levels, surrounding anatomy, such as the mandible and sternum, can obstruct the surgeon’s view and limit access to the vertebrae. This makes it difficult to properly position and secure existing versions of the ACDF plates, particularly in patients with short necks or barrel chests."
      },
      {
        heading: 'First Drawings',
        text: 'I started by sketching out what I thought the hybrid plate could look like and then turned those ideas into an initial model. After putting together the first design, I met with the surgeon to go over the idea and talk about how it would actually be used during surgery. During that meeting, he brought up the idea of making one side of the plate zero-profile, so that it would sit in between the vertebrae instead of sticking out from the front.',
        image: `/images/ACDFV1Assembly.png`,
        imageWidth: '70%'
      },
      {
        heading: 'Subsequent Designs',
        text: "For the next version, I started incorporating this feedback and experimenting with different ways to attach the plate and position the screws. One of my earlier designs had two separate screw heads, but after discussing it with the surgeon, I learned that many existing ACDF plates use a locking mechanism to prevent the screws from backing out after implantation. This led to my third version, which incorporated a locking mechanism while keeping the hybrid profile. I brought this version back to the surgeon, and he was happy with the direction it was going in.",
        mediaColumns: 3,
        media: [
          {
            type: 'image',
            src: '/images/ACDFV2.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/ACDFV1Spine.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/ACDFV2IRL.jpeg',
            width: '100%', 
          }
        ]
      },
      {
        heading: 'Final Designs',
        text: "Once I had a design that the surgeon was happy with, I spent a lot of time researching existing ACDF plates and comparing their dimensions, screw configurations, and locking mechanisms. I wanted to make sure that what I was designing was actually realistic and could be manufactured. I also continued adjusting the plate thickness and screw angles to make the implant as low-profile as possible without interfering with the screws or locking mechanism. One thing I didn't fully appreciate going into the project was how much of biomedical engineering involves justifying every little decision. It wasn't necessarily about coming up with a completely new design, but understanding why each feature needed to be there and making sure it would work in practice. I had to think about everything from how the surgeon would reach the screws to whether the instruments could fit around the plate and whether the final dimensions made sense compared to existing implants. A lot of the work was going back and forth between the CAD model, existing devices, and feedback from the surgeon until the design started to come together.",
        mediaColumns: 2,
        media: [
          {
            type: 'image',
            src: '/images/selfie.jpeg',
            width: '60%', 
          },
          {
            type: 'image',
            src: '/images/ACDFTop.png',
            width: '100%', 
          }
        ]
      },
      {
        mediaColumns: 3,
        media: [
          {
            type: 'image',
            src: '/images/ACDFV3Section.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/ACDFFront.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/ACDFSide.png',
            width: '100%', 
          }
        ]
      },
      {
        heading: "Final Video I made using Fusion animation for BioDesign's intern demo day! (click)",
        media: [
          {
            type: "video",
            src: "/videos/ACDFVid.mp4",
            width: "100%"
          }
        ]
      }
    ],

    tags: ['']
  },

  {
    number: '03',
    title: "Chua's Circuit",
    type: 'Playing Around With Electronics',
    summary: 'For fun, I built Chua’s circuit, exploring how a simple arrangement of electronic components can produce complex, seemingly random behavior',
    image: `/images/ChuaCover.png`,

    content: [
      {
        heading: 'Overview',
        text: 'In a world full of unpredictable events, the idea that computers are unable to produce random numbers always felt so alien to me. When I took a cybersecurity class during my senior year of high school and worked on encryption algorithms, the topic of computer randomness in the context of cryptography became incredibly important. I remember being blown away that companies like Cloudflare use pictures of a wall of lava lamps as a starting point for creating secure encryption keys for their clients. Later, as I realized I wanted to learn about and build electronics, a first project that seemed interesting to me was building a circuit that generates complex and unpredictable outputs despite being built from completely deterministic components. Wanting to see complex behavior emerge from simple hardware, I set out to build and completely understand Chua’s circuit, a simple deterministic chaos generator, with the added bonus of a cool pattern visible on my scope. I got a copy of The Art of Electronics shortly thereafter and started reading through the relevant sections, hoping to avoid following any sort of tutorials and instead understand how the circuit works as I built it. As one of my first electronics projects, my first challenge was translating the schematic into a working breadboard circuit. I had to learn how to read the pinout diagrams for the opamps and understand how to avoid frying them. I learned that troubleshooting is a process of narrowing things down and that instead of changing several things at once, it is much more useful to check each connection with a multimeter and really understand what each part should be doing. More generally, I learned so much about how to look at a wider circuit in discrete components and predict how each section is supposed to behave. Eventually, seeing the circuit produce the chaotic patterns Id been reading about made the troubleshooting worthwhile, and that process taught me so much about what I love about engineering.'
      },
      {
        heading: 'Setup & Diagrams',
        mediaColumns: 2,
        media: [
          {
            type: 'image',
            src: '/images/ChuaDesk.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/ChuaDiagram.png',
            width: '100%', 
          },
        ]
      },
      {
        heading: 'Some good images of the double-scroll attractor',
        mediaColumns: 3,
        media: [
          {
            type: 'image',
            src: '/images/Chua1.jpg',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/Chua2.jpg',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/Chua3.jpg',
            width: '100%', 
          }
        ]
      },
    ],

    tags: ['']
  },

  {
    number: '04',
    title: 'Davinci Endoloop & Periscope Testing Kit',
    type: 'Biomedical Engineering Internship Project',
    summary: 'I designed an endoloop compatible with the DaVinci surgery robot, and a testing kit for a hematoma drainage device',
    image: `/images/Endoloop2.png`,

    content: [
      {
        heading: 'Periscope Testing Kit',
        text: "I helped another engineer by making a testing kit for a device called the Periscope Access Port, which is designed to make removing blood clots from around the brain less invasive. These blood clots, called subdural hematomas, can put pressure on the brain and need to be removed. Traditionally, surgeons either make a relatively large opening in the skull or use a smaller hole and try to remove the clot through it. The challenge with the smaller approach is that it can be difficult to reach and completely remove the blood clot. The Periscope was designed to solve this problem by giving surgeons a way to insert multiple instruments through a small opening in the skull and maneuver them along its inner surface. I was tasked with designing and building a testing kit that would allow the engineer to experiment with the device.",
        mediaColumns: 3,
        media: [
          {
            type: 'image',
            src: '/images/PrintedBrain.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/PrintedPelvis.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/PeriscopeIRL.jpeg',
            width: '100%', 
          }
        ]
      },
      {
        heading: 'Development',
        text: 'Some more pictures of the files I designed for the Testing kit',
        mediaColumns: 3,
        media: [
          {
            type: 'image',
            src: '/images/PeriscopeCAD.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/PeriscopeBore.png',
            width: '100%', 
          },
          {
            type: 'image',
            src: '/images/PeriscopeCavity.png',
            width: '100%', 
          }
        ]
      },
      {
        heading: 'Da Vinci Endoloop',
        text: "One of the projects that got me interested in medical device design started while I was scrubbed in on a surgery, standing right beside the patient and watching the Da Vinci surgical robot's camera feed as a surgeon performed a gallbladder removal. Before removing the gallbladder, the surgeon needed to tie off several blood vessels to prevent internal bleeding. Normally, this would be done using a device called an endoloop, which uses a pre-tied suture and slip knot to secure blood vessels. However, the Da Vinci robot didn't have a compatible endoloop and instead relied on a plastic clip applicator. I watched as the surgeon struggled to secure one of the larger blood vessels with the clips, and started thinking about whether I could design an endoloop that worked directly with the robotic instrument. I began designing a small prototype that could attach to the robot's clamp, fit through its quarter-inch instrument tube, and be controlled externally by the surgeon. The next morning, I printed my first prototype at the workshop and used an extra Da Vinci instrument arm to check the sizing and fit. I then started practicing with it on model human tissue to see how the loop would deploy and tighten in practice. Over the following weeks, I went through several rounds of prototyping and adjustments, refining the mechanism and figuring out how to make it work reliably with the robotic arm. Eventually, I returned to the same surgeon and tested the design using the actual laparoscopic surgical robot.",
        mediaColumns: 2,
        media: [
          {
            type: 'image',
            src: `/images/Endoloop.png`,
            width: '100%', 
          },
          {
            type: 'image',
            src: `/images/EndoloopModel.png`,
            width: '100%', 
          }
        ]
      }
    ],

    tags: ['']
  },

  {
    number: '05',
    title: 'Fire-Seeking Robot',
    type: 'Quick Summer Project',
    summary: 'As a part of a short summer program a couple years ago, I made a (pretty basic) robot that goes around a maze looking for fire, and uses a large paddle to put out the fire',
    image: `/images/FireCAD.png`,

    content: [
      {
        heading: 'Design',
        text: 'I designed this robot around having as many laser cut parts as possible, and used 3D printing for the brackets to attatch the motors and the sensors, as well as for the main paddle.',
        mediaColumns: 2,
        media: [
          {
            type: 'image',
            src: `/images/FireCADSide.jpg`,
            width: '100%', 
          },
          {
            type: 'image',
            src: `/images/FireBottom.jpeg`,
            width: '100%', 
          }
        ]
      },
      
      {
        heading: 'Video of Fire Reaction (click)',
        text: 'In practice, the robot carried a damp cloth and autonomously navigated through a maze, using distance sensors underneath to detect walls and obstacles and wheel encoders to track its movement and build an internal map of the maze. Once it had mapped out its surroundings, it searched for fires placed throughout the maze and used the damp cloth to extinguish them. The goal was to have the robot complete the entire process on its own, from navigating and mapping an unfamiliar environment to locating and putting out each fire. This is a short clip of how the robot put out a fire, I could not find videos of the maze.',
        media: [
          {
            type: 'video',
            src: `/videos/FireRobot.mp4`,
            width: '100%', 
          },
        ]
      }
    ],

    tags: ['']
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
          <div className="eyebrow">
            <img
              src={`/images/cornell.png`}
              alt="Cornell logo"
              style={{ width: '70px', height: '70px', objectFit: 'contain', verticalAlign: 'middle', marginRight: '7px' }}
            />
            Cornell Duffield Engineering - ECE/MechE</div>
          <h1>Zachary Aaron
          </h1>
          
          <p className="hero-copy">
            Hi everyone! I built this website around a CAD model of my oscilloscope that I designed in Fusion for fun; this is a collection of some projects I've 
            worked on over the past couple years. <b>Click on them to learn more.</b>
          </p>
        </section>

        <nav className="screen-tabs" aria-label="Portfolio sections">
          {['WORK', 'ABOUT', 'CONTACT', 'RECOMMENDATION LETTER'].map((tab) => (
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
              <span>5 ENTRIES</span>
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
            {selectedProject.content.map((section, index) => (
              <div className="project-content-section" key={index}>
                <h3>{section.heading}</h3>
                <p>{section.text}</p>
                {section.media && (
                  <div
                    className="project-media"
                    style={{
                      gridTemplateColumns: `repeat(${section.mediaColumns || 2}, minmax(0, 1fr))`
                    }}
                  >
                    {section.media.map((item, i) => (
                      <div className="project-media-item" key={i}>

                        {item.type === 'video' ? (
                          <video
                            controls
                            preload="metadata"
                            style={{
                              width: item.width || '100%',
                              height: item.height || 'auto',
                              objectFit: item.fit || 'contain'
                            }}
                          >
                            <source src={item.src} type="video/mp4" />
                          </video>
                        ) : (
                          <img
                            src={item.src}
                            alt={item.caption || section.heading}
                            style={{
                              width: item.width || '100%',
                              height: item.height || 'auto',
                              objectFit: item.fit || 'contain'
                            }}
                          />
                        )}

                        {item.caption && (
                          <span className="project-media-caption">
                            {item.caption}
                          </span>
                        )}

                      </div>
                    ))}
                  </div>
                )}

              {!section.media && section.image && (
                <img
                  className="project-content-image"
                  src={section.image}
                  alt={section.heading}
                  style={{
                    width: section.imageWidth || '100%',
                    height: section.imageHeight || 'auto',
                    objectFit: 'contain'
                  }}
                />
              )}

              </div>
            ))}
            <div className="project-tags">
              {selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </section>
        )}

        {activeTab === 'ABOUT' && (
          <section className="screen-section text-section">
            <div className="section-heading"></div>
            <h2>A little about me</h2>
            <p>
              I'm an engineering student at Cornell who loves building things, figuring out how stuff works, and getting way too invested in random projects. 
              Outside of engineering, I'm pretty much always climbing. I've been climbing for years, competing in USA Climbing youth events, and spending a lot of time at the gym. I also love introducing 
              other people to the sport and helping beginners find their footing (literally!).
            </p>
            <img
              src={`/images/Climbing.png`}
              alt="Climbing Pic"
              style={{ width: '200px', height: '240px', objectFit: 'cover', verticalAlign: 'middle', marginRight: '30px' }}
            />
            <img
              src={`/images/PortSelfie.jpeg`}
              alt="Selfie Pic"
              style={{ width: '200px', height: '240px', objectFit: 'cover', verticalAlign: 'middle', marginRight: '30px' }}
            />
            <p>
              I also really enjoy doing STEM-related outreach, and I've organized and led initiatives across NYC and internationally,
              working with schools, museums, and community organizations to introduce students
              to engineering, robotics, and design.
            </p>
            <p>
            <ul>
              <li>
                <strong>Elementary School Workshops:  </strong>
                I reconnected with my former elementary school teachers to lead classroom
                demonstrations introducing students to sensors, motors, and basic robotics.
              </li>

              <li>
                <strong>New York Hall of Science:  </strong>
                Had a great time working with museum staff to develop and run an engineering
                activity for family STEM days, where I engaged hundreds of children in hands-on
                STEM exploration.
              </li>

              <li>
                <strong>International CAD Education:  </strong>
                Developed and taught a 10-week CAD course for students in the Philippines,
                introducing 3D modeling and guiding students through their own design projects.
              </li>

              <li> 
                <strong>Puerto Rico Robotics Mentorship:     </strong>
                Held weekly meetings with a robotics team in Puerto Rico, providing guidance
                on team organization, management, and collaboration.
              </li>
            </ul>
            </p>
            <div className="about-grid">
              <div><span>INTERESTS</span><strong>Product design<br />Robotics<br />Prototyping</strong></div>
              <div><span>TOOLS</span><strong>CAD software<br />Python / Arduino<br />Workshop tools</strong></div>
            </div>
          </section>
        )}

        {activeTab === 'CONTACT' && (
          <section className="screen-section text-section">
            <h2></h2>
            <p>For questions, opportunities, or collaborations, please send me an email!</p>
            <a className="contact-link" href="mailto:zacharyaa23@gmail.com">zacharyaa23@gmail.com ↗</a>
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/zachary-aaron-57945332a/" rel="noreferrer">LINKEDIN</a>
            </div>
          </section>
        )}

        {activeTab === 'RECOMMENDATION LETTER' && (
          <section className="screen-section text-section">
            <h2>Recommendation Letter</h2>
            <p>From my first internship!</p>
            <img
              src={`/images/RecLetter.png`}
              alt="RecLetter"
              style={{ width: '1500px', height: '2000px', objectFit: 'cover', border: '9px solid #000', verticalAlign: 'middle', marginRight: '30px' }}
            />
          </section>
        )}

        <footer className="screen-footer">
          <span>Made by Zachary Aaron (with help from Claude)</span>
          <span></span>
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
