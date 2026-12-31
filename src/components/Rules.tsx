import type { CSSProperties } from 'react'
import { CARD_BY_ID, type Card } from '../data/cards'
import { Sheet } from './Sheet'

export function CardText({ card }: { card: Card }) {
  return (
    <>
      <span>{card.emoji}</span>
      <span>
        <b>{card.label.replaceAll('\u00AD', '')}</b>
        <small>{card.full}</small>
      </span>
    </>
  )
}

export function Rules({ plate, marked, onClose }: { plate: string[]; marked: string[]; onClose: () => void }) {
  return (
    <Sheet emoji="👂" title="Hvad tæller?" onClose={onClose}>
      <div className="all">
        <div className="rows">
          {plate.map((id) => {
            const card = CARD_BY_ID.get(id)!
            return (
              <div key={id} className={`row${marked.includes(id) ? ' marked' : ''}`} style={{ '--hue': card.hue } as CSSProperties}>
                <CardText card={card} />
                {marked.includes(id) && <span aria-label="Sagt">✓</span>}
              </div>
            )
          })}
        </div>
      </div>
    </Sheet>
  )
}
