import { Link, useParams } from 'react-router-dom'
import { PROJECTS, getProject } from '../data/projects.js'
import { ArrowLong } from '../components/ui/Icons.jsx'
import UnderlineLink from '../components/ui/UnderlineLink.jsx'
import LoopVideo from '../components/ui/LoopVideo.jsx'
import Gallery from '../components/work/Gallery.jsx'

/*
 * Case-study route (/work/:slug). Content comes from project.caseStudy
 * (src/data/case-studies/<slug>.js): an optional Behance link and an ordered
 * list of sections { heading, body: [paragraphs], images: [{ src, alt }] }.
 */
export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) {
    return (
      <section className="mx-auto max-w-[900px] px-5 py-20">
        <h1 className="font-display text-[34px] text-terracotta">Project not found</h1>
        <Link to="/work" className="mt-6 inline-block text-terracotta underline">Back to all work</Link>
      </section>
    )
  }

  const study = project.caseStudy ?? {}
  const sections = study.sections ?? []
  const slides = study.slides ?? []
  const gallery = study.gallery ?? []
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length]
  const behance = study.behanceUrl && (
    <UnderlineLink href={study.behanceUrl} arrow newTab underline="short" srHint="(opens Behance in a new tab)">
      {sections.length || slides.length ? 'View the project on Behance' : 'View the full case study on Behance'}
    </UnderlineLink>
  )

  return (
    <article className={`mx-auto px-5 py-14 d:px-10 d:py-20 ${slides.length || gallery.length ? 'max-w-[1360px]' : 'max-w-[1100px]'}`}>
      <Link
        to="/#work"
        className="group inline-flex items-center gap-3 font-display text-[14px] uppercase tracking-[0.07em] text-ink transition-colors duration-200 hover:text-terracotta"
      >
        <ArrowLong className="h-[10px] w-[32px] rotate-180 transition-transform duration-200 group-hover:-translate-x-[3px]" />
        All projects
      </Link>

      <header className="mt-8 grid gap-6 d:mt-10 d:grid-cols-[1fr_auto] d:items-end">
        <div>
          <h1 className="font-display text-[36px] leading-tight text-terracotta d:text-[56px]">{project.title}</h1>
          <p className="mt-2 font-sans text-[20px] text-ink d:text-[24px]">
            {project.items ? project.items.join(' · ') : project.description}
          </p>
          <p className="mt-1 font-sans text-[16px] text-muted d:text-[20px]">{project.meta}</p>
        </div>
        {behance && <div className="d:pb-2">{behance}</div>}
      </header>

      {study.intro?.length > 0 && (
        <div className="mt-10 max-w-[68ch] space-y-4 d:mt-12">
          {study.intro.map((para, i) => (
            <p key={i} className="font-sans text-[18px] leading-relaxed text-ink d:text-[22px]">{para}</p>
          ))}
        </div>
      )}

      {gallery.length > 0 ? (
        <Gallery pieces={gallery} label={`${project.title} gallery`} />
      ) : slides.length > 0 ? (
        // Case study as a deck of 16:9 slides (their text is in each alt)
        <ol className="mt-10 flex flex-col gap-5 d:mt-12 d:gap-8" aria-label={`${project.title} case study`}>
          {slides.map((sl, i) =>
            sl.type === 'video' ? (
              <li key={sl.src} className={sl.caption ? 'pt-6 d:pt-10' : undefined}>
                {sl.caption && (
                  <div className="mb-5 d:mb-6">
                    <h2 className="font-display text-[26px] text-terracotta d:text-[36px]">{sl.caption.heading}</h2>
                    {sl.caption.body && <p className="mt-2 max-w-[68ch] font-sans text-[16px] text-muted d:text-[20px]">{sl.caption.body}</p>}
                  </div>
                )}
                <LoopVideo
                  {...sl}
                  className="rounded-[10px] shadow-[0_2px_10px_rgba(45,25,18,0.10)] ring-1 ring-line/60 d:rounded-[16px]"
                />
              </li>
            ) : sl.type === 'embed' ? (
              <li key={sl.src} className="flex flex-col items-center gap-4 py-6 d:py-10">
                <p className="font-sans text-[18px] text-muted d:text-[20px]">{sl.title}</p>
                <iframe
                  src={sl.src}
                  title={sl.title}
                  width={sl.width}
                  height={sl.height}
                  loading="lazy"
                  allowFullScreen
                  allow="clipboard-write"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="block h-auto max-w-full rounded-[10px] border-0 bg-white shadow-[0_2px_10px_rgba(45,25,18,0.10)]"
                  style={{ aspectRatio: `${sl.width} / ${sl.height}` }}
                />
              </li>
            ) : (
            <li key={sl.src}>
              <img
                src={sl.src}
                srcSet={sl.srcSmall ? `${sl.srcSmall} 960w, ${sl.src} 1920w` : undefined}
                sizes="(min-width: 1360px) 1280px, 100vw"
                width={1920}
                height={sl.height ?? 1080}
                alt={sl.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : undefined}
                decoding="async"
                className="block h-auto w-full rounded-[10px] shadow-[0_2px_10px_rgba(45,25,18,0.10)] ring-1 ring-line/60 d:rounded-[16px]"
              />
            </li>
            ),
          )}
        </ol>
      ) : (
        <img
          src={project.image}
          alt={project.alt}
          className="mt-10 w-full rounded-[15px] shadow-[0_3px_4px_2px_rgba(0,0,0,0.25)]"
        />
      )}

      {sections.map((s, i) => (
        <section key={i} className="mt-16 d:mt-24">
          {s.heading && <h2 className="font-display text-[28px] text-terracotta d:text-[36px]">{s.heading}</h2>}
          {s.body?.map((para, j) => (
            <p key={j} className="mt-4 max-w-[70ch] font-sans text-[18px] leading-relaxed text-ink d:text-[20px]">{para}</p>
          ))}
          {s.images?.map((im) => (
            <img key={im.src} src={im.src} alt={im.alt ?? ''} loading="lazy" className="mt-8 w-full rounded-[15px]" />
          ))}
        </section>
      ))}

      {(sections.length > 0 || slides.length > 0) && behance && <div className="mt-16 flex justify-center">{behance}</div>}

      <nav aria-label="Next project" className="mt-20 border-t border-line pt-8 d:mt-28">
        <p className="font-sans text-[16px] text-muted">Next project</p>
        <Link
          to={`/work/${next.slug}`}
          className="group mt-2 inline-flex items-center gap-4 font-display text-[28px] text-terracotta transition-colors duration-200 hover:text-hover-black d:text-[36px]"
        >
          {next.title}
          <ArrowLong className="h-[12px] w-[38px] transition-transform duration-200 group-hover:translate-x-[3px]" />
        </Link>
      </nav>
    </article>
  )
}
