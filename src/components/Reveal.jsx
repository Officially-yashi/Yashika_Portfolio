import React, { useEffect, useRef, useState } from "react";
import { tiltCard, resetCard } from "../utils";
import "./Reveal.css";

// Cards that tilt towards the mouse (the big form and timeline cards stay flat)
const TILTABLE = ".card:not(.form-card):not(.timeline__card)";

/**
 * Wraps content and gives it two effects:
 *   1. fades/slides in when it scrolls into view
 *   2. if it is (or contains) a card, the card tilts in 3D towards the mouse
 */
export default function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  // ---------- 1. Scroll fade-in ----------
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // very old browsers: just show it
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect(); // only animate the first time
        }
      },
      { threshold: 0.12 } // when 12% of it is visible
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // ---------- 2. 3D tilt ----------
  function handleMouseMove(event) {
    const card = event.target.closest(TILTABLE);
    if (card) tiltCard(card, event, 8);
  }

  function handleMouseLeave() {
    const card = ref.current.matches(TILTABLE) ? ref.current : ref.current.querySelector(TILTABLE);
    resetCard(card);
  }

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      onPointerMove={handleMouseMove}
      onPointerLeave={handleMouseLeave}
    >
      {children}
    </Tag>
  );
}
