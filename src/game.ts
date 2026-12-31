import { CARDS, type Card, type Likelihood } from './data/cards'

export const SIZE = 4
export const CELLS = SIZE * SIZE
export const MIX: Record<Likelihood, number> = { sikker: 8, mulig: 5, vild: 2, absurd: 1 }

const range = Array.from({ length: SIZE }, (_, i) => i)
export const LINES: number[][] = [
  ...range.map((r) => range.map((c) => r * SIZE + c)),
  ...range.map((c) => range.map((r) => r * SIZE + c)),
  range.map((i) => i * SIZE + i),
  range.map((i) => i * SIZE + (SIZE - 1 - i)),
]

export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export function deal(random = Math.random): string[] {
  const picked = (Object.keys(MIX) as Likelihood[]).flatMap((l) =>
    shuffle(CARDS.filter((c) => c.likelihood === l), random).slice(0, MIX[l]),
  )
  return shuffle(picked, random).map((c) => c.id)
}

export function available(plate: readonly string[]): Card[] {
  return CARDS.filter((c) => !plate.includes(c.id))
}

export function swap(plate: readonly string[], index: number, id: string): string[] {
  if (plate.includes(id)) return [...plate]
  return plate.map((old, i) => (i === index ? id : old))
}

export function toggle(marked: readonly string[], id: string): string[] {
  return marked.includes(id) ? marked.filter((m) => m !== id) : [...marked, id]
}

export function completedLines(plate: readonly string[], marked: readonly string[]): number[] {
  return LINES.flatMap((line, i) => (line.every((cell) => marked.includes(plate[cell])) ? [i] : []))
}

export function isFull(plate: readonly string[], marked: readonly string[]): boolean {
  return plate.length === CELLS && plate.every((id) => marked.includes(id))
}

export const isSafeBet = (card: Card) => card.likelihood === 'sikker' || card.likelihood === 'mulig'

export function replacement(plate: readonly string[], seen: readonly string[], random = Math.random): string {
  const all = available(plate)
  const unseen = all.filter((c) => !seen.includes(c.id))
  const pool = unseen.length > 0 ? unseen : all
  const wantSafe = random() < (MIX.sikker + MIX.mulig) / CELLS
  const preferred = pool.filter((c) => isSafeBet(c) === wantSafe)
  return shuffle(preferred.length > 0 ? preferred : pool, random)[0].id
}

export function search(plate: readonly string[], query: string): Card[] {
  const words = query.toLocaleLowerCase('da').split(/\s+/).filter(Boolean)
  return available(plate).filter((c) => {
    const text = `${c.label} ${c.full}`.replaceAll('\u00AD', '').toLocaleLowerCase('da')
    return words.every((w) => text.includes(w))
  })
}

export function almostThere(plate: readonly string[], marked: readonly string[]): number[] {
  const missing = LINES.map((line) => line.filter((cell) => !marked.includes(plate[cell])))
  return [...new Set(missing.filter((cells) => cells.length === 1).flat())]
}
