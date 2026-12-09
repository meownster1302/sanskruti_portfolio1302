import { img } from '../../data/site.js'
import SocialButtons from '../ui/SocialButtons.jsx'

/*
 * Bio (Figma y 900→1950): avatar 529² at (66, 1016); text block at (712, 1222);
 * buttons at (713, 1507).
 */
export default function IntroSection() {
  return (
    <section id="about" data-parallax-anchor aria-labelledby="about-title" className="relative scroll-mt-6 px-6 py-12 d:p-0 d:uh-1050">
      <img
        src={img('home/avatar.webp')}
        alt="Illustrated self-portrait of Sanskruti: long dark hair, purple glasses, green top"
        width={529}
        height={529}
        decoding="async"
        className="mx-auto block h-auto w-[min(78vw,360px)] d:absolute d:ux-66 d:uy-116 d:uw-529 d:max-w-none"
      />

      <div className="mt-8 d:absolute d:m-0 d:ux-712 d:uy-322 d:uw-682">
        <p className="font-sans text-[22px] leading-normal text-black d:ufs-28">Hello! I am</p>
        <h2 id="about-title" className="font-display text-[34px] leading-normal text-terracotta [word-spacing:0.12em] d:ufs-48">
          SANSKRUTI ZANKAR
        </h2>
        <p className="mt-4 font-sans text-[18px] leading-normal text-black d:umt-19 d:uw-524 d:ufs-24 d:text-justify">
          I build intuitive physical and digital experiences, brand identities, and interfaces rooted in research,
          strategic planning, and narrative depth.
        </p>
      </div>

      <SocialButtons className="mt-8 d:absolute d:m-0 d:ux-713 d:uy-607" />
    </section>
  )
}
