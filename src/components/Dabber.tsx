import { motion } from 'motion/react'

export function Dabber({ onDone }: { onDone: () => void }) {
  return (
    <motion.svg
      viewBox="0 0 70 150"
      className="dabber"
      aria-hidden="true"
      stroke="#2b1d2e"
      strokeWidth="3"
      strokeLinejoin="round"
      initial={{ x: 70, y: -190, rotate: 38 }}
      animate={{ x: [70, 0, 0, 46], y: [-190, 0, 0, -230], rotate: [38, 0, 0, 26], scaleY: [1, 0.86, 1, 1], opacity: [1, 1, 1, 0] }}
      transition={{ duration: 0.56, times: [0, 0.25, 0.42, 1], ease: ['easeIn', 'easeOut', 'easeIn'] }}
      onAnimationComplete={onDone}
    >
      <path d="M22 118 H48 V136 Q48 147 35 147 Q22 147 22 136 Z" fill="#5b9ad6" />
      <path d="M17 100 H53 L49 121 H21 Z" fill="#f7efe2" />
      <path d="M8 22 Q8 4 35 4 Q62 4 62 22 V92 Q62 102 52 102 H18 Q8 102 8 92 Z" fill="#5b9ad6" />
      <path d="M8 34 H62 V78 H8 Z" fill="#f7efe2" />
      <path d="M35 42 L39 52 L50 53 L42 60 L44 71 L35 65 L26 71 L28 60 L20 53 L31 52 Z" fill="#bf2132" strokeWidth="2" />
    </motion.svg>
  )
}
