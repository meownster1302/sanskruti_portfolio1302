import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { img } from '../../data/site.js'

/*
 * The tree, from canopy (top) to roots/waterline (footer): seven transparent
 * 1440×900 slices stacked in ONE wrapper. Parallax moves the wrapper only, so
 * every seam between slices stays locked together.
 *
 * Local parallax: the illustration is composed around the content, so it must
 * never drift far from its designed position. The layer is exactly aligned
 * whenever a content block ([data-parallax-anchor]) is centred in the
 * viewport, and between two anchors it lags behind by at most DRIFT design
 * px, then catches up:   offset = DRIFT · sin(π · t),  t ∈ [0, 1] between anchors.
 * Small enough that branches never reach text or icons, but the layer still
 * visibly moves slower than the content while scrolling.
 */
export const TREE_SLICES = Array.from({ length: 7 }, (_, i) =>
  img(`home/tree/tree-${String(i + 1).padStart(2, '0')}.webp`),
)
const DRIFT = 36 // max offset, in Figma px (scaled with the layout)
const MIN_GAP = 240 // anchors closer than this (in scroll px) are merged

function measureAnchors() {
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  const points = [0, max]
  document.querySelectorAll('[data-parallax-anchor]').forEach((el) => {
    const r = el.getBoundingClientRect()
    const centred = r.top + window.scrollY + r.height / 2 - window.innerHeight / 2
    if (centred > 0 && centred < max) points.push(centred)
  })
  points.sort((a, b) => a - b)
  const out = [0]
  for (const p of points) if (p - out[out.length - 1] >= MIN_GAP) out.push(p)
  // always end exactly at the bottom; replace a last anchor that is too close
  if (out.length > 1 && max - out[out.length - 1] < MIN_GAP) out.pop()
  out.push(max)
  return out
}

export default function TreeBackdrop() {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const anchors = useRef([0])
  const unit = useRef(1)

  useEffect(() => {
    const update = () => {
      anchors.current = measureAnchors()
      // 1 design px: page width / 1440 on desktop (matches --u), 1px on mobile
      const w = document.documentElement.clientWidth
      unit.current = w >= 900 ? w / 1440 : 1
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(document.body)
    window.addEventListener('load', update)
    return () => {
      ro.disconnect()
      window.removeEventListener('load', update)
    }
  }, [])

  const y = useTransform(scrollY, (s) => {
    if (reduceMotion) return 0
    const a = anchors.current
    for (let i = 1; i < a.length; i++) {
      if (s <= a[i]) {
        const t = Math.max(0, (s - a[i - 1]) / (a[i] - a[i - 1] || 1))
        return DRIFT * unit.current * Math.sin(Math.PI * t)
      }
    }
    return 0
  })

  return (
    <div className="tree-backdrop" aria-hidden="true">
      <motion.div className="tree-canvas" style={{ y }}>
        {TREE_SLICES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            width={1440}
            height={900}
            draggable={false}
            decoding="async"
            loading={i < 2 ? 'eager' : 'lazy'}
            className="tree-slice"
          />
        ))}
      </motion.div>
    </div>
  )
}
