import React from "react";
import Icon from "./Icons";
import { PROFILE } from "../data";
import { scrollToSection, skipMouseEffects, tiltCard, resetCard } from "../utils";
import "./Hero.css";

// The PDF lives in the /public folder
const RESUME_URL = `${import.meta.env.BASE_URL}Yashika%20Parashar%20CV.pdf`;

// A string shown in the code card (adds the quotes + blue colour)
const Str = ({ children }) => <span className="tok-str">"{children}"</span>;

// The lines of fake code shown in the card on the right.
// Each line is just JSX, so it is easy to edit.
const CODE_LINES = [
  <>
    <span className="tok-kw">const</span> developer = {"{"}
  </>,
  <>
    {"  "}name: <Str>Yashika Parashar</Str>,
  </>,
  <>
    {"  "}role: <Str>Software Developer</Str>,
  </>,
  <>
    {"  "}focus: [<Str>React.js</Str>, <Str>JavaScript</Str>],
  </>,
  <>
    {"  "}learning: [<Str>Node</Str>, <Str>Express</Str>, <Str>MongoDB</Str>],
  </>,
  <>
    {"  "}experience: <span className="tok-num">1</span>, <span className="tok-cm">// years</span>
  </>,
  <>
    {"  "}builds: <Str>enterprise web apps</Str>,
  </>,
  <>
    {"  "}openToWork: <span className="tok-kw">true</span>,
  </>,
  <>
    {"}"};<span className="caret" />
  </>,
];


// The two glowing background circles drift a little as the mouse moves
function moveOrbs(event) {
  if (skipMouseEffects(event)) return;

  const offsetX = event.clientX / window.innerWidth - 0.5; // -0.5 (left) -> 0.5 (right)
  const offsetY = event.clientY / window.innerHeight - 0.5;

  event.currentTarget.querySelectorAll(".orb").forEach((orb, index) => {
    const strength = index === 0 ? 50 : -40; // the two circles move in opposite directions
    orb.style.translate = `${offsetX * strength}px ${offsetY * strength}px`;
  });
}

export default function Hero() {
  return (
    <section id="home" className="section hero" onPointerMove={moveOrbs}>
      <div className="container hero__grid">
        {/* ---------- Left: text + buttons ---------- */}
        <div>
          <h1 className="hero__title hero__in" style={{ animationDelay: "0.1s" }}>
            Software Developer building modern web experiences with React.js and MERN Stack technologies.
          </h1>

          <p className="hero__roles hero__in" style={{ animationDelay: "0.2s" }}>
            Software Developer | React.js Developer | MERN Stack Developer
          </p>

          <p className="hero__sub hero__in" style={{ animationDelay: "0.3s" }}>
            I am a passionate Software Developer with 1+ year of professional experience building responsive, reusable,
            and user-friendly web applications. I specialize in React.js development and have working knowledge of
            Node.js, Express.js, MongoDB, and REST API development.
          </p>

          <div className="hero__actions hero__in" style={{ animationDelay: "0.4s" }}>
            <a href="#work" className="btn btn--grad" onClick={(e) => scrollToSection(e, "work")}>
              Explore My Work <Icon name="arrow" size={18} />
            </a>

            <a href={RESUME_URL} download="Yashika-Parashar-Resume.pdf" className="btn btn--ghost">
              <Icon name="download" size={18} /> Download Resume
            </a>

            <a href="#contact" className="btn btn--ghost" onClick={(e) => scrollToSection(e, "contact")}>
              <Icon name="mail" size={18} /> Contact Me
            </a>
          </div>

          <div className="hero__social hero__in" style={{ animationDelay: "0.5s" }}>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-btn">
              <Icon name="linkedin" size={22} />
            </a>
          </div>
        </div>

        {/* ---------- Right: code card ---------- */}
        <div
          className="codecard hero__in"
          style={{ animationDelay: "0.35s" }}
          onPointerMove={(e) => tiltCard(e.currentTarget, e, 7)}
          onPointerLeave={(e) => resetCard(e.currentTarget)}
        >
          <div className="codecard__bar">
            <i className="dot dot--r" />
            <i className="dot dot--y" />
            <i className="dot dot--g" />
            <span>developer.jsx</span>
          </div>

          <pre className="codecard__body">
            <code>
              {CODE_LINES.map((line, index) => (
                <React.Fragment key={index}>
                  <span className="ln">{index + 1}</span>
                  {line}
                  {index < CODE_LINES.length - 1 && "\n"}
                </React.Fragment>
              ))}
            </code>
          </pre>

          <span className="codecard__badge">
            <i className="live" /> React.js · MERN
          </span>
        </div>
      </div>

      {/* Soft glowing background circles */}
      <div className="orb orb--1" />
      <div className="orb orb--2" />
    </section>
  );
}
