import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, Phone } from 'lucide-react'

interface HeaderProps {
  scrollY: number
  darkMode: boolean
  toggleDarkMode: () => void
}

const Header = ({ scrollY, darkMode, toggleDarkMode }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    if (scrollY > lastScrollY && scrollY > 100) {
      setIsVisible(false)
    } else {
      setIsVisible(true)
    }
    setLastScrollY(scrollY)
  }, [scrollY, lastScrollY])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Sports', href: '#sports' },
    { name: 'Coaches', href: '#coaches' },
    { name: 'Clubs', href: '#clubs' },
    { name: 'Live Scores', href: '#live-scores' },
    { name: 'Contact', href: '#contact' },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrollY > 50
          ? 'bg-white/95 dark:bg-[#081e0c]/95 backdrop-blur-xl shadow-lg py-3'
          : 'bg-transparent py-5'
      } ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#home')
            }}
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3bb42e] to-[#d8fe0f] flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-xl">PS</span>
            </div>
            <div className="hidden sm:block">
              <h1 className={`text-xl font-bold font-['Changa_One'] ${scrollY > 50 ? 'text-[#081e0c] dark:text-white' : 'text-white'}`}>
                ProSports
              </h1>
              <p className={`text-xs ${scrollY > 50 ? 'text-gray-600 dark:text-gray-400' : 'text-white/80'}`}>
                Pakistan
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.href)
                }}
                className={`relative text-sm font-medium uppercase tracking-wider transition-colors duration-300 group ${
                  scrollY > 50
                    ? 'text-[#081e0c] dark:text-white hover:text-[#3bb42e]'
                    : 'text-white hover:text-[#d8fe0f]'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#3bb42e] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full transition-all duration-300 ${
                scrollY > 50
                  ? 'text-[#081e0c] dark:text-white hover:bg-gray-100 dark:hover:bg-white/10'
                  : 'text-white hover:bg-white/20'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Contact Button */}
            <a
              href="tel:+923126406045"
              className="hidden md:flex items-center gap-2 bg-[#3bb42e] hover:bg-[#d8fe0f] text-white hover:text-[#081e0c] px-5 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrollY > 50
                  ? 'text-[#081e0c] dark:text-white hover:bg-gray-100 dark:hover:bg-white/10'
                  : 'text-white hover:bg-white/20'
              }`}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-[72px] bg-white dark:bg-[#081e0c] transition-all duration-500 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(link.href)
              }}
              className="text-2xl font-bold text-[#081e0c] dark:text-white hover:text-[#3bb42e] transition-colors duration-300"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:+923126406045"
            className="flex items-center gap-2 bg-[#3bb42e] text-white px-8 py-3 rounded-full font-medium mt-4"
          >
            <Phone size={20} />
            <span>+92 312 6406045</span>
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
