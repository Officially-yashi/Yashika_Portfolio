import React from "react";
import Reveal from "./Reveal";
import Icon from "./Icons";
import { SKILLS } from "../data";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <h2 className="h2">Skills &amp; Technologies</h2>
        </Reveal>
        <div className="grid grid--3">
          {SKILLS.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 110} className="card card--hover skill">
              <div className="skill__head">
                <span className="icon-badge">
                  <Icon name={g.icon} size={22} />
                </span>
                <h3>{g.title}</h3>
              </div>
              <div className="chips">
                {g.items.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
