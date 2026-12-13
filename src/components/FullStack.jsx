import React from "react";
import Reveal from "./Reveal";
import { FULLSTACK } from "../data";
import "./FullStack.css";

export default function FullStack() {
  return (
    <section id="fullstack" className="section section--glow">
      <div className="container">
        <Reveal>
          <h2 className="h2">Beyond Frontend – My Full-Stack Journey</h2>
          <p className="lead">
            While React.js is my primary area of expertise, I am also strengthening my backend development knowledge and
            exploring complete MERN stack application development.
          </p>
        </Reveal>
        <div className="grid grid--4">
          {FULLSTACK.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 100} className="card card--hover fs">
              <span className="fs__num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <span className="tag">working knowledge</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
