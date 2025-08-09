import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Events from './components/Events.jsx'
import Parties from './components/Parties.jsx'
import Gallery from './components/Gallery.jsx'
import Reviews from './components/Reviews.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { THEME, applyThemeVars } from './theme.js'

export default function App(){
  useEffect(() => applyThemeVars(THEME), [])
  return (
    <main className={`scroll-smooth min-h-screen ${THEME.text} bg-gradient-to-b ${THEME.bg} font-body`}>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Events />
      <Parties />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  )
}
