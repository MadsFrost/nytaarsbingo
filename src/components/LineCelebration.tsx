import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import champagne from '../lottie/champagne.json'
import crown from '../lottie/crown.json'
import fireworks from '../lottie/fireworks.json'
import { Effect } from './Effect'

const SHOWS = [
  { src: champagne, text: 'Skål!' },
  { src: crown, text: 'Majestætisk!' },
  { src: fireworks, text: 'Fire på stribe!' },
]

export function LineCelebration({ count, onDone }: { count: number; onDone: () => void }) {
  const [show] = useState(() => SHOWS[Math.floor(Math.random() * SHOWS.length)])

  useEffect(() => {
    const timer = setTimeout(onDone, 2300)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <motion.div className="line-win" role="status" exit={{ opacity: 0 }}>
      <Effect src={show.src} className="line-lottie" />
      <motion.p
        initial={{ scale: 0, rotate: -12 }}
        animate={{ scale: 1, rotate: -4 }}
        transition={{ type: 'spring', bounce: 0.6 }}
      >
        {count > 1 ? `${count} rækker på én gang!` : show.text}
      </motion.p>
    </motion.div>
  )
}
