import { writeFileSync } from 'node:fs'

const GOLD = [0.91, 0.7, 0.23]
const RED = [0.75, 0.13, 0.2]
const CREAM = [0.97, 0.94, 0.89]
const GREEN = [0.12, 0.35, 0.28]
const PINK = [0.94, 0.7, 0.69]
const INK = [0.357, 0.604, 0.839]
const LIGHT = [0.56, 0.74, 0.92]
const BLUE = [0.18, 0.29, 0.53]

const fixed = (k) => ({ a: 0, k })
const ease = { i: { x: [0.2], y: [1] }, o: { x: [0.3], y: [0] } }
const keys = (...frames) => ({
  a: 1,
  k: frames.map(([t, s], i) => (i < frames.length - 1 ? { t, s, ...ease } : { t, s })),
})
const transform = (o = {}) => ({
  ty: 'tr', p: fixed([0, 0]), a: fixed([0, 0]), s: fixed([100, 100]), r: fixed(0), o: fixed(100), ...o,
})
const fill = (c) => ({ ty: 'fl', c: fixed([...c, 1]), o: fixed(100), r: 1 })
const ellipse = (w, h = w) => ({ ty: 'el', p: fixed([0, 0]), s: fixed([w, h]) })
const rect = (w, h, r = 0) => ({ ty: 'rc', p: fixed([0, 0]), s: fixed([w, h]), r: fixed(r) })
const poly = (v) => ({ ty: 'sh', ks: fixed({ c: true, v, i: v.map(() => [0, 0]), o: v.map(() => [0, 0]) }) })
const group = (items, tr) => ({ ty: 'gr', it: [...items, transform(tr)] })

const layer = (shapes, op, ks = {}) => ({
  ddd: 0, ind: 1, ty: 4, nm: 'l', sr: 1, ip: 0, op, st: 0, bm: 0, ao: 0,
  ks: { o: fixed(100), r: fixed(0), p: fixed([200, 200, 0]), a: fixed([0, 0, 0]), s: fixed([100, 100, 100]), ...ks },
  shapes,
})
const save = (name, op, layers) =>
  writeFileSync(
    new URL(`../src/lottie/${name}.json`, import.meta.url),
    JSON.stringify({
      v: '5.7.0', fr: 60, ip: 0, op, w: 400, h: 400, nm: name, ddd: 0, assets: [],
      layers: layers.map((l, i) => ({ ...l, ind: i + 1 })),
    }),
  )

function burst({ count, radius, start, length, colors, size, origin = [0, 0], shape = (n) => rect(n * 0.8, n * 1.4), fall = 0 }) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + (i % 2) * 0.12
    const r = radius * (i % 2 ? 0.68 : 1)
    const x = origin[0] + Math.cos(angle) * r
    const y = origin[1] + Math.sin(angle) * r
    return group([shape(size * (i % 3 ? 1 : 1.5)), fill(colors[i % colors.length])], {
      p: keys([start, origin], [start + length * 0.7, [x, y]], [start + length, [x, y + fall]]),
      s: keys([start, [0, 0]], [start + 6, [100, 100]], [start + length, [0, 0]]),
      o: keys([Math.max(0, start - 1), [0]], [start, [100]], [start + length, [100]]),
    })
  })
}


save('stamp', 48, [
  layer(burst({ count: 16, radius: 165, start: 8, length: 34, colors: [INK, INK, LIGHT], size: 13, shape: ellipse }), 48),
])

save('fireworks', 130, [
  layer([
    ...burst({ count: 22, radius: 130, start: 8, length: 60, colors: [GOLD, CREAM], size: 11, origin: [-60, -50], fall: 30 }),
    ...burst({ count: 20, radius: 115, start: 32, length: 60, colors: [RED, PINK], size: 11, origin: [80, -10], fall: 30 }),
    ...burst({ count: 24, radius: 140, start: 58, length: 66, colors: [BLUE, CREAM, GOLD], size: 11, origin: [-5, 20], fall: 35 }),
  ], 130),
])

save('champagne', 120, [
  layer([
    group([rect(34, 40, 8), fill([0.8, 0.6, 0.4])], {
      p: keys([0, [0, -88]], [24, [0, -88]], [60, [40, -330]]),
      r: keys([24, [0]], [70, [540]]),
    }),
    group([rect(62, 62, 6), fill(CREAM)], { p: fixed([0, 78]) }),
    group([rect(38, 60, 6), fill(GOLD)], { p: fixed([0, -50]) }),
    group([poly([[-17, -40], [17, -40], [42, 18], [42, 150], [-42, 150], [-42, 18]]), fill(GREEN)]),
  ], 120, {
    r: keys([0, [0]], [6, [-9]], [12, [9]], [18, [-9]], [24, [12]], [120, [12]]),
    s: keys([0, [0, 0, 100]], [10, [100, 100, 100]], [106, [100, 100, 100]], [120, [0, 0, 100]]),
    p: fixed([200, 220, 0]),
  }),
  layer([
    ...burst({ count: 20, radius: 120, start: 24, length: 60, colors: [CREAM, GOLD], size: 20, origin: [18, -95], fall: 70 }),
    ...burst({ count: 14, radius: 90, start: 36, length: 60, colors: [CREAM], size: 15, origin: [18, -95], fall: 90 }),
  ], 120),
])
