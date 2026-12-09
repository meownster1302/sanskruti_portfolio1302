import { PROJECTS } from '../../data/projects.js'
import BehanceLink from '../ui/BehanceLink.jsx'
import FishDivider from './FishDivider.jsx'
import ProjectCard from './ProjectCard.jsx'

/*
 * My Projects (Figma y 2690→5420). Divider row at 2736; cards at x 114 / 737,
 * rows y 2907 / 3754 / 4631 (positions kept exact so the cards sit between
 * the branches); "Explore More on Behance" centred at 5311.
 */
const POSITIONS = [
  'd:ux-114 d:uy-217',
  'd:ux-737 d:uy-217',
  'd:ux-114 d:uy-1064',
  'd:ux-737 d:uy-1064',
  'd:ux-114 d:uy-1941',
  'd:ux-737 d:uy-1941',
]

export default function ProjectsSection() {
  return (
    <section id="work" aria-labelledby="projects-title" className="relative scroll-mt-6 py-12 d:p-0 d:uh-2730">
      <div className="d:absolute d:inset-x-0 d:uy-46">
        <FishDivider id="projects-title">My Projects</FishDivider>
      </div>

      <ul className="mt-10 grid gap-8 px-5 sm:grid-cols-2 sm:gap-6 d:m-0 d:block d:p-0">
        {PROJECTS.map((p, i) => (
          <li key={p.slug} data-parallax-anchor className={`d:absolute ${POSITIONS[i]}`}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>

      <div className="mt-12 flex justify-center d:absolute d:inset-x-0 d:m-0 d:uy-2621">
        <BehanceLink underline="short">Explore More on Behance</BehanceLink>
      </div>
    </section>
  )
}
