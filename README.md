# Before the Clock Strikes Twelve

An interactive, cinematic New Year's Eve website built as a personal 2026 gratitude experience. Visitors enter a midnight galaxy, share their name, answer five playful questions (starting with the stars), watch golden particles gather, and uncover a genuinely warm, personalized New Year's letter.

## Highlights 

- **Midnight Galaxy × Champagne Gold × Celestial Elegance**
  - Deep midnight palette (`#070B19`, `#03040A`), champagne gold (`#D6B779`), warm ivory (`#F5F0E6`), muted lavender (`#9B8DBB`), and soft celestial blue (`#526B9A`).
  - Editorial typography with `Cormorant Garamond`, `DM Sans`, and `La Belle Aurore`.
- **Living Multi-Layer Galaxy Canvas**
  - Parallax 3-layer starfields responding to cursor movement.
  - Delicate constellation lines, drifting golden dust, animated nebula clouds, and occasional shooting stars.
  - Converging golden particle mode during the cinematic anticipation sequence and celebratory spark bursts on the final letter reveal.
- **Five-Stage Narrative Flow**
  1. **The Arrival** — Staggered editorial headline and celestial midnight clock motif (no spoilers about the letter).
  2. **The Introduction** — Minimalist name input with animated gold underline and validation.
  3. **The Quiz** — Mandatory Zodiac card grid (12 signs + 2 non-zodiac options) followed by 4 randomly drawn questions from a 32-question bank, with unlimited non-repeating skips (`Not feeling this one? Give me another ↻`) and full back-navigation state preservation.
  4. **The Cinematic Anticipation** — ~3.5-second luminous convergence sequence with five timed lines.
  5. **The Grand Reveal** — Ivory parchment letter with corner celestial ornaments, paragraph-by-paragraph reveal, animated handwritten signature, and final actions (*Read it again*, *Take this little memory with you*, *Share the experience*, *Start over*).
- **Local Deterministic Personalization Engine**
  - 100% client-side, no backend, no database, no external AI APIs, no API keys, and no `localStorage` persistence of visitor answers.
  - Strictly gender-neutral language and zero invented shared memories.
- **Atmosphere & Accessibility**
  - Procedural Web Audio ambient celestial pad (muted by default; starts only after clicking Sound).
  - Desktop-only custom cursor with subtle golden trail (native cursor preserved on touch devices).
  - Full `prefers-reduced-motion` support and responsive mobile/desktop layout.

## Repository Structure

```text
before-the-clock-strikes-twelve/
├── index.html                  # Five-screen semantic structure, fonts, SVG clock & chrome
├── .nojekyll                   # Ensures clean static serving on GitHub Pages
├── README.md                   # Documentation and deployment guide
├── styles/
│   ├── tokens.css              # Design tokens, color palette, typography, shadows, motion
│   └── main.css                # Layout, glassmorphism, celestial cards, letter & responsive CSS
└── js/
    ├── background.js           # Living multi-layer galaxy Canvas, constellations, sparks
    ├── audio.js                # Procedural Web Audio API ambient pad & chimes
    ├── cursor.js               # Desktop custom cursor + golden dust trail
    ├── questions.js            # Zodiac question (14 options) + 32-question MCQ bank
    ├── quiz.js                 # Random selection, non-repeating skip logic, back navigation
    ├── letterContent.js        # Gender-neutral, non-presumptive narrative building blocks
    ├── personalization.js      # Deterministic 150–220 word letter composer
    └── app.js                  # Screen controller, transitions, copy/share/replay/reset
```

## Running Locally

Because the app uses native ES modules (`<script type="module">`), serve it over HTTP rather than opening `index.html` directly via `file://`.

Using Python:

```bash
cd before-the-clock-strikes-twelve
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

Using Node.js:

```bash
npx serve before-the-clock-strikes-twelve
```

## Deploying to GitHub Pages

### Option A — Deploy this folder as its own repository (Recommended)

1. Create a new GitHub repository (e.g., `before-the-clock-strikes-twelve`).
2. Push the contents of the `before-the-clock-strikes-twelve/` folder to the root of `main`.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

### Option B — Deploy from a subfolder in an existing repository

1. Push the repository containing `before-the-clock-strikes-twelve/`.
2. Add a GitHub Actions workflow (`.github/workflows/pages.yml`) that uploads `./before-the-clock-strikes-twelve` with `actions/upload-pages-artifact@v3` and deploys with `actions/deploy-pages@v4`.
3. In **Settings → Pages**, set the source to **GitHub Actions**.

All asset paths are relative (`./styles/...`, `./js/...`), so the site works cleanly on both root domains and project subpaths.

## Privacy Note

- All quiz responses and personalized letters exist strictly in memory for the current tab session.
- Nothing is stored in `localStorage`, cookies, or sent to any server.
- No visitor ever sees another visitor's answers or letter.
