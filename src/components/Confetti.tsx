import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

const COLORS = ['#e9b23b', '#f7efe2', '#bf2132', '#5b9ad6', '#f1b9b5']
const GRAVITY = 900

interface Bit {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  spin: number
  turn: number
  color: string
  ribbon: boolean
}

export function Confetti({ delay = 0, every }: { delay?: number; every?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const still = useReducedMotion()

  useEffect(() => {
    const el = canvas.current
    const pen = el?.getContext('2d')
    if (!el || !pen || still) return
    const ratio = Math.min(devicePixelRatio, 2)
    const width = el.clientWidth
    const height = el.clientHeight
    el.width = width * ratio
    el.height = height * ratio

    let bits: Bit[] = []
    let frame = 0
    let last = 0

    const fire = () => {
      const reach = Math.sqrt(2 * GRAVITY * height)
      for (const side of [0, 1])
        for (let i = 0; i < 55; i++) {
          const angle = (side ? Math.PI + 1.15 : -1.15) + (Math.random() - 0.5) * 0.75
          const power = reach * (0.55 + Math.random() * 0.65)
          bits.push({
            x: side * width,
            y: height,
            vx: Math.cos(angle) * power,
            vy: -Math.abs(Math.sin(angle)) * power,
            size: 6 + Math.random() * 7,
            spin: Math.random() * 6,
            turn: 5 + Math.random() * 9,
            color: COLORS[i % COLORS.length],
            ribbon: i % 11 === 0,
          })
        }
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    }

    const draw = (now: number) => {
      const dt = Math.min(0.034, (now - last) / 1000)
      last = now
      pen.setTransform(ratio, 0, 0, ratio, 0, 0)
      pen.clearRect(0, 0, width, height)
      for (const b of bits) {
        const drag = b.vy > 0 ? 2.6 : 0.9
        b.vx -= b.vx * drag * dt
        b.vy += (GRAVITY - b.vy * drag) * dt
        b.x += (b.vx + Math.sin(b.spin) * 34) * dt
        b.y += b.vy * dt
        b.spin += b.turn * dt
        pen.save()
        pen.translate(b.x, b.y)
        if (b.ribbon) {
          pen.strokeStyle = b.color
          pen.lineWidth = 5
          pen.lineCap = 'round'
          pen.beginPath()
          for (let k = 0; k <= 9; k++) pen.lineTo(Math.sin(b.spin + k * 0.9) * 9, k * 7)
          pen.stroke()
        } else {
          pen.rotate(b.spin * 0.5)
          pen.scale(1, Math.cos(b.spin))
          pen.fillStyle = b.color
          pen.fillRect(-b.size / 2, -b.size * 0.8, b.size, b.size * 1.6)
        }
        pen.restore()
      }
      bits = bits.filter((b) => b.y < height + 80)
      frame = bits.length > 0 ? requestAnimationFrame(draw) : 0
    }

    let repeat = 0
    const first = window.setTimeout(() => {
      fire()
      if (every) repeat = window.setInterval(fire, every)
    }, delay)
    return () => {
      clearTimeout(first)
      clearInterval(repeat)
      cancelAnimationFrame(frame)
    }
  }, [delay, every, still])

  return <canvas ref={canvas} className="confetti" aria-hidden="true" />
}
