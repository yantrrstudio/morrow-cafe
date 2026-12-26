// Optional build step for studio imagery. Trace the top of the ice vertically
// and the sides of the glass horizontally, then emit CSS clipping paths.
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
// Simplify the traced outline to sub-pixel precision. Keeping every sample
// makes the browser tessellate thousands of vertices on every handoff.
function simplify(points) {
  const [x, y] = points[0],
    [u, v] = points.at(-1)
  const dx = u - x,
    dy = v - y
  let split = 0,
    distance = 0.9 * Math.hypot(dx, dy)
  for (let i = 1; i < points.length - 1; i++) {
    const [a, b] = points[i]
    const d = Math.abs(dy * (a - x) - dx * (b - y))
    if (d > distance) {
      split = i
      distance = d
    }
  }
  if (!split) return [points[0], points.at(-1)]
  return [...simplify(points.slice(0, split + 1)).slice(0, -1), ...simplify(points.slice(split))]
}
let styles = ''
for (let i = 0; i < 3; i++) {
  const pixels = execFileSync(
    'magick',
    ['public/assets/photos/hero' + i + '.webp', '-colorspace', 'sRGB', '-depth', '8', 'rgb:-'],
    { maxBuffer: 2e6 },
  )
  const ink = (x, y) => {
    const j = (y * 512 + x) * 3
    return pixels[j + 1] < 227 || pixels[j + 2] < 222
  }
  const pt = ([x, y]) => (x / 5.12).toFixed(2) + '% ' + (y / 10.23).toFixed(2) + '%'
  const left = [],
    right = [],
    top = []
  const seam = 92
  for (let y = seam; y < 1024; y += 2) {
    let a = 0,
      b = 511
    while (a < b && (!ink(a, y) || !ink(a + 1, y))) a++
    while (b > a && (!ink(b, y) || !ink(b - 1, y))) b--
    if (y === seam) {
      for (let x = a; x <= b; x += 2) {
        let n = 0
        while (n < seam && (!ink(x, n) || !ink(x, n + 1))) n++
        top.push([x, n])
      }
    }
    left.unshift([a, y])
    right.push([b, y])
  }
  styles +=
    '.hand' +
    i +
    '{clip-path:polygon(' +
    simplify([...left, ...top, ...right])
      .map(pt)
      .join(',') +
    ')}\n'
}
writeFileSync('public/assets/edges.css', styles)
