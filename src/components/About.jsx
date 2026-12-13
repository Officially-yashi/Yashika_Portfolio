import React from "react";
import Reveal from "./Reveal";
import Icon from "./Icons";
import { ABOUT_PARAS, STATS } from "../data";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <h2 className="h2">A developer who cares about the details</h2>
        </Reveal>
        <div className="about">
          <div className="about__text">
            {ABOUT_PARAS.map((p, i) => (
              <Reveal key={i} delay={i * 120}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <div className="stats">
            {STATS.map((s, i) => (
              <Reveal key={s.value} delay={i * 110} className="stat card card--hover">
                <Icon name={s.icon} size={26} className="stat__icon" />
                <div className="stat__value gradient-text">{s.value}</div>
                <div className="stat__label">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
