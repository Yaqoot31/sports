import { useEffect, useRef, useState } from 'react'
import { MapPin, Phone, Globe, Users, Trophy, ExternalLink } from 'lucide-react'

const PakistanClubs = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedCity, setSelectedCity] = useState('all')
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const cities = ['all', 'Karachi', 'Lahore', 'Islamabad', 'Quetta', 'Peshawar']

  const clubs = [
    {
      id: 1,
      name: 'Karachi Cricket Academy',
      city: 'Karachi',
      sport: 'Cricket',
      description: 'Premier cricket academy producing national-level players with PCB certified coaches.',
      phone: '+92-21-1234567',
      website: 'www.karachicricket.com',
      members: 250,
      achievements: '3 National Championships',
      image: '/sports-cricket.jpg',
    },
    {
      id: 2,
      name: 'Lahore Football Club',
      city: 'Lahore',
      sport: 'Football',
      description: 'Professional football training with UEFA licensed coaches and modern facilities.',
      phone: '+92-42-7654321',
      website: 'www.lahorefootball.com',
      members: 180,
      achievements: '2 League Titles',
      image: '/sports-football.jpg',
    },
    {
      id: 3,
      name: 'Islamabad Sports Complex',
      city: 'Islamabad',
      sport: 'Multi-Sport',
      description: 'State-of-the-art multi-sport facility offering training in 10+ disciplines.',
      phone: '+92-51-9876543',
      website: 'www.isb sports.com',
      members: 500,
      achievements: 'Olympic Training Center',
      image: '/about-image.jpg',
    },
    {
      id: 4,
      name: 'Quetta Boxing Academy',
      city: 'Quetta',
      sport: 'Boxing',
      description: 'Professional boxing training producing national and international champions.',
      phone: '+92-81-4567890',
      website: 'www.quettaboxing.com',
      members: 80,
      achievements: '5 National Champions',
      image: '/sports-boxing.jpg',
    },
    {
      id: 5,
      name: 'Peshawar Swimming Club',
      city: 'Peshawar',
      sport: 'Swimming',
      description: 'Olympic-standard swimming facility with professional coaching staff.',
      phone: '+92-91-2345678',
      website: 'www.peshawarswim.com',
      members: 120,
      achievements: '10 National Records',
      image: '/sports-swimming.jpg',
    },
    {
      id: 6,
      name: 'Lahore Tennis Academy',
      city: 'Lahore',
      sport: 'Tennis',
      description: 'Professional tennis training with PTR certified coaches and international standards.',
      phone: '+92-42-3456789',
      website: 'www.lahoretennis.com',
      members: 150,
      achievements: '3 ITF Titles',
      image: '/sports-tennis.jpg',
    },
  ]

  const filteredClubs = selectedCity === 'all' 
    ? clubs 
    : clubs.filter(club => club.city === selectedCity)

  return (
    <section
      id="clubs"
      ref={sectionRef}
      className="py-24 bg-white dark:bg-[#081e0c] transition-colors duration-300"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block text-[#3bb42e] font-semibold uppercase tracking-wider text-sm mb-4">
            Pakistan Sports Network
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#081e0c] dark:text-white mb-4">
            Top Sports <span className="text-[#3bb42e]">Clubs</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            Discover Pakistan's finest sports clubs and training centers across major cities.
          </p>
        </div>

        {/* City Filter */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                selectedCity === city
                  ? 'bg-[#3bb42e] text-white'
                  : 'bg-gray-100 dark:bg-[#1a2a1e] text-gray-600 dark:text-gray-300 hover:bg-[#3bb42e]/10 hover:text-[#3bb42e]'
              }`}
            >
              {city === 'all' ? 'All Cities' : city}
            </button>
          ))}
        </div>

        {/* Clubs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredClubs.map((club, index) => (
            <div
              key={club.id}
              className={`group bg-gray-50 dark:bg-[#1a2a1e] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={club.image}
                  alt={club.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081e0c]/80 to-transparent" />
                
                {/* Sport Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#3bb42e] text-white text-xs font-medium rounded-full">
                    {club.sport}
                  </span>
                </div>

                {/* City Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 text-[#081e0c] text-xs font-medium rounded-full flex items-center gap-1">
                    <MapPin size={12} />
                    {club.city}
                  </span>
                </div>

                {/* Club Name */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">{club.name}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                  {club.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                    <Users size={14} />
                    <span>{club.members} members</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                    <Trophy size={14} />
                    <span>{club.achievements}</span>
                  </div>
                </div>

                {/* Contact */}
                <div className="space-y-2 mb-6">
                  <a
                    href={`tel:${club.phone}`}
                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-[#3bb42e] transition-colors"
                  >
                    <Phone size={14} />
                    {club.phone}
                  </a>
                  <a
                    href={`https://${club.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-[#3bb42e] transition-colors"
                  >
                    <Globe size={14} />
                    {club.website}
                    <ExternalLink size={12} />
                  </a>
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="block w-full text-center py-3 bg-[#081e0c] dark:bg-white text-white dark:text-[#081e0c] rounded-xl font-medium hover:bg-[#3bb42e] dark:hover:bg-[#3bb42e] dark:hover:text-white transition-all duration-300"
                >
                  Contact Club
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Add Your Club CTA */}
        <div
          className={`mt-16 text-center transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="bg-gradient-to-r from-[#3bb42e]/10 to-[#d8fe0f]/10 rounded-3xl p-8 md:p-12 border border-[#3bb42e]/20">
            <h3 className="text-2xl md:text-3xl font-bold text-[#081e0c] dark:text-white mb-4">
              Own a Sports Club?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto mb-6">
              Join our network of Pakistan's top sports clubs and reach thousands of aspiring athletes looking for quality training.
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 bg-[#3bb42e] hover:bg-[#d8fe0f] text-white hover:text-[#081e0c] px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Register Your Club
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PakistanClubs
