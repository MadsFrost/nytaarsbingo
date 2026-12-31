import { LottieLight } from 'lottie-react'
import { useReducedMotion } from 'motion/react'

export function Effect({ src, className, loop = false }: { src: object; className: string; loop?: boolean }) {
  if (useReducedMotion()) return null
  return <LottieLight src={src} loop={loop} autoplay className={className} aria-hidden="true" />
}
