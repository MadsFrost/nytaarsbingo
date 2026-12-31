import { motion } from 'motion/react'
import crown from '../lottie/crown.json'
import { Effect } from './Effect'

export function Start({ onStart }: { onStart: () => void }) {
  return (
    <main className="start">
      <div className="start-crown">
        <Effect src={crown} className="start-lottie" loop />
      </div>
      <motion.h1 initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5 }}>
        <small>Kongens nytårstale</small>
        Nytårsbingo
      </motion.h1>
      <ol>
        <li>Få din egen plade med 16 gæt</li>
        <li>Tryk på et felt for at bytte det ud</li>
        <li>Kl. 18: Tryk, når Kongen siger det</li>
      </ol>
      <motion.button className="primary big" whileTap={{ scale: 0.94 }} onClick={onStart}>
        Giv mig min plade
      </motion.button>
    </main>
  )
}
