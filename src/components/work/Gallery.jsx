import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/*
 * Exhibition wall for visual-only projects. Pieces sit in a 12-column grid and
 * hang on a shared centre line (items-center), each in a white mat and thin dark
 * frame with a small wall label. Click a piece to see it large; Esc or click closes.
 * Animations play only while on screen; with reduced motion they show their poster
 * and play on demand.
 */
const SPAN = { 4: 'd:col-span-4', 5: 'd:col-span-5', 6: 'd:col-span-6', 7: 'd:col-span-7', 8: 'd:col-span-8', 10: 'd:col-span-10', 12: 'd:col-span-12' }
const START = { 2: 'd:col-start-2', 3: 'd:col-start-3' }

function InViewVideo({ piece, className = '', eager = false }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    const v = ref.current
    if (!v || reduceMotion) return
    if (eager) { v.play().catch(() => {}); return }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [reduceMotion, eager])
  return (
    <video
      ref={ref}
      src={piece.src}
      poster={piece.poster}
      width={piece.width}
      height={piece.height}
      aria-label={piece.alt}
      muted
      loop
      playsInline
      controls={!!reduceMotion}
      preload="metadata"
      className={`block h-auto w-full ${className}`}
    />
  )
}

function Artwork({ piece, sizes, className, eager }) {
  return piece.kind === 'video' ? (
    <InViewVideo piece={piece} className={className} eager={eager} />
  ) : (
    <img
      src={piece.src}
      srcSet={`${piece.srcSmall} 960w, ${piece.src} ${piece.width}w`}
      sizes={sizes}
      width={piece.width}
      height={piece.height}
      alt={piece.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`block h-auto w-full ${className}`}
    />
  )
}

export default function Gallery({ pieces, label }) {
  const [open, setOpen] = useState(null)
  const dialog = useRef(null)
  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
  }, [open])

  const current = open !== null ? pieces[open] : null
  const closeOnBackdrop = (e) => e.target === e.currentTarget && setOpen(null)

  return (
    <>
      <ol aria-label={label} className="mt-12 grid grid-cols-1 items-center gap-x-10 gap-y-14 d:mt-16 d:grid-cols-12 d:gap-x-14 d:gap-y-24">
        {pieces.map((p, i) => (
          <li key={p.src} className={`${SPAN[p.span] ?? 'd:col-span-12'} ${START[p.start] ?? ''}`}>
            <figure className="mx-auto" style={{ maxWidth: p.height > p.width ? 440 : undefined }}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View “${p.title}” larger`}
                className="block w-full cursor-zoom-in bg-white p-[3.5%] shadow-[0_1px_2px_rgba(23,23,23,0.10),0_14px_32px_-12px_rgba(45,25,18,0.28)] ring-[5px] ring-ink transition-transform duration-300 ease-[var(--ease-lift)] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-[10px] focus-visible:outline-terracotta d:ring-[7px]"
              >
                <Artwork
                  piece={p}
                  sizes={`(min-width: 1360px) ${Math.round((1280 * (p.span ?? 12)) / 12)}px, (min-width: 900px) ${Math.round((100 * (p.span ?? 12)) / 12)}vw, 100vw`}
                  className="ring-1 ring-black/10"
                />
              </button>
              <figcaption className="mt-5 flex flex-wrap items-baseline gap-x-3 border-l-2 border-terracotta pl-3">
                <span className="font-display text-[13px] tracking-[0.08em] text-muted">No. {String(i + 1).padStart(2, '0')}</span>
                <span className="font-sans text-[16px] text-ink d:text-[18px]">{p.title}</span>
                <span className="font-sans text-[14px] text-muted">· {p.medium}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={closeOnBackdrop}
        aria-label={current ? current.title : undefined}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      >
        {current && (
          <figure className="flex flex-col items-center gap-4 p-4" onClick={closeOnBackdrop}>
            <div style={{ width: `min(92vw, calc(80dvh * ${current.width / current.height}))` }}>
              <Artwork piece={current} sizes="92vw" eager className="shadow-2xl" />
            </div>
            <figcaption className="font-sans text-[16px] text-paper">
              {current.title} <span className="text-paper/60">· {current.medium}</span>
            </figcaption>
          </figure>
        )}
        <button
          type="button"
          onClick={() => setOpen(null)}
          className="fixed right-4 top-4 rounded-full bg-paper/10 px-4 py-2 font-display text-[14px] uppercase tracking-[0.07em] text-paper hover:bg-paper/20 focus-visible:outline-2 focus-visible:outline-paper"
        >
          Close
        </button>
      </dialog>
    </>
  )
}
