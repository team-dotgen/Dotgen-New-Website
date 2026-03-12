import { useEffect } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import SiteHeader from "./components/SiteHeader"
import BlogPage from "./pages/BlogPage"
import DocsPage from "./pages/DocsPage"
import HomePage from "./pages/HomePage"
import ServicesPage from "./pages/ServicesPage"

function App() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    const target = document.querySelector(location.hash)
    if (!target) return

    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }, [location.pathname, location.hash])

  return (
    <>
      <SiteHeader />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 22, scale: 0.992, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -16, scale: 0.996, filter: "blur(6px)" }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="route-transition-layer"
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/services" element={<ServicesPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default App
