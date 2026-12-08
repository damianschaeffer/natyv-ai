import { useEffect, useState } from 'react'
import { AGENT_MARK_ROTATION, type AgentMarkState, type AgentMarkStep } from './agentMarkMotion'

/** Step through a rotation of mark states. Returns the current state, its index and progress (0..1). */
export function useAgentMarkRotation(
  steps: AgentMarkStep[] = AGENT_MARK_ROTATION,
  { playing = true, loop = true }: { playing?: boolean; loop?: boolean } = {},
) {
  const [index, setIndex] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const safe = steps.length ? Math.min(index, steps.length - 1) : 0
  const current = steps[safe]

  useEffect(() => {
    if (!playing || !current) return
    const started = Date.now() - elapsed
    const tick = window.setInterval(() => {
      const e = Date.now() - started
      if (e >= current.duration * 1000) {
        const next = safe + 1
        if (next >= steps.length && !loop) {
          window.clearInterval(tick)
          return
        }
        setIndex(next % steps.length)
        setElapsed(0)
      } else setElapsed(e)
    }, 100)
    return () => window.clearInterval(tick)
    // elapsed is read once per step start on purpose
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, loop, safe, current, steps.length])

  return {
    state: (current?.state ?? 'idle') as AgentMarkState,
    index: safe,
    progress: current ? Math.min(1, elapsed / (current.duration * 1000)) : 0,
    jump: (i: number) => {
      setIndex(i)
      setElapsed(0)
    },
  }
}

