import { useState } from 'react'
import type { Card } from '../data/cards'
import { isSafeBet, search } from '../game'
import { CardText } from './Rules'
import { Sheet } from './Sheet'

export function SearchSheet({ plate, onPick, onClose }: { plate: string[]; onPick: (id: string) => void; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const found = search(plate, query)

  const group = (title: string, cards: Card[]) =>
    cards.length > 0 && (
      <section>
        <h3>{title}</h3>
        {cards.map((c) => (
          <button key={c.id} className="row" onClick={() => onPick(c.id)}>
            <CardText card={c} />
          </button>
        ))}
      </section>
    )

  return (
    <Sheet emoji="👂" title="Hvad siger han?" onClose={onClose}>
      <input className="search" type="search" placeholder="Søg, fx makrel" aria-label="Søg i felterne" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="all">
        {group('Det siger han nok', found.filter(isSafeBet))}
        {group('Det ville være vildt', found.filter((c) => !isSafeBet(c)))}
        {found.length === 0 && <p>Det felt findes ikke. Prøv et andet ord.</p>}
      </div>
    </Sheet>
  )
}
