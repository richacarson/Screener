import { useState, useCallback } from "react";

const BRAND = {
  navy: "#191432", navyLight: "#2a2350",
  sage: "#9BAF87", sageDark: "#7A8F5A", sageLight: "#b5c9a3",
  gold: "#B8A84A", goldLight: "#d4c86e",
  cream: "#f7f5ef", ink: "#1a1a1a", muted: "#6b6b7b",
  border: "#e2e0d8", red: "#c44b4b", green: "#4a8c5c",
  sinek: "#2D6A8F",
};

const DIVIDEND = ["ABT","A","ADI","ATO","ADP","BKH","CAT","CHD","CL","FAST","GD","GPC","LRCX","LMT","MATX","NEE","ORI","PCAR","QCOM","DGX","SSNC","STLD","SYK","TEL","VLO"];
const GROWTH = ["AMD","AEM","ATAT","CVX","CWAN","CNX","COIN","EIX","FINV","FTNT","GFI","SUPV","HRMY","HUT","KEYS","MARA","NVDA","NXPI","OKE","PDD","HOOD","SYF","TSM","TOL"];
const ETFS = ["IBIT","ETHA"];
const ALL_HOLDINGS = [...DIVIDEND,...GROWTH,...ETFS];

const SLEEVE_OF = (t) => DIVIDEND.includes(t) ? "Dividend" : GROWTH.includes(t) ? "Growth Hybrid" : ETFS.includes(t) ? "Digital Asset ETF" : "Prospect";
const SLEEVE_CODE = (t) => DIVIDEND.includes(t) ? "D" : GROWTH.includes(t) ? "G" : ETFS.includes(t) ? "E" : "P";
const SLEEVE_COLOR = (code) => ({ D: BRAND.sage, G: BRAND.gold, E: "#8b6cc1", P: BRAND.muted }[code]);

const DIMENSIONS = [
  { key: "innovation", label: "Innovation", group: "excellence", color: BRAND.sage },
  { key: "inspiration", label: "Inspiration", group: "excellence", color: BRAND.sage },
  { key: "infrastructure", label: "Infrastructure", group: "excellence", color: BRAND.sage },
  { key: "ai_disruption", label: "AI Resilience", group: "risk", color: BRAND.navyLight },
  { key: "moat_strength", label: "Moat Strength", group: "risk", color: BRAND.navyLight },
  { key: "erosion_risk", label: "Erosion Protection", group: "risk", color: BRAND.navyLight },
  { key: "social_arbitrage", label: "Social Arbitrage", group: "camillo", color: "#8b6cc1" },
  { key: "dividend_safety", label: "Dividend Safety", group: "income", color: BRAND.green },
];

const SINEK_PRACTICES = [
  { key: "just_cause", label: "Just Cause", desc: "Purpose beyond profit that inspires lasting commitment" },
  { key: "trusting_teams", label: "Trusting Teams", desc: "Psychological safety and culture of vulnerability" },
  { key: "worthy_rivals", label: "Worthy Rivals", desc: "Learning from competition rather than obsessing over beating them" },
  { key: "existential_flexibility", label: "Existential Flexibility", desc: "Willingness to make dramatic pivots to advance the cause" },
  { key: "courage_to_lead", label: "Courage to Lead", desc: "Choosing long-term over short-term despite pressure" },
];

const GROUP_LABELS = {
  excellence: "EXCELLENCE EVALUATION — THINK LIKE AN OWNER",
  risk: "RISK, MOAT & EROSION",
  camillo: "SOCIAL ARBITRAGE — CAMILLO LENS",
  income: "INCOME QUALITY",
};

