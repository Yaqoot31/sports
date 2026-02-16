import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Linkedin,
  Mail, 
  Phone, 
  MapPin,
  ArrowUp,
  Heart
} from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Sports Programs', href: '#sports' },
    { name: 'Our Coaches', href: '#coaches' },
    { name: 'Pakistan Clubs', href: '#clubs' },
    { name: 'Live Scores', href: '#live-scores' },
    { name: 'Contact', href: '#contact' },
  ]

  const sports = [
    'Cricket',
    'Football',
    'Basketball',
    'Swimming',
    'Tennis',
    'Boxing',
    'Athletics',
    'Gymnastics',
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ]

  return (
    <footer className="bg-[#081e0c] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#3bb42e]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#d8fe0f]/10 rounded-full blur-3xl" />

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#3bb42e] to-[#d8fe0f] flex items-center justify-center">
                <span className="text-white font-bold text-2xl">PS</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white font-['Changa_One']">
                  ProSports
                </h3>
                <p className="text-gray-400 text-sm">Pakistan</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Pakistan's premier sports academy, nurturing champions since 2010. 
              World-class coaching, state-of-the-art facilities, and a legacy of excellence.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => e.preventDefault()}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-[#3bb42e] hover:text-white transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-gray-400 hover:text-[#3bb42e] transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3bb42e]" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sports */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Sports</h4>
            <ul className="space-y-3">
              {sports.map((sport) => (
                <li key={sport}>
                  <a
                    href="#sports"
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector('#sports')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-gray-400 hover:text-[#3bb42e] transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d8fe0f]" />
                    {sport}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#3bb42e] mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  ProSports Pakistan Complex<br />
                  Main Gulberg, Lahore<br />
                  Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#3bb42e] flex-shrink-0" />
                <a href="tel:+923126406045" className="text-gray-400 hover:text-[#3bb42e] transition-colors text-sm">
                  +92 312 6406045
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#3bb42e] flex-shrink-0" />
                <a href="tel:+923006993801" className="text-gray-400 hover:text-[#3bb42e] transition-colors text-sm">
                  +92 300 6993801
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#3bb42e] flex-shrink-0" />
                <a href="mailto:info@prosportspakistan.com" className="text-gray-400 hover:text-[#3bb42e] transition-colors text-sm">
                  info@prosportspakistan.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} ProSports Pakistan. All rights reserved.
              </p>
            </div>

            {/* Credits */}
            <div className="text-center">
              <p className="text-gray-500 text-xs">
                Website Managed By: <span className="text-[#3bb42e] font-semibold">Yaqoot Nawab — IT Project Manager</span>
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Concept & Design By: <span className="text-[#d8fe0f] font-semibold">Yaqoot Nawab</span>
              </p>
              <p className="text-gray-500 text-xs mt-1">
                LinkedIn: <a href="#" className="text-[#3bb42e] hover:underline">Yaqoot Nawab</a> | 
                Phone: <a href="tel:+923126406045" className="text-[#3bb42e] hover:underline">+92 312 6406045</a>
              </p>
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-gray-400 hover:text-[#3bb42e] transition-colors text-sm"
            >
              Back to Top
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#3bb42e] transition-colors">
                <ArrowUp size={16} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Made with Love */}
      <div className="bg-[#0a2a10] py-3">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 text-xs flex items-center justify-center gap-1">
            Made with <Heart size={12} className="text-red-500 fill-red-500" /> for Pakistan's Athletic Future
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
