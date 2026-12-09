import BehanceLink from '../ui/BehanceLink.jsx'

/*
 * Editorial statement (Figma y 1950→2330): Cal Sans 36 at (159, 1998), 961 wide,
 * terracotta with key phrases in #171717. Behance link at (874, 2208).
 */
const Dark = ({ children }) => <span className="text-ink">{children}</span>

export default function ApproachSection() {
  return (
    <section aria-label="Approach" data-parallax-anchor className="relative px-6 py-12 d:p-0 d:uh-380">
      <p className="font-display text-[24px] leading-normal text-terracotta d:absolute d:ux-159 d:uy-48 d:uw-961 d:ufs-36 d:text-justify">
        A look at how I <Dark>shape research</Dark> into <Dark>intuitive interfaces</Dark>, <Dark>brands</Dark>, and{' '}
        <Dark>experiences</Dark>. Dive into the systems and stories behind the work.
      </p>
      <div className="mt-8 flex justify-end d:absolute d:m-0 d:ux-874 d:uy-258 d:uw-375">
        <BehanceLink arrow underline="long" className="d:w-full">
          See the full archive on Behance
        </BehanceLink>
      </div>
    </section>
  )
}
