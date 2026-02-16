import { useState, useEffect } from 'react'
import './App.css'
import Header from './sections/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Sports from './sections/Sports'
import Coaches from './sections/Coaches'
import WhyChooseUs from './sections/WhyChooseUs'
import Testimonials from './sections/Testimonials'
import Gallery from './sections/Gallery'
import Blog from './sections/Blog'
import PakistanClubs from './sections/PakistanClubs'
import LiveScores from './sections/LiveScores'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Header scrollY={scrollY} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main>
        <Hero />
        <About />
        <Sports />
        <Coaches />
        <WhyChooseUs />
        <Testimonials />
        <Gallery />
        <Blog />
        <PakistanClubs />
        <LiveScores />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
