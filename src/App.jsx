
import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Monitor,
  BrainCircuit,
  Award,
  GraduationCap,
  BriefcaseBusiness,
  Sparkles,
  ExternalLink,
  MapPin,
  FileText
} from "lucide-react";

import "./App.css";

const CONTACT_EMAIL = "dharanipalpandi17@gmail.com";
const RESUME_URL = "/Dharani_Resume.pdf";

const projects = [
  {
    number: "01",
    title: "Movie Explorer",
    type: "FRONTEND DEVELOPMENT",
    description:
      "A responsive movie discovery experience with search, movie details, ratings and category filters, designed to make exploring films simple.",
    tags: ["React", "JavaScript", "CSS", "OMDb API"],
    tone: "coral",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200",
    link: "https://github.com/Dharani17-dharu/full-stack-module"
  },
  {
    number: "02",
    title: "E-Commerce Web App",
    type: "WEB DEVELOPMENT",
    description:
      "A clean shopping interface built around product discovery and a straightforward browsing experience.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    tone: "violet",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
    link: "https://github.com/Dharani17-dharu"
  },
  {
    number: "03",
    title: "ResumeIQ",
    type: "AI-POWERED PROJECT",
    description:
      "An AI resume analyser concept that helps review resume content and surface useful suggestions through a simple web interface.",
    tags: ["AI", "RAG", "Web App"],
    tone: "lime",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200",
    link: "https://github.com/Dharani17-dharu"
  },
  {
    number: "04",
    title: "Uyiran — Landslide Risk Monitoring",
    type: "INNOVATION PROJECT",
    description:
      "An AI-based early-warning and landslide-risk monitoring concept focused on supporting risk awareness in vulnerable regions.",
    tags: ["AI", "Flask", "Machine Learning", "SIH"],
    tone: "blue",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?w=1200",
    link: "https://github.com/Dharani17-dharu"
  },
  {
    number: "05",
    title: "AI Course Recommendation System",
    type: "AGENTIC AI PROJECT",
    description:
      "An AI-based learning assistant concept that considers a learner's interests and suggests relevant courses and learning paths.",
    tags: ["Agentic AI", "Gemini API", "Personalized Learning"],
    tone: "coral",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200",
    link: "https://github.com/Dharani17-dharu"
  }
];

const skillGroups = [
  {
    title: "Interface Craft",
    icon: Monitor,
    skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React"]
  },
  {
    title: "Code Foundations",
    icon: Code2,
    skills: ["Java basics", "Python basics"]
  },
  {
    title: "Ideas & Tools",
    icon: BrainCircuit,
    skills: ["AI concepts", "Responsive UI", "Git & GitHub"]
  }
];