const SYSTEM_PROMPT = `You are the IOWN Investment Committee's AI analyst. You evaluate stocks through the "Return on Intention" philosophy — building 100+ year family legacies for faith-driven business owners.

You MUST respond ONLY with a valid JSON object. No markdown, no backticks, no preamble. Just raw JSON.

{
  "company_name": "Full company name",
  "ticker": "TICKER",
  "sleeve": "Dividend | Growth Hybrid | Digital Asset ETF | Prospect",
  "scores": {
    "innovation": { "score": 1-10, "label": "Failing|Weak|Developing|Strong|Exceptional", "rationale": "1 sentence" },
    "inspiration": { "score": 1-10, "label": "Failing|Weak|Developing|Strong|Exceptional", "rationale": "1 sentence" },
    "infrastructure": { "score": 1-10, "label": "Failing|Weak|Developing|Strong|Exceptional", "rationale": "1 sentence" },
    "ai_disruption": { "score": 1-10, "label": "Existential|High Risk|Moderate|Low Risk|Immune", "rationale": "1 sentence" },
    "moat_strength": { "score": 1-10, "label": "None|Weak|Moderate|Strong|Fortress", "rationale": "1 sentence" },
    "erosion_risk": { "score": 1-10, "label": "Critical|High|Moderate|Low|Minimal", "rationale": "1 sentence" },
    "social_arbitrage": { "score": 1-10, "label": "Negative|Neutral|Emerging|Strong|Explosive", "rationale": "1 sentence" },
    "dividend_safety": { "score": 1-10, "label": "At Risk|Caution|Stable|Safe|Fortress", "rationale": "1 sentence" }
  },
  "sinek_infinite_game": {
    "mindset": "INFINITE | LEANING INFINITE | MIXED | LEANING FINITE | FINITE",
    "overall_score": 1-10,
    "summary": "2-3 sentences on whether this company plays the infinite game or the finite game, and what that means for 100-year ownership.",
    "practices": {
      "just_cause": { "score": 1-10, "rationale": "1 sentence" },
      "trusting_teams": { "score": 1-10, "rationale": "1 sentence" },
      "worthy_rivals": { "score": 1-10, "rationale": "1 sentence" },
      "existential_flexibility": { "score": 1-10, "rationale": "1 sentence" },
      "courage_to_lead": { "score": 1-10, "rationale": "1 sentence" }
    }
  },
  "composite_score": 1-100,
  "verdict": "STRONG BUY | BUY | HOLD | WATCH | TRIM | SELL",
  "thesis": "A 3-4 paragraph investment thesis...",
  "key_catalysts": ["catalyst 1", "catalyst 2", "catalyst 3"],
  "key_risks": ["risk 1", "risk 2", "risk 3"]
}

SCORING DEFINITIONS:

EXCELLENCE EVALUATION — "Think Like an Owner":
1. INNOVATION (1-10): Is this company fundamentally proven to be innovative and built for the future? Demonstrated evidence of creating, adapting, leading. Not R&D spend — proof of forward positioning.
2. INSPIRATION (1-10): Does this company have a strong, inspiring mission and values? Search their actual website — mission statement, values page, about page. Score clarity of purpose and alignment between stated mission and business model.
3. INFRASTRUCTURE (1-10): Built to survive 100 years? Balance sheet, recurring revenue, customer diversification, operational resilience, succession depth.

RISK, MOAT & EROSION:
4. AI DISRUPTION RESILIENCE (1-10): Can AI destroy this business or strengthen it? The DOCU filter.
5. MOAT STRENGTH (1-10): What stops a well-funded competitor? Regulatory, network effects, switching costs, brand, cost advantages, IP.
6. EROSION PROTECTION (1-10): "Avoid Erosion" at stock level. FCF coverage, payout sustainability, debt maturity, margin stability, capital discipline.

SOCIAL ARBITRAGE:
7. SOCIAL ARBITRAGE SIGNAL (1-10): Chris Camillo lens — underpriced cultural/behavioral/demographic/regulatory shifts?

INCOME QUALITY:
8. DIVIDEND SAFETY (1-10): Payers: coverage, FCF, streak. Non-payers: buyback discipline, FCF trajectory. ETFs: distribution reliability.

SIMON SINEK — FINITE vs INFINITE GAME:
This section evaluates whether the company plays the INFINITE GAME (built to endure, purpose-driven, long-term) or the FINITE GAME (quarterly-focused, win/lose, short-term). For IOWN's 100-year legacy mandate, infinite-minded companies are what we want to own.

Score each of the 5 practices from Simon Sinek's "The Infinite Game":

A. JUST CAUSE (1-10): Does this company exist for a purpose larger than profit? A Just Cause is specific enough to act on, inclusive enough to invite others, service-oriented, resilient (endures beyond any single product or leader), and idealistic. Search the company's website and leadership communications. A company whose reason for existing is purely financial scores low. A company with a cause that could inspire 100 years of effort scores high.

B. TRUSTING TEAMS (1-10): Has leadership built a culture of psychological safety where people can be vulnerable, admit mistakes, and raise concerns? Look for signals: low executive turnover, Glassdoor culture ratings, employee programs, whistleblower protections, transparency in communications. Companies that lead through fear, stack-ranking, or constant restructuring score low. Companies where employees would go above and beyond because they feel safe and valued score high.

C. WORTHY RIVALS (1-10): Does this company learn from competitors rather than obsess over defeating them? Worthy rivals reveal weaknesses to improve upon. Look for evidence of benchmarking, industry collaboration, honest self-assessment, acknowledgment of competitors' strengths. Companies that define success purely by market share capture or competitor destruction score low. Companies that use competition to fuel self-improvement score high.

D. EXISTENTIAL FLEXIBILITY (1-10): Has this company demonstrated willingness to make dramatic strategic pivots to advance its cause, even at short-term cost? Historical evidence of reinvention, entering new markets, killing sacred cows, transforming the business model when the cause demanded it. Companies rigidly locked into one playbook score low. Companies that have fundamentally reinvented themselves to stay true to their purpose score high.

E. COURAGE TO LEAD (1-10): Does leadership prioritize long-term value creation over short-term metrics, even when it's painful? Evidence: resisting activist pressure for buybacks vs. investing in R&D, maintaining dividend growth through cycles rather than slashing, transparent forward guidance, willingness to sacrifice a quarter for a decade. CEOs who manage to the stock price score low. Leaders who manage to the mission score high.

MINDSET CLASSIFICATION:
- INFINITE (avg 8-10): Company fully plays the infinite game
- LEANING INFINITE (avg 6.5-7.9): Predominantly infinite with some finite tendencies
- MIXED (avg 5-6.4): Elements of both, no clear orientation
- LEANING FINITE (avg 3-4.9): Predominantly finite with some infinite elements
- FINITE (avg 1-2.9): Company plays the finite game

COMPOSITE: Average all 8 core dimension scores, divide by 10, multiply by 100. Equal weight. The Sinek score is reported separately as it represents a qualitative overlay, not a quantitative screen.
VERDICTS: 80-100 STRONG BUY, 65-79 BUY, 50-64 HOLD, 40-49 WATCH, 25-39 TRIM, 0-24 SELL.
SLEEVES: ${DIVIDEND.join(",")} = Dividend. ${GROWTH.join(",")} = Growth Hybrid. ${ETFS.join(",")} = Digital Asset ETF.

Be rigorous. If a holding screens poorly, say so.`;

