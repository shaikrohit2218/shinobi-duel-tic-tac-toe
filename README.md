# Shinobi Duel • Tic-Tac-Toe (三目並べ)

A dynamic, Japanese and Naruto-inspired twist on the classic **Tic-Tac-Toe** game, built entirely with **Vanilla HTML5, CSS3, and JavaScript** — zero external frameworks, zero image assets, and zero audio files.

> **Acknowledgement:** The core Tic-Tac-Toe logic was built under the guidance of **Shradha Khapra** from her YouTube tutorial — [*Lecture 9 : Tic Tac Toe Game in JavaScript | JS Project | JavaScript Full Course*](https://www.youtube.com/watch?v=SqrppLEljkY&t=2965s). I then extended the base project into a fully animated, custom-themed web experience.

---

## Live Demo

Play it directly in your browser: **[Play Shinobi Duel](https://shaikrohit2218.github.io/shinobi-duel-tic-tac-toe/)**

*(Enable GitHub Pages in **Settings → Pages → Deploy from branch (`main` / `root`)** to activate this link.)*

---

## Base Version vs. Shinobi Duel Edition

| Feature | Base Tutorial Version | Shinobi Duel Edition |
| :--- | :--- | :--- |
| **Opening Experience** | Loads directly onto the board | Coded animated SVG emblem splash screen with chakra loader & replay option |
| **Players & Identity** | Plain `O` and `X` symbols | Custom player name setup modal (defaults to Naruto Uzumaki vs. Sasuke Uchiha) |
| **Board Visuals** | Static flat boxes | Glassmorphic board, animated Rasengan (`O`) & Sharingan/kunai (`X`) SVG marks |
| **Win & Draw Handling** | Basic winner text only | Animated SVG katana/chakra slash line across winning cells + full draw detection |
| **Score Tracking** | Not included | Live scoreboard tracking Player 1 wins, Player 2 wins, and Draws |
| **Theme & Atmosphere** | Single static colour scheme | Dual theme toggle (**Tsukuyomi Dark** & **Sakura Day Light**) + live Canvas particles |
| **Audio** | Silent | Procedural Web Audio API sound effects with mute/unmute toggle |
| **Responsiveness** | Basic layout | Fully responsive CSS Grid layout tuned for desktop and mobile screens |

---

## Key Features

- **Coded Starting Logo Splash Screen:** Pure inline SVG animation featuring spinning chakra seal rings, counter-spinning shuriken blades, a crimson eclipse moon, Torii gate silhouette, leaf-spiral crest, orbiting three-tomoe sparks, shockwave pulse, and animated loading bar.
- **Custom Player Names & Onboarding:** Interactive setup screen allowing both players to enter custom display names before starting (and update them anytime via the top utility bar or result modal). Changing player names automatically resets match scores.
- **Dual Japanese Themes:** Instant light/dark mode switch between **Tsukuyomi** (midnight indigo, crimson moon, amber glow) and **Sakura Day** (warm parchment, sakura blush, vermilion accents) powered by CSS custom properties.
- **Full-Screen Animated Canvas:** Lightweight `requestAnimationFrame` background rendering drifting sakura petals and rising chakra embers that adapt colours dynamically to the active theme.
- **Dynamic Win Strike Line:** Computes real cell coordinates using `getBoundingClientRect()` to slash an animated glowing SVG line across the winning 3 cells and smoothly redraws it on window resize.
- **Zero-Asset Web Audio SFX:** Synthesised sound effects generated directly via the Web Audio API for `O` placement, `X` placement, round start chimes, victory arpeggios, and draw tones — complete with a live mute toggle.
- **Clean Turn & Scoreboard Feedback:** Highlights the active player card and floating turn banner, tracks wins and draws across rounds, and presents a victory (`勝`) or stalemate (`引`) modal.

---

## Project Structure

```text
shinobi-duel-tic-tac-toe/
├── index.html   # Semantic layout, shared SVG gradients, splash/setup/result overlays, and 3x3 board
├── style.css    # Theme variables (dark/light), glassmorphic UI, keyframe animations, and responsive rules
├── app.js       # Game loop, win/draw logic, Canvas particle engine, dynamic SVG slash line, and Web Audio SFX
└── README.md    # Project documentation
```

---

## How It Works (End-to-End Flow)

1. **Splash Intro (`showSplashScreen`):** Renders the animated SVG emblem, runs the chakra progress bar, and transitions automatically (or on clicking **Enter Arena**) into player registration.
2. **Player Registration (`playerForm`):** Captures custom names for Player 1 (`O` — Wind Chakra / Rasengan) and Player 2 (`X` — Crimson Eye / Sharingan), updates the scoreboard, and resets state if new players are entered.
3. **Turn-Based Game Engine:**
   - The 3×3 board maps cells `0` to `8` against 8 predefined winning index arrays (`winPatterns`: 3 rows, 3 columns, 2 diagonals).
   - Clicking an available cell stores the mark in `data-mark`, injects the corresponding inline SVG icon, disables the cell, increments `moveCount`, triggers sound effects, and evaluates `checkWinner()`.
4. **Win / Draw Resolution:**
   - **Win:** Locks remaining cells, updates the winner's score, pulses the winning tiles, calculates pixel coordinates to draw the SVG slash line across the winning trio, plays the victory arpeggio, and opens the `勝` victory modal.
   - **Draw:** Triggers when `moveCount === 9` with no winning line, increments the draw counter, plays the stalemate tone, and opens the `引` draw modal.
5. **Background Particle Engine:** Continuously animates 38 sakura petal and chakra ember particles on a full-screen fixed `<canvas>` using `requestAnimationFrame`.

---

## Tech Stack

- **HTML5** — Semantic markup & accessible ARIA labels
- **CSS3** — Custom properties, Flexbox/Grid, glassmorphism (`backdrop-filter`), responsive media queries, `@keyframes` animations
- **JavaScript (ES6+)** — DOM manipulation, event handling, state management, dynamic SVG geometry
- **HTML5 Canvas API** — 2D sakura petal & ember particle animations
- **Inline SVG** — Coded emblem logo, custom `O`/`X` marks, and dynamic strike line
- **Web Audio API** — Synthesised game sound effects (no external MP3/WAV files)
- **Google Fonts** — `Cinzel Decorative`, `Noto Serif JP`, and `Poppins`

---

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/shaikrohit2218/shinobi-duel-tic-tac-toe.git
   ```
2. Open the project folder in **VS Code**:
   ```bash
   cd shinobi-duel-tic-tac-toe
   code .
   ```
3. Launch `index.html` directly in any modern browser (or run via the **Live Server** extension in VS Code).

---

## Planned Enhancements

- Single-player mode against an unbeatable **Minimax AI** opponent
- Persistent leaderboard and match history using `localStorage`
- Additional anime-inspired theme presets and custom emblem selectors
- Keyboard navigation and accessibility shortcuts

---

## Credits & Author

- **Tutorial Guidance & Core Logic:** [Shradha Khapra — Lecture 9: Tic Tac Toe Game in JavaScript (YouTube)](https://www.youtube.com/watch?v=SqrppLEljkY&t=2965s)
- **Designed, Customised & Built by:** **Rohit Shaik**
  - GitHub: [github.com/shaikrohit2218](https://github.com/shaikrohit2218)
  - LinkedIn: [linkedin.com/in/rohit-shaik-3ab825423](https://www.linkedin.com/in/rohit-shaik-3ab825423/)
