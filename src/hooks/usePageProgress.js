import { useEffect, useState } from 'react'

const nextFrame = () =>
  new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))

const windowLoaded = () =>
  document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise((r) => window.addEventListener('load', r, { once: true }))

const imageSettled = (img) =>
  img.complete
    ? Promise.resolve()
    : new Promise((r) => {
        img.addEventListener('load', r, { once: true })
        img.addEventListener('error', r, { once: true })
      })

const fontsReady = () => (document.fonts?.ready ?? Promise.resolve()).catch(() => {})

/**
 * Real loading progress (0 → 1) for the page currently on screen: the
 * document, web fonts and every <img> rendered by the new route each count as
 * one unit. Jumps to 1 after `maxWait` ms so a stalled asset never blocks.
 */
export default function usePageProgress(maxWait = 4000) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let cancelled = false
    const timeout = setTimeout(() => !cancelled && setProgress(1), maxWait)

    // Wait two frames so the newly routed page has committed its <img>s.
    nextFrame().then(() => {
      if (cancelled) return
      const tasks = [
        windowLoaded(),
        fontsReady(),
        // lazy images below the fold load on scroll, so they don't hold the loader
        ...Array.from(document.images)
          .filter((img) => img.loading !== 'lazy')
          .map(imageSettled),
      ]
      let settled = 0
      tasks.forEach((t) =>
        t.then(() => {
          settled += 1
          if (!cancelled) setProgress((p) => Math.max(p, settled / tasks.length))
        }),
      )
    })

    return () => {
      cancelled = true
      clearTimeout(timeout)
    }
  }, [maxWait])

  return progress
}
