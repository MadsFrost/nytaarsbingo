import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { isMuted, playJingle, playStamp, playUndo, setMuted, unlockAudio } from './audio'
import { BingoShow } from './components/BingoShow'
import { Board } from './components/Board'
import { LineCelebration } from './components/LineCelebration'
import { Start } from './components/Start'
import { SwapSheet } from './components/SwapSheet'
import { useGame } from './useGame'

export default function App() {
  const game = useGame()
  const [swapping, setSwapping] = useState<number | null>(null)
  const [muted, setMutedState] = useState(isMuted)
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
        <div>
          <h1>{editing ? 'Tilpas din plade' : 'Lyt efter Kongen'}</h1>
          <p>{editing ? 'Tryk på et felt for at bytte. Skøre felter gør fuld plade svær.' : 'Tryk, når han siger det. Tryk igen for at fortryde.'}</p>
        </div>
        {!editing && <output aria-label={`${game.marked.length} af 16 sagt`}>{game.marked.length}<small>/16</small></output>}
        <button className="icon" onClick={flipMute} aria-label={muted ? 'Slå lyd til' : 'Slå lyd fra'}>{muted ? '🔇' : '🔊'}</button>
      </header>

      <Board
        key={game.dealKey}
        plate={game.plate}
        marked={game.marked}
        editing={editing}
        lineWin={game.lineWin}
        onTap={tap}
      />

      <footer className="bottom">
        {editing ? (
          <>
            <button onClick={reshuffle}>🔀 Bland ny plade</button>
            <motion.button className="primary" whileTap={{ scale: 0.95 }} onClick={() => game.setMode('play')}>
              Klar til talen
            </motion.button>
          </>
        ) : (
          <>
            <button onClick={() => game.setMode('edit')}>✏️ Ret plade</button>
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
        {game.lineWin && <LineCelebration key={game.lineWin.key} count={game.lineWin.count} onDone={endLineWin} />}
        {game.bingo && <BingoShow key="bingo" muted={muted} onMute={flipMute} onClose={() => game.setBingo(false)} />}
      </AnimatePresence>
    </main>
  )
}
