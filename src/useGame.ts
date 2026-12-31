import { useEffect, useState } from 'react'
import { CARD_BY_ID } from './data/cards'
import { CELLS, LINES, completedLines, deal, isFull, swap, toggle } from './game'

export type Mode = 'start' | 'edit' | 'play'
interface Saved {
  mode: Mode
  plate: string[]
  marked: string[]
}
export interface LineWin {
  key: number
  cells: number[]
  count: number
}

const KEY = 'nytaarsbingo-2027'

function load(): Saved {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '') as Saved
    const valid =
      (saved.mode === 'edit' || saved.mode === 'play') &&
      new Set(saved.plate).size === CELLS &&
      saved.plate.every((id) => CARD_BY_ID.has(id)) &&
      Array.isArray(saved.marked)
    if (valid) return saved
  } catch {
    // Missing or corrupt save: start over.
  }
  return { mode: 'start', plate: [], marked: [] }
}

export function useGame() {
  const [game, setGame] = useState(load)
  const [dealKey, setDealKey] = useState(0)
  const [lineWin, setLineWin] = useState<LineWin | null>(null)
  const [bingo, setBingo] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(game))
    } catch {
      // Private browsing may refuse storage; the game still works until reload.
    }
  }, [game])

  return {
    ...game,
    dealKey,
    lineWin,
    bingo,
    full: isFull(game.plate, game.marked),
    newPlate() {
      setGame({ mode: 'edit', plate: deal(), marked: [] })
      setDealKey((k) => k + 1)
      setLineWin(null)
    },
    lock() {
      setLineWin(null)
      setGame((g) => ({ ...g, mode: 'play' }))
    },
    swapCard(index: number, id: string) {
      setGame((g) => {
        if (g.mode !== 'edit') return g
        const plate = swap(g.plate, index, id)
        return { ...g, plate, marked: g.marked.filter((m) => plate.includes(m)) }
      })
    },
    toggleCard(id: string): 'undo' | 'mark' | 'line' | 'bingo' {
      const marked = toggle(game.marked, id)
      setGame({ ...game, marked })
      if (marked.length < game.marked.length) {
        setLineWin(null)
        return 'undo'
      }
      if (isFull(game.plate, marked)) {
        setLineWin(null)
        setBingo(true)
        return 'bingo'
      }
      const before = completedLines(game.plate, game.marked)
      const fresh = completedLines(game.plate, marked).filter((l) => !before.includes(l))
      if (fresh.length === 0) return 'mark'
      setLineWin({ key: Date.now(), cells: [...new Set(fresh.flatMap((l) => LINES[l]))], count: fresh.length })
      return 'line'
    },
    clearLineWin: () => setLineWin(null),
    setBingo,
  }
}
