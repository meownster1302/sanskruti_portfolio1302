import { Link } from 'react-router-dom'
import { ArrowLong } from '../ui/Icons.jsx'

/*
 * Project card (Figma e.g. "Frame 23" 321:526): 569×584, 3px hand-drawn
 * terracotta border, radius 15, paper fill. Photo 539×378 (radius 15, soft
 * shadow), then title (Cal Sans 32), client line (Questrial 20), meta line
 * (Questrial 20, muted) and the arrow bottom-right.
 * Links to the case-study route /work/:slug.
 */
export default function ProjectCard({ project, className = '' }) {
  const { slug, title, items, description, meta, image, alt } = project
  return (
    <Link
      to={`/work/${slug}`}
      aria-label={`${title}: ${items ? items.join(', ') : description}`}
      className={`lift rough flex flex-col rounded-[12px] bg-paper p-3 pb-5 [--rough-w:2.5px] d:uw-569 d:uh-584 d:urounded-15 d:upx-15 d:upt-23 d:upb-30 ${className}`}
    >
      <div className="aspect-[539/378] w-full overflow-hidden rounded-[10px] shadow-[0_3px_4px_2px_rgba(0,0,0,0.25)] d:aspect-auto d:uh-378 d:urounded-15">
        <img src={image} alt={alt} width={539} height={378} loading="lazy" decoding="async" className="size-full object-cover" />
      </div>

      <div className="mt-4 flex flex-1 items-end justify-between gap-4 px-1 d:umt-24 d:upx-15 d:ugap-16">
        <div className="flex h-full min-w-0 flex-col justify-between gap-4">
          <div>
            <h3 className="font-display text-[22px] leading-normal text-terracotta d:ufs-32">{title}</h3>
            {items ? (
              <ul className="flex flex-wrap items-center gap-x-2 font-sans text-[16px] leading-normal text-black d:ugap-7 d:ufs-20">
                {items.map((item, i) => (
                  <li key={item} className="flex items-center gap-2 d:ugap-7">
                    {i > 0 && <span className="inline-block size-[5px] rounded-full bg-terracotta d:usz-6" aria-hidden="true" />}
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="font-sans text-[16px] leading-normal text-black d:ufs-20">{description}</p>
            )}
          </div>
          <p className="font-sans text-[15px] leading-normal text-muted d:ufs-20">{meta}</p>
        </div>
        <ArrowLong className="mb-2 h-[10px] w-[32px] shrink-0 text-terracotta d:uh-12 d:uw-37" />
      </div>
    </Link>
  )
}
