import boingUrl from './sounds/boing.mp3'
import cheerUrl from './sounds/cheer.mp3'
import weaselUrl from './sounds/weasel.mp3'

let ctx: AudioContext | null = null
let master: GainNode
let room: GainNode
let noise: AudioBuffer
let muted = localStorage.getItem('nytaarsbingo-muted') === '1'
let party: { timer: number; bus: GainNode } | null = null

const VOLUME = 0.75

const download = (url: string) =>
  fetch(url)
    .then((response) => response.arrayBuffer())
    .catch(() => null)
const FILES = { boing: download(boingUrl), cheer: download(cheerUrl), weasel: download(weaselUrl) }
type Clip = keyof typeof FILES
const clips: Partial<Record<Clip, AudioBuffer>> = {}

export const isMuted = () => muted

export function setMuted(value: boolean) {
  muted = value
  localStorage.setItem('nytaarsbingo-muted', value ? '1' : '0')
  if (ctx) master.gain.setTargetAtTime(value ? 0 : VOLUME, ctx.currentTime, 0.02)
}

// iOS only starts audio from inside a tap, so every tap handler that may lead to sound calls this.
export function unlockAudio() {
  if (!ctx) {
    ctx = new AudioContext()
    const rate = ctx.sampleRate
    master = ctx.createGain()
    master.gain.value = muted ? 0 : VOLUME
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -10
    limiter.ratio.value = 12
    limiter.attack.value = 0.002
    const ceiling = ctx.createWaveShaper()
    ceiling.curve = Float32Array.from({ length: 1025 }, (_, i) => {
      const x = i / 512 - 1
      const size = Math.abs(x)
      return size < 0.6 ? x : Math.sign(x) * (0.6 + 0.35 * Math.tanh((size - 0.6) / 0.35))
    })
    master.connect(limiter).connect(ceiling).connect(ctx.destination)

    noise = ctx.createBuffer(1, rate, rate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

    const echo = ctx.createBuffer(2, rate * 1.5, rate)
    for (let channel = 0; channel < 2; channel++) {
      const tail = echo.getChannelData(channel)
      let soft = 0
      for (let i = 0; i < tail.length; i++) {
        const t = i / tail.length
        soft += (Math.random() * 2 - 1 - soft) * (0.75 - 0.6 * t)
        tail[i] = soft * (1 - t) ** 3.2
      }
    }
    const reverb = ctx.createConvolver()
    reverb.buffer = echo
    room = ctx.createGain()
    room.gain.value = 0.5
    room.connect(reverb).connect(master)

    for (const name of Object.keys(FILES) as Clip[])
      void FILES[name].then(async (data) => {
        if (data) clips[name] = await ctx!.decodeAudioData(data)
      }).catch(() => {})
  }
  if (ctx.state !== 'running') void ctx.resume()
}

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)
const vary = (amount: number) => 1 + (Math.random() - 0.5) * amount

function output(volume: number, wet: number, out: AudioNode = master) {
  const gain = ctx!.createGain()
  gain.gain.value = volume
  gain.connect(out)
  if (wet > 0) {
    const send = ctx!.createGain()
    send.gain.value = wet
    gain.connect(send).connect(room)
  }
  return gain
}

function ring(frequency: number, at: number, decay: number, volume: number, out: AudioNode, attack = 0.002) {
  const osc = ctx!.createOscillator()
  const gain = ctx!.createGain()
  osc.frequency.value = frequency
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(volume, at + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay)
  osc.connect(gain).connect(out)
  osc.start(at)
  osc.stop(at + attack + decay + 0.02)
}

