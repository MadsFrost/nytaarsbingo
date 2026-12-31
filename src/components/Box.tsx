import { motion } from 'motion/react'

export function Box({ open }: { open: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 170 130"
      className="box"
      aria-hidden="true"
      stroke="#2b1d2e"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
      initial={{ y: '-90dvh' }}
      animate={open ? { y: '90dvh', rotate: 35 } : { y: 0, rotate: [0, -2, 2, -3, 3, -5, 5, 0] }}
      transition={
        open
          ? { duration: 0.6, ease: [0.5, 0, 0.9, 0.5] }
          : { y: { type: 'spring', duration: 0.6, bounce: 0.35 }, rotate: { duration: 2.3, delay: 0.7, ease: 'easeInOut' } }
      }
    >
      <motion.g
        style={{ originX: 0, originY: 1 }}
        animate={{ rotate: open ? -115 : 0 }}
        transition={{ type: 'spring', duration: 0.35, bounce: 0.4 }}
      >
        <path d="M12 24 H138 V38 H12 Z" fill="#e9b23b" />
      </motion.g>
      <path d="M18 38 H132 V126 H18 Z" fill="#bf2132" />
      <path d="M18 38 L56 82 L18 126 Z M132 38 L94 82 L132 126 Z" fill="#f1b9b5" />
      <path d="M75 54 L83 72 L103 74 L88 87 L92 107 L75 97 L58 107 L62 87 L47 74 L67 72 Z" fill="#e9b23b" />
      <g transform="translate(134 84)">
        <motion.g
          style={{ transformOrigin: '0px 0px', transformBox: 'view-box' }}
          animate={{ rotate: 1440 }}
          transition={{ duration: 3, ease: 'linear' }}
        >
          <path d="M0 0 H20 V-18" fill="none" strokeWidth="6" />
          <circle cx="20" cy="-20" r="6" fill="#f7efe2" />
        </motion.g>
      </g>
    </motion.svg>
  )
}
