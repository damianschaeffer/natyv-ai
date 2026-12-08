import type { CSSProperties } from 'react'
import './AgentMark.css'
import { useAgentMarkRotation } from './useAgentMarkRotation'
import {
  AGENT_MARK_BLUE,
  AGENT_MARK_ROTATION,
  AGENT_MARK_TRANSITION_MS,
  type AgentMarkState,
  type AgentMarkStep,
  type AgentMarkVariant,
} from './agentMarkMotion'

/*
 * Locked recipe (Damian, 2026-12-08): a 24-unit squircle tile (corner 5.4) in the agent colour with two
 * white squircle eyes (4.4 x 6, corner 1.9, at x 6.6 and 13, y 8.2). No mouth at rest; the voice wave
 * shows only while listening or speaking. The static logo (favicon, app icons, email, social image) is the
 * Glance pose: the whole head turned 26 deg up and 26 deg right (toward 1:30), eyes fixed on the face.
 * Rendered masters: public/brand/agent-mark-ring.svg (light) and agent-mark-ring-dark.svg (dark). The tile turns in 3D for thinking, listening, working and the wink.
 */
// Side wall: 22 slices, 0.18 units apart (3.96 units deep, like the 1024 px master).
// Each slice is shaded from the agent colour at the front (73%) to deep (46%) at the back.
// Face: flat agent colour with a soft top highlight and bottom bevel; eyes cast a small shadow
// (the canvas sequence-editor recipe, unified across every site 2026-12-08).
const EDGE_COUNT = 22
const EDGES = Array.from({ length: EDGE_COUNT }, (_, i) => {
  const z = EDGE_COUNT - i
  const mix = Math.round(73 - ((z - 1) / (EDGE_COUNT - 1)) * 27)
  return { z, background: `color-mix(in srgb, var(--am-c) ${mix}%, #000)` }
})
const WAVE = [0.55, 0.8, 1, 0.8, 0.55]

export interface AgentMarkProps {
  /** Rendered size in px (the tile's width and height). */
  size?: number
  state?: AgentMarkState
  /** Kept for compatibility; every variant draws the squircle tile. */
  variant?: AgentMarkVariant
  /** Any CSS colour for the tile. Defaults to brand blue (#1077FA, or #1C82FB under .dark). */
  color?: string
  /** Retired with the headshot ring; ignored. */
  ring?: boolean
  /** Freeze all motion (static logo use). */
  still?: boolean
  transitionMs?: number
  className?: string
  /** Accessible name. Omit for decorative use. */
  title?: string
  /** Draw a soft contact shadow under the tile that follows the head turn (large placements). */
  grounded?: boolean
  /** Size to the parent box instead of `size` (the parent needs a definite width and height). */
  fill?: boolean
}

/** The MyAgent squircle mark, with its motion states. */
export function AgentMark({
  size = 40,
  state = 'idle',
  color = 'var(--am-brand, ' + AGENT_MARK_BLUE + ')',
  still = false,
  transitionMs = AGENT_MARK_TRANSITION_MS,
  className,
  title,
  grounded = false,
  fill = false,
}: AgentMarkProps) {
  const style = {
    '--am-c': color,
    '--am-tr': `${transitionMs}ms`,
    width: size,
    height: size,
    fontSize: size / 24,
  } as CSSProperties
  const cls = ['am', `am--${state}`, still ? 'am--static' : '', className ?? ''].filter(Boolean).join(' ')
  const mark = (
    <span
      className={cls}
      style={style}
      data-testid="myagent-agent-mark"
      data-state={state}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <span className="am-hop">
        <span className="am-head">
          {EDGES.map(({ z, background }) => (
            <span key={z} className="am-edge" style={{ '--z': z, background } as CSSProperties} />
          ))}
          <span className="am-face" />
          <svg className="am-feat" viewBox="0 0 24 24" aria-hidden="true">
            <g className="am-eyes">
              <g className="am-eye-s">
                <rect className="am-eye" x="6.6" y="8.2" width="4.4" height="6" rx="1.9" />
                <path className="am-arc" d="M6.9 12.6Q8.8 9.4 10.7 12.6" />
              </g>
              <g className="am-eye-s am-eye-r">
                <rect className="am-eye" x="13" y="8.2" width="4.4" height="6" rx="1.9" />
                <path className="am-arc" d="M13.3 12.6Q15.2 9.4 17.1 12.6" />
              </g>
            </g>
            <g className="am-wave">
              {WAVE.map((h, i) => (
                <rect key={i} x={9.15 + i * 1.2} y={17.6 - h} width="0.9" height={h * 2} rx="0.45" />
              ))}
            </g>
          </svg>
        </span>
      </span>
      {grounded && <span className="am-ground" aria-hidden="true" />}
    </span>
  )
  return fill ? <span className="am-fill">{mark}</span> : mark
}

/** The mark playing a rotation on a loop (defaults to the approved rotation). */
export function AgentMarkLoop({ steps = AGENT_MARK_ROTATION, ...props }: Omit<AgentMarkProps, 'state'> & { steps?: AgentMarkStep[] }) {
  const { state } = useAgentMarkRotation(steps)
  return <AgentMark {...props} state={state} />
}
