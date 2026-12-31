import { describe, expect, it } from 'vitest'
import { CARDS, CARD_BY_ID } from './data/cards'
import { LINES, MIX, available, completedLines, deal, isFull, swap, toggle } from './game'

describe('dataset', () => {
  it('has unique ids, labels and looks', () => {
    expect(new Set(CARDS.map((c) => c.id)).size).toBe(CARDS.length)
    expect(new Set(CARDS.map((c) => c.label)).size).toBe(CARDS.length)
    expect(new Set(CARDS.map((c) => `${c.hue}-${c.pattern}`)).size).toBe(CARDS.length)
    expect(CARDS.length).toBeGreaterThanOrEqual(90)
  })
})

describe('game', () => {
  it('deals 16 unique cards in the intended mix', () => {
    for (let n = 0; n < 200; n++) {
      const plate = deal()
      expect(new Set(plate).size).toBe(16)
      for (const [likelihood, count] of Object.entries(MIX)) {
        expect(plate.filter((id) => CARD_BY_ID.get(id)!.likelihood === likelihood)).toHaveLength(count)
      }
    }
  })

  it('never creates duplicates when swapping', () => {
    const plate = deal()
    expect(swap(plate, 0, plate[5])).toEqual(plate)
    const next = available(plate)[0].id
    const swapped = swap(plate, 3, next)
    expect(swapped[3]).toBe(next)
    expect(new Set(swapped).size).toBe(16)
  })

  it('detects each of the 10 lines', () => {
    const plate = deal()
    expect(LINES).toHaveLength(10)
    LINES.forEach((line, i) => expect(completedLines(plate, line.map((c) => plate[c]))).toEqual([i]))
  })

  it('supports undo and winning again', () => {
    const plate = deal()
    expect(isFull(plate, plate)).toBe(true)
    const undone = toggle(plate, plate[0])
    expect(isFull(plate, undone)).toBe(false)
    expect(completedLines(plate, undone)).toHaveLength(7)
    expect(isFull(plate, toggle(undone, plate[0]))).toBe(true)
  })
})
