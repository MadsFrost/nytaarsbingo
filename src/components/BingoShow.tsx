import { useEffect, useRef, type CSSProperties } from 'react'
import { motion } from 'motion/react'
import { startParty, stopParty } from '../audio'
import crown from '../lottie/crown.json'
import fireworks from '../lottie/fireworks.json'
import { Effect } from './Effect'

const CONFETTI = Array.from({ length: 44 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  '--hue': (i * 67) % 360,
  '--drift': `${((i * 53) % 120) - 60}px`,
  animationDelay: `${-((i * 0.37) % 4)}s`,
  animationDuration: `${2.8 + ((i * 0.29) % 2)}s`,
}))

interface Props {
  muted: boolean
  onMute: () => void
  onClose: () => void
}

export function BingoShow({ muted, onMute, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    dialog.current?.showModal()
    startParty()
    return stopParty
  }, [])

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
      <motion.div className="bingo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.2 }}>
        <div className="rays" />
        {CONFETTI.map((style, i) => (
          <i key={i} className="confetti" style={style as CSSProperties} />
        ))}
        <Effect src={fireworks} className="bingo-fireworks" loop />
        <Effect src={crown} className="bingo-crown" loop />
        <h2 aria-label="Bingo!">
          {[...'BINGOOO'].map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: -500, rotate: -90 }}
              animate={{ y: [0, -26, 0], rotate: [-6, 6, -6] }}
              transition={{
                y: { duration: 0.94, repeat: Infinity, delay: i * 0.09 },
                rotate: { duration: 1.88, repeat: Infinity, delay: i * 0.09 },
              }}
            >
              {letter}
            </motion.span>
          ))}
        </h2>
        <p>Hele pladen! Du kender Kongen bedre end Mary.</p>
        <div className="bingo-actions">
          <button onClick={onMute} aria-label={muted ? 'Slå lyd til' : 'Slå lyd fra'}>{muted ? '🔇' : '🔊'}</button>
          <button className="primary" onClick={onClose}>Stop festen</button>
        </div>
      </motion.div>
    </dialog>
  )
}
