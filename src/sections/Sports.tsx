import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Circle, Waves, Rocket, PersonStanding, Box, Sparkles, Target } from 'lucide-react'

const Sports = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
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

  const sports = [
    {
      id: 1,
      name: 'Cricket',
      description: "Master the gentleman's game with PCB certified coaches. From batting techniques to bowling strategies, we cover it all.",
      image: '/sports-cricket.jpg',
      icon: Target,
      color: '#3bb42e',
      programs: ['Batting', 'Bowling', 'Fielding', 'Wicket-keeping'],
    },
    {
      id: 2,
      name: 'Football',
      description: 'Play the beautiful game with UEFA licensed coaches. Develop skills, tactics, and teamwork on professional pitches.',
      image: '/sports-football.jpg',
      icon: Circle,
      color: '#d8fe0f',
      programs: ['Youth Academy', 'Advanced Training', 'Goalkeeping', 'Futsal'],
    },
    {
      id: 3,
      name: 'Basketball',
      description: 'Rise above the rim with professional coaching. Learn dribbling, shooting, and game strategies from experts.',
      image: '/sports-basketball.jpg',
      icon: Circle,
      color: '#ff6b35',
      programs: ['Shooting', 'Dribbling', 'Defense', 'Team Play'],
    },
    {
      id: 4,
      name: 'Swimming',
      description: 'Make waves in the pool with Olympic-standard training. From beginners to competitive swimmers.',
      image: '/sports-swimming.jpg',
      icon: Waves,
      color: '#00b4d8',
      programs: ['Learn to Swim', 'Competitive', 'Lifeguard', 'Water Polo'],
    },
    {
      id: 5,
      name: 'Tennis',
      description: 'Serve your way to victory with PTR certified coaches. Master all strokes and match strategies.',
      image: '/sports-tennis.jpg',
      icon: Rocket,
      color: '#9b5de5',
      programs: ['Forehand', 'Backhand', 'Serve', 'Match Play'],
    },
    {
      id: 6,
      name: 'Athletics',
      description: 'Run, jump, and throw with professional track and field training. Build speed, strength, and endurance.',
      image: '/sports-athletics.jpg',
      icon: PersonStanding,
      color: '#f15bb5',
      programs: ['Sprinting', 'Long Jump', 'Javelin', 'Marathon'],
    },
    {
      id: 7,
      name: 'Boxing',
      description: 'Step into the ring with professional boxing training. Learn technique, defense, and conditioning.',
      image: '/sports-boxing.jpg',
      icon: Box,
      color: '#e63946',
      programs: ['Fundamentals', 'Sparring', 'Defense', 'Conditioning'],
    },
    {
      id: 8,
      name: 'Gymnastics',
      description: 'Defy gravity with artistic and rhythmic gymnastics training. Build flexibility, strength, and grace.',
      image: '/sports-gymnastics.jpg',
      icon: Sparkles,
      color: '#7209b7',
      programs: ['Artistic', 'Rhythmic', 'Trampoline', 'Tumbling'],
    },
  ]

  return (
    <section
      id="sports"
      ref={sectionRef}
      className="py-24 bg-gray-50 dark:bg-[#0a1a0e] transition-colors duration-300"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block text-[#3bb42e] font-semibold uppercase tracking-wider text-sm mb-4">
            Our Programs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#081e0c] dark:text-white mb-4">
            Sports We <span className="text-[#3bb42e]">Offer</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            World-class training across multiple disciplines. Choose your passion and start your journey to excellence.
          </p>
        </div>

        {/* Sports Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sports.map((sport, index) => (
            <div
              key={sport.id}
              className={`group relative bg-white dark:bg-[#1a2a1e] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
              onMouseEnter={() => setHoveredCard(sport.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={sport.image}
                  alt={sport.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081e0c] via-[#081e0c]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                {/* Icon Badge */}
                <div
                  className="absolute top-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${sport.color}20` }}
                >
                  <sport.icon size={24} style={{ color: sport.color }} />
                </div>

                {/* Sport Name Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white">{sport.name}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                  {sport.description}
                </p>

                {/* Programs Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {sport.programs.slice(0, 2).map((program, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-[#2a3a2e] text-gray-600 dark:text-gray-300"
                    >
                      {program}
                    </span>
                  ))}
                  {sport.programs.length > 2 && (
                    <span className="text-xs px-3 py-1 rounded-full bg-[#3bb42e]/10 text-[#3bb42e]">
                      +{sport.programs.length - 2}
                    </span>
                  )}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="inline-flex items-center gap-2 text-[#3bb42e] font-semibold text-sm group-hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight size={16} />
                </a>
              </div>

              {/* Hover Border Effect */}
              <div
                className={`absolute inset-0 border-2 rounded-3xl transition-all duration-300 pointer-events-none ${
                  hoveredCard === sport.id ? 'border-[#3bb42e] opacity-100' : 'border-transparent opacity-0'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Not sure which sport is right for you? Get a free consultation with our experts.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 bg-[#3bb42e] hover:bg-[#d8fe0f] text-white hover:text-[#081e0c] px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Get Free Consultation
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Sports
