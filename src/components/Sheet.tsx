import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { motion, useDragControls } from 'motion/react'

interface Props {
  emoji: string
  title: string
  children: ReactNode
  onClose: () => void
  short?: boolean
}

export function Sheet({ emoji, title, children, onClose, short = false }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const drag = useDragControls()

  useLayoutEffect(() => {
    dialog.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="sheet-host"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
    >
      <motion.div className="scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} />
      <motion.div
        className={`sheet-slide${short ? ' short' : ''}`}
        initial={{ transform: 'translateY(105%)' }}
        animate={{ transform: 'translateY(0%)' }}
        exit={{ transform: 'translateY(105%)', transition: { duration: 0.26, ease: [0.4, 0, 1, 1] } }}
        transition={{ duration: 0.46, ease: [0.22, 0.9, 0.24, 1] }}
      >
        <motion.div
          className="sheet"
          drag="y"
          dragControls={drag}
          dragListener={false}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 1 }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 110 || info.velocity.y > 500) onClose()
          }}
        >
          <div className="grab" onPointerDown={(e) => drag.start(e)}>
            <header>
              <span className="sheet-emoji glyph">{emoji}</span>
              <div>
                <strong>{title}</strong>
              </div>
              <button className="icon" aria-label="Luk" onPointerDown={(e) => e.stopPropagation()} onClick={onClose}>
                ✕
              </button>
            </header>
          </div>
          {children}
        </motion.div>
      </motion.div>
    </dialog>
  )
}
