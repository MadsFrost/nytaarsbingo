import { useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Card as CardData } from '../data/cards'
import stamp from '../lottie/stamp.json'
import { Effect } from './Effect'

const MOVES = [
  { rotate: [0, 360] },
  { y: [0, -22, 0, -9, 0] },
  { x: [0, -9, 9, -7, 7, 0] },
  { scale: [1, 1.7, 0.85, 1] },
  { rotate: [0, -28, 28, -16, 0] },
  { scaleX: [1, -1, 1, -1, 1] },
]

interface Props {
  card: CardData
  delay: number
  editing: boolean
  marked: boolean
  hot: boolean
  selected: boolean
  winning: boolean
  winDelay: number
  onTap: () => void
}

export function Card({ card, delay, editing, marked, hot, selected, winning, winDelay, onTap }: Props) {
  const [bursts, setBursts] = useState(0)

  return (
    <motion.div
      className="cell"
      initial={{ rotateY: -90, scale: 0.85, opacity: 0 }}
      animate={{ rotateY: 0, scale: 1, opacity: 1 }}
      transition={{ type: 'spring', duration: 0.6, bounce: 0.2, delay }}
    >
      <motion.button
        className={`card${marked ? ' marked' : ''}${hot ? ' hot' : ''}${selected ? ' selected' : ''}`}
        style={{ '--hue': card.hue } as CSSProperties}
        aria-pressed={editing ? undefined : marked}
        aria-label={editing ? `Byt ${card.full}` : card.full}
        animate={winning ? { scale: [1, 1.14, 0.95, 1], rotate: [0, -5, 5, 0] } : { scale: 1, rotate: 0 }}
        transition={winning ? { duration: 0.7, ease: 'easeInOut', delay: winDelay } : { type: 'spring', duration: 0.35, bounce: 0.2 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => {
          if (!editing && !marked) setBursts((n) => n + 1)
          onTap()
        }}
      >
        <motion.span
          className="emoji"
          initial={false}
          animate={marked && !editing ? MOVES[card.move] : { rotate: 0, x: 0, y: 0, scale: 1, scaleX: 1 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
        >
          {card.emoji}
        </motion.span>
        <span className="label">{card.label}</span>
        {editing && <span className="swap-hint" aria-hidden="true">⇄</span>}
        <AnimatePresence>
          {marked && !editing && (
            <motion.span
              className="seal"
              aria-hidden="true"
              initial={{ scale: 2.4, opacity: 0, rotate: -45 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.6, opacity: 0, y: 50, rotate: 70, transition: { duration: 0.25 } }}
              transition={{ type: 'spring', duration: 0.45, bounce: 0.35 }}
            >
              ✓
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
      {bursts > 0 && marked && <Effect key={bursts} src={stamp} className="stamp-burst" />}
    </motion.div>
  )
}
