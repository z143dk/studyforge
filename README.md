# StudyForge

**StudyForge** is a static, phone-friendly study-aid web app by **Aergia Studio**.

Paste any homework assignment, essay prompt, lab sheet, or study topic and get back:

1. **What It’s Really Asking** — a plain-language breakdown, concrete game-plan steps, and a practical watch-out tip.
2. **Key Concepts** — the core ideas behind the topic, explained without jargon and tied back to the assignment.
3. **5 Practice Questions** — self-testing cards with answers hidden until you tap to reveal them.

---

## Privacy & Architecture Principles

- **Zero accounts, zero stored user data.** StudyForge uses no cookies, no `localStorage`, no `sessionStorage`, no analytics, and no database. Everything stays in the current browser tab and disappears on refresh or reset.
- **Static, zero-build single-page app.** Pure HTML, Vanilla CSS, and Vanilla JavaScript (`index.html`, `styles.css`, `config.js`, `stub.js`, `app.js`). Host it anywhere static files live (Cloudflare Pages, GitHub Pages, Netlify, etc.).
- **No API keys in the browser.** Live AI calls are designed to route through a lightweight **Cloudflare Worker** proxy that holds the **OpenRouter** API key as an encrypted Worker secret.

---

## Current Status: Demo Mode

Because no OpenRouter API key or live proxy URL is configured in this MVP pass, StudyForge runs in **Demo Mode** by default (`proxyUrl: ""` in `config.js`):

- A clearly-marked **Demo Mode** indicator appears in the header and above generated results.
- The local stub (`stub.js`) returns well-formed sample study guides (including three one-tap example prompts for Biology, World History, and Calculus, plus a structured fallback for any custom text you paste) so the entire end-to-end flow works offline with zero secrets.

---

## Running Locally

No build step or package installation is required. Serve the repository root with any static HTTP server:

```bash
# Option 1: Python 3
python3 -m http.server 8080
```

```bash
# Option 2: Node.js
npx serve -l 8080 .
```

Then open `http://localhost:8080` in your browser (or test mobile layouts in browser DevTools).

---

## Project Structure

```text
studyforge/
├── index.html                  # Semantic single-page UI
├── styles.css                  # Mobile-first Vanilla CSS design system
├── config.js                   # Proxy URL placeholder & runtime settings
├── stub.js                     # Local Demo Mode study-guide generator & sample prompts
├── app.js                      # Client controller (proxy fetch, schema validation, reveal toggles)
├── favicon.svg                 # StudyForge icon
├── worker/
│   ├── index.js                # Reference Cloudflare Worker proxy calling OpenRouter
│   └── wrangler.toml.example   # Example Wrangler configuration
└── README.md
```

---

## Wiring Up the Cloudflare Worker Proxy & OpenRouter Key

When you are ready to move from Demo Mode to live AI responses:

### 1. Prepare the Worker configuration

```bash
cd worker
cp wrangler.toml.example wrangler.toml
```

Edit `worker/wrangler.toml`:
- Set `ALLOWED_ORIGIN` to your deployed frontend origin (for example, `https://studyforge.pages.dev`).
- Optionally choose a specific OpenRouter model in `OPENROUTER_MODEL` (defaults to `openrouter/auto`).

### 2. Store your OpenRouter API key as a Cloudflare secret

Never put your OpenRouter key in `wrangler.toml`, `config.js`, or git history. Store it encrypted in Cloudflare Workers:

```bash
npx wrangler secret put OPENROUTER_API_KEY
```

### 3. Deploy the Worker

```bash
npx wrangler deploy
```

Wrangler will output your live Worker URL, e.g.:

```text
https://studyforge-proxy.<your-subdomain>.workers.dev
```

### 4. Point the frontend at your Worker

Open `config.js` in the project root and set `proxyUrl`:

```js
window.STUDYFORGE_CONFIG = Object.freeze({
  proxyUrl: "https://studyforge-proxy.<your-subdomain>.workers.dev",
  requestTimeoutMs: 30000,
  maxInputLength: 6000,
  appName: "StudyForge",
  studioName: "Aergia Studio"
});
```

As soon as `proxyUrl` is non-empty, StudyForge automatically switches from **Demo Mode** to **Live Proxy** mode—the header badge updates to `Live Proxy`, the Demo Mode banner disappears, and `app.js` sends `POST` requests to your Worker.

---

## Proxy API Contract

If you build or customize your own proxy, `app.js` expects the following JSON contract:

### Request (`POST <proxyUrl>`)

```json
{
  "prompt": "Pasted homework assignment or topic..."
}
```

### Response (`200 OK`, `application/json`)

```json
{
  "title": "Short title for the study guide",
  "breakdown": {
    "summary": "Plain-language explanation of what the assignment is really asking.",
    "steps": [
      "Concrete step 1",
      "Concrete step 2",
      "Concrete step 3"
    ],
    "tip": "One practical tip to avoid a common mistake."
  },
  "concepts": [
    {
      "name": "Concept Name",
      "explanation": "Plain-language explanation.",
      "whyItMatters": "How this connects directly to the assignment."
    }
  ],
  "questions": [
    {
      "question": "Practice question 1",
      "answer": "Concise answer",
      "explanation": "Brief reasoning behind the answer."
    }
  ]
}
```

> `app.js` validates incoming payloads before rendering and slices `questions` to 5 items. On HTTP errors, return `{ "error": "Human-readable message" }` with an appropriate 4xx/5xx status code.