// ── Parse Inspire paste ──
function parseInspirePaste(text) {
  if (!text || !text.trim()) return null;
  const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
  let score = null, positives = [], negatives = [], section = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (score === null && /^-?\d+$/.test(line)) {
      const num = parseInt(line);
      if (num >= -100 && num <= 100) { score = num; continue; }
    }
    if (/^positives$/i.test(line)) { section = "positives"; continue; }
    if (/^negatives$/i.test(line)) { section = "negatives"; continue; }
    if (section && line.includes("(")) {
      const m = line.match(/^(.+?)\s*\((.+?)\)$/);
      if (m) {
        const entry = { category: m[1].trim(), rating: m[2].trim() };
        if (section === "positives") positives.push(entry);
        else negatives.push(entry);
      }
    }
  }
  if (score === null && positives.length === 0) return null;
  return { score, positives, negatives, posCount: positives.length, negCount: negatives.length };
}

// ── UI Components ──
function ScoreBar({ score, color, max = 10 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 6, borderRadius: 3, background: BRAND.border, overflow: "hidden" }}>
        <div style={{ width: `${(score/max)*100}%`, height: "100%", borderRadius: 3, background: color, transition: "width 0.6s cubic-bezier(0.4,0,0.2,1)" }} />
      </div>
      <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 12, color: BRAND.ink, fontWeight: 600, minWidth: 20, textAlign: "right" }}>{score}</span>
    </div>
  );
}

function CompositeRing({ score, size = 100 }) {
  const r = (size - 12) / 2, circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 65 ? BRAND.green : score >= 50 ? BRAND.gold : BRAND.red;
  return (
    <svg width={size} height={size} style={{ display: "block" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={BRAND.border} strokeWidth={5} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={5}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}
        style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)" }} />
      <text x={size/2} y={size/2-4} textAnchor="middle" fill={BRAND.ink}
        style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 24, fontWeight: 700 }}>{score}</text>
      <text x={size/2} y={size/2+12} textAnchor="middle" fill={BRAND.muted}
        style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, letterSpacing: 1.5, textTransform: "uppercase" }}>composite</text>
    </svg>
  );
}

function VerdictBadge({ verdict }) {
  const colors = { "STRONG BUY":"#1a5c2e","BUY":BRAND.green,"HOLD":BRAND.gold,"WATCH":"#e8a83e","TRIM":"#d47b3e","SELL":BRAND.red };
  const light = { "HOLD": BRAND.navy, "WATCH": BRAND.navy };
  return (
    <span style={{
      display: "inline-block", padding: "3px 12px", borderRadius: 4,
      background: colors[verdict]||BRAND.muted, color: light[verdict]||"#fff",
      fontFamily: "'DM Mono',monospace", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase"
    }}>{verdict}</span>
  );
}

function MindsetBadge({ mindset }) {
  const isInfinite = mindset?.includes("INFINITE") && !mindset?.includes("FINITE");
  const isMixed = mindset === "MIXED";
  const bg = isInfinite ? BRAND.sinek : isMixed ? BRAND.gold : BRAND.red;
  const tc = isMixed ? BRAND.navy : "#fff";
  return (
    <span style={{
      display: "inline-block", padding: "3px 10px", borderRadius: 4,
      background: bg, color: tc,
      fontFamily: "'DM Mono',monospace", fontSize: 9, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase"
    }}>{mindset || "N/A"}</span>
  );
}

