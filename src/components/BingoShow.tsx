import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { BEAT, DROP, startParty, stopParty } from '../audio'
import fireworks from '../lottie/fireworks.json'
import { Box } from './Box'
import { Confetti } from './Confetti'
import { Effect } from './Effect'
import { King } from './King'

interface Props {
  muted: boolean
  onMute: () => void
  onClose: () => void
}

export function BingoShow({ muted, onMute, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const still = useReducedMotion()
  const [dropped, setDropped] = useState(false)

  useLayoutEffect(() => dialog.current?.showModal(), [])

  useEffect(() => {
    startParty()
    const timer = setTimeout(() => setDropped(true), DROP * 1000)
    return () => {
      clearTimeout(timer)
      stopParty()
    }
  }, [])

  const dancing = dropped && !still

  return (
    <dialog
      ref={dialog}
      className="bingo-host"
      aria-label="Bingo! Hele pladen er fuld"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
    >
      <motion.div
        className={`bingo${dropped ? ' dropped' : ''}`}
        initial={{ y: '-100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%', transition: { duration: 0.35, ease: [0.5, 0, 0.9, 0.5] } }}
        transition={{ duration: 0.4, ease: [0.22, 0.9, 0.24, 1] }}
      >
        <div className="rays" />
        {dropped && <Effect src={fireworks} className="bingo-fireworks" loop />}
        <div className="stage">
          <motion.div
            className="jack"
            initial={{ y: 0, scale: 0.25, opacity: 0 }}
            animate={dancing ? { y: [0, -26, 0], rotate: [-9, 9, -9], scale: 1, opacity: 1 } : dropped ? { scale: 1, opacity: 1 } : {}}
            transition={
              dancing
                ? {
                    y: { duration: BEAT, repeat: Infinity, ease: 'easeOut' },
                    rotate: { duration: BEAT * 2, repeat: Infinity, ease: 'easeInOut' },
                    scale: { type: 'spring', duration: 0.7, bounce: 0.65 },
                    opacity: { duration: 0.01 },
                  }
                : { duration: 0.2 }
            }
          >
            <King mood="party" className="bingo-king" />
          </motion.div>
          <Box open={dropped} />
        </div>
        <h2 aria-label="Bingo!">
          {[...'BINGOOO'].map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: '-90dvh', rotate: i % 2 ? 50 : -50 }}
              animate={dancing ? { y: [0, -24, 0], rotate: [-7, 7, -7] } : { y: 0, rotate: i % 2 ? 4 : -4 }}
              transition={
                dancing
                  ? { duration: BEAT * 2, repeat: Infinity, ease: 'easeInOut', delay: i * (BEAT / 7) }
                  : { type: 'spring', duration: 0.55, bounce: 0.5, delay: 0.3 + i * 0.25 }
              }
            >
              {letter}
            </motion.span>
          ))}
        </h2>
        <motion.p initial={{ scale: 0 }} animate={{ scale: dropped ? 1 : 0, rotate: -2 }} transition={{ type: 'spring', duration: 0.5, bounce: 0.5 }}>
          Hele pladen! Alle rejser sig og skåler for dig.
        </motion.p>
        <div className="bingo-actions">
          <button onClick={onMute} aria-label={muted ? 'Slå lyd til' : 'Slå lyd fra'}>
            <span className="glyph">{muted ? '🔇' : '🔊'}</span>
          </button>
          <button className="primary" onClick={onClose}>Stop festen</button>
        </div>
        {dropped && <Confetti every={BEAT * 8000} />}
      </motion.div>
    </dialog>
  )
}
