// Small helpers shared by several components.

// Scrolls smoothly to the section with the given id instead of jumping.
// Used by the Navbar, Hero and Footer links.
export function scrollToSection(event, id) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

// True when the visitor should NOT get mouse effects:
// they asked for reduced motion, or they are using touch (phone/tablet).
export function skipMouseEffects(event) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reduceMotion || (event.pointerType && event.pointerType !== "mouse");
}

// 3D tilt + spotlight: leans the card towards the mouse.
// Used by Reveal (all the cards) and Hero (the code card).
export function tiltCard(card, event, maxTilt = 8) {
  if (skipMouseEffects(event)) return;

  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width; // 0 (left) -> 1 (right)
  const y = (event.clientY - box.top) / box.height; // 0 (top)  -> 1 (bottom)

  // where the soft spotlight sits (used by the CSS)
  card.style.setProperty("--mx", `${x * 100}%`);
  card.style.setProperty("--my", `${y * 100}%`);

  // how far to lean, in degrees
  const tiltX = -(y - 0.5) * 2 * maxTilt;
  const tiltY = (x - 0.5) * 2 * maxTilt;
  const angle = Math.hypot(tiltX, tiltY);

  card.classList.add("is-tilting");
  card.style.rotate = angle < 0.05 ? "" : `${tiltX} ${tiltY} 0 ${angle}deg`;
}

// Puts the card back flat when the mouse leaves it.
export function resetCard(card) {
  if (!card) return;
  card.style.rotate = "";
  card.classList.remove("is-tilting");
}
