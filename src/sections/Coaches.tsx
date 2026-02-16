import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Award, Star, Phone, Mail } from 'lucide-react'

const Coaches = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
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

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % coaches.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const coaches = [
    {
      id: 1,
      name: 'Sarah Ahmed',
      role: 'Head Cricket Coach',
      image: '/coach-sarah.jpg',
      certifications: ['PCB Level 3', 'Former National Captain'],
      experience: '15+ years',
      specialty: 'Batting Techniques',
      rating: 4.9,
      students: 200,
      bio: 'Former national team captain with 15 years of coaching experience. Specialized in batting techniques and mental conditioning.',
    },
    {
      id: 2,
      name: 'Ali Hassan',
      role: 'Head Football Coach',
      image: '/coach-ali.jpg',
      certifications: ['UEFA A License', 'Ex-Professional Player'],
      experience: '12+ years',
      specialty: 'Tactical Training',
      rating: 4.8,
      students: 180,
      bio: 'UEFA licensed coach and former professional player. Expert in tactical training and player development.',
    },
    {
      id: 3,
      name: 'Maria Khan',
      role: 'Head Swimming Coach',
      image: '/coach-maria.jpg',
      certifications: ['Olympic Swimmer', 'ASCA Certified'],
      experience: '10+ years',
      specialty: 'Competitive Swimming',
      rating: 5.0,
      students: 150,
      bio: 'Olympic swimmer with specialized training in competitive swimming programs. Produced multiple national champions.',
    },
    {
      id: 4,
      name: 'Muhammad Hanif Kashif',
      role: 'Level 2 PCB Cricket Coach',
      image: '/coach-hanif.jpg',
      certifications: ['PCB Level 2', 'Youth Development'],
      experience: '8+ years',
      specialty: 'Youth Cricket',
      rating: 4.7,
      students: 120,
      bio: 'Dedicated cricket coach specializing in youth development. Committed to nurturing the next generation of cricket stars.',
      contact: '+923006993801',
    },
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % coaches.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + coaches.length) % coaches.length)
  }

  return (
    <section
      id="coaches"
      ref={sectionRef}
      className="py-24 bg-white dark:bg-[#081e0c] transition-colors duration-300 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block text-[#3bb42e] font-semibold uppercase tracking-wider text-sm mb-4">
            Expert Team
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#081e0c] dark:text-white mb-4">
            Meet Our <span className="text-[#3bb42e]">Coaches</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            Learn from the best in the business. Our certified coaches bring years of experience and passion to every session.
          </p>
        </div>

        {/* Coaches Carousel */}
        <div
          className={`relative transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white dark:bg-[#1a2a1e] shadow-lg flex items-center justify-center text-[#081e0c] dark:text-white hover:bg-[#3bb42e] hover:text-white transition-all duration-300 -ml-6"
            aria-label="Previous coach"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white dark:bg-[#1a2a1e] shadow-lg flex items-center justify-center text-[#081e0c] dark:text-white hover:bg-[#3bb42e] hover:text-white transition-all duration-300 -mr-6"
            aria-label="Next coach"
          >
            <ChevronRight size={24} />
          </button>

          {/* Carousel Container */}
          <div className="overflow-hidden px-8">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {coaches.map((coach) => (
                <div
                  key={coach.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="bg-gray-50 dark:bg-[#1a2a1e] rounded-3xl overflow-hidden shadow-xl">
                    <div className="grid md:grid-cols-2 gap-0">
                      {/* Image */}
                      <div className="relative h-80 md:h-auto">
                        <img
                          src={coach.image}
                          alt={coach.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#081e0c]/20" />
                        
                        {/* Rating Badge */}
                        <div className="absolute top-4 left-4 bg-white dark:bg-[#1a2a1e] rounded-xl px-3 py-2 flex items-center gap-1 shadow-lg">
                          <Star size={16} className="text-[#d8fe0f] fill-[#d8fe0f]" />
                          <span className="font-bold text-[#081e0c] dark:text-white">{coach.rating}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-8 md:p-10 flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-2">
                          <Award size={18} className="text-[#3bb42e]" />
                          <span className="text-[#3bb42e] font-semibold text-sm">{coach.role}</span>
                        </div>

                        <h3 className="text-3xl font-bold text-[#081e0c] dark:text-white mb-4">
                          {coach.name}
                        </h3>

                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                          {coach.bio}
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-3 bg-white dark:bg-[#2a3a2e] rounded-xl">
                            <p className="text-xl font-bold text-[#3bb42e]">{coach.experience}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Experience</p>
                          </div>
                          <div className="text-center p-3 bg-white dark:bg-[#2a3a2e] rounded-xl">
                            <p className="text-xl font-bold text-[#3bb42e]">{coach.students}+</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Students</p>
                          </div>
                          <div className="text-center p-3 bg-white dark:bg-[#2a3a2e] rounded-xl">
                            <p className="text-xl font-bold text-[#3bb42e]">{coach.specialty}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Specialty</p>
                          </div>
                        </div>

                        {/* Certifications */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {coach.certifications.map((cert, i) => (
                            <span
                              key={i}
                              className="text-xs px-3 py-1 rounded-full bg-[#3bb42e]/10 text-[#3bb42e] font-medium"
                            >
                              {cert}
                            </span>
                          ))}
                        </div>

                        {/* Contact */}
                        {coach.contact && (
                          <a
                            href={`tel:${coach.contact}`}
                            className="inline-flex items-center gap-2 bg-[#3bb42e] hover:bg-[#d8fe0f] text-white hover:text-[#081e0c] px-6 py-3 rounded-full font-semibold transition-all duration-300 w-fit"
                          >
                            <Phone size={18} />
                            {coach.contact}
                          </a>
                        )}
                        {!coach.contact && (
                          <a
                            href="#contact"
                            onClick={(e) => {
                              e.preventDefault()
                              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                            }}
                            className="inline-flex items-center gap-2 bg-[#081e0c] dark:bg-white text-white dark:text-[#081e0c] hover:bg-[#3bb42e] dark:hover:bg-[#3bb42e] dark:hover:text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 w-fit"
                          >
                            <Mail size={18} />
                            Contact Coach
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {coaches.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-[#3bb42e] w-8'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400'
                }`}
                aria-label={`Go to coach ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Coaches
