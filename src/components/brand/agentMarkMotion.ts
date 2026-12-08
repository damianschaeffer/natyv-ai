/**
 * MyAgent squircle mark: motion vocabulary and the approved rotation.
 * Approved by Damian 2026-12-08 (canvas "MyAgent kinetic mark concepts", Squircle board):
 * brand-blue squircle with two squircle eyes; Glance (the head turned toward 1:30) is the resting
 * pose and the static logo, the wink is the task-complete moment, and the voice wave is the mouth while speaking.
 */
export type AgentMarkState =
  | 'idle'
  | 'glance'
  | 'connecting'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'needs'
  | 'done'
  | 'read'
  | 'hop'
  | 'gotit'
  | 'absorb'

/** Kept for call-site compatibility: every variant now draws the same squircle tile. */
export type AgentMarkVariant = 'ring' | 'disc' | 'squircle'

export interface AgentMarkStateInfo {
  id: AgentMarkState
  label: string
  motion: string
  usedFor: string
}

export const AGENT_MARK_STATES: AgentMarkStateInfo[] = [
  { id: 'idle', label: 'Idle', motion: 'Face front, eyes blink now and then.', usedFor: 'Resting, waiting for you' },
  { id: 'glance', label: 'Glance', motion: 'The whole head turns up and to the right, toward 1:30.', usedFor: 'The resting brand pose; the static logo' },
  { id: 'connecting', label: 'Connecting', motion: 'Eyes close into low arcs, head dips.', usedFor: 'Call ringing, linking an account' },
  { id: 'listening', label: 'Listening', motion: 'Eyes soften and lift, a quiet voice wave ripples as its mouth.', usedFor: 'Mic open, the user is talking' },
  { id: 'thinking', label: 'Thinking', motion: 'Head tips up and left, eyes look up to recall.', usedFor: 'Planning a reply' },
  { id: 'speaking', label: 'Speaking', motion: 'Eyes lift, the voice wave becomes its mouth, small nods.', usedFor: 'Replying aloud, on a call' },
  { id: 'needs', label: 'Needs you', motion: 'Eyes widen, small nods.', usedFor: 'Approval or an answer needed' },
  { id: 'done', label: 'Done · Wink', motion: 'A wink and a small hop, head turned toward you.', usedFor: 'Task finished' },
  { id: 'read', label: 'Working · Reading', motion: 'Eyes narrow and sweep side to side, head turned to the work.', usedFor: 'Searching, reading email, research' },
  { id: 'hop', label: 'Working · Busy', motion: 'Narrow eyes hop one after the other like a typing indicator.', usedFor: 'Booking, sending, calling' },
  { id: 'gotit', label: 'Learning · Got it', motion: 'Eyes glance up to recall, then a slow nod.', usedFor: 'Saving a memory or a preference' },
  { id: 'absorb', label: 'Learning · Absorb', motion: 'Long slow blink with a slight head dip.', usedFor: 'Reading a document into memory' },
]

export interface AgentMarkStep {
  state: AgentMarkState
  /** Seconds */
  duration: number
}

/** The approved rotation (Damian, 2026-12-08): rests on Glance, ends on the wink. 600 ms transitions, looping. */
export const AGENT_MARK_ROTATION: AgentMarkStep[] = [
  { state: 'glance', duration: 3 },
  { state: 'idle', duration: 2 },
  { state: 'listening', duration: 2.5 },
  { state: 'thinking', duration: 2 },
  { state: 'read', duration: 2.5 },
  { state: 'speaking', duration: 3 },
  { state: 'done', duration: 1.8 },
  { state: 'glance', duration: 2 },
]

export const AGENT_MARK_TRANSITION_MS = 600

/** Brand blue on light surfaces. Users may pick any colour; this is the default. */
export const AGENT_MARK_BLUE = '#1077FA'
/** Brand blue on dark surfaces: the dark-theme primary (HSL 212.56 96.54% 54.71%), brighter for contrast on black. */
export const AGENT_MARK_BLUE_DARK = '#1C82FB'

/**
 * Map an agent live status (agent-magic AgentLiveStatusKind and similar) to a mark motion.
 * `working` reads unless the tool is an action (book, send, call...), which hops.
 */
export function agentMarkStateForStatus(kind: string, opts?: { action?: boolean; learning?: 'memory' | 'document' }): AgentMarkState {
  switch (kind) {
    case 'listening':
      return 'listening'
    case 'speaking':
      return 'speaking'
    case 'thinking':
      return 'thinking'
    case 'working':
      return opts?.action ? 'hop' : 'read'
    case 'needs_you':
      return 'needs'
    case 'done':
      return 'done'
    case 'connecting':
      return 'connecting'
    case 'learning':
      return opts?.learning === 'document' ? 'absorb' : 'gotit'
    default:
      return 'idle'
  }
}
