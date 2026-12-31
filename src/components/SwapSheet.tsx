import { useState, type CSSProperties } from 'react'
import { CARD_BY_ID, type Card } from '../data/cards'
import { available, isSafeBet, suggest } from '../game'
import { CardText } from './Rules'
import { Sheet } from './Sheet'

interface Props {
  plate: string[]
  index: number
  onPick: (id: string) => void
  onClose: () => void
}

export function SwapSheet({ plate, index, onPick, onClose }: Props) {
  const [current] = useState(() => CARD_BY_ID.get(plate[index])!)
  const [ideas, setIdeas] = useState(() => suggest(plate))
  const [showAll, setShowAll] = useState(false)
  const cards = showAll ? available(plate) : ideas

  const group = (title: string, items: Card[]) => (
    <section>
      <h3>{title}</h3>
      <div className="rows">
        {items.map((c) => (
          <button key={c.id} className="row" style={{ '--hue': c.hue } as CSSProperties} onClick={() => onPick(c.id)}>
            <CardText card={c} />
          </button>
        ))}
      </div>
    </section>
  )

  return (
    <Sheet emoji={current.emoji} title="Byt til noget andet" onClose={onClose}>
      <div className="all">
        {group('Det siger han nok', cards.filter(isSafeBet))}
        {group('Det ville være vildt', cards.filter((c) => !isSafeBet(c)))}
      </div>
      <div className="sheet-actions">
        <button onClick={() => setShowAll(!showAll)}>{showAll ? 'Vis færre' : 'Se alle'}</button>
        {!showAll && <button onClick={() => setIdeas(suggest(plate))}>🎲 Nye forslag</button>}
      </div>
    </Sheet>
  )
}
