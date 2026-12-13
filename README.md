# Yashika Parashar - Portfolio (React + Vite)

## Run it
```
npm install
npm run dev
```
Open the link it prints (usually http://localhost:5173).
`npm run build` makes the final website in the `dist` folder.

## Where things are
```
src/
  data.js            <- ALL your text lives here (name, skills, projects, LinkedIn link...)
  App.jsx            <- puts the sections in order
  main.jsx           <- starts the app
  index.css          <- shared styles (colors, buttons, cards, grids)
  utils.js           <- shared helpers: scrollToSection, tiltCard, resetCard
  components/
    Navbar.jsx  + Navbar.css       top bar + mobile menu
    Hero.jsx    + Hero.css         intro, buttons, code card (+ glow-circle drift, code-card tilt)
    About.jsx   + About.css
    Skills.jsx  + Skills.css
    Experience.jsx + Experience.css
    Work.jsx    + Work.css         project cards, "Key Contributions" toggle
    FullStack.jsx + FullStack.css
    Education.jsx + Education.css
    Contact.jsx + Contact.css      form -> opens your email app
    Footer.jsx  + Footer.css
    Reveal.jsx  + Reveal.css       fade-in when scrolling + 3D tilt of the cards
    ScrollProgress.jsx + .css      thin bar at the top
    Icons.jsx                      all the small icons
public/Yashika-Resume.pdf          <- the file the Download Resume button gives
```

## Common edits
- Change text, skills, projects, LinkedIn link -> `src/data.js`
- Change the resume -> replace `public/Yashika-Resume.pdf` (keep the same name)
- Make text smaller/bigger everywhere -> `font-size` on `html` in `src/index.css`
- Make the 3D tilt stronger/softer -> the number in `tiltCard(..., 8)` in `src/components/Reveal.jsx` (cards) and `Hero.jsx` (code card)
