import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { CARD_BY_ID, CATEGORIES, type Category } from '../data/cards'
import { available } from '../game'

interface Props {
  plate: string[]
  index: number
  onPick: (id: string) => void
  onClose: () => void
}

export function SwapSheet({ plate, index, onPick, onClose }: Props) {
  const current = CARD_BY_ID.get(plate[index])!
  const [category, setCategory] = useState<Category | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const options = available(plate).filter((c) => !category || c.category === category)

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="sheet-host"
      aria-label="Byt felt"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        className="sheet"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
      >
        <header>
          <span className="sheet-emoji">{current.emoji}</span>
          <div>
            <small>Du har nu</small>
            <strong>{current.full}</strong>
          </div>
          <button className="icon" aria-label="Luk" onClick={onClose}>✕</button>
        </header>
        <button className="primary" disabled={options.length === 0} onClick={() => onPick(options[Math.floor(Math.random() * options.length)].id)}>
          🎲 Overrask mig
        </button>
        <div className="filters">
          <button aria-pressed={!category} onClick={() => setCategory(null)}>Alle</button>
          {CATEGORIES.map((c) => (
            <button key={c.id} aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>{c.name}</button>
          ))}
        </div>
        <ul>
          {options.map((c) => (
            <li key={c.id}>
              <button onClick={() => onPick(c.id)}>
                <span>{c.emoji}</span>
                <span><b>{c.label.replaceAll('\u00AD', '')}</b><small>{c.full}</small></span>
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </dialog>
  )
}
