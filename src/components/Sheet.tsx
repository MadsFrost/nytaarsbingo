import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useDragControls } from 'motion/react'

interface Props {
  emoji: string
  title: string
  children: ReactNode
  onClose: () => void
}

export function Sheet({ emoji, title, children, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const drag = useDragControls()

  useEffect(() => {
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
        className="sheet"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', duration: 0.4, bounce: 0 }}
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
            <span className="sheet-emoji">{emoji}</span>
            <div>
              <strong>{title}</strong>
            </div>
            <button className="icon" aria-label="Luk" onPointerDown={(e) => e.stopPropagation()} onClick={onClose}>✕</button>
          </header>
        </div>
        {children}
      </motion.div>
    </dialog>
  )
}
