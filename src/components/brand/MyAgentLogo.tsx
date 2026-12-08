/**
 * MyAgent brand assets.
 *
 * SEALED — these are the canonical visual primitives for the MyAgent
 * sub-brand. Do not invent parallel versions, do not adjust proportions,
 * do not swap fonts or colors. Anywhere on natyv.ai (or in social /
 * marketing artifacts) that needs the MyAgent identity, import from
 * this file and use one of these exports.
 *
 * Exports:
 *   • MyAgentLogo    — icon + wordmark only (no tagline). Use when the
 *                      surrounding context already implies the product
 *                      (header chips, inline mentions, the StickyDualCTA
 *                      chip, etc.).
 *   • MyAgentLockup  — full brand lockup: logo + eyebrow rules + tagline
 *                      "Your Personal AI Agent". Use as the canonical
 *                      "MyAgent" anchor on a page or in social/marketing
 *                      content where the product needs to introduce
 *                      itself.
 *
 * The mark is the live, kinetic AgentMark (the same component as get-myagent.com
 * and app.get-myagent.com). It plays the approved rotation and falls back to
 * the static glance pose under prefers-reduced-motion. Use `MyAgentMark` for
 * small chips; it fills its container.
 *
 * Architecture: every dimension is expressed in `em` units relative to
 * the wrapper's font-size. Setting `font-size` (via the `height` prop)
 * scales the entire asset as one cohesive unit — no element can drift
 * independently. The `height` prop accepts:
 *   • a number → interpreted as pixels (e.g., 56 → 56px)
 *   • a CSS string → used verbatim, e.g., "clamp(36px, 6vw, 68px)" so
 *     the lockup scales fluidly with the viewport.
 */

import type { CSSProperties } from "react";
import { AgentMark, AgentMarkLoop } from "./AgentMark";

const TAGLINE = "Your Personal AI Agent";
const ACCENT = "hsl(var(--primary))";
/** Mark size relative to the wordmark (the approved lockup ratio). */
const MARK_RATIO = 1.36;
/** Inline lockup tuning (measured on the rendered glance pose; see MyAgentLockup). */
// taglineNudge lines the ink of the "Y" up with the ink of the "M" (their side bearings differ);
// inkEq evens out the visible gaps either side of the tagline. Both in tagline em.
const INLINE = { tagline: 0.27, ruleGap: 0.7, rowTop: 0.03, floorStart: 0, shadowLift: 0, taglineNudge: 0.204, inkEq: -0.037 };

const toFontSize = (height: number | string) =>
  typeof height === "number" ? `${height}px` : height;

const wordmarkStyle: CSSProperties = {
  fontFamily: "Poppins, sans-serif",
  fontWeight: 700,
  lineHeight: 1,
  whiteSpace: "nowrap",
  letterSpacing: "-0.02em",
};

const Wordmark = ({ size }: { size: string }) => (
  <span style={{ ...wordmarkStyle, fontSize: size, display: "block" }}>
    <span style={{ color: ACCENT }}>My</span>
    <span style={{ color: "hsl(var(--foreground))" }}>Agent</span>
  </span>
);

const Rule = ({ style }: { style?: CSSProperties }) => (
  <span aria-hidden="true" style={{ display: "block", height: "max(1.5px, 0.1em)", background: ACCENT, borderRadius: 1, ...style }} />
);

const Tagline = () => (
  <span
    style={{
      fontFamily: "Poppins, sans-serif",
      fontWeight: 500,
      fontSize: "1em",
      lineHeight: 1,
      whiteSpace: "nowrap",
      letterSpacing: "0.01em",
      color: "hsl(var(--foreground) / 0.85)",
    }}
  >
    {TAGLINE}
  </span>
);

/** The kinetic squircle mark, sized to fill its container (for chips and buttons). */
export const MyAgentMark = ({ animate = true }: { animate?: boolean }) =>
  animate ? <AgentMarkLoop fill color={ACCENT} /> : <AgentMark fill color={ACCENT} state="glance" still />;

/**
 * MyAgent logo — the kinetic squircle agent mark + the "MyAgent" wordmark in
 * Poppins 700 ("My" in primary blue, "Agent" in the foreground colour).
 * `height` is the wordmark size. Default 56px.
 */
