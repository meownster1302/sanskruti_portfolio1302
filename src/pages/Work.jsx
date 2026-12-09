import { PROJECTS } from '../data/projects.js'
import ProjectCard from '../components/home/ProjectCard.jsx'
import BehanceLink from '../components/ui/BehanceLink.jsx'

export default function Work() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-14 d:py-20">
      <h1 className="font-display text-[34px] leading-normal text-terracotta d:text-[44px]">Work</h1>
      <ul className="mt-8 grid gap-8 sm:grid-cols-2">
        {PROJECTS.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} className="h-full" />
          </li>
        ))}
      </ul>
      <div className="mt-14 flex justify-center">
        <BehanceLink underline="short">Explore More on Behance</BehanceLink>
      </div>
    </section>
  )
}
