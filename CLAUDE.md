# IOWN Screener

## Project Overview

React 19 + Vite investment screening app for the IOWN Investment Committee. Evaluates holdings across quantitative dimensions, Infinite Game analysis, and faith alignment scoring. Uses Anthropic Claude API with web search for AI-scored analysis.

## Commands

- `npm install` — Install dependencies
- `npm run dev` — Start dev server (http://localhost:3000)
- `npm run build` — Production build to `dist/`
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build

## Architecture

- **Single-page app**: `src/IOWNScreener.jsx` is the main component (~730 lines)
- **Entry point**: `src/main.jsx` → `index.html`
- **Styling**: `src/index.css` with custom IOWN design system (no UI libraries)
- **Deployment**: Configured for Vercel (`vercel.json`) and Netlify (`netlify.toml`)

## Code Style

- ES modules (`"type": "module"`)
- JSX with React hooks
- ESLint 9 flat config with react-hooks and react-refresh plugins
- All React hooks must be called before any early returns (rules-of-hooks)
- Custom brand colors defined in BRAND constant object
- Fonts: Playfair Display, EB Garamond, DM Mono

## Key Patterns

- API key stored in localStorage, entered via gate component
- State persisted to localStorage via `saveToStorage`/`loadFromStorage` helpers
- Holdings defined as constants: DIVIDEND, GROWTH, ETFS, ALL_HOLDINGS
- No test framework configured
