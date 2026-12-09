import { useReducedMotion } from 'framer-motion'

/*
 * Muted, looping cover animation. With reduced motion turned on it doesn't
 * autoplay: the poster (final frame) shows, with controls to play it on demand.
 * With `player`, it's a normal film instead: sound on, controls, no autoplay or loop.
 */
export default function LoopVideo({ src, poster, width, height, title, player = false, className = '' }) {
  const reduceMotion = useReducedMotion()
  if (player) {
    return (
      <video src={src} poster={poster} width={width} height={height} aria-label={title} title={title}
        controls playsInline preload="none" className={`block h-auto w-full bg-ink ${className}`} />
    )
  }
  return (
    <video
      src={src}
      poster={poster}
      width={width}
      height={height}
      aria-label={title}
      title={title}
      muted
      loop
      playsInline
      autoPlay={!reduceMotion}
      controls={!!reduceMotion}
      preload="metadata"
      className={`block h-auto w-full ${className}`}
    />
  )
}
