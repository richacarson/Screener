# IOWN Screener

**Return on Intention** — Investment screening framework for the IOWN Investment Committee.

Evaluates holdings across 8 quantitative dimensions, Simon Sinek's Infinite Game analysis, and Inspire faith alignment scoring.

## Screening Layers

- **8 Core Dimensions** (AI-scored): Innovation, Inspiration, Infrastructure, AI Resilience, Moat Strength, Erosion Protection, Social Arbitrage, Dividend Safety
- **Infinite Game Analysis** (AI-scored): Just Cause, Trusting Teams, Worthy Rivals, Existential Flexibility, Courage to Lead
- **Faith Alignment** (manual): Inspire Insight score paste integration

## Tech Stack

- **React 19** + **Vite**
- **Anthropic Claude API** with web search for live analysis
- No external UI libraries — custom IOWN design system

## Getting Started

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`.

## Deployment

```bash
npm run build
```

Static output in `dist/` — deploy to Vercel, Netlify, Cloudflare Pages, or any static host.

## Holdings Coverage

- **Dividend Sleeve**: ABT, A, ADI, ATO, ADP, BKH, CAT, CHD, CL, FAST, GD, GPC, LRCX, LMT, MATX, NEE, ORI, PCAR, QCOM, DGX, SSNC, STLD, SYK, TEL, VLO
- **Growth Hybrid**: AMD, AEM, ATAT, CVX, CWAN, CNX, COIN, EIX, FINV, FTNT, GFI, SUPV, HRMY, HUT, KEYS, MARA, NVDA, NXPI, OKE, PDD, HOOD, SYF, TSM, TOL
- **Digital Asset ETFs**: IBIT, ETHA
- **Prospects**: Any custom ticker

## Workflow

Screen → Paste Inspire → Download JSON → Claude builds .docx