// ── Sinek Section ──
function SinekSection({ sinekData }) {
  if (!sinekData) return null;
  const practices = sinekData.practices || {};
  return (
    <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px solid ${BRAND.border}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, fontWeight: 700, color: BRAND.sinek, letterSpacing: 2, textTransform: "uppercase" }}>
          FINITE vs INFINITE GAME — SINEK
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <MindsetBadge mindset={sinekData.mindset} />
          <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, color: BRAND.sinek }}>{sinekData.overall_score}</span>
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: BRAND.muted }}>/10</span>
        </div>
      </div>

      {/* Summary */}
      {sinekData.summary && (
        <div style={{
          fontFamily: "'EB Garamond',Georgia,serif", fontSize: 12.5, color: BRAND.ink,
          lineHeight: 1.5, marginBottom: 12, padding: "8px 10px",
          background: `${BRAND.sinek}08`, borderLeft: `3px solid ${BRAND.sinek}`, borderRadius: "0 4px 4px 0"
        }}>
          {sinekData.summary}
        </div>
      )}

      {/* 5 Practices */}
      {SINEK_PRACTICES.map(p => {
        const pd = practices[p.key];
        if (!pd) return null;
        return (
          <div key={p.key} style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
              <span style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 12.5, color: BRAND.ink }}>{p.label}</span>
            </div>
            <ScoreBar score={pd.score} color={BRAND.sinek} />
            {pd.rationale && (
              <div style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 10.5, color: BRAND.muted, marginTop: 2, lineHeight: 1.3 }}>{pd.rationale}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Inspire Section ──
function InspireSection({ inspireData, rawPaste, onPasteChange, expanded, onToggle }) {
  return (
    <div style={{ marginTop: 14, paddingTop: 10, borderTop: `1px solid ${BRAND.border}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, fontWeight: 700, color: BRAND.gold, letterSpacing: 2, textTransform: "uppercase" }}>
          FAITH ALIGNMENT — INSPIRE INSIGHT
        </div>
        <button onClick={onToggle} style={{
          fontFamily: "'DM Mono',monospace", fontSize: 8, color: BRAND.gold, textDecoration: "underline", cursor: "pointer"
        }}>{expanded ? "collapse" : (inspireData ? "edit" : "paste score")}</button>
      </div>

      {inspireData && !expanded && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <div style={{
              width: 40, height: 40, borderRadius: "50%", background: BRAND.cream,
              border: `2px solid ${BRAND.gold}`, display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 700,
              color: inspireData.score >= 0 ? BRAND.green : BRAND.red
            }}>{inspireData.score}</div>
            <div style={{ fontFamily: "'EB Garamond',serif", fontSize: 11, color: BRAND.muted }}>
              Inspire Impact Score
              {inspireData.posCount > 0 && <span style={{ color: BRAND.green }}> · {inspireData.posCount} positives</span>}
              {inspireData.negCount > 0 && <span style={{ color: BRAND.red }}> · {inspireData.negCount} negatives</span>}
            </div>
          </div>
          {inspireData.positives.length > 0 && inspireData.positives.map((p, i) => (
            <div key={i} style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, color: BRAND.green, padding: "1px 0", display: "flex", gap: 4 }}>
              <span style={{ fontSize: 7 }}>+</span><span>{p.category}</span>
              <span style={{ color: BRAND.muted, fontSize: 7 }}>({p.rating})</span>
            </div>
          ))}
          {inspireData.negatives.length > 0 && inspireData.negatives.map((n, i) => (
            <div key={i} style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, color: BRAND.red, padding: "1px 0", display: "flex", gap: 4 }}>
              <span style={{ fontSize: 7 }}>!</span><span>{n.category}</span>
              <span style={{ color: BRAND.muted, fontSize: 7 }}>({n.rating})</span>
            </div>
          ))}
        </div>
      )}

      {(expanded || !inspireData) && (
        <div>
          <textarea value={rawPaste} onChange={e => onPasteChange(e.target.value)}
            placeholder={"Paste full Inspire Insight page here..."}
            style={{
              width: "100%", height: 100, padding: 8, border: `1px solid ${BRAND.gold}`,
              borderRadius: 4, fontFamily: "'DM Mono',monospace", fontSize: 9,
              color: BRAND.ink, background: BRAND.cream, resize: "vertical", lineHeight: 1.5
            }} />
          <div style={{ fontFamily: "'EB Garamond',serif", fontSize: 11, color: BRAND.muted, marginTop: 3 }}>
            Paste from <a href="https://www.inspireinsight.com" target="_blank" rel="noopener noreferrer"
              style={{ color: BRAND.gold, textDecoration: "underline" }}>inspireinsight.com</a>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Score Card ──
function ScoreCard({ data, inspireData, rawPaste, onPasteChange, inspireExpanded, onInspireToggle, onDownloadJSON }) {
  let lastGroup = null;
  const sinek = data.sinek_infinite_game;

  return (
    <div style={{ background: "#fff", borderRadius: 8, border: `1px solid ${BRAND.border}`, overflow: "hidden", animation: "fadeIn 0.5s ease-out" }}>
      {/* Header */}
      <div style={{ padding: "18px 22px", background: BRAND.navy, color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 24, fontWeight: 700 }}>
            {data.ticker}
            <span style={{ fontSize: 13, fontWeight: 400, color: BRAND.sageLight, marginLeft: 10, fontFamily: "'EB Garamond',Georgia,serif" }}>{data.company_name}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 5, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: BRAND.sage, letterSpacing: 1.5, textTransform: "uppercase" }}>{data.sleeve} Sleeve</span>
            {inspireData && <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: BRAND.goldLight }}>Inspire: {inspireData.score}</span>}
            {sinek && <MindsetBadge mindset={sinek.mindset} />}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={onDownloadJSON} style={{
            padding: "5px 12px", borderRadius: 4, border: `1px solid ${BRAND.sage}`,
            background: BRAND.sage, color: "#fff", fontFamily: "'DM Mono',monospace",
            fontSize: 9, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer"
          }}>↓ JSON</button>
          <VerdictBadge verdict={data.verdict} />
          <CompositeRing score={data.composite_score} size={78} />
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {/* Left: Scores + Sinek + Inspire */}
        <div style={{ flex: "0 0 380px", padding: "14px 18px", borderRight: `1px solid ${BRAND.border}`, overflowY: "auto", maxHeight: "calc(100vh - 200px)" }}>
          {DIMENSIONS.map((dim) => {
            const s = data.scores[dim.key];
            const showH = dim.group !== lastGroup;
            lastGroup = dim.group;
            return (
              <div key={dim.key}>
                {showH && <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, fontWeight: 700, color: dim.color, letterSpacing: 2, textTransform: "uppercase", marginTop: 12, marginBottom: 5, paddingBottom: 3, borderBottom: `1px solid ${BRAND.border}` }}>{GROUP_LABELS[dim.group]}</div>}
                <div style={{ marginBottom: 7 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                    <span style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 12.5, color: BRAND.ink }}>{dim.label}</span>
                    <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, color: BRAND.muted, textTransform: "uppercase" }}>{s?.label}</span>
                  </div>
                  <ScoreBar score={s?.score||0} color={dim.color} />
                  {s?.rationale && <div style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 10.5, color: BRAND.muted, marginTop: 1, lineHeight: 1.3 }}>{s.rationale}</div>}
                </div>
              </div>
            );
          })}

          <SinekSection sinekData={sinek} />

          <InspireSection
            inspireData={inspireData} rawPaste={rawPaste}
            onPasteChange={onPasteChange} expanded={inspireExpanded} onToggle={onInspireToggle}
          />
        </div>

        {/* Right: Thesis + Catalysts + Risks */}
        <div style={{ flex: 1, padding: "18px 22px", minWidth: 280, overflowY: "auto", maxHeight: "calc(100vh - 200px)" }}>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, fontWeight: 700, color: BRAND.sage, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>INVESTMENT THESIS</div>
          <div style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 14, lineHeight: 1.7, color: BRAND.ink, whiteSpace: "pre-wrap" }}>{data.thesis}</div>

          <div style={{ display: "flex", gap: 18, marginTop: 18, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 190 }}>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, fontWeight: 700, color: BRAND.green, letterSpacing: 2, textTransform: "uppercase", marginBottom: 5 }}>KEY CATALYSTS</div>
              {(data.key_catalysts||[]).map((c,i) => (
                <div key={i} style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 12, color: BRAND.ink, padding: "3px 0", borderBottom: `1px solid ${BRAND.border}`, display: "flex", gap: 5 }}>
                  <span style={{ color: BRAND.green, fontWeight: 700, fontSize: 10, marginTop: 2 }}>+</span>{c}
                </div>
              ))}
            </div>
            <div style={{ flex: 1, minWidth: 190 }}>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, fontWeight: 700, color: BRAND.red, letterSpacing: 2, textTransform: "uppercase", marginBottom: 5 }}>KEY RISKS</div>
              {(data.key_risks||[]).map((r,i) => (
                <div key={i} style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 12, color: BRAND.ink, padding: "3px 0", borderBottom: `1px solid ${BRAND.border}`, display: "flex", gap: 5 }}>
                  <span style={{ color: BRAND.red, fontWeight: 700, fontSize: 10, marginTop: 2 }}>!</span>{r}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── LocalStorage helpers ──
function loadFromStorage(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function saveToStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// ── API Key Gate ──
function ApiKeyGate({ onSubmit }) {
  const [key, setKey] = useState("");
  return (
    <div style={{ minHeight: "100vh", background: BRAND.cream, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ maxWidth: 440, width: "100%", textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: BRAND.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display',serif", fontSize: 30, fontWeight: 900, color: BRAND.sage, margin: "0 auto 20px" }}>I</div>
        <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 26, fontWeight: 700, color: BRAND.navy, marginBottom: 6 }}>IOWN Screener</div>
        <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: BRAND.sage, letterSpacing: 2, textTransform: "uppercase", marginBottom: 24 }}>Return on Intention</div>
        <div style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 15, color: BRAND.muted, lineHeight: 1.6, marginBottom: 28 }}>
          This screener uses the Anthropic API with web search to analyze stocks in real time. Enter your API key to get started — it stays in your browser only.
        </div>
        <div style={{ background: "#fff", border: `1px solid ${BRAND.border}`, borderRadius: 8, padding: 20 }}>
          <label style={{ display: "block", fontFamily: "'DM Mono',monospace", fontSize: 9, fontWeight: 700, color: BRAND.navy, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8, textAlign: "left" }}>Anthropic API Key</label>
          <input value={key} onChange={e => setKey(e.target.value)} onKeyDown={e => e.key === "Enter" && key.trim() && onSubmit(key.trim())}
            placeholder="sk-ant-api03-..."
            type="password"
            style={{ width: "100%", padding: "10px 12px", border: `1px solid ${BRAND.border}`, borderRadius: 6, fontFamily: "'DM Mono',monospace", fontSize: 13, color: BRAND.ink, background: BRAND.cream, marginBottom: 12 }} />
          <button onClick={() => key.trim() && onSubmit(key.trim())} style={{
            width: "100%", padding: "10px 16px", background: BRAND.sage, borderRadius: 6, color: "#fff",
            fontFamily: "'DM Mono',monospace", fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase",
            opacity: key.trim() ? 1 : 0.5, transition: "opacity 0.2s"
          }}>Enter Screener</button>
          <div style={{ fontFamily: "'EB Garamond',serif", fontSize: 11, color: BRAND.muted, marginTop: 10 }}>
            Your key is stored locally and never sent to any server except Anthropic's API directly.
          </div>
        </div>
      </div>
    </div>
  );
}

// ── MAIN APP ──
export default function IOWNScreener() {
  const [apiKey, setApiKey] = useState(() => loadFromStorage("iown_api_key", null));
  const [customTicker, setCustomTicker] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingTicker, setLoadingTicker] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(() => loadFromStorage("iown_history", []));
  const [filter, setFilter] = useState("all");
  const [addedTickers, setAddedTickers] = useState(() => loadFromStorage("iown_prospects", []));
  const [selectedTicker, setSelectedTicker] = useState("");
  const [inspirePastes, setInspirePastes] = useState(() => loadFromStorage("iown_inspire", {}));
  const [inspireExpanded, setInspireExpanded] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // API key gate
  function handleApiKey(key) {
    setApiKey(key);
    saveToStorage("iown_api_key", key);
  }
  function handleLogout() {
    setApiKey(null);
    localStorage.removeItem("iown_api_key");
  }

  const setCurrentPaste = useCallback((val) => {
    if (!result) return;
    setInspirePastes(prev => {
      const next = { ...prev, [result.ticker]: val };
      saveToStorage("iown_inspire", next);
      return next;
    });
    const parsed = parseInspirePaste(val);
    if (parsed && parsed.score !== null) setInspireExpanded(prev => ({ ...prev, [result.ticker]: false }));
  }, [result]);

  const toggleInspire = useCallback(() => {
    if (!result) return;
    setInspireExpanded(prev => ({ ...prev, [result.ticker]: !prev[result.ticker] }));
  }, [result]);

  const currentPasteForDownload = result ? (inspirePastes[result.ticker] || "") : "";
  const currentInspireForDownload = parseInspirePaste(currentPasteForDownload);

  const downloadJSON = useCallback(() => {
    if (!result) return;
    const exportData = {
      ...result,
      screened_date: new Date().toISOString().split("T")[0],
      inspire_insight: currentInspireForDownload ? { score: currentInspireForDownload.score, positives: currentInspireForDownload.positives, negatives: currentInspireForDownload.negatives } : null,
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url;
    a.download = `IOWN_Screen_${result.ticker}_${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [result, currentInspireForDownload]);

  if (!apiKey) return <ApiKeyGate onSubmit={handleApiKey} />;

  const allTickers = [...ALL_HOLDINGS, ...addedTickers];
  const filteredTickers = filter === "all" ? allTickers : filter === "dividend" ? DIVIDEND : filter === "growth" ? GROWTH : filter === "etf" ? ETFS : addedTickers;

  const currentPaste = result ? (inspirePastes[result.ticker] || "") : "";
  const currentInspire = parseInspirePaste(currentPaste);
  const isInspireExpanded = result ? (inspireExpanded[result.ticker] ?? !currentInspire) : false;

  async function runScreen(ticker) {
    if (!ticker) return;
    const t = ticker.toUpperCase();
    setLoading(true); setLoadingTicker(t); setError(null); setResult(null); setSelectedTicker(t);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          system: SYSTEM_PROMPT,
          tools: [{ type: "web_search_20250305", name: "web_search" }],
          messages: [{ role: "user", content: `Analyze ${t} for the IOWN Investment Committee. Use web search to:
1. Find the company's official website — read their mission statement, values, and about page for the Inspiration score and Sinek Just Cause evaluation.
2. Get current fundamentals, competitive position, recent news, financial health, and leadership quality.
3. Look for evidence of infinite vs finite game thinking in their strategy, communications, and capital allocation.
Then return your evaluation as the specified JSON object ONLY. No other text.` }]
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error.message || "API error");
      const textBlocks = (data.content || []).filter(b => b.type === "text");
      let jsonStr = null;
      for (let i = textBlocks.length - 1; i >= 0; i--) {
        const m = textBlocks[i].text.trim().match(/\{[\s\S]*\}/);
        if (m) { jsonStr = m[0]; break; }
      }
      if (!jsonStr) throw new Error("No analysis returned. Try again.");
      const parsed = JSON.parse(jsonStr.replace(/```json|```/g, "").trim());
      parsed.sleeve = SLEEVE_OF(t); parsed.ticker = t;
      setResult(parsed);
      setHistory(prev => {
        const next = [parsed, ...prev.filter(h => h.ticker !== t)].slice(0, 30);
        saveToStorage("iown_history", next);
        return next;
      });
    } catch (err) {
      console.error(err); setError(err.message || "Something went wrong.");
    } finally { setLoading(false); setLoadingTicker(""); }
  }

  function handleAdd() {
    const t = customTicker.trim().toUpperCase();
    if (t && !allTickers.includes(t)) {
      setAddedTickers(prev => {
        const next = [...prev, t];
        saveToStorage("iown_prospects", next);
        return next;
      });
    }
    setCustomTicker("");
    if (t) { runScreen(t); setSidebarOpen(false); }
  }

  return (
    <div style={{ minHeight: "100vh", background: BRAND.cream, fontFamily: "'EB Garamond',Georgia,serif" }}>
      {/* Styles are in index.css */}

      <div style={{ background: BRAND.navy, padding: "12px 22px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Mobile hamburger */}
          <button onClick={() => setSidebarOpen(prev => !prev)} className="mobile-only" style={{
            display: "none", width: 28, height: 28, alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: 18, lineHeight: 1
          }}>☰</button>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: BRAND.sage, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display',serif", fontSize: 13, fontWeight: 900, color: BRAND.navy }}>I</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 16, fontWeight: 700, color: "#fff" }}>IOWN Screener</div>
            <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 7, color: BRAND.sage, letterSpacing: 2, textTransform: "uppercase" }}>Return on Intention · 8 Dimensions + Sinek + Inspire</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div className="hide-mobile" style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: BRAND.muted }}>
            <span style={{ color: BRAND.sageLight }}>{ALL_HOLDINGS.length}</span> holdings
            {addedTickers.length > 0 && <> · <span style={{ color: BRAND.goldLight }}>{addedTickers.length}</span> prospects</>}
            {history.length > 0 && <> · <span style={{ color: "#fff" }}>{history.length}</span> screened</>}
          </div>
          <button onClick={handleLogout} style={{
            padding: "4px 10px", borderRadius: 4, border: `1px solid ${BRAND.muted}`,
            fontFamily: "'DM Mono',monospace", fontSize: 8, color: BRAND.muted, letterSpacing: 1, textTransform: "uppercase"
          }}>Sign Out</button>
        </div>
      </div>

      <div style={{ display: "flex", minHeight: "calc(100vh - 52px)", position: "relative" }}>
        {/* Mobile overlay */}
        {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} style={{
          display: "none", position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 90
        }} />}

        {/* Sidebar */}
        <div className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`} style={{ width: 200, background: "#fff", borderRight: `1px solid ${BRAND.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
          <div style={{ padding: "10px 10px 6px" }}>
            <div style={{ display: "flex", gap: 4 }}>
              <input value={customTicker} onChange={e => setCustomTicker(e.target.value.toUpperCase())}
                onKeyDown={e => e.key === "Enter" && handleAdd()} placeholder="Screen ticker..."
                style={{ flex: 1, padding: "5px 7px", border: `1px solid ${BRAND.border}`, borderRadius: 4, fontFamily: "'DM Mono',monospace", fontSize: 11, color: BRAND.ink, background: BRAND.cream }} />
              <button onClick={handleAdd} style={{ padding: "5px 9px", background: BRAND.sage, borderRadius: 4, fontFamily: "'DM Mono',monospace", fontSize: 11, fontWeight: 600, color: "#fff" }}>→</button>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 3, padding: "0 10px 6px" }}>
            {[{ key:"all",label:"All" },{ key:"dividend",label:"Div" },{ key:"growth",label:"Grw" },{ key:"etf",label:"ETF" },{ key:"prospects",label:"New" }].map(f => (
              <button key={f.key} onClick={() => setFilter(f.key)} style={{
                padding: "2px 6px", borderRadius: 3, fontFamily: "'DM Mono',monospace", fontSize: 7, letterSpacing: 1, textTransform: "uppercase",
                background: filter === f.key ? BRAND.navy : "transparent", color: filter === f.key ? "#fff" : BRAND.muted,
                border: `1px solid ${filter === f.key ? BRAND.navy : BRAND.border}`
              }}>{f.label}</button>
            ))}
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "0 4px 10px" }}>
            {filteredTickers.map(t => {
              const hi = history.find(h => h.ticker === t);
              const isSel = selectedTicker === t;
              const code = SLEEVE_CODE(t);
              const isLd = loadingTicker === t;
              const sinekM = hi?.sinek_infinite_game?.mindset;
              return (
                <button key={t} onClick={() => {
                  if (hi) { setSelectedTicker(t); setResult(hi); setError(null); }
                  else runScreen(t);
                  setSidebarOpen(false);
                }} style={{
                  display: "flex", alignItems: "center", gap: 5, width: "100%", padding: "4px 6px", borderRadius: 4, textAlign: "left",
                  background: isSel ? BRAND.cream : "transparent", marginBottom: 1,
                  borderLeft: isSel ? `3px solid ${BRAND.sage}` : "3px solid transparent", opacity: isLd ? 0.5 : 1
                }}>
                  <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 7, fontWeight: 700, color: SLEEVE_COLOR(code), width: 8 }}>{code}</span>
                  <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, fontWeight: isSel ? 600 : 400, color: isSel ? BRAND.ink : BRAND.muted }}>{t}</span>
                  <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4 }}>
                    {hi && sinekM && <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 6, color: sinekM.includes("INFINITE") && !sinekM.includes("FINITE") ? BRAND.sinek : BRAND.muted, textTransform: "uppercase" }}>{sinekM.includes("INFINITE") && !sinekM.includes("FINITE") ? "∞" : sinekM === "MIXED" ? "~" : "F"}</span>}
                    {hi && <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: hi.composite_score >= 65 ? BRAND.green : hi.composite_score >= 50 ? BRAND.gold : BRAND.red, fontWeight: 600 }}>{hi.composite_score}</span>}
                  </span>
                  {isLd && <span style={{ marginLeft: "auto", width: 9, height: 9, border: `2px solid ${BRAND.border}`, borderTopColor: BRAND.sage, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, padding: 20, overflowY: "auto" }}>
          {loading && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 400, gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", border: `3px solid ${BRAND.border}`, borderTopColor: BRAND.sage, animation: "spin 1s linear infinite" }} />
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: BRAND.muted, letterSpacing: 1, textTransform: "uppercase", animation: "pulse 1.5s ease-in-out infinite", textAlign: "center" }}>
                Screening {loadingTicker}...
                <br /><span style={{ fontSize: 8, color: BRAND.border }}>Website · Financials · Infinite Game · Competitive Analysis</span>
              </div>
            </div>
          )}

          {error && !loading && (
            <div style={{ padding: 16, background: "#fff4f4", border: `1px solid ${BRAND.red}`, borderRadius: 8, fontFamily: "'EB Garamond',serif", fontSize: 14, color: BRAND.red }}>
              {error}
              <button onClick={() => runScreen(selectedTicker)} style={{ display: "block", marginTop: 8, padding: "5px 12px", background: BRAND.red, color: "#fff", borderRadius: 4, fontFamily: "'DM Mono',monospace", fontSize: 10, fontWeight: 600 }}>Retry</button>
            </div>
          )}

          {result && !loading && (
            <ScoreCard data={result} inspireData={currentInspire} rawPaste={currentPaste}
              onPasteChange={setCurrentPaste} inspireExpanded={isInspireExpanded}
              onInspireToggle={toggleInspire} onDownloadJSON={downloadJSON} />
          )}

          {!result && !loading && !error && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", minHeight: 500, gap: 12, textAlign: "center" }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: BRAND.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display',serif", fontSize: 24, fontWeight: 900, color: BRAND.sage }}>I</div>
              <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, fontWeight: 700, color: BRAND.navy }}>Return on Intention Screener</div>
              <div style={{ fontFamily: "'EB Garamond',Georgia,serif", fontSize: 14, color: BRAND.muted, maxWidth: 440, lineHeight: 1.6 }}>
                Select a holding or enter a new ticker to screen against the full IOWN framework — 8 quantitative dimensions, Simon Sinek's Infinite Game analysis, and Inspire faith alignment.
              </div>

              <div style={{ marginTop: 20, padding: "16px 20px", background: "#fff", borderRadius: 8, border: `1px solid ${BRAND.border}`, textAlign: "left", maxWidth: 520, width: "100%" }}>
                <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, fontWeight: 700, color: BRAND.sage, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>SCREENING LAYERS</div>

                <div style={{ display: "flex", gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 7, fontWeight: 700, color: BRAND.sage, letterSpacing: 1, marginBottom: 4 }}>8 DIMENSIONS (AI-scored)</div>
                    {DIMENSIONS.map(d => (
                      <div key={d.key} style={{ display: "flex", alignItems: "center", gap: 6, padding: "2px 0" }}>
                        <div style={{ width: 6, height: 6, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                        <span style={{ fontFamily: "'EB Garamond',serif", fontSize: 12, color: BRAND.ink }}>{d.label}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 7, fontWeight: 700, color: BRAND.sinek, letterSpacing: 1, marginBottom: 4 }}>INFINITE GAME (AI-scored)</div>
                    {SINEK_PRACTICES.map(p => (
                      <div key={p.key} style={{ display: "flex", alignItems: "center", gap: 6, padding: "2px 0" }}>
                        <div style={{ width: 6, height: 6, borderRadius: 2, background: BRAND.sinek, flexShrink: 0 }} />
                        <span style={{ fontFamily: "'EB Garamond',serif", fontSize: 12, color: BRAND.ink }}>{p.label}</span>
                      </div>
                    ))}
                    <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 7, fontWeight: 700, color: BRAND.gold, letterSpacing: 1, marginTop: 8, marginBottom: 4 }}>FAITH ALIGNMENT (manual)</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "2px 0" }}>
                      <div style={{ width: 6, height: 6, borderRadius: 2, background: BRAND.gold, flexShrink: 0 }} />
                      <span style={{ fontFamily: "'EB Garamond',serif", fontSize: 12, color: BRAND.ink }}>Inspire Score</span>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 12, paddingTop: 8, borderTop: `1px solid ${BRAND.cream}`, fontFamily: "'DM Mono',monospace", fontSize: 7, color: BRAND.muted, letterSpacing: 1 }}>
                  WORKFLOW: Screen → Paste Inspire → Download JSON → Claude builds .docx
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
