import React, { useEffect, useState } from "react";
import { NAV, PROFILE } from "../data";
import { scrollToSection } from "../utils";
import "./Navbar.css";

const SECTION_IDS = NAV.map((item) => item.id);

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home"); // which link is highlighted
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu open/closed

  // As the page scrolls, find which section is on screen and highlight its link
  useEffect(() => {
    function onScroll() {
      const line = window.innerHeight * 0.35; // a section becomes "active" once its top passes this line
      let current = SECTION_IDS[0];

      SECTION_IDS.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
      });

      setActiveSection(current);
    }

    onScroll(); // run once on load
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: stop the page behind it from scrolling,
  // and let the Escape key close it.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    function onKeyDown(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Clicking any link: close the menu, then scroll to that section
  function goTo(event, id) {
    setMenuOpen(false);
    scrollToSection(event, id);
  }

  return (
    <header className={`nav ${menuOpen ? "nav--open" : ""}`}>
      <div className="container nav__inner">
        {/* Logo + name */}
        <a href="#home" className="brand" onClick={(e) => goTo(e, "home")}>
          <span className="brand__logo">{PROFILE.initials}</span>
          <span className="brand__name">{PROFILE.fullName}</span>
        </a>

        {/* Desktop links */}
        <nav className="nav__links" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav__link ${activeSection === item.id ? "is-active" : ""}`}
              onClick={(e) => goTo(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn--pill nav__cta" onClick={(e) => goTo(e, "contact")}>
          Let's Connect
        </a>

        {/* Hamburger button (phones/tablets only) */}
        <button
          type="button"
          className="nav__burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu (slides down when open) */}
      <div className="drawer" aria-hidden={!menuOpen}>
        <nav className="drawer__links" aria-label="Mobile">
          {NAV.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`drawer__link ${activeSection === item.id ? "is-active" : ""}`}
              style={{ transitionDelay: menuOpen ? `${80 + index * 45}ms` : "0ms" }} // links appear one by one
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => goTo(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn--grad drawer__cta"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => goTo(e, "contact")}
          >
            Let's Connect
          </a>
        </nav>
      </div>
    </header>
  );
}
