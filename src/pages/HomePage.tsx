import { useEffect } from 'react'
import Navbar from '../components/Navbar.tsx'
import Hero from '../components/Hero.tsx'
import About from '../components/About.tsx'
import FeaturedProjects from '../components/FeaturedProjects.tsx'
import Timeline from '../components/Timeline.tsx'
import BeyondTeaser from '../components/BeyondTeaser.tsx'
import MoreProjects from '../components/MoreProjects.tsx'
import Footer from '../components/Footer.tsx'

// Section order: hero → about → best projects → timeline → personality → all projects → contact
export default function HomePage() {
  // The browser looks for #projects (etc.) before React has built the sections,
  // so links like beyond.html → index.html#projects would land at the top.
  // Once the sections exist, scroll to the one in the URL.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedProjects />
        <Timeline />
        <BeyondTeaser />
        <MoreProjects />
      </main>
      <Footer />
    </>
  )
}
