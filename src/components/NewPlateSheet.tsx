import { Sheet } from './Sheet'

export function NewPlateSheet({ points, onConfirm, onClose }: { points: number; onConfirm: () => void; onClose: () => void }) {
  return (
    <Sheet emoji="🥂" title="Helt ny plade?" onClose={onClose} short>
      <p className="ask">Du får 16 nye felter og mister {points === 1 ? 'dit ene point' : `dine ${points} point`}.</p>
      <div className="bottom">
        <button onClick={onClose}>Behold min</button>
        <button className="primary" onClick={onConfirm}>Ny plade</button>
      </div>
    </Sheet>
  )
}
