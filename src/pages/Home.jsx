import { useState } from "react";
import heroImg from "../assets/hero.png";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import { categories, projects } from "../data/projects";
import { skillGroups } from "../data/skills";

const external = {
  github: "https://github.com/codevansh",
  linkedin: "https://linkedin.com/in/vanshrmehta",
};

function SectionHeading({ label, title, note }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-line" />
          {label}
        </p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-profile">
        <div className="portrait-frame">
          <img src={heroImg} alt="Portrait of Vansh Mehta" />
          <span className="portrait-mark">VM</span>
        </div>
        <div className="profile-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            AVAILABLE FOR OPPORTUNITIES
          </p>
          <h1>
            Vansh Mehta
            <span>.</span>
          </h1>
          <p className="profile-title">Computer Engineering Undergraduate</p>
          <p className="profile-title">Full Stack Developer and Data Scientist</p>
          <p className="profile-focus">
            Data Science
            <i>·</i>
            Machine Learning
            <i>·</i>
            Full Stack
          </p>
          <div className="social-row">
            <a href={external.github} target="_blank" rel="noreferrer">
              GitHub
              <span>↗</span>
            </a>
            <a href={external.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
      <div className="hero-intro">
        <p className="eyebrow">
          A LITTLE ABOUT ME
          <span className="eyebrow-line" />
        </p>
        <h2>
          Building ideas
          <br />
          into <em>reality.</em>
        </h2>
        <p className="intro-text">
          I'm a computer science student who enjoys turning thoughtful ideas
          into practical software and data-driven solutions. I'm curious about
          how machine learning and well-crafted digital products can make
          everyday experiences better.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#projects">
            Explore my work
          </a>
          <a className="button button-light" href="#contact">
            Get in touch <span>↗</span>
          </a>
          <a
            className="button button-light"
            href="/resume.pdf"
            download="Vansh-Mehta-Resume.pdf"
          >
            Download resume <span>↓</span>
          </a>
        </div>
        <div className="hero-footnote">
          <span>BASED IN MUMBAI, INDIA</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [active, setActive] = useState("All");
  const shown =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);
  return (
    <section className="section-shell projects-section" id="projects">
      <SectionHeading
        label="ALL PROJECTS"
        title={
          <>
            Ideas, made
            <em>tangible.</em>
          </>
        }
        note="A collection of things I've built, explored, and learned along the way."
      />
      <div
        className="filter-row"
        role="group"
        aria-label="Filter projects by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-chip ${active === category ? "active" : ""}`}
            onClick={() => setActive(category)}
            aria-pressed={active === category}
          >
            {category}
            <span>
              {category === "All"
                ? projects.length
                : projects.filter((project) => project.category === category)
                    .length}
            </span>
          </button>
        ))}
      </div>
      <div className="project-grid">
        {shown.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
      <div className="projects-foot">
        <span>SHOWING {shown.length} PROJECTS</span>
        <span>MORE CURIOSITY, MORE TO COME ↗</span>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-shell">
        <SectionHeading
          label="MY TOOLKIT"
          title={
            <>
              Curious by nature.
              <br />
              <em>Building by choice.</em>
            </>
          }
          note="Tools I use to take an idea from a first question to a working solution."
        />
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.number}>
              <div className="skill-card-top">
                <span>{group.number}</span>
              </div>
              <h3>{group.name}</h3>
              <div className="skill-pills">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="skills-bottom">
          <span>ALWAYS LEARNING SOMETHING NEW</span>
          <span>
            PYTHON
            <i>·</i>
            JAVASCRIPT
            <i>·</i>
            CURIOSITY
          </span>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-shell experience-section" id="experience">
      <SectionHeading
        label="THE PATH SO FAR"
        title={
          <>
            Experience &amp; <em>Education.</em>
          </>
        }
        note="A few milestones in my academic and professional journey."
      />
      <div className="timeline">
        <article className="timeline-item">
          <div className="timeline-date">
            <span className="timeline-period">2025–Present</span>
            <span className="timeline-meta">Internship</span>
            <span className="timeline-status">Present</span>
          </div>
          <div className="timeline-marker" />
          <div className="timeline-content">
            <p className="timeline-kicker">Zaalima Development Pvt. Ltd.</p>
            <h3>Data Science &amp; Machine Learning Intern</h3>
            <h4>AI-Powered Contract Intelligence &amp; Risk Scoring</h4>
            <p>
              Contributing to an intelligent contract analysis system that
              applies document processing, machine learning and NLP techniques
              to extract relevant information and assess potential contractual
              risks.
            </p>
            <div className="tag-row">
              <span className="tag">Machine Learning</span>
              <span className="tag">NLP</span>
              <span className="tag">Contract Intelligence</span>
              <span className="tag">Python</span>
            </div>
          </div>
        </article>
        <article className="timeline-item">
          <div className="timeline-date">
            <span className="timeline-period">2023–2027</span>
            <span className="timeline-meta">Undergraduate</span>
            <span className="timeline-status">Education</span>
          </div>
          <div className="timeline-marker" />
          <div className="timeline-content">
            <p className="timeline-kicker">Universal College of Engineering</p>
            <h3>B.E. Computer Engineering</h3>
            <p>
              Building a foundation in computer engineering while exploring data
              science, artificial intelligence, machine learning and full-stack
              development through coursework and practical projects.
            </p>
            <div className="tag-row">
              <span className="tag">Computer Engineering</span>
              <span className="tag">Undergraduate</span>
              <span className="tag">UCOE</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name")?.toString() ?? "";
    const email = formData.get("email")?.toString() ?? "";
    const message = formData.get("message")?.toString() ?? "";
    const subject = `Portfolio inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:vanshmehta0304@gmail.com?${new URLSearchParams(
      { subject, body },
    )}`;
  }
  return (
    <section className="contact-section" id="contact">
      <div className="section-shell contact-inner">
        <div className="contact-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            LET'S CONNECT
          </p>
          <h2>
            Have a good
            <br />
            idea? <em>Let's talk.</em>
          </h2>
          <p>
            I'm always open to thoughtful conversations, interesting projects,
            and opportunities to learn together.
          </p>
          <a className="email-link" href="mailto:vanshmehta0304@gmail.com">
            vanshmehta0304@gmail.com
            <span>↗</span>
          </a>
          <div className="social-row">
            <a href={external.github} target="_blank" rel="noreferrer">
              GitHub
              <span>↗</span>
            </a>
            <a href={external.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
              <span>↗</span>
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="form-kicker">
            SEND A NOTE
            <span>01 03</span>
          </p>
          <label>
            Your name
            <input
              name="name"
              placeholder="How should I address you?"
              required
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            A little about it
            <textarea
              name="message"
              rows="3"
              placeholder="What's on your mind?"
              required
            />
          </label>
          <button className="button button-sand" type="submit">
            Open your email app ↗
          </button>
          <p className="form-note" aria-live="polite">
            Your message will open in your email app, ready to send.
          </p>
        </form>
      </div>
      <div className="contact-bottom section-shell">
        <span>GOOD THINGS START WITH A HELLO.</span>
        <span>© {new Date().getFullYear()} VANSH MEHTA</span>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="section-divider" />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
