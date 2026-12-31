import { useEffect, useRef } from 'react'
import { CARD_BY_ID } from '../data/cards'
import { almostThere } from '../game'
import type { LineWin } from '../useGame'
import { Card } from './Card'

interface Props {
  plate: string[]
  marked: string[]
  editing: boolean
  selected: number | null
  lineWin: LineWin | null
  onTap: (index: number) => void
}

export function Board({ plate, marked, editing, selected, lineWin, onTap }: Props) {
  const dealt = useRef(false)
  useEffect(() => {
    dealt.current = true
  }, [])

  const hot = editing ? [] : almostThere(plate, marked)

  return (
    <div className="board">
      {plate.map((id, i) => {
        const order = lineWin?.cells.indexOf(i) ?? -1
        return (
          <Card
            key={id}
            card={CARD_BY_ID.get(id)!}
            delay={dealt.current ? 0.12 : 0.15 + i * 0.035}
            editing={editing}
            marked={marked.includes(id)}
            selected={selected === i}
            hot={hot.includes(i)}
            winning={order >= 0}
            winDelay={order * 0.08}
            onTap={() => onTap(i)}
          />
        )
      })}
    </div>
  )
}
