import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useCountdown } from '../useCountdown'
import { King } from './King'

const LINES = ['Gud bevare Danmark!', 'Dronning Mary og jeg …', 'Hvor er mine kondisko?', 'Kære søens folk …', 'Six seven!', 'Hvem tog remouladen?', 'Jeg har fået ladeangst.']

export function Start({ onStart }: { onStart: () => void }) {
  const [line, setLine] = useState(0)
  const countdown = useCountdown()
  const next = () => setLine((n) => n + 1)

  useEffect(() => {
    const timer = setTimeout(next, 3200)
    return () => clearTimeout(timer)
  }, [line])

  return (
    <main className="start">
      <motion.div className="poster" initial={{ y: '-100dvh', rotate: -6 }} animate={{ y: 0, rotate: -1 }} transition={{ type: 'spring', duration: 0.8, bounce: 0.2 }}>
        <h1>Nytårs&shy;bingo</h1>
        <AnimatePresence mode="wait">
          <motion.p key={line} className="says" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            “{LINES[line % LINES.length]}”
          </motion.p>
        </AnimatePresence>
        <button className="puppet" onClick={next} aria-label="Træk i Kongens snor">
          <King beat={line} mood={line % 2 ? 'happy' : 'calm'} />
        </button>
        <p>Hører du Kongen sige det, så stempl feltet og del en skål ud.</p>
        <p className="until">{countdown ? <>Talen starter om <b>{countdown}</b></> : 'Talen er i gang!'}</p>
      </motion.div>
      <button className="primary big" onClick={onStart}>Giv mig min plade</button>
    </main>
  )
}
