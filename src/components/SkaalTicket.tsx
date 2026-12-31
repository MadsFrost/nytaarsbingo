import { motion } from 'motion/react'

const TARGETS = [
  'Til den, der sidder til venstre for dig',
  'Til den, der sidder til højre for dig',
  'Til værten',
  'Til den ældste i selskabet',
  'Til den yngste, der må',
  'Til den med mest glimmer på',
  'Til den, der sidst kiggede på sin mobil',
  'Til den, der taler under talen',
  'Til den, der har lavet maden',
  'Til en, du ikke har talt med endnu',
  'Til dig selv. Du har fortjent det',
  'Til den, du helst vil kysse kl. 12',
]

export const skaalTarget = (last: string) => {
  const options = TARGETS.filter((t) => t !== last)
  return options[Math.floor(Math.random() * options.length)]
}

export function SkaalTicket({ target }: { target: string }) {
  return (
    <motion.div
      className="ticket"
      role="status"
      initial={{ y: 130, rotate: 7 }}
      animate={{ y: 0, rotate: -1.5 }}
      exit={{ y: 130, rotate: 5 }}
      transition={{ type: 'spring', duration: 0.5, bounce: 0.25 }}
    >
      <span className="glyph" aria-hidden="true">🥂</span>
      <span>
        <b>Del en skål ud!</b>
        {target}
      </span>
    </motion.div>
  )
}
