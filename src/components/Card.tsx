import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { Card as CardData } from '../data/cards'
import stamp from '../lottie/stamp.json'
import { Dabber } from './Dabber'
import { Effect } from './Effect'

const MOVES = [
  { rotate: [0, 360] },
  { y: [0, -16, 0, -7, 0] },
  { x: [0, -8, 8, -5, 5, 0] },
  { scale: [1, 1.6, 0.85, 1] },
  { rotate: [0, -28, 28, -14, 0] },
  { scaleX: [1, -1, 1] },
]
const REST = { rotate: 0, x: 0, y: 0, scale: 1, scaleX: 1 }
const HIT = 0.14

interface Props {
  card: CardData
  editing: boolean
  marked: boolean
  hot: boolean
  onTap: () => void
}

export function Card({ card, editing, marked, hot, onTap }: Props) {
  const [dabs, setDabs] = useState(0)
  const [dabbing, setDabbing] = useState(false)
  const still = useReducedMotion()

  return (
    <motion.div
      className="pop"
      initial={{ scale: 0, rotate: -25 }}
      animate={{ scale: 1, rotate: 0, transition: { type: 'spring', duration: 0.5, bounce: 0.55 } }}
      exit={{ scale: 0, rotate: 30, transition: { duration: 0.14, ease: [0.5, 0, 1, 0.6] } }}
    >
      <motion.button
        className={`card${marked ? ' marked' : ''}${hot ? ' hot' : ''}`}
        aria-pressed={editing ? undefined : marked}
        aria-label={editing ? `Byt ${card.full}` : card.full}
        whileTap={{ scale: 0.94 }}
        onClick={() => {
          if (!editing && !marked) {
            setDabs((n) => n + 1)
            setDabbing(!still)
          }
          onTap()
        }}
      >
        <AnimatePresence initial={false}>
          {marked && (
            <motion.span
              className={`dab dab-${card.move % 3}`}
              aria-hidden="true"
              initial={{ scale: 0.2, opacity: 0, rotate: card.move * 60 }}
              animate={{ scale: 1, opacity: 1, rotate: card.move * 60 }}
              exit={{ scale: 0.4, opacity: 0, rotate: card.move * 60 + 90, transition: { duration: 0.25 } }}
              transition={{ type: 'spring', duration: 0.4, bounce: 0.45, delay: HIT }}
            />
          )}
        </AnimatePresence>
        <span className="twitch">
          <motion.span
            className="emoji"
            initial={false}
            animate={marked ? MOVES[card.move] : REST}
            transition={{ duration: 0.65, ease: 'easeInOut', delay: marked ? 0.35 : 0 }}
          >
            {card.emoji}
          </motion.span>
        </span>
        <span className="label">{card.label}</span>
      </motion.button>
      {dabs > 0 && marked && <Effect key={dabs} src={stamp} className="stamp-burst" />}
      {/* Its own AnimatePresence, because the board's initial={false} would skip the marker's entrance. */}
      <AnimatePresence>{dabbing && <Dabber key={dabs} onDone={() => setDabbing(false)} />}</AnimatePresence>
    </motion.div>
  )
}
