import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export type Mood = 'calm' | 'happy' | 'sad' | 'party'

const INK = '#2b1d2e'
const RED = '#bf2132'
const SKIN = '#f1b9b5'
const PAPER = '#f7efe2'

const MOUTHS: Record<Mood, string> = {
  calm: 'M71 74 Q80 79 89 74',
  happy: 'M69 72 Q80 90 91 72 Z',
  sad: 'M71 79 Q80 71 89 79',
  party: 'M69 72 Q80 90 91 72 Z',
}

function Limb({ rest, up, party, beat, children }: { rest: number; up: number; party: boolean; beat: number; children: ReactNode }) {
  const still = useReducedMotion()
  const swing = party
    ? { rotate: [rest, up, rest] }
    : beat > 0
      ? { rotate: [rest, up, rest * 0.2, rest * 1.6, rest] }
      : { rotate: rest }
  return (
    <motion.g
      key={party ? 'party' : beat}
      style={{ originX: 0.5, originY: 0.08 }}
      initial={{ rotate: rest }}
      animate={still ? { rotate: rest } : swing}
      transition={party ? { duration: 0.94, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.8, times: [0, 0.25, 0.55, 0.78, 1], ease: 'easeInOut' }}
    >
      {children}
    </motion.g>
  )
}

export function King({ mood = 'calm', beat = 0, className }: { mood?: Mood; beat?: number; className?: string }) {
  const party = mood === 'party'

  return (
    <svg viewBox="0 0 160 240" className={className} aria-hidden="true" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M80 150 V218" fill="none" strokeWidth="2" />
      <path d="M73 216 H87 L89 222 V232 Q80 236 71 232 V222 Z" fill={PAPER} />
      {[1, -1].map((side) => (
        <Limb key={side} rest={8 * side} up={58 * side} party={party} beat={beat}>
          <path d={side === 1 ? 'M55 140 H77 L74 178 H58 Z' : 'M83 140 H105 L102 178 H86 Z'} fill={PAPER} />
          <path d={side === 1 ? 'M57 176 H75 V200 H48 Q48 190 57 190 Z' : 'M85 176 H103 V190 Q112 190 112 200 H85 Z'} fill={INK} />
        </Limb>
      ))}
      {[1, -1].map((side) => (
        <Limb key={side} rest={20 * side} up={128 * side} party={party} beat={beat}>
          <path d={side === 1 ? 'M39 96 H57 L55 138 H41 Z' : 'M103 96 H121 L119 138 H105 Z'} fill={RED} />
          <circle cx={side === 1 ? 48 : 112} cy="146" r="9" fill={PAPER} />
        </Limb>
      ))}
      <path d="M50 92 Q80 82 110 92 L112 154 Q80 162 48 154 Z" fill={RED} />
      <path d="M56 91 L70 87 L112 140 V154 L104 156 Z" fill={PAPER} />
      <path d="M48 142 Q80 150 112 142" fill="none" stroke={PAPER} strokeWidth="5" />
      <circle cx="68" cy="118" r="3" fill={PAPER} strokeWidth="2" />
      <circle cx="68" cy="132" r="3" fill={PAPER} strokeWidth="2" />
      {[[50, 99], [110, 99], [66, 149], [94, 149]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={PAPER} strokeWidth="2" />
      ))}
      <path d="M51 52 Q51 30 80 30 Q109 30 109 52 V68 Q109 94 80 94 Q51 94 51 68 Z" fill={SKIN} />
      <path d="M51 62 Q58 70 66 66 Q80 60 94 66 Q102 70 109 62 V70 Q109 97 80 97 Q51 97 51 70 Z" fill={INK} />
      <path d={MOUTHS[mood]} fill={mood === 'happy' || party ? PAPER : 'none'} stroke={PAPER} />
      {party ? (
        <path d="M54 48 H106 V52 Q104 62 94 62 Q86 62 83 54 H77 Q74 62 66 62 Q56 62 54 52 Z" fill={INK} />
      ) : (
        <>
          <circle cx="69" cy="54" r="2.6" fill={INK} />
          <circle cx="91" cy="54" r="2.6" fill={INK} />
          <path d={mood === 'sad' ? 'M63 48 L73 44 M87 44 L97 48' : 'M63 46 Q69 42 74 46 M86 46 Q91 42 97 46'} fill="none" />
        </>
      )}
      <path d="M52 40 L46 12 L63 23 L80 5 L97 23 L114 12 L108 40 Q80 32 52 40 Z" fill={PAPER} />
      <path d="M54 33 Q80 25 106 33" fill="none" stroke={RED} strokeWidth="5" />
    </svg>
  )
}
