import { ArrowUpRight } from './Icons.jsx'

/*
 * Text link with the hand-drawn underline (Figma "behance button 1/2"):
 * Questrial 24 terracotta. Hover: colour shifts to black and the arrow /
 * underline nudge 3px to the right. Used for the Behance links and the
 * résumé download.
 */
export default function UnderlineLink({
  href,
  children,
  arrow = false,
  underline = 'long',
  newTab = false,
  download,
  srHint,
  className = '',
}) {
  const line = `${import.meta.env.BASE_URL}images/home/underline-${underline}.png`
  return (
    <a
      href={href}
      {...(newTab && { target: '_blank', rel: 'noopener noreferrer' })}
      {...(download && { download })}
      className={`group relative inline-flex flex-col text-terracotta transition-colors duration-200 hover:text-hover-black focus-visible:text-hover-black ${className}`}
    >
      <span className="flex items-center gap-3 font-sans text-[20px] leading-normal d:ufs-24 d:ugap-12">
        <span className="pl-[0.2em]">{children}</span>
        {arrow && (
          <ArrowUpRight className="h-[11px] w-[15px] transition-transform duration-200 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[1px] group-focus-visible:translate-x-[3px]" />
        )}
        {srHint && <span className="sr-only"> {srHint}</span>}
      </span>
      {/* w-0 + min-w-full: the underline takes the text's width instead of
          widening the link with its own (very wide) aspect ratio */}
      <span className="mt-1 block w-0 min-w-full d:umt-2">
        <img
          src={line}
          alt=""
          aria-hidden="true"
          className="block h-[4px] w-full transition-transform duration-200 ease-out group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px] d:uh-4.5"
        />
      </span>
    </a>
  )
}
