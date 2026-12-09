import { SITE } from '../../data/site.js'

/*
 * Leaf/fish border divider with the section heading (Figma Frame 61/62 + "My Projects"):
 * two rows of ten 71×75 fish slots either side of the heading, running off the page edges.
 */
function FishRow() {
  return (
    <div className="flex shrink-0" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className="flex h-[30px] w-[28px] items-center justify-center d:uh-75 d:uw-71">
          <img src={SITE.fish} alt="" width={269} height={362} loading="lazy" className="artwork h-[23px] w-auto max-w-none d:uh-58" />
        </span>
      ))}
    </div>
  )
}

export default function FishDivider({ id, children }) {
  return (
    <div className="flex items-center justify-center overflow-hidden d:overflow-visible">
      <FishRow />
      <h2 id={id} className="mx-3 shrink-0 whitespace-nowrap font-display text-[26px] leading-normal text-terracotta d:mx-0 d:umt-16 d:uw-223 d:ufs-38 d:text-center d:[margin-left:calc(27*var(--u))] d:[margin-right:calc(29*var(--u))]">
        {children}
      </h2>
      <FishRow />
    </div>
  )
}
