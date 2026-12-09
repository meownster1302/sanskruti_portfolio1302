import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE } from '../../data/site.js'
import { ArrowRight } from '../ui/Icons.jsx'

/*
 * Figma "NavBar" (289:199) — 1440×94 at y=4, paper background.
 * Columns: logo 167 | tagline 413 | four 216-wide link cells, divided by #D1CFCF rules.
 * Hover: link text + arrow shift to terracotta over 200ms ease.
 * Sticky: stays at the top through the whole scroll. Once the page has scrolled, a
 * hairline and soft shadow separate it from the content. Its height is published as
 * --nav-h so in-page jumps (#about, #contact, #work) land below it.
 */
const LINKS = [
  { label: 'Work', to: '/work' },
  { label: 'Contact', to: '/#contact' },
  { label: 'About', to: '/#about' },
  { label: 'Resume', href: SITE.resumeUrl },
]

const linkClass =
  'group flex w-full items-center justify-between font-display text-[12px] uppercase leading-[1.25] tracking-[0.07em] text-ink ' +
  'transition-colors duration-200 ease-in-out hover:text-terracotta focus-visible:text-terracotta ' +
  'd:uw-168 d:ufs-14'

function NavItem({ item }) {
  const content = (
    <>
      <span>{item.label}</span>
      <ArrowRight className="hidden h-[8px] w-[17px] transition-transform duration-200 ease-in-out group-hover:translate-x-[3px] d:block d:uh-8 d:uw-17" />
    </>
  )
  return item.href ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {content}
    </a>
  ) : (
    <Link to={item.to} className={linkClass}>
      {content}
    </Link>
  )
}

export default function Navbar() {
  const ref = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const el = ref.current
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--nav-h', `${el.offsetHeight}px`))
    ro.observe(el)
    return () => { window.removeEventListener('scroll', onScroll); ro.disconnect() }
  }, [])

  return (
    <header
      ref={ref}
      className={`sticky top-0 z-40 bg-paper transition-shadow duration-300 d:upt-4 ${
        scrolled ? 'shadow-[0_1px_0_var(--color-line),0_6px_16px_-10px_rgba(45,25,18,0.25)]' : ''
      }`}
    >
      <nav
        aria-label="Primary"
        className="flex items-stretch border-b border-line/60 d:grid d:uh-94 d:border-b-0 d:[grid-template-columns:calc(167*var(--u))_calc(413*var(--u))_repeat(3,calc(216*var(--u)))_1fr]"
      >
        {/* Logo: vertical wordmark + 75px square mark (logomark.png is the same composition) */}
        <Link to="/" aria-label="Sanskruti — home" className="flex shrink-0 items-center px-4 py-3 d:p-0 d:upl-41">
          <img src={SITE.logo} alt="" width={86} height={75} className="artwork h-auto w-[56px] d:uw-86" />
        </Link>

        <p className="hidden border-l border-line font-sans leading-normal text-black d:flex d:items-center d:upl-61.5 d:ufs-14">
          <span className="d:uw-279">{SITE.tagline}</span>
        </p>

        <ul className="ml-auto grid grid-cols-2 gap-x-6 gap-y-2 self-center py-3 pr-4 d:contents">
          {LINKS.map((item) => (
            <li key={item.label} className="flex items-center d:border-l-[0.5px] d:border-line d:upl-19">
              <NavItem item={item} />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
