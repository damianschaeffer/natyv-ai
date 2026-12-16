# Natyv AI agent instructions

## Runner and deployment policy

GitHub-hosted runners are banned in every private repository. Keep GitHub Actions disabled in `natyv-ai` and every repo except `damianschaeffer/mission-control`. Mission Control is the only approved Actions exception, and every one of its jobs must run on Damian's Mac mini with labels `[self-hosted, macOS, ARM64, mission-control-mac]`. Jobs must queue when that Mac is offline; never use a hosted fallback.

The Mission Control runner does not enable Actions or automatic deployment for Natyv AI. Do not enable or dispatch this repository's workflows. Keep its deployment on the separately approved route for this repo. Do not claim Mission Control automation is working until a successful self-hosted run is verified, and do not confuse deployment automation with automatic PR merging.

Do not place or request provider credentials in cloud agent environments.

## Brand enforcement (Damian, 2026-12-16 — non-negotiable)

- Mission Control Brand Kit is the source of truth. Cite it before writing public copy, rendering media, or preparing approval packages. Approval binds exact copy, exact media hash, exact proof frames; regeneration requires new approval.
- NEVER redraw, regenerate, or approximate the logo/brand mark with an image model. Composite the real masters (`public/brand/agent-mark-ring*.svg`; sealed lockup spec `src/components/brand/MyAgentLogo.tsx` in natyv-ai). Brand mark approved 2026-12-07; azure #1077FA light / #1C82FB dark. Green only for Ava's online-presence dot.
- No teal/mint/turquoise brand or CTA tokens. CTA/pill font-weight is 500 (font-medium), never bold. Desktop (>=768px) sticky CTA always shows full labeled pills, never icon-only circles.
- Run `npm run guard:brand-preflight` (includes `--self-test` fixtures) before merging any marketing/brand/CTA change. It runs in the local build path; GitHub Actions stays OFF.
