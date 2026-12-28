import React from "react";
import Eyes from "./Eyes";
import card from "./assets/eyepal-card.png";
import home from "./assets/eyepal-home.png";
import {
  person,
  eyepal,
  projects,
  projectsNote,
  experience,
  education,
  writing
} from "./portfolio";

const Out = ({url, children}) => (
  <a href={url} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

export default function App() {
  return (
    <>
      <header className="top wrap">
        <a className="name" href="#top">
          {person.name}
        </a>
        <nav aria-label="Sections">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <h1>{person.headline}</h1>
          <p>{person.intro}</p>
          <p className="links">
            <Out url={person.resume}>Resume (PDF)</Out>
            {person.links.map(link => (
              <Out key={link.url} url={link.url}>
                {link.label}
              </Out>
            ))}
          </p>
        </section>

        <section id="projects" aria-label="Projects">
          <div className="eyepal">
            <div className="wrap eyepal-grid">
              <div>
                <Eyes />
                <h2>{eyepal.title}</h2>
                <p className="lead">{eyepal.summary}</p>
                <p>{eyepal.detail}</p>
                <p className="links">
                  {eyepal.links.map(link => (
                    <Out key={link.url} url={link.url}>
                      {link.label}
                    </Out>
                  ))}
                </p>
              </div>
              <div className="shots">
                <img
                  className="shot-home"
                  src={home}
                  width="1020"
                  height="1044"
                  alt="EyePal's popup: 12:33 until the next break, 7 breaks today, and a small tree"
                />
                <img
                  className="shot-card"
                  src={card}
                  width="846"
                  height="399"
                  alt="EyePal's reminder card: look into the distance for 20 seconds"
                />
              </div>
            </div>
          </div>

          <div className="wrap more">
            {projects.map(project => (
              <article key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <p className="quiet">{project.stack}</p>
              </article>
            ))}
            <p className="quiet note">{projectsNote}</p>
          </div>
        </section>

        <section id="experience" className="wrap">
          <h2>Experience</h2>
          {experience.map(job => (
            <article className="job" key={job.company}>
              <div>
                <h3>{job.company}</h3>
                <p className="quiet">{job.role}</p>
                {job.date && <p className="quiet">{job.date}</p>}
              </div>
              <ul>
                {job.points.map(point => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="wrap pair">
          <div>
            <h2>Education</h2>
            {education.map(item => (
              <div className="entry" key={item.school}>
                <h3>{item.school}</h3>
                <p>{item.degree}</p>
                <p className="quiet">{item.date}</p>
              </div>
            ))}
          </div>
          <div>
            <h2>Writing</h2>
            {writing.map(post => (
              <p className="entry" key={post.url}>
                <Out url={post.url}>{post.title}</Out>
              </p>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Say hello</h2>
          <a className="mail" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <p className="links">
            {person.links.map(link => (
              <Out key={link.url} url={link.url}>
                {link.label}
              </Out>
            ))}
          </p>
        </div>
      </footer>
    </>
  );
}
