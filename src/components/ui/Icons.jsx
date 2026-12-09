// Small line icons from the Figma file (arrows exported as SVG; mail redrawn as a line icon).

export function ArrowRight({ className = '' }) {
  // Figma "Arrow 1" (nav): 17px line + chevron head
  return (
    <svg className={className} viewBox="0 0 18 8" fill="none" aria-hidden="true">
      <path d="M0 3.682v.5h17v-1H0v.5Zm17.354.354a.5.5 0 0 0 0-.708L14.172.146a.5.5 0 1 0-.708.708l2.829 2.828-2.829 2.829a.5.5 0 1 0 .708.707l3.182-3.182Z" fill="currentColor" />
    </svg>
  )
}

export function ArrowLong({ className = '' }) {
  // Figma "Arrow 6" (project cards): 37px line + chevron head
  return (
    <svg className={className} viewBox="0 0 38 12" fill="none" aria-hidden="true">
      <path d="M0 5.523v.75h37v-1.5H0v.75Zm37.53.53a.75.75 0 0 0 0-1.06L32.758.22a.75.75 0 1 0-1.06 1.06l4.242 4.243-4.243 4.243a.75.75 0 1 0 1.061 1.06l4.773-4.773Z" fill="currentColor" />
    </svg>
  )
}

export function ArrowUpRight({ className = '' }) {
  // Figma "Arrow 5" (Behance link), rotated -31°
  return (
    <svg className={className} width="17" height="13" viewBox="0 0 17 13" fill="none" aria-hidden="true">
      <path d="m.386 11.387.386.643 15-9-.386-.643-.386-.643-15 9 .386.643Zm15.728-8.818a.75.75 0 0 0-.546-.91L9.02.023a.75.75 0 1 0-.364 1.455l5.821 1.455-1.455 5.821a.75.75 0 1 0 1.455.364l1.637-6.549Z" fill="currentColor" />
    </svg>
  )
}

export function MailIcon({ className = '' }) {
  // Figma "Union" 39×26 envelope
  return (
    <svg className={className} viewBox="0 0 40 26" fill="none" aria-hidden="true">
      <rect x="0.75" y="0.75" width="38.5" height="24.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M1 1.2 20 15.5 39 1.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

export function LinkedInIcon({ className = '' }) {
  // Figma 321:591: 31px outlined square with an outlined "in" (M PLUS Rounded 1c Bold)
  return (
    <span className={`relative inline-flex items-center justify-center rounded-[2px] border-[1.5px] border-current ${className}`} aria-hidden="true">
      <span className="font-rounded font-bold leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor]" style={{ fontSize: '0.7em', marginTop: '0.05em' }}>
        in
      </span>
    </span>
  )
}
