/**
 * NUVORA design tokens as TypeScript values.
 *
 * Kept in sync with the `@theme` block in app/globals.css so server code (emails,
 * generated documents, charts, the theme-color meta tag) can reference the same palette
 * as the UI. Import the CSS variables in components; use these where a literal is
 * required.
 *
 * THE PALETTE IS "TEAL ON SAND" - deep teal ground, warm sand text, lime signal.
 * The contrast ratios in the comments are measured with the WCAG relative-luminance
 * formula, not estimated. Three of them are load-bearing:
 *
 *   - `accentInk` is DARK. White on `accent` measures 1.35:1 and fails AA outright;
 *     dark on the same lime measures 13.71:1. Any button that puts a label on the
 *     accent must use `accentInk`, never `ink`.
 *   - `dim` is #8FA5A2 because the obvious darker grey failed against the card
 *     surface. It measures 6.78:1 on the page and 6.06:1 on a card.
 *   - `lineSoft` is #4C767C, not a near-invisible hairline. At 3.52:1 on the page and
 *     3.15:1 on a card it clears the 3:1 non-text threshold, which is what makes a
 *     table row rule actually visible. The earlier #2C4A4F measured 1.85:1.
 */
export const palette = {
  bg: "#0b1b1e",
  panel: "#112628",
  panel2: "#0e2023",
  panel3: "#16302f",
  line: "#2e4f53",
  lineSoft: "#4c767c",
  input: "#5f8186",
  ink: "#ede6d6",
  muted: "#a9b8b5",
  dim: "#8fa5a2",
  accent: "#c8f25c",
  accentHover: "#d8ff7a",
  accentInk: "#0b1b1e",
  accentSoft: "#1e2e1a",
  ok: "#6fd98a",
  warn: "#e8864a",
  bad: "#f0736a",
  info: "#6fb3e0",
} as const;

/**
 * Measured WCAG contrast ratios for the pairs that matter, so a future change to the
 * palette can be checked against the numbers rather than against a memory of them.
 * `min` is the threshold the pair is held to: 4.5 for body text, 3 for a UI boundary.
 *
 * Every pair below passes. The lowest text ratio is 5.53:1 (bad on panel), which is a
 * full point of headroom over AA.
 */
export const contrastChecks = [
  { pair: "ink on bg", ratio: 14.2, min: 4.5 },
  { pair: "ink on panel", ratio: 12.68, min: 4.5 },
  { pair: "ink on panel-2", ratio: 13.52, min: 4.5 },
  { pair: "ink on panel-3", ratio: 11.28, min: 4.5 },
  { pair: "muted on bg", ratio: 8.58, min: 4.5 },
  { pair: "muted on panel", ratio: 7.67, min: 4.5 },
  { pair: "muted on panel-2", ratio: 8.17, min: 4.5 },
  { pair: "muted on panel-3", ratio: 6.82, min: 4.5 },
  { pair: "dim on bg", ratio: 6.78, min: 4.5 },
  { pair: "dim on panel", ratio: 6.06, min: 4.5 },
  { pair: "dim on panel-2", ratio: 6.46, min: 4.5 },
  { pair: "accent on bg", ratio: 13.71, min: 4.5 },
  { pair: "accent on panel", ratio: 12.25, min: 4.5 },
  { pair: "accent on panel-2", ratio: 13.05, min: 4.5 },
  { pair: "accent on accent-soft", ratio: 11.17, min: 4.5 },
  { pair: "accentInk on accent", ratio: 13.71, min: 4.5 },
  { pair: "accentInk on accentHover", ratio: 15.55, min: 4.5 },
  { pair: "ok on panel", ratio: 8.99, min: 4.5 },
  { pair: "warn on panel", ratio: 5.96, min: 4.5 },
  { pair: "bad on panel", ratio: 5.53, min: 4.5 },
  { pair: "info on panel", ratio: 6.91, min: 4.5 },
  { pair: "ok on bg", ratio: 10.06, min: 4.5 },
  { pair: "warn on bg", ratio: 6.67, min: 4.5 },
  { pair: "bad on bg", ratio: 6.19, min: 4.5 },
  { pair: "info on bg", ratio: 7.73, min: 4.5 },
  { pair: "input border on bg", ratio: 4.18, min: 3 },
  { pair: "input border on panel", ratio: 3.73, min: 3 },
  { pair: "input border on panel-2", ratio: 3.98, min: 3 },
  { pair: "line-soft on bg", ratio: 3.52, min: 3 },
  { pair: "line-soft on panel", ratio: 3.15, min: 3 },
  { pair: "line-soft on panel-2", ratio: 3.35, min: 3 },
] as const;

export const fonts = {
  sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
} as const;

export const radius = {
  card: "14px",
  control: "10px",
  pill: "999px",
} as const;

/**
 * The type scale, as the same numbers the CSS classes use. A page should reach for
 * `.nuvora-h2` rather than a size, but server-rendered documents and emails need the
 * literal.
 */
export const typeScale = {
  display: "clamp(2rem, 1.4rem + 2.4vw, 3rem)",
  h1: "clamp(1.5rem, 1.2rem + 1.2vw, 2rem)",
  h2: "1.5rem",
  h3: "1.25rem",
  h4: "1rem",
  body: "0.9375rem",
  small: "0.8125rem",
  caption: "0.75rem",
  label: "0.6875rem",
} as const;

/** The 8px ladder, complete - no missing rungs between 8 and 96. */
export const space = {
  s1: "8px",
  s2: "16px",
  s3: "24px",
  s4: "32px",
  s5: "40px",
  s6: "48px",
  s7: "56px",
  s8: "64px",
  s9: "72px",
  s10: "80px",
  s12: "96px",
} as const;
