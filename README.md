# 🔭 Jyotish Kundali

A complete Vedic astrology and numerology web app powered by Google Gemini AI. Enter your birth details to receive a personalized kundali reading with planetary positions, numerology, life insights, yogas, dasha periods, and Vedic remedies.

## Features

- **Numerology** — Mulank (soul number), Bhagyank (destiny number), Name number using Cheiro system
- **Kundali** — Sun sign, Moon sign, Ascendant, Nakshatra with pada
- **9 Planetary positions** — House, sign, degree, and effect for Sun through Ketu
- **Yogas** — Important yogas present in the chart (Gaja Kesari, etc.)
- **Dasha info** — Current Mahadasha and Antardasha periods
- **Life readings** — Love, career, success, health, family, spiritual, current year
- **Strengths & challenges** — Personalized to the chart
- **Lucky elements** — Numbers, colors, days, direction, metal
- **Gemstone** — Primary and alternative gemstone recommendations
- **Mantra** — Personalized Vedic mantra
- **Remedies** — 4 specific Vedic remedies

## Tech stack

- **Frontend**: React 18 + Vite + CSS Modules
- **Backend**: Express.js (API proxy)
- **AI**: Google Gemini 1.5 Flash via `@google/generative-ai` SDK
- **Fonts**: Playfair Display + Inter

## Setup

### 1. Clone and install

```bash
git clone <your-repo>
cd jyotish-kundali
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```
GEMINI_API_KEY=AIza...
```

Get your free key from [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

If Google AI Studio denies access for your current key/project, you can still test the UI with local sample data:

```env
USE_MOCK_READING=true
```

### 3. Run in development

```bash
npm run dev
```

This starts both:
- Vite dev server at `http://localhost:5173`
- Express API server at `http://localhost:3001`

Open `http://localhost:5173` in your browser.

### 4. Build for production

```bash
npm run build
npm start
```

The Express server serves the built frontend from `dist/` and handles API calls.

## Project structure

```
jyotish-kundali/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite + proxy config
├── package.json
├── .env.example                # Environment template
│
├── server/
│   ├── index.js                # Express server + API endpoint
│   └── prompt.js               # Claude prompt builder
│
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Root app component
    ├── App.module.css
    │
    ├── styles/
    │   └── global.css          # Design tokens, base styles
    │
    ├── utils/
    │   ├── numerology.js       # Mulank, Bhagyank, Name number calculations
    │   └── api.js              # API client
    │
    ├── hooks/
    │   └── useReading.js       # Reading state management
    │
    └── components/
        ├── BirthForm.jsx       # Input form
        ├── LoadingState.jsx    # Animated orrery loader
        ├── ReadingResult.jsx   # Full reading layout
        ├── NumerologyCard.jsx  # Number card with expand
        ├── PlanetGrid.jsx      # 9-planet grid
        ├── AccordionSection.jsx # Life reading sections
        ├── YogasList.jsx       # Yogas display
        └── LuckyPanel.jsx      # Gemstone, lucky elements, remedies
```

## Customization

**Change the Gemini model** — set `GEMINI_MODEL` in `.env`:
```env
GEMINI_MODEL=gemini-3.5-flash
GEMINI_MODEL=gemini-flash-latest
```

**Add more life sections** — in `ReadingResult.jsx`, add to `LIFE_SECTIONS` array and update `server/prompt.js` to request the new field.

**Change the color scheme** — edit CSS variables in `src/styles/global.css`.

## Deploy

### Render / Railway / Fly.io
Set the `ANTHROPIC_API_KEY` environment variable and run `npm start`.

### Vercel
Use serverless functions — move `server/index.js` logic to `api/reading.js` as a Vercel function.

## License

MIT