function rustle(at: number, length: number, volume: number, from: number, to: number, q: number, out: AudioNode, attack = 0.004) {
  const source = ctx!.createBufferSource()
  const filter = ctx!.createBiquadFilter()
  const gain = ctx!.createGain()
  source.buffer = noise
  source.loop = true
  filter.type = 'bandpass'
  filter.Q.value = q
  filter.frequency.setValueAtTime(from, at)
  filter.frequency.exponentialRampToValueAtTime(to, at + length)
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(volume, at + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  source.connect(filter).connect(gain).connect(out)
  source.start(at, Math.random() * 0.9)
  source.stop(at + length + 0.02)
}

function thud(at: number, volume: number, from: number, to: number, length: number, out: AudioNode) {
  const osc = ctx!.createOscillator()
  const gain = ctx!.createGain()
  osc.frequency.setValueAtTime(from, at)
  osc.frequency.exponentialRampToValueAtTime(to, at + length * 0.5)
  gain.gain.setValueAtTime(volume, at)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  osc.connect(gain).connect(out)
  osc.start(at)
  osc.stop(at + length + 0.02)
}

// Overtones of a struck wine glass, relative to the ground note.
const GLASS = [[1, 1.1, 1], [2.32, 0.6, 0.55], [4.25, 0.35, 0.3], [6.63, 0.18, 0.18]]

function clip(name: Clip, at: number, volume: number, out: AudioNode = master, wet = 0) {
  const buffer = clips[name]
  if (!buffer) return
  const source = ctx!.createBufferSource()
  source.buffer = buffer
  source.connect(output(volume, wet, out))
  source.start(at)
}

function clink(at: number, volume: number) {
  const out = output(volume, 0.5)
  const pitch = 1750 * vary(0.16)
  for (const [delay, detune] of [[0, 1], [0.012, 1.137]]) {
    rustle(at + delay, 0.012, 0.35, 7000, 5000, 0.7, out, 0.001)
    for (const [ratio, decay, level] of GLASS) ring(pitch * detune * ratio, at + delay, decay * vary(0.3), level * 0.17, out)
  }
}

function cork(at: number, volume: number) {
  const out = output(volume, 0.4)
  thud(at, 0.9, 210, 640, 0.07, out)
  rustle(at, 0.05, 1, 900, 2200, 1.2, out, 0.001)
  thud(at + 0.004, 0.5, 130, 60, 0.12, out)
}

function fizz(at: number, volume: number) {
  const out = output(volume, 0.15)
  rustle(at, 1.3, 0.12, 8000, 6000, 0.6, out, 0.08)
  for (let i = 0; i < 26; i++) {
    const t = at + 0.05 + Math.random() ** 1.6 * 1.25
    ring(2600 + Math.random() * 4200, t, 0.018, 0.05, out, 0.001)
  }
}

function brass(notes: number[], at: number, length: number, volume: number) {
  const out = output(volume, 0.45)
  const filter = ctx!.createBiquadFilter()
  const gain = ctx!.createGain()
  filter.frequency.setValueAtTime(500, at)
  filter.frequency.exponentialRampToValueAtTime(3200, at + 0.05)
  filter.frequency.exponentialRampToValueAtTime(1300, at + length)
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(1, at + 0.03)
  gain.gain.setValueAtTime(1, at + length * 0.7)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  filter.connect(gain).connect(out)
  for (const note of notes)
    for (const cents of [-7, 6]) {
      const osc = ctx!.createOscillator()
      osc.type = 'sawtooth'
      osc.frequency.value = hz(note)
      osc.detune.value = cents
      osc.connect(filter)
      osc.start(at)
      osc.stop(at + length + 0.02)
    }
}

export function playDeal() {
  if (!ctx) return
  const t = ctx.currentTime + 0.15
  const out = output(0.55, 0.2)
  rustle(t, 0.34, 0.5, 900, 3200, 0.8, out, 0.16)
  thud(t + 0.36, 0.5, 150, 70, 0.12, out)
  rustle(t + 0.36, 0.06, 0.5, 1800, 700, 0.8, out)
}

export function playPop() {
  if (!ctx) return
  const t = ctx.currentTime
  rustle(t, 0.07, 0.25, 2500, 4500, 0.9, output(0.5, 0.1))
  cork(t + 0.12, 0.45)
}

export function playStamp() {
  if (!ctx) return
  const t = ctx.currentTime + 0.13
  const out = output(0.8, 0.12)
  thud(t, 0.8, 170 * vary(0.2), 75, 0.11, out)
  rustle(t, 0.05, 0.6, 1300, 600, 0.9, out, 0.001)
  rustle(t + 0.05, 0.08, 0.16, 700, 1900, 2.5, out, 0.02)
  clink(t + 0.2, 0.55)
}

export function playUndo() {
  if (!ctx) return
  const t = ctx.currentTime
  const out = output(0.6, 0.1)
  for (const [i, from] of [2100, 1500, 2300].entries()) rustle(t + i * 0.085, 0.09, 0.4, from, from * 1.5, 1.1, out, 0.03)
}

export function playLine() {
  if (!ctx) return
  const t = ctx.currentTime + 0.2
  clip('boing', t, 0.7)
  cork(t + 0.05, 0.6)
  fizz(t + 0.1, 0.6)
  clip('cheer', t + 0.2, 0.4)
  brass([60, 64, 67], t + 0.35, 0.16, 0.04)
  brass([60, 64, 67], t + 0.53, 0.16, 0.04)
  brass([65, 69, 72], t + 0.71, 0.8, 0.045)
  for (const [i, at] of [0.9, 1.06, 1.15, 1.4].entries()) clink(t + at, 0.4 - i * 0.06)
}

const CHORDS = [[57, 60, 64, 67], [53, 57, 60, 64], [60, 64, 67, 71], [55, 59, 62, 67]]
const HOOK = [
  76, 0, 0, 76, 0, 0, 79, 0, 76, 0, 74, 0, 72, 0, 74, 0,
  77, 0, 0, 77, 0, 0, 81, 0, 77, 0, 76, 0, 72, 0, 76, 0,
  79, 0, 0, 79, 0, 0, 84, 0, 83, 0, 79, 0, 76, 0, 79, 0,
  74, 0, 0, 79, 0, 0, 83, 0, 86, 0, 83, 0, 79, 0, 74, 0,
]

function synth(midi: number, at: number, length: number, volume: number, cutoff: number, out: AudioNode, spread = 9) {
  const filter = ctx!.createBiquadFilter()
  const gain = ctx!.createGain()
  filter.frequency.setValueAtTime(cutoff, at)
  filter.frequency.exponentialRampToValueAtTime(Math.max(200, cutoff * 0.3), at + length)
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.006)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  filter.connect(gain).connect(out)
  for (const cents of spread ? [-spread, spread] : [0]) {
    const osc = ctx!.createOscillator()
    osc.type = 'sawtooth'
    osc.frequency.value = hz(midi)
    osc.detune.value = cents
    osc.connect(filter)
    osc.start(at)
    osc.stop(at + length + 0.02)
  }
}

