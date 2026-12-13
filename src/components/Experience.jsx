import React from "react";
import Reveal from "./Reveal";
import Icon from "./Icons";
import { EXPERIENCE as E } from "../data";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <h2 className="h2">My Professional Journey</h2>
        </Reveal>
        <div className="timeline">
          <span className="timeline__dot" />
          <Reveal className="card timeline__card">
            <div className="timeline__top">
              <div>
                <h3 className="timeline__role">{E.role}</h3>
                <p className="muted">{E.company}</p>
              </div>
              <span className="date-pill">{E.period}</span>
            </div>
            <p className="timeline__summary">{E.summary}</p>
            <ul className="checks">
              {E.points.map((p, i) => (
                <li key={p} style={{ transitionDelay: `${i * 70}ms` }}>
                  <Icon name="check" size={20} className="checks__icon" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
