# Sport Quest

Interactive educational quizzes about sport — **Gym** (with Ben), **Skating** (with Lina & Mia) and **Swimming** (with Max).

- 3 quizzes × 10 questions, score in %, explanation for every answer, retry
- 5 languages: Русский, English, Português (Portugal), Español, Français — switchable at any moment, even mid-quiz (answers and progress are kept)
- Layered animated SVG characters: blinking, lip-sync while text types, arm poses, moods
- Dark theme, responsive (phone / tablet / desktop), no sign-up, no paid APIs, no build step

## Run locally

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173

## Files

- `index.html`, `style.css` — page and design
- `app.js` — screens, quiz logic, dialogue/typewriter
- `characters.js` — SVG characters and their animation
- `i18n.js` — interface texts and character lines (5 languages)
- `data/*.js` — quiz questions (5 languages each)

Hosted for free on GitHub Pages: any push to `main` redeploys.
