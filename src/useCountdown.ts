import { useEffect, useState } from 'react'

const SPEECH = Date.parse('2026-12-31T18:00:00+01:00')
const two = (n: number) => String(n).padStart(2, '0')

export function useCountdown(): string | null {
  const [now, setNow] = useState(Date.now)

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const seconds = Math.ceil((SPEECH - now) / 1000)
  if (seconds <= 0) return null
  return `${Math.floor(seconds / 3600)}:${two(Math.floor(seconds / 60) % 60)}:${two(seconds % 60)}`
}
