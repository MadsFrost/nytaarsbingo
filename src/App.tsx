import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { isMuted, playDeal, playLine, playPop, playStamp, playUndo, setMuted, unlockAudio } from './audio'
import { BingoShow } from './components/BingoShow'
import { Board } from './components/Board'
import { King, type Mood } from './components/King'
import { LineCelebration } from './components/LineCelebration'
import { NewPlateSheet } from './components/NewPlateSheet'
import { Rules } from './components/Rules'
import { SkaalTicket, skaalTarget } from './components/SkaalTicket'
import { Start } from './components/Start'
import { SearchSheet } from './components/SearchSheet'
import { CELLS, almostThere, replacement } from './game'
import { useCountdown } from './useCountdown'
import { useGame } from './useGame'
import { useWakeLock } from './useWakeLock'

export default function App() {
  const game = useGame()
  const [searching, setSearching] = useState(false)
  const [asking, setAsking] = useState(false)
  const [placing, setPlacing] = useState<string | null>(null)
  const seen = useRef<string[]>([])
  const [muted, setMutedState] = useState(isMuted)
  const [showRules, setShowRules] = useState(false)
  const [target, setTarget] = useState('')
  const [mood, setMood] = useState<Mood>('calm')
  const [beat, setBeat] = useState(0)
  const countdown = useCountdown()
  useWakeLock(game.mode === 'play')
  const { clearLineWin } = game
  const endLineWin = useCallback(clearLineWin, [])

  useEffect(() => {
    if (mood === 'calm') return
    const timer = setTimeout(() => {
      setTarget('')
      setMood('calm')
    }, 3000)
    return () => clearTimeout(timer)
  }, [mood, beat])

  const flipMute = () => {
    unlockAudio()
    setMuted(!muted)
    setMutedState(!muted)
  }

  if (game.mode === 'start') {
    return (
      <Start
        onStart={() => {
          unlockAudio()
          game.newPlate()
          playDeal()
        }}
      />
    )
  }

  const editing = game.mode === 'edit'
  const left = CELLS - game.marked.length
  const status = game.full
    ? 'Fuld plade! Du er konge.'
    : almostThere(game.plate, game.marked).length > 0
      ? 'Kun ét felt fra en række!'
      : game.marked.length > 0
        ? `${left} felter fra fuld plade`
        : 'Tryk, når han siger det'

  const tap = (index: number) => {
    unlockAudio()
    if (editing) {
      const id = placing ?? replacement(game.plate, seen.current)
      seen.current.push(game.plate[index], id)
      game.swapCard(index, id)
      setPlacing(null)
      playPop()
      return
    }
    const result = game.toggleCard(game.plate[index])
    setTarget(result === 'mark' ? skaalTarget(target) : '')
    setMood(result === 'undo' ? 'sad' : 'happy')
    setBeat((n) => n + 1)
    if (result === 'undo') playUndo()
    else playStamp()
    if (result === 'line') playLine()
    if (result !== 'undo') navigator.vibrate?.(result === 'mark' ? 30 : [40, 50, 40, 50, 120])
  }

  const newPlate = () => {
    unlockAudio()
    setAsking(false)
    setTarget('')
    game.newPlate()
    playDeal()
  }

  return (
    <main className="game">
      <AnimatePresence mode="wait">
        <Board key={game.dealKey} plate={game.plate} marked={game.marked} editing={editing} placing={placing !== null} lineWin={game.lineWin} onTap={tap}>
          <header className="top">
            <King className="king" mood={mood} beat={beat} />
            <div>
              <h1>{placing ? 'Hvor skal den hen?' : editing ? 'Din plade' : 'Lyt til Kongen'}</h1>
              <p>{placing ? 'Tryk på et felt' : editing ? 'Tryk for at bytte' : status}</p>
            </div>
            {editing && !placing && countdown && (
              <p className="clock">
                <b>{countdown}</b>til talen
              </p>
            )}
            {!editing && (
              <output aria-label={`${game.marked.length} af 16 sagt`}>
                {game.marked.length}
                <small>/16</small>
              </output>
            )}
            <button className="icon" onClick={flipMute} aria-label={muted ? 'Slå lyd til' : 'Slå lyd fra'}>
              <span className="glyph">{muted ? '🔇' : '🔊'}</span>
            </button>
          </header>
        </Board>
      </AnimatePresence>

      <footer className="bottom">
        {placing ? (
          <button onClick={() => setPlacing(null)}>Fortryd</button>
        ) : editing ? (
          <>
            <button onClick={newPlate}>Ny plade</button>
            <button onClick={() => setSearching(true)}>Søg</button>
            <button
              className="primary"
              onClick={() => {
                setTarget('')
                game.lock()
              }}
            >
              Jeg er klar!
            </button>
          </>
        ) : (
          <>
            <button onClick={() => (game.marked.length > 0 ? setAsking(true) : newPlate())}>Ny plade</button>
            <button onClick={() => setShowRules(true)}>Hvad tæller?</button>
            {game.full && (
              <button
                className="primary"
                onClick={() => {
                  unlockAudio()
                  game.setBingo(true)
                }}
              >
                Fest igen
              </button>
            )}
          </>
        )}
      </footer>

      <AnimatePresence>
        {searching && (
          <SearchSheet
            key="search"
            plate={game.plate}
            onClose={() => setSearching(false)}
            onPick={(id) => {
              setPlacing(id)
              setSearching(false)
            }}
          />
        )}
        {asking && <NewPlateSheet key="ask" points={game.marked.length} onConfirm={newPlate} onClose={() => setAsking(false)} />}
        {showRules && <Rules key="rules" plate={game.plate} marked={game.marked} onClose={() => setShowRules(false)} />}
        {target && <SkaalTicket key={beat} target={target} />}
        {game.lineWin && <LineCelebration key={game.lineWin.key} count={game.lineWin.count} onDone={endLineWin} />}
        {game.bingo && <BingoShow key="bingo" muted={muted} onMute={flipMute} onClose={() => game.setBingo(false)} />}
      </AnimatePresence>
    </main>
  )
}