const certificates = [
  "Cisco — Cybersecurity Essentials",
  "Cisco — Data Analytics Essentials",
  "Infosys — Programming in Java",
  "Web Development using Bootstrap"
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Portfolio message from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">

      <div className="top-glow top-glow-one" />
      <div className="top-glow top-glow-two" />

      {/* NAVIGATION */}
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">D.</span>
          <span>DHARANI P</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Projects", "Skills", "Journey", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}

          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              OPEN TO LEARNING & OPPORTUNITIES
            </div>

            <p className="hero-kicker">HELLO, I'M</p>

            <h1 className="hero-name">Dharani P</h1>

            <div className="hero-role">
              <span className="role-line" />
              Full Stack Developer
            </div>

            <p className="hero-description">
              I enjoy turning ideas into thoughtful digital experiences
              through clean design, front-end development and curiosity
              for emerging technology.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a
                className="button button-quiet"
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                  "Portfolio enquiry"
                )}`}
              >
                Get in touch <Mail size={16} />
              </a>

              <a
                className="button button-quiet"
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
              >
                <FileText size={16} /> View resume
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/Dharani17-dharu"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/dharani-p-969"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> LinkedIn
              </a>

              <span className="social-divider" />

              <span>
                <MapPin size={15} /> Tamil Nadu, India
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-orbit orbit-one" />
            <div className="photo-orbit orbit-two" />

            <div className="photo-frame">
              <img
                src="/dharani-profile.webp"
                alt="Professional portrait of Dharani P"
              />

              <div className="photo-caption">
                <span>DHARANI P</span>
                <span>CREATING WITH PURPOSE</span>
              </div>
            </div>

            <div className="float-card float-card-top">
              <Sparkles size={16} />
              <span>Curious by nature</span>
            </div>

            <div className="float-card float-card-bottom">
              <span className="mini-bars">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span>Always building</span>
            </div>

            <div className="hero-sticker">
              DESIGN
              <br />
              . DEVELOP
              <br />
              . LEARN
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        {/* INTRO STRIP */}
        <section className="intro-strip">
          <div className="strip-inner">
            <span>FRONT-END DEVELOPMENT</span>
            <b>✳</b>
            <span>CREATIVE PROBLEM SOLVING</span>
            <b>✳</b>
            <span>CONTINUOUS LEARNING</span>
            <b>✳</b>
            <span>BUILDING WITH PURPOSE</span>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section
          className="content-section about-section section-wrap"
          id="about"
        >
          <div className="section-label">
            <span>01</span> / A LITTLE ABOUT ME
          </div>

          <div className="about-grid">
            <h2>
              Building with
              <br />
              <span className="gradient-text">curiosity.</span>
            </h2>

            <div className="about-copy">
              <p className="lead">
                I'm Dharani, a Computer Science and Engineering student
                who enjoys creating useful, engaging and user-friendly
                web experiences.
              </p>

              <p>
                My strongest interest is front-end development. I like
                working with HTML, CSS, JavaScript and Bootstrap, and
                I'm continuously improving my skills by building
                projects and exploring new technologies.
              </p>

              <p>
                I value clear communication, teamwork and learning by
                doing. I'm looking forward to opportunities where I
                can contribute, grow and turn ideas into practical
                solutions.
              </p>

              <div className="about-facts">
                <div>
                  <strong>08.0</strong>
                  <span>CGPA / 10</span>
                </div>

                <div>
                  <strong>2024–28</strong>
                  <span>B.E. CSE</span>
                </div>

                <div>
                  <strong>4+</strong>
                  <span>PROJECTS & IDEAS</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="content-section projects-section" id="projects">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <div className="section-label">
                  <span>02</span> / SELECTED WORK
                </div>

                <h2>
                  Ideas into{" "}
                  <span className="gradient-text">experiences.</span>
                </h2>
              </div>

              <p>
                A selection of projects and concepts I've worked on while
                learning, experimenting and building.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((project) => (
                <article
                  className={`project-card ${project.tone}`}
                  key={project.number}
                >
                  <div className="project-art">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-image"
                      loading="lazy"
                    />
                  </div>

                  <div className="project-info">
                    <div className="project-type">{project.type}</div>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="tag-list">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View project <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="github-note">
              <Github size={19} />
              <span>More experiments and code on GitHub</span>

              <a
                href="https://github.com/Dharani17-dharu"
                target="_blank"
                rel="noreferrer"
              >
                Visit profile <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section
          className="content-section skills-section section-wrap"
          id="skills"
        >
          <div className="section-label">
            <span>03</span> / MY TOOLKIT
          </div>

          <div className="section-heading">
            <h2>
              What I Build
              <br />
              <span className="gradient-text">& Explore.</span>
            </h2>

            <p>
              A mix of creative thinking, practical coding and curiosity
              that shapes the way I build.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map(({ title, icon: Icon, skills }, index) => (
              <div className="skill-card" key={title}>
                <div className={`skill-icon skill-icon-${index}`}>
                  <Icon size={22} />
                </div>

                <h3>{title}</h3>

                <div className="skill-pills">
                  {skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* JOURNEY SECTION */}
        <section className="content-section journey-section" id="journey">
          <div className="section-wrap">
            <div className="section-label">
              <span>04</span> / THE JOURNEY SO FAR
            </div>

            <div className="journey-grid">
              <div>
                <h2>
                  Learning.
                  <br />
                  <span className="gradient-text">Growing.</span>
                  <br />
                  Creating.
                </h2>

                <p className="journey-sub">
                  Every experience adds a new perspective. Here's a
                  snapshot of my academic and learning journey.
                </p>
              </div>

              <div className="timeline">
                <div className="timeline-item">
                  <span className="timeline-dot purple" />

                  <div className="timeline-date">2024 — 2028</div>

                  <h3>B.E. Computer Science and Engineering</h3>

                  <p>Kamaraj College of Engineering and Technology</p>

                  <span className="timeline-meta">
                    <GraduationCap size={15} />
                    Undergraduate education
                  </span>
                </div>

                <div className="timeline-item">
                  <span className="timeline-dot coral-dot" />

                  <div className="timeline-date">15-DAY INTERNSHIP</div>

                  <h3>Mobile App Development</h3>

                  <p>
                    Hands-on learning through a Flutter-based
                    e-commerce application project.
                  </p>

                  <span className="timeline-meta">
                    <BriefcaseBusiness size={15} />
                    Internship experience
                  </span>
                </div>

                <div className="timeline-item">
                  <span className="timeline-dot lime-dot" />

                  <div className="timeline-date">CERTIFICATIONS</div>

                  <h3>Continuous learning</h3>

                  <p>{certificates.join(" · ")}</p>

                  <span className="timeline-meta">
                    <Award size={15} />
                    Courses & certificates
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATES SECTION */}
        <section className="content-section certificates-section section-wrap">
          <div className="section-label">
            <span>05</span> / CERTIFICATES
          </div>

          <div className="certificate-list">
            {certificates.map((certificate, index) => (
              <div className="certificate-row" key={certificate}>
                <span>0{index + 1}</span>
                <strong>{certificate}</strong>
                <Award size={18} />
              </div>
            ))}
          </div>
        </section>

        {/* PROFESSIONAL CONTACT SECTION */}
        <section className="contact-section section-wrap" id="contact">

          <div className="section-label">
            <span>06</span> / CONTACT
          </div>

          <div className="contact-layout">

            {/* LEFT CONTENT */}
            <div className="contact-left">

              <p className="contact-overline">
                HAVE A PROJECT OR OPPORTUNITY?
              </p>

              <h2>
                Let's start a
                <br />
                <span className="gradient-text">conversation.</span>
              </h2>

              <p className="contact-description">
                I'm always interested in connecting with people,
                exploring opportunities and discussing ideas.
                Feel free to reach out. I'd love to hear from you.
              </p>

              <div className="contact-details">

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="contact-detail"
                >
                  <span className="contact-detail-icon">
                    <Mail size={20} />
                  </span>

                  <span className="contact-detail-text">
                    <small>EMAIL ADDRESS</small>
                    <strong>{CONTACT_EMAIL}</strong>
                  </span>

                  <ArrowUpRight size={17} />
                </a>

                <a
                  href="https://www.linkedin.com/in/dharani-p-969"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-detail"
                >
                  <span className="contact-detail-icon">
                    <Linkedin size={20} />
                  </span>

                  <span className="contact-detail-text">
                    <small>CONNECT WITH ME</small>
                    <strong>LinkedIn Profile</strong>
                  </span>

                  <ArrowUpRight size={17} />
                </a>

                <a
                  href="https://github.com/Dharani17-dharu"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-detail"
                >
                  <span className="contact-detail-icon">
                    <Github size={20} />
                  </span>

                  <span className="contact-detail-text">
                    <small>EXPLORE MY WORK</small>
                    <strong>GitHub Profile</strong>
                  </span>

                  <ArrowUpRight size={17} />
                </a>

              </div>

              <div className="contact-availability">
                <span className="status-dot" />
                Open to learning and opportunities
              </div>

            </div>

            {/* RIGHT FORM */}
            <div className="contact-right">

              <div className="contact-form-heading">
                <span className="form-number">01 / SEND A MESSAGE</span>
                <h3>Get in touch.</h3>
                <p>Fill in the details below and let's connect.</p>
              </div>

              <form
                className="contact-form"
                onSubmit={handleContactSubmit}
              >

                <div className="form-field">
                  <label htmlFor="contact-name">YOUR NAME</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">EMAIL ADDRESS</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">MESSAGE</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me about your project or opportunity..."
                    rows="5"
                    required
                  />
                </div>

                <button type="submit" className="contact-submit">
                  Send Message
                  <ArrowUpRight size={18} />
                </button>

                <p className="form-note">
                  <Mail size={14} />
                  Your message will open in your email application.
                </p>

              </form>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">D.</span>
          <span>DHARANI P</span>
        </a>

        <span>
          Designed & built with curiosity. ·{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </span>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>

    </div>
  );
}

export default App;
