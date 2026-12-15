import React from "react";
import Reveal from "./Reveal";
import Icon from "./Icons";
import { EDUCATION as E } from "../data";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <h2 className="h2">Education &amp; Certifications</h2>
        </Reveal>
        <div className="grid grid--2">
         <Reveal className="card card--hover edu">
  <Icon name="cap" size={30} className="edu__icon" />

  <div className="cert">
    <h4 className="edu__title">{E.degree}</h4>
    <p className="muted">{E.clg}</p>
    <p className="muted">{E.years} | {(E.cgpa)}</p>
     </div>
    <div className="cert">
      <h4>Class XII - Higher Secondary Education</h4>
      <p className="muted">{E.school}</p>
 <p className="muted">2020-2021 | Percentage: 90%</p>
    </div>
 
</Reveal>
        
          <Reveal delay={130} className="card card--hover edu">
            <Icon name="award" size={30} className="edu__icon" />
            {E.certs.map((c) => (
              <div key={c.title} className="cert">
                <h4>{c.title}</h4>
                <p className="muted">{c.org}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
