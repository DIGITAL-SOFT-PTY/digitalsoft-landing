import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechTicker from './components/TechTicker'
import Services from './components/Services'
import About from './components/About'
import Team from './components/Team'
import Portfolio from './components/Portfolio'
import Process from './components/Process'
import CtaBanner from './components/CtaBanner'
import Contact from './components/Contact'
import Footer from './components/Footer'

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12 }
    )
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  useScrollReveal()

  return (
    <div className="font-sans antialiased">
      <Navbar />
      <Hero />
      <TechTicker />
      <Services />
      <About />
      <Team />
      <Portfolio />
      <Process />
      <CtaBanner />
      <Contact />
      <Footer />
    </div>
  )
}
