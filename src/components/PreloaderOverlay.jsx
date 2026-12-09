import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import usePageProgress from '../hooks/usePageProgress.js'

const FISH_COUNT = 10
const STAGGER_MS = 140     // fastest cadence: one fish per 140ms (~1.4s for all 10)
const FISH_DURATION_S = 0.32 // each fish's own fade/rise
const TRICKLE_MAX = 0.9    // while waiting on slow assets progress creeps toward 9 fish…
const TRICKLE_MS = 2500    // …at this pace, so it never looks frozen
const INTRO_FADE_S = 1.1     // slow fade-in of logomark + subtitle
const SUBTITLE_DELAY_S = 0.3 // subtitle follows the logomark slightly
const HOLD_MS = 250        // pause after the 10th fish has appeared
const FADE_OUT_S = 0.6     // overlay exit
const MAX_WAIT_MS = 4000   // stalled assets never block longer than this

const LOGO_SRC = `${import.meta.env.BASE_URL}images/logomark.png`
const FISH_SRC = `${import.meta.env.BASE_URL}images/loader-fish.png`

export default function PreloaderOverlay({ onComplete }) {
  const loaded = usePageProgress(MAX_WAIT_MS)
  const loadedRef = useRef(loaded)
  loadedRef.current = loaded
  const reduceMotion = useReducedMotion()

  // Number of fish shown, 0 → 10: the loading bar's value.
  const [count, setCount] = useState(0)

  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  // Progress follows real loading (each fish = 10%), creeps if assets stall,
  // and is rate-limited to one fish per STAGGER_MS so fish always appear one
  // by one — never several at once, never all instantly.
  useEffect(() => {
    const start = performance.now()
    const perMs = 1 / (FISH_COUNT * STAGGER_MS)
    let progress = 0
    let last = start
    let raf

    const tick = (now) => {
      const elapsed = now - start
      const trickle = TRICKLE_MAX * (1 - Math.exp(-elapsed / TRICKLE_MS))
      const target = Math.max(loadedRef.current, trickle)
      progress = Math.min(target, progress + (now - last) * perMs)
      last = now

      const shown = Math.floor(progress * FISH_COUNT + 1e-6)
      setCount((c) => (shown > c ? shown : c))
      if (shown < FISH_COUNT) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // After the 10th fish has finished appearing, hold, then dismiss.
  useEffect(() => {
    if (count < FISH_COUNT) return
    const t = setTimeout(
      () => onCompleteRef.current?.(),
      FISH_DURATION_S * 1000 + HOLD_MS,
    )
    return () => clearTimeout(t)
  }, [count])

  const hiddenFish = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 6, scale: 0.85 }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-paper px-5"
      style={{ paddingTop: 'var(--loader-offset-y)' }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: FADE_OUT_S, ease: [0.4, 0, 0.2, 1] } }}
      role="progressbar"
      aria-label="Loading"
      aria-valuemin={0}
      aria-valuemax={FISH_COUNT}
      aria-valuenow={count}
    >
      <div className="flex max-w-full flex-col items-center">
        {/* Figma "logomark" (279:41): vertical wordmark + 380px square, 435×380 */}
        <motion.img
          src={LOGO_SRC}
          alt="Sanskruti"
          width={435}
          height={380}
          decoding="async"
          draggable={false}
          className="artwork max-w-none"
          style={{
            width: 'var(--loader-logo-w)',
            translateX: 'var(--loader-logo-shift)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: INTRO_FADE_S, ease: 'easeOut' }}
        />

        {/* Figma "who am i text" (276:26): Questrial Regular 22, 28px text box, #9F9E9E */}
        <motion.p
          className="whitespace-nowrap text-center font-sans font-normal leading-[1.2727] text-muted"
          style={{
            marginTop: 'var(--loader-logo-to-subtitle)',
            fontSize: 'var(--loader-subtitle-size)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: INTRO_FADE_S, delay: SUBTITLE_DELAY_S, ease: 'easeOut' }}
        >
          Interdisciplinary Designer
        </motion.p>

        {/* Figma "Frame 60" (325:700): 10 × 71×75 slots, no gap.
            Fish appear one by one, left → right, as loading progresses. */}
        <div
          className="flex items-center justify-center"
          style={{ marginTop: 'var(--loader-subtitle-to-fish)' }}
          aria-hidden="true"
        >
          {Array.from({ length: FISH_COUNT }, (_, i) => (
            <div
              key={i}
              className="flex shrink-0 items-center justify-center"
              style={{
                width: 'var(--loader-fish-slot-w)',
                height: 'var(--loader-fish-slot-h)',
              }}
            >
              <motion.img
                src={FISH_SRC}
                alt=""
                width={269}
                height={362}
                draggable={false}
                className="artwork w-auto max-w-none"
                style={{ height: 'var(--loader-fish-h)' }}
                initial={hiddenFish}
                animate={i < count ? { opacity: 1, y: 0, scale: 1 } : hiddenFish}
                transition={{ duration: FISH_DURATION_S, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
