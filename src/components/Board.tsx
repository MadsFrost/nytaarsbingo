import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, animate, motion, useReducedMotion, useSpring } from 'motion/react'
import { CARD_BY_ID } from '../data/cards'
import { SIZE, almostThere } from '../game'
import type { LineWin } from '../useGame'
import { Card } from './Card'

interface Props {
  plate: string[]
  marked: string[]
  editing: boolean
  placing: boolean
  lineWin: LineWin | null
  onTap: (index: number) => void
  children: ReactNode
}

const place = (index: number) => ({ col: index % SIZE, row: Math.floor(index / SIZE) })
const TILT = { stiffness: 260, damping: 11 }

export function Board({ plate, marked, editing, placing, lineWin, onTap, children }: Props) {
  const hot = placing ? plate.map((_, i) => i) : editing ? [] : almostThere(plate, marked)
  const cells = useRef<(HTMLDivElement | null)[]>([])
  const tiltX = useSpring(0, TILT)
  const tiltY = useSpring(0, TILT)
  const still = useReducedMotion()

  const move = (index: number, transform: string[], duration: number, delay: number) => {
    const cell = cells.current[index]
    if (cell) animate(cell, { transform }, { duration, delay, ease: 'easeOut' })
  }

  const impact = (index: number) => {
    if (still) return
    const from = place(index)
    const isDab = !editing && !marked.includes(plate[index])
    const wait = isDab ? 0.14 : 0
    const strength = isDab ? 1 : 0.4
    setTimeout(() => {
      tiltX.jump((1.5 - from.row) * 4 * strength)
      tiltY.jump((from.col - 1.5) * 4 * strength)
      tiltX.set(0)
      tiltY.set(0)
    }, wait * 1000)
    if (!isDab) return
    plate.forEach((_, i) => {
      if (i === index) return
      const to = place(i)
      const x = to.col - from.col
      const y = to.row - from.row
      const distance = Math.hypot(x, y)
      const push = 8 / distance ** 1.6
      move(i, ['translate(0px, 0px)', `translate(${(x / distance) * push}px, ${(y / distance) * push}px)`, 'translate(0px, 0px)'], 0.34, wait + distance * 0.035)
    })
  }

  useEffect(() => {
    if (still) return
    lineWin?.cells.forEach((cell, order) =>
      move(cell, ['translateY(0px) rotate(0deg)', 'translateY(-20px) rotate(-8deg)', 'translateY(0px) rotate(5deg)', 'translateY(-6px) rotate(0deg)', 'translateY(0px) rotate(0deg)'], 0.75, 0.5 + order * 0.08),
    )
  }, [lineWin])

  useEffect(() => {
    if (still || editing) return
    plate.forEach((_, i) => {
      const { col, row } = place(i)
      move(i, ['scale(1)', 'scale(0.8)', 'scale(1.08)', 'scale(1)'], 0.45, (col + row) * 0.05)
    })
  }, [editing])

  return (
    <motion.div
      className="plate"
      style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 800 }}
      initial={{ y: '95dvh', rotate: 16 }}
      animate={{ y: 0, rotate: -0.7, transition: { type: 'spring', duration: 0.8, bounce: 0.28, delay: 0.12 } }}
      exit={{ y: '-100dvh', rotate: -22, transition: { duration: 0.32, ease: [0.5, 0, 0.9, 0.5] } }}
    >
      {children}
      <div className="board">
        {plate.map((id, i) => {
          const { col, row } = place(i)
          return (
            <div key={i} className="cell">
              <div
                ref={(el) => {
                  cells.current[i] = el
                }}
                className="print"
                style={{ '--wave': col + row } as CSSProperties}
              >
                <AnimatePresence initial={false} mode="wait">
                  <Card
                    key={id}
                    card={CARD_BY_ID.get(id)!}
                    editing={editing}
                    marked={marked.includes(id)}
                    hot={hot.includes(i)}
                    onTap={() => {
                      impact(i)
                      onTap(i)
                    }}
                  />
                </AnimatePresence>
              </div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
