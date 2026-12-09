import TreeBackdrop from '../components/home/TreeBackdrop.jsx'
import HeroSection from '../components/home/HeroSection.jsx'
import IntroSection from '../components/home/IntroSection.jsx'
import ApproachSection from '../components/home/ApproachSection.jsx'
import ToolkitSection from '../components/home/ToolkitSection.jsx'
import ProjectsSection from '../components/home/ProjectsSection.jsx'
import FooterCTA from '../components/home/FooterCTA.jsx'

/*
 * Homepage — Figma "HomePage" (276:20), 1440×6298. Sections stack in flow;
 * on desktop each has the Figma height so content lines up with the tree
 * slices in <TreeBackdrop /> (one parallax wrapper behind everything).
 */
export default function Home() {
  return (
    <div className="relative w-full">
      <TreeBackdrop />
      <div className="relative z-10">
        <HeroSection />
        <IntroSection />
        <ApproachSection />
        <ToolkitSection />
        <ProjectsSection />
        <FooterCTA />
      </div>
    </div>
  )
}
