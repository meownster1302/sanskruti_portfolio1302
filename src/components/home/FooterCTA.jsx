import SocialButtons from '../ui/SocialButtons.jsx'
import UnderlineLink from '../ui/UnderlineLink.jsx'
import { SITE } from '../../data/site.js'

/*
 * Footer CTA (Figma y 5420→6298): roots, waterline and bird come from the tree
 * slices behind; heading Cal Sans 48 at (756, 5683), 545 wide; buttons below.
 */
export default function FooterCTA() {
  return (
    <footer id="contact" data-parallax-anchor aria-labelledby="contact-title" className="relative scroll-mt-6 px-6 pb-[68vw] pt-16 d:p-0 d:uh-878">
      <div className="d:absolute d:ux-756 d:uy-263 d:uw-545">
        <h2 id="contact-title" className="font-display text-[30px] uppercase leading-[1.25] text-terracotta d:ufs-48">
          Lets build something meaningful together.
        </h2>
        <SocialButtons className="mt-6 d:umt-30 d:[margin-left:calc(10.5*var(--u))] d:mr-0" />
        <div className="mt-8 flex justify-center d:umt-36 d:uw-524 d:[margin-left:calc(10.5*var(--u))]">
          <UnderlineLink href={SITE.resumeUrl} download={SITE.resumeFileName} underline="short" srHint="(PDF)">
            Download Resume
          </UnderlineLink>
        </div>
      </div>
    </footer>
  )
}
