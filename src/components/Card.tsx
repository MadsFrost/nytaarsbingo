import { useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Card as CardData } from '../data/cards'
import stamp from '../lottie/stamp.json'
import { Effect } from './Effect'

interface Props {
  card: CardData
  delay: number
  editing: boolean
  marked: boolean
  winning: boolean
  winDelay: number
  onTap: () => void
}

export function Card({ card, delay, editing, marked, winning, winDelay, onTap }: Props) {
  const [bursts, setBursts] = useState(0)
  const tilt = (card.hue % 24) - 12

  return (
    <motion.div
      className="cell"
      initial={{ rotateY: -180, scale: 0.4, opacity: 0 }}
      animate={{ rotateY: 0, scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 170, damping: 17, delay }}
    >
      <motion.button
        className={`card pattern-${card.pattern}${marked ? ' marked' : ''}`}
        style={{ '--hue': card.hue } as CSSProperties}
        aria-pressed={editing ? undefined : marked}
        aria-label={editing ? `Byt ${card.full}` : card.full}
        animate={winning ? { scale: [1, 1.14, 0.95, 1], rotate: [0, -5, 5, 0] } : { scale: 1, rotate: 0 }}
        transition={winning ? { duration: 0.6, delay: winDelay } : { duration: 0.2 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => {
          if (!editing && !marked) setBursts((n) => n + 1)
          onTap()
        }}
      >
        <span className="emoji">{card.emoji}</span>
        <span className="label">{card.label}</span>
        {editing && <span className="swap-hint" aria-hidden="true">⇄</span>}
        <AnimatePresence>
          {marked && !editing && (
            <motion.span
              className="seal"
              aria-hidden="true"
              initial={{ scale: 3.2, opacity: 0, rotate: tilt - 50 }}
              animate={{ scale: 1, opacity: 1, rotate: tilt }}
              exit={{ scale: 0.6, opacity: 0, y: 50, rotate: tilt + 70, transition: { duration: 0.25 } }}
              transition={{ type: 'spring', stiffness: 420, damping: 19 }}
            >
              SAGT!
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
      {bursts > 0 && marked && <Effect key={bursts} src={stamp} className="stamp-burst" />}
    </motion.div>
  )
}