export const BEAT = 60 / 124
// The "pop" in the recorded melody, where the King jumps out of the box.
const POP = 3.12
export const DROP = POP + 0.1

export function startParty() {
  if (!ctx || party) return
  const audio = ctx
  const bus = output(0.85, 0)
  const ducked = output(1, 0.3, bus)
  const sixteenth = BEAT / 4
  const start = audio.currentTime + 0.1

  clip('weasel', start, 0.75, bus)
  clip('boing', start + POP, 0.4, bus)
  cork(start + POP, 0.3)

  let step = 0
  let next = start + POP

  const schedule = () => {
    // Skips ahead after the phone has slept so missed steps are not played all at once.
    if (next < audio.currentTime - 0.2) next = audio.currentTime + 0.05
    while (next < audio.currentTime + 0.3) {
      const beat = step % 16
      const bar = Math.floor(step / 16)
      const chord = CHORDS[bar % 4]
      const quiet = bar % 16 >= 12 && bar % 16 < 14
      if (beat % 4 === 0 && !quiet) {
        thud(next, 0.85, 165, 46, 0.26, bus)
        ducked.gain.setValueAtTime(0.35, next)
        ducked.gain.linearRampToValueAtTime(1, next + sixteenth * 3)
      }
      if (beat % 8 === 4) for (const slip of [0, 0.011, 0.022]) rustle(next + slip, 0.13, 0.42, 1700, 1300, 0.9, bus, 0.001)
      if (beat % 4 === 2) rustle(next, 0.06, 0.24, 9000, 8000, 0.8, bus, 0.001)
      if (beat % 2 === 1 && bar % 4 > 1) rustle(next, 0.03, 0.1, 9500, 9000, 0.8, bus, 0.001)
      if ([0, 3, 6, 10, 13].includes(beat)) chord.forEach((n) => synth(n + 12, next, 0.24, 0.045, 2600 + 1200 * (bar % 4), ducked))
      if (beat % 2 === 0) synth(chord[0] - 24 + (beat % 4 === 2 ? 12 : 0), next, 0.16, 0.3, 650, ducked, 0)
      const hook = HOOK[step % 64]
      if (hook && bar >= 4) synth(hook, next, 0.22, 0.07, 4200, ducked, 6)
      if (hook && bar % 8 >= 4) ring(hz(hook + 12), next, 0.35, 0.05, ducked)
      if (step % 64 === 0) clink(next, 0.4)
      if (step % 128 === 0) clip('cheer', next + 0.1, 0.32, bus)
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
