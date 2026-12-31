import { CARD_BY_ID, type Card } from '../data/cards'
import { Sheet } from './Sheet'

export function CardText({ card }: { card: Card }) {
  return (
    <>
      <span className="glyph">{card.emoji}</span>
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
              <div key={id} className={`row${marked.includes(id) ? ' marked' : ''}`}>
                <CardText card={card} />
                {marked.includes(id) && <span aria-label="Sagt">✓</span>}
              </div>
            )
          })}
        </div>
        <p className="credits">
          Lyde: <a href="https://commons.wikimedia.org/wiki/File:Pop_Goes_the_Weasel_on_Toy_Piano.mp3">Pop Goes the Weasel on Toy Piano</a> af Kevin MacLeod (
          <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>) og <a href="https://opengameart.org/content/free-crowd-cheering-sounds">Free Crowd Cheering Sounds</a> af Gregor Quendel (
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). Begge er klippet til.
        </p>
      </div>
    </Sheet>
  )
}
