let ctx: AudioContext | null = null
let master: GainNode | null = null
let noise: AudioBuffer | null = null
let muted = localStorage.getItem('nytaarsbingo-muted') === '1'
let party: { timer: number; bus: GainNode } | null = null

export const isMuted = () => muted

export function setMuted(value: boolean) {
  muted = value
  localStorage.setItem('nytaarsbingo-muted', value ? '1' : '0')
  if (ctx && master) master.gain.setTargetAtTime(value ? 0 : 0.7, ctx.currentTime, 0.02)
}

// iOS only starts audio from inside a tap, so every tap handler that may lead to sound calls this.
export function unlockAudio() {
  if (!ctx) {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = muted ? 0 : 0.7
    const limiter = ctx.createDynamicsCompressor()
    master.connect(limiter).connect(ctx.destination)
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  if (ctx.state !== 'running') void ctx.resume()
}

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

function tone(midi: number, at: number, length: number, type: OscillatorType, volume: number, out: AudioNode, cutoff = 6000) {
  const osc = ctx!.createOscillator()
  const filter = ctx!.createBiquadFilter()
  const gain = ctx!.createGain()
  osc.type = type
  osc.frequency.value = hz(midi)
  filter.frequency.value = cutoff
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  osc.connect(filter).connect(gain).connect(out)
  osc.start(at)
  osc.stop(at + length + 0.02)
}

function thump(at: number, volume: number, out: AudioNode, from = 160, to = 45) {
  const osc = ctx!.createOscillator()
  const gain = ctx!.createGain()
  osc.frequency.setValueAtTime(from, at)
  osc.frequency.exponentialRampToValueAtTime(to, at + 0.12)
  gain.gain.setValueAtTime(volume, at)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.28)
  osc.connect(gain).connect(out)
  osc.start(at)
  osc.stop(at + 0.3)
}

function hiss(at: number, length: number, volume: number, frequency: number, out: AudioNode) {
  const source = ctx!.createBufferSource()
  const filter = ctx!.createBiquadFilter()
  const gain = ctx!.createGain()
  source.buffer = noise
  filter.type = 'highpass'
  filter.frequency.value = frequency
  gain.gain.setValueAtTime(volume, at)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  source.connect(filter).connect(gain).connect(out)
  source.start(at, Math.random() * 0.5, length + 0.02)
}

export function playStamp() {
  if (!ctx || !master) return
  const t = ctx.currentTime
  thump(t, 0.6, master, 220, 60)
  hiss(t, 0.06, 0.2, 2500, master)
  tone(84, t + 0.05, 0.25, 'triangle', 0.15, master)
}

export function playUndo() {
  if (!ctx || !master) return
  const t = ctx.currentTime
  tone(67, t, 0.12, 'triangle', 0.18, master)
  tone(60, t + 0.09, 0.18, 'triangle', 0.18, master)
}

export function playJingle() {
  if (!ctx || !master) return
  const t = ctx.currentTime + 0.05
  const notes = [67, 72, 76, 79, 84]
  notes.forEach((n, i) => {
    tone(n, t + i * 0.09, i === 4 ? 0.7 : 0.18, 'square', 0.1, master!, 3500)
    tone(n - 12, t + i * 0.09, 0.2, 'triangle', 0.15, master!)
  })
  hiss(t + 0.36, 0.6, 0.12, 6000, master)
}

const CHORDS = [
  [57, 60, 64],
  [53, 57, 60],
  [60, 64, 67],
  [55, 59, 62],
]
const LEAD = [
  76, 0, 76, 79, 0, 76, 0, 74, 72, 0, 74, 0, 76, 0, 0, 0,
  77, 0, 77, 81, 0, 77, 0, 76, 72, 0, 76, 0, 77, 0, 79, 0,
  79, 0, 79, 84, 0, 79, 0, 76, 79, 0, 76, 0, 72, 0, 74, 0,
  74, 0, 74, 79, 0, 83, 0, 79, 86, 0, 83, 0, 79, 0, 74, 0,
]

export function startParty() {
  if (!ctx || !master || party) return
  const bus = ctx.createGain()
  bus.gain.value = 0.9
  bus.connect(master)
  const sixteenth = 60 / 128 / 4
  let step = 0
  let next = ctx.currentTime + 0.1

  const schedule = () => {
    // Skips ahead after the phone has slept so missed steps are not played all at once.
    if (next < ctx!.currentTime - 0.2) next = ctx!.currentTime + 0.05
    while (next < ctx!.currentTime + 0.3) {
      const beat = step % 16
      const bar = Math.floor(step / 16)
      const chord = CHORDS[bar % 4]
      if (beat % 4 === 0) thump(next, 0.75, bus)
      if (beat % 8 === 4) hiss(next, 0.16, 0.28, 1400, bus)
      if (beat % 4 === 2) {
        hiss(next, 0.07, 0.14, 7000, bus)
        chord.forEach((n) => tone(n + 12, next, 0.16, 'sawtooth', 0.055, bus, 2600))
      }
      if (beat % 4 !== 0) tone(chord[0] - 24 + (beat % 4 === 3 ? 12 : 0), next, 0.11, 'sawtooth', 0.22, bus, 700)
      const lead = LEAD[step % 64]
      if (lead) tone(lead, next, 0.17, 'square', 0.075, bus, 3800)
      if (step % 64 === 0) hiss(next, 1.2, 0.18, 5000, bus)
      next += sixteenth
      step++
    }
  }
  schedule()
  party = { timer: window.setInterval(schedule, 80), bus }
}

export function stopParty() {
  if (!party || !ctx) return
  clearInterval(party.timer)
  party.bus.gain.setTargetAtTime(0, ctx.currentTime, 0.08)
  const { bus } = party
  setTimeout(() => bus.disconnect(), 800)
  party = null
}
