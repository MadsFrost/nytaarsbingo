import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { isMuted, playJingle, playStamp, playUndo, setMuted, unlockAudio } from './audio'
import { BingoShow } from './components/BingoShow'
import { Board } from './components/Board'
import { LineCelebration } from './components/LineCelebration'
import { Rules } from './components/Rules'
import { Start } from './components/Start'
import { SwapSheet } from './components/SwapSheet'
import { useGame } from './useGame'

const QUIPS = [
  'Dér var den!',
  'Majestæten leverer!',
  'Du er jo synsk!',
  'Tag en tår!',
  'Kransekage til dig!',
  'Kongeligt godt gættet!',
  'Har du skrevet talen?',
  'Bum! Den sad!',
]

export default function App() {
  const game = useGame()
  const [swapping, setSwapping] = useState<number | null>(null)
  const [muted, setMutedState] = useState(isMuted)
  const [showRules, setShowRules] = useState(false)
  const [quip, setQuip] = useState('')
  const { clearLineWin } = game
  const endLineWin = useCallback(clearLineWin, [])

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
        }}
      />
    )
  }

  const editing = game.mode === 'edit'

  const tap = (index: number) => {
    unlockAudio()
    if (editing) {
      setSwapping(index)
      return
    }
    const result = game.toggleCard(game.plate[index])
    setQuip(result === 'undo' ? 'Nå, det sagde han ikke!' : QUIPS[Math.floor(Math.random() * QUIPS.length)])
    if (result === 'undo') playUndo()
    else playStamp()
    if (result === 'line') playJingle()
    if (result !== 'undo') navigator.vibrate?.(result === 'mark' ? 30 : [40, 50, 40, 50, 120])
  }

  const reshuffle = () => {
    if (game.marked.length === 0 || confirm('Vil du have en helt ny plade? Dine markeringer forsvinder.')) game.newPlate()
  }

  return (
    <main className="game">
      <header className="top">
        <motion.span
          key={game.marked.length}
          className="king"
          aria-hidden="true"
          animate={{ y: [0, -14, 0], rotate: [0, -14, 14, 0] }}
          transition={{ duration: 0.5 }}
        >
          🤴
        </motion.span>
        <div>
          <h1>{editing ? 'Din plade' : 'Lyt til Kongen'}</h1>
          <p>{editing ? 'Tryk på et felt for at bytte' : quip || 'Tryk, når han siger det'}</p>
        </div>
        {!editing && <output aria-label={`${game.marked.length} af 16 sagt`}>{game.marked.length}<small>/16</small></output>}
        <button className="icon" onClick={flipMute} aria-label={muted ? 'Slå lyd til' : 'Slå lyd fra'}>{muted ? '🔇' : '🔊'}</button>
      </header>

      <Board
        key={game.dealKey}
        plate={game.plate}
        marked={game.marked}
        editing={editing}
        selected={swapping}
        lineWin={game.lineWin}
        onTap={tap}
      />

      <footer className="bottom">
        {editing ? (
          <>
            <button onClick={reshuffle}>🔀 Ny plade</button>
            <motion.button className="primary" whileTap={{ scale: 0.95 }} onClick={() => {
                setQuip('')
                game.setMode('play')
              }}>
              Jeg er klar!
            </motion.button>
          </>
        ) : (
          <>
            <button onClick={() => game.setMode('edit')}>✏️ Byt felter</button>
            <button onClick={() => setShowRules(true)}>❓ Hvad tæller?</button>
            {game.full && (
              <button
                className="primary"
                onClick={() => {
                  unlockAudio()
                  game.setBingo(true)
                }}
              >
                🎉 Fest igen
              </button>
            )}
          </>
        )}
      </footer>

      <AnimatePresence>
        {swapping !== null && (
          <SwapSheet
            key="swap"
            plate={game.plate}
            index={swapping}
            onClose={() => setSwapping(null)}
            onPick={(id) => {
              game.swapCard(swapping, id)
              setSwapping(null)
            }}
          />
        )}
        {showRules && <Rules key="rules" plate={game.plate} marked={game.marked} onClose={() => setShowRules(false)} />}
        {game.lineWin && <LineCelebration key={game.lineWin.key} count={game.lineWin.count} onDone={endLineWin} />}
        {game.bingo && <BingoShow key="bingo" muted={muted} onMute={flipMute} onClose={() => game.setBingo(false)} />}
      </AnimatePresence>
    </main>
  )
}