export const MyAgentLogo = ({ height = 56, animate = true }: { height?: number | string; animate?: boolean }) => (
  <span
    role="img"
    aria-label="MyAgent"
    style={{ fontSize: toFontSize(height), display: "inline-flex", alignItems: "center", gap: `${0.3 * MARK_RATIO}em`, lineHeight: 1 }}
  >
    <span style={{ width: `${MARK_RATIO}em`, height: `${MARK_RATIO}em`, flex: "none" }}>
      <MyAgentMark animate={animate} />
    </span>
    <Wordmark size="1em" />
  </span>
);

/**
 * MyAgent full brand lockup — kinetic mark + wordmark + tagline rule.
 *
 * `height` is the wordmark size; everything else is em-relative to it, so the
 * lockup scales as one unit (pass a clamp() for fluid sizing).
 *
 *   • layout "inline" (default): mark left of the wordmark. The tagline starts
 *     exactly under the "M" and a rule runs from its end to the end of the
 *     wordmark; the mark's ground shadow owns the space under the mark.
 *   • layout "stacked": mark centred above the wordmark, tagline centred
 *     under it between two rules that span the wordmark.
 */
export const MyAgentLockup = ({
  height = 56,
  layout = "inline",
  animate = true,
}: {
  height?: number | string;
  layout?: "inline" | "stacked";
  animate?: boolean;
}) => {
  const markProps = { color: ACCENT, grounded: true, fill: true } as const;
  const mark = animate ? <AgentMarkLoop {...markProps} /> : <AgentMark {...markProps} state="glance" still />;

  if (layout === "stacked") {
    const m = 1.75;
    return (
      <span
        role="img"
        aria-label="MyAgent — Your Personal AI Agent"
        style={{ fontSize: toFontSize(height), display: "inline-flex", flexDirection: "column", alignItems: "center", lineHeight: 1 }}
      >
        <span style={{ width: `${m}em`, height: `${m}em`, marginBottom: `${0.5}em` }}>{mark}</span>
        <Wordmark size="1em" />
        <span style={{ display: "flex", alignItems: "center", alignSelf: "stretch", gap: "0.5em", fontSize: "0.28em", marginTop: "0.85em" }}>
          <Rule style={{ flex: 1 }} />
          <Tagline />
          <Rule style={{ flex: 1 }} />
        </span>
      </span>
    );
  }

  // Inline geometry, in wordmark em unless noted. The left rule is the floor the mark hovers over:
  // it starts under the tile's left edge and stops one rule-gap short of the tagline, which starts
  // under the M. Both rules sit on one line, and the mark's ground shadow rests on that line.
  const gapCol = 0.3 * MARK_RATIO; // mark -> wordmark
  const tag = INLINE.tagline; // tagline size
  const ruleGap = INLINE.ruleGap; // rule <-> tagline, in tagline em
  const rowTop = INLINE.rowTop; // mark box bottom -> tagline row top
  const floorStart = INLINE.floorStart; // floor left inset under the turned tile
  const floorWidth = (MARK_RATIO + gapCol - floorStart) / tag - ruleGap + INLINE.taglineNudge + INLINE.inkEq; // tagline em
  const unit = MARK_RATIO / 24; // one mark unit, in wordmark em
  const ruleY = rowTop + tag / 2; // below the mark box
  const groundTop = ruleY / unit - 1.2 - INLINE.shadowLift; // mark units (shadow is 2.4 units tall)

  return (
    <span
      role="img"
      aria-label="MyAgent — Your Personal AI Agent"
      style={{
        fontSize: toFontSize(height),
        display: "inline-grid",
        gridTemplateColumns: `${MARK_RATIO}em auto`,
        columnGap: `${gapCol}em`,
        alignItems: "center",
        lineHeight: 1,
      }}
    >
      <span style={{ width: `${MARK_RATIO}em`, height: `${MARK_RATIO}em`, ["--am-ground-top" as string]: `calc(100% + ${groundTop.toFixed(3)}em)` }}>{mark}</span>
      <Wordmark size="1em" />
      <span
        style={{
          gridColumn: "1 / span 2",
          display: "flex",
          alignItems: "center",
          fontSize: `${tag}em`,
          marginTop: `${rowTop / tag}em`,
          paddingLeft: `${floorStart / tag}em`,
        }}
      >
        <Rule style={{ width: `${floorWidth}em`, flex: "none" }} />
        <span style={{ marginLeft: `${ruleGap - INLINE.inkEq}em`, marginRight: `${ruleGap}em` }}>
          <Tagline />
        </span>
        <Rule style={{ flex: 1 }} />
      </span>
    </span>
  );
};

export const MYAGENT_TAGLINE = TAGLINE;
