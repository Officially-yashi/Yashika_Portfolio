import React from "react";
import Icon from "./Icons";
import { NAV, PROFILE } from "../data";
import { scrollToSection } from "../utils";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          © {year} {PROFILE.fullName}
        </span>

        <nav className="footer__links">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(e) => scrollToSection(e, item.id)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer__social">
          <a href={`mailto:${PROFILE.email}`} aria-label="Email">
            <Icon name="mail" size={24} />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
}
