import { SITE } from '../../data/site.js'
import { LinkedInIcon, MailIcon } from './Icons.jsx'

/*
 * Outlined LinkedIn / Gmail buttons (Figma Frame 49 / Frame 48: 254×58 and 253×58,
 * 2px terracotta hand-drawn border, radius 10, Questrial 22).
 * Hover: lift + shadow, and the button fills terracotta with paper-coloured text.
 */
const base =
  'lift rough flex h-[52px] items-center rounded-[10px] text-terracotta [--rough-w:2px] ' +
  'hover:bg-terracotta hover:text-paper focus-visible:bg-terracotta focus-visible:text-paper ' +
  'd:uh-58 d:urounded-10'

const label = 'font-sans text-[18px] tracking-[0.02em] d:ufs-22'

export default function SocialButtons({ className = '' }) {
  return (
    <div className={`grid grid-cols-2 gap-3 d:flex d:ugap-17 ${className}`}>
      <a
        href={SITE.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} gap-5 pl-5 d:uw-254 d:ugap-31 d:upl-27`}
      >
        <LinkedInIcon className="size-[26px] text-[22px] d:usz-31 d:ufs-22" />
        <span className={label}>LinkedIn</span>
      </a>
      <a
        href={`mailto:${SITE.email}`}
        aria-label={`Email ${SITE.email}`}
        className={`${base} gap-6 pl-5 d:uw-253 d:ugap-43 d:upl-26`}
      >
        <MailIcon className="h-[21px] w-[32px] d:uh-26 d:uw-39" />
        <span className={label}>Gmail</span>
      </a>
    </div>
  )
}
