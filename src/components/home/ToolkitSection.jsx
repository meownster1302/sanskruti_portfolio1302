import { TOOLS } from '../../data/tools.js'

/*
 * "How my Ideas take Shape" (Figma y 2330→2690): 2×5 outlined tool icons at
 * (156, 2370), 523×202; heading Cal Sans 36 at (801, 2390); body Questrial 24.
 */
export default function ToolkitSection() {
  return (
    <section aria-labelledby="toolkit-title" data-parallax-anchor className="relative flex flex-col gap-10 px-6 py-12 d:block d:p-0 d:uh-360">
      <div className="order-2 d:absolute d:ux-801 d:uy-60 d:uw-505">
        <h2 id="toolkit-title" className="font-display text-[26px] leading-normal text-terracotta d:ufs-36">
          How my Ideas take <span className="text-ink">Shape</span>
        </h2>
        <p className="mt-3 font-sans text-[18px] leading-normal text-black d:umt-19 d:ufs-24">
          The platforms, mediums, and workflows I rely on to move from early research to visual identities,
          interfaces, and physical touchpoints.
        </p>
      </div>

      <ul
        aria-label="Tools I use"
        className="order-1 grid grid-cols-5 items-center justify-items-center gap-x-2 gap-y-5 d:absolute d:ux-156 d:uy-40 d:uw-523 d:ugap-20 d:justify-items-start"
      >
        {TOOLS.map((t) => (
          <li key={t.name} className="flex w-full justify-center d:justify-start">
            <img
              src={t.src}
              alt={t.name}
              title={t.name}
              loading="lazy"
              decoding="async"
              className="h-auto max-w-full"
              style={{ width: `calc(${t.w} * var(--u))`, maxWidth: '100%' }}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
