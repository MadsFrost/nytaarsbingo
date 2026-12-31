import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import champagne from '../lottie/champagne.json'
import fireworks from '../lottie/fireworks.json'
import { Confetti } from './Confetti'
import { Effect } from './Effect'
import { King } from './King'

const SHOWS = [
  { src: champagne, text: 'Række! Alle skåler!' },
  { src: fireworks, text: 'Kongeligt! Alle skåler!' },
  { src: champagne, text: 'Fire på stribe! Skål!' },
]

export function LineCelebration({ count, onDone }: { count: number; onDone: () => void }) {
  const [show] = useState(() => SHOWS[Math.floor(Math.random() * SHOWS.length)])

  useEffect(() => {
    const timer = setTimeout(onDone, 2700)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <motion.div className="line-win" role="status" exit={{ opacity: 0 }}>
      <Confetti delay={320} />
      <Effect src={show.src} className="line-lottie" />
      <motion.div
        className="leap"
        initial={{ y: '70dvh', rotate: -14 }}
        animate={{ y: ['70dvh', '-9dvh', '0dvh', '-4dvh', '75dvh'], rotate: [-14, 8, -5, 4, 24] }}
        transition={{ duration: 2.4, times: [0, 0.2, 0.36, 0.7, 1], ease: ['easeOut', 'easeInOut', 'easeInOut', 'easeIn'], delay: 0.2 }}
      >
        <King mood="party" className="leap-king" />
      </motion.div>
      <motion.p
        initial={{ scale: 0, rotate: -22 }}
        animate={{ scale: 1, rotate: -4 }}
        transition={{ type: 'spring', duration: 0.6, bounce: 0.6, delay: 0.55 }}
      >
        {count > 1 ? `${count} rækker! Skål ad to gange!` : show.text}
      </motion.p>
    </motion.div>
  )
}
