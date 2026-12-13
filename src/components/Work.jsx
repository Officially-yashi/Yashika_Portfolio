import React, { useState } from "react";
import Reveal from "./Reveal";
import Icon from "./Icons";
import { PROJECTS } from "../data";
import "./Work.css";

// One project card. Clicking "Key Contributions" opens/closes the list.
function ProjectCard({ project, delay }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={delay} className={`card card--hover project ${open ? "is-open" : ""}`}>
      <p className="mono-label">{project.type}</p>
      <h3 className="project__title">{project.title}</h3>
      <p className="project__desc">{project.desc}</p>

      {/* Tech tags */}
      <div className="chips">
        {project.tags.map((tag) => (
          <span className="chip" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      {/* The toggle button */}
      <button type="button" className="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        Key Contributions
        <Icon name="chevron" size={18} className="toggle__chev" />
      </button>

      {/* The list: CSS animates its height using data-open */}
      <div className="collapse" data-open={open}>
        <div className="collapse__inner">
          <ul className="bullets">
            {project.contributions.map((item, index) => (
              <li key={item} style={{ transitionDelay: open ? `${80 + index * 55}ms` : "0ms" }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal>
          <h2 className="h2">Enterprise Projects I Contributed To</h2>
          <span className="date-pill date-pill--mono">Professional Experience - Enterprise Projects</span>
        </Reveal>

        <div className="grid grid--2 grid--top">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.title} project={project} delay={index * 130} />
          ))}
        </div>
      </div>
    </section>
  );
}
