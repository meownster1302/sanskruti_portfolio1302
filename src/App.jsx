import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/layout/Layout.jsx'
import PreloaderOverlay from './components/PreloaderOverlay.jsx'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import ProjectPage from './pages/ProjectPage.jsx'

export default function App() {
  const location = useLocation()

  // Each page navigation gets a loader key. In-page anchor links (/#about on
  // the home page) only scroll, so they keep the current key.
  const [nav, setNav] = useState({ key: location.key, pathname: location.pathname, loaderKey: location.key })
  if (nav.key !== location.key) {
    const sameDocumentHash = location.hash && location.pathname === nav.pathname
    setNav({
      key: location.key,
      pathname: location.pathname,
      loaderKey: sameDocumentHash ? nav.loaderKey : location.key,
    })
  }

  // The overlay is showing until the current loader key has finished its sequence.
  // It appears in the same render as the new page, so there's no flash of content.
  const [doneKey, setDoneKey] = useState(null)
  const active = doneKey !== nav.loaderKey

  // Lock body scroll while the overlay is up; start each page at the top.
  useEffect(() => {
    if (!active) return
    window.scrollTo(0, 0)
    document.body.classList.add('overflow-hidden')
    return () => document.body.classList.remove('overflow-hidden')
  }, [active])

  // Anchor links: scroll to the section once the page is visible.
  useEffect(() => {
    if (active || !location.hash) return
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)))
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [active, location.hash, location.key])

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="work" element={<Work />} />
          <Route path="work/:slug" element={<ProjectPage />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>

      <AnimatePresence>
        {active && (
          <PreloaderOverlay
            key={nav.loaderKey}
            onComplete={() => setDoneKey(nav.loaderKey)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
