#!/usr/bin/env node
// Brand preflight — Damian, 2026-12-16. Fails the build on the exact
// regressions that shipped that week:
//   1. mint/teal marketing CTA token (#42D6C5, hue ~172) instead of azure
//   2. bold pill/CTA weight 700 (PR #1601) instead of medium 500
//   3. desktop sticky CTA collapsing to unlabeled icon circles
// Brand: azure #1077FA light / #1C82FB dark (hue ~213). Green is allowed
// ONLY for the Ava online-presence dot. No deps. Run: node scripts/brand-preflight.mjs [--self-test]
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const read = (p) => (existsSync(join(root, p)) ? readFileSync(join(root, p), "utf8") : null);

export function hueOfHex(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (!d) return 0;
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return ((h * 60) + 360) % 360;
}
const isTealHue = (h) => h >= 145 && h <= 190; // mint/teal/turquoise band; azure ~213, presence green ~140 edge excluded below
const isAzureHue = (h) => h >= 195 && h <= 235;

export function checkCssTokens(css, label) {
  const errs = [];
  // Brand/CTA custom properties declared as HSL triplets: --x: H S% L%;
  for (const m of css.matchAll(/(--[\w-]*(?:brand|primary|cta|accent)[\w-]*)\s*:\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%/gi)) {
    const [, name, h, s] = m;
    if (parseFloat(s) < 15) continue; // neutral
    if (isTealHue(parseFloat(h))) errs.push(`${label}: ${name} hue ${h} is teal/mint — brand is azure (~213, #1077FA/#1C82FB)`);
    else if (!isAzureHue(parseFloat(h))) errs.push(`${label}: ${name} hue ${h} is off-brand — expected azure 195-235`);
  }
  // Hex colors on brand/CTA lines
  for (const line of css.split("\n")) {
    if (!/brand|primary|cta|accent/i.test(line)) continue;
    for (const m of line.matchAll(/#([0-9a-fA-F]{6})\b/g)) {
      const h = hueOfHex(m[1]);
      if (isTealHue(h)) errs.push(`${label}: #${m[1]} (hue ${Math.round(h)}) teal/mint on brand/CTA line: ${line.trim()}`);
    }
  }
  if (/42d6c5/i.test(css)) errs.push(`${label}: banned mint token #42D6C5 present`);
  return errs;
}

export function checkCtaWeights(src, label) {
  const errs = [];
  for (const m of src.matchAll(/FONT_WEIGHT\s*=\s*(\d+)/g))
    if (+m[1] > 500) errs.push(`${label}: pill FONT_WEIGHT ${m[1]} > 500 (bold pills banned, PR #1601 regression)`);
  for (const cls of ["font-bold", "font-extrabold", "font-black", "font-semibold"])
    if (new RegExp(`\\b${cls}\\b`).test(src)) errs.push(`${label}: ${cls} in CTA style file — CTA/pill weight must be font-medium (500)`);
  for (const m of src.matchAll(/font-weight\s*:\s*(\d+)/g))
    if (+m[1] > 500) errs.push(`${label}: font-weight ${m[1]} > 500 in CTA file`);
  return errs;
}

export function checkStickyGuard(src, label) {
  if (!src) return [];
  const errs = [];
  if (!/innerWidth\s*>=\s*768/.test(src))
    errs.push(`${label}: missing >=768px guard — desktop sticky CTA must never collapse to icon-only circles`);
  return errs;
}

function selfTest() {
  const badCss = ":root{--workspace-brand-primary: 172 65% 55%; /* #42D6C5 mint */}";
  const goodCss = ":root{--workspace-brand-primary: 213.59 95.9% 52.16%; --primary: 212.56 96.54% 54.71%;}";
  const badW = "export const PROSPECT_PILL_BUTTON_FONT_WEIGHT = 700; const s='rounded-full font-bold';";
  const goodW = "export const PROSPECT_PILL_BUTTON_FONT_WEIGHT = 500; const s='rounded-full font-medium';";
  const badL = "return density==='icon' ? 'p-0' : '';";
  const goodL = "if (window.innerWidth >= 768) return full;";
  const cases = [
    ["mint token caught", checkCssTokens(badCss, "fixture").length > 0],
    ["azure token passes", checkCssTokens(goodCss, "fixture").length === 0],
    ["weight 700 caught", checkCtaWeights(badW, "fixture").length > 0],
    ["weight 500 passes", checkCtaWeights(goodW, "fixture").length === 0],
    ["missing 768 guard caught", checkStickyGuard(badL, "fixture").length > 0],
    ["768 guard passes", checkStickyGuard(goodL, "fixture").length === 0],
  ];
  let fail = 0;
  for (const [name, ok] of cases) { console.log(`${ok ? "PASS" : "FAIL"} self-test: ${name}`); if (!ok) fail++; }
  return fail;
}

if (process.argv.includes("--self-test")) process.exit(selfTest() ? 1 : 0);

const cssFiles = ["src/index.css", "src/styles/globals.css", "src/globals.css"];
const ctaFiles = [
  "src/lib/conversionCtaStyles.ts", "shared/prospect-pill-button-tokens.ts",
  "src/components/HeaderConversionCTAs.tsx", "src/components/StickyDualCTA.tsx",
  "src/components/StickyFooterCTA.tsx",
];
let errors = [];
for (const f of cssFiles) { const c = read(f); if (c) errors.push(...checkCssTokens(c, f)); }
for (const f of ctaFiles) { const c = read(f); if (c) errors.push(...checkCtaWeights(c, f)); }
errors.push(...checkStickyGuard(read("src/lib/conversionPillCollapseLadder.ts"), "src/lib/conversionPillCollapseLadder.ts"));

if (errors.length) {
  console.error("BRAND PREFLIGHT FAILED — see Mission Control Brand Kit (source of truth):");
  for (const e of errors) console.error("  ✗ " + e);
  process.exit(1);
}
console.log("brand-preflight: OK (azure tokens, CTA weight ≤500, desktop sticky guard)");
