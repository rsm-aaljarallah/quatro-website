/*
 * About: the page's document. The portrait held beside the story, then the education rows.
 * #education lives here so the old anchor still lands.
 */

import { Mail, Linkedin, Github } from "lucide-react";

const PROFILE_PIC = "/profile_pic.jpg";

const education = [
  {
    degree: "MSBA, STEM-designated",
    school: "UC San Diego, Rady School of Management",
    location: "San Diego, CA",
    year: "Expected Dec 2026",
  },
  {
    degree: "BBA, Marketing Major",
    school: "University of Missouri, Kansas City",
    location: "Kansas City, MO",
    year: "2015",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section section--l" aria-labelledby="about-title">
      <div className="container">
        <div className="doc">
          <figure className="doc__portrait">
            <div className="doc__photo crop crop--sheet">
              <img src={PROFILE_PIC} alt="Abdullah Aljarallah" />
            </div>
            <figcaption className="label">Abdullah Aljarallah, MSBA candidate at UC San Diego</figcaption>
            <div className="doc__links">
              <a href="mailto:mr.a.aljarallah@gmail.com" className="text-link">
                <Mail size={16} aria-hidden="true" />
                Email me
              </a>
              <a
                href="https://www.linkedin.com/in/abdullah-aljarallah-a72512b7/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </a>
              <a href="https://github.com/rsm-aaljarallah" target="_blank" rel="noopener noreferrer" className="text-link">
                <Github size={16} aria-hidden="true" />
                GitHub
              </a>
            </div>
          </figure>

          <article className="doc__body">
            <h2 id="about-title">The journey</h2>
            <p className="doc__first">
              My career started on the ground floor of marketing execution in Kuwait. For over a decade, I operated
              across banking, government, and enterprise tech, most notably managing a $30M+ marketing portfolio at
              Kuwait Finance House.
            </p>
            <p>
              But managing multi-million dollar budgets taught me a hard truth:{" "}
              <strong>marketing is often run on intuition, not inference.</strong>
            </p>
            <p>
              I pivoted. I wanted to build the systems that actually measure the impact of these massive investments.
              Today, I am finishing my STEM-designated Master of Science in Business Analytics at UC San Diego,
              specializing in Bayesian Marketing Mix Modeling, causal inference, and applied AI agent systems.
            </p>

            <div id="education" className="doc__sub">
              <h3>Academic foundation</h3>
              <ul className="edu set">
                {education.map((edu) => (
                  <li key={edu.degree} className="edu__row">
                    <div>
                      <h4>{edu.degree}</h4>
                      <p className="edu__school">{edu.school}</p>
                    </div>
                    <div className="edu__when label">
                      <p className="num">{edu.year}</p>
                      <p>{edu.location}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
