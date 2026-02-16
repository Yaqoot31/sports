import { useEffect, useRef, useState } from 'react'
import { Award, Users, Trophy, Calendar, CheckCircle } from 'lucide-react'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [counters, setCounters] = useState({ athletes: 0, champions: 0, coaches: 0, programs: 0 })
  const sectionRef = useRef<HTMLElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (!hasAnimated.current) {
            hasAnimated.current = true
            animateCounters()
          }
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const animateCounters = () => {
    const duration = 2000
    const steps = 60
    const interval = duration / steps

    const targets = { athletes: 500, champions: 50, coaches: 25, programs: 15 }
    let step = 0

    const timer = setInterval(() => {
      step++
      const progress = step / steps
      const easeOut = 1 - Math.pow(1 - progress, 3)

      setCounters({
        athletes: Math.floor(targets.athletes * easeOut),
        champions: Math.floor(targets.champions * easeOut),
        coaches: Math.floor(targets.coaches * easeOut),
        programs: Math.floor(targets.programs * easeOut),
      })

      if (step >= steps) {
        clearInterval(timer)
        setCounters(targets)
      }
    }, interval)
  }

  const features = [
    'PCB Certified Cricket Coaching',
    'UEFA Licensed Football Training',
    'Olympic Standard Swimming Pool',
    'Professional Boxing Ring',
    'Indoor Basketball Courts',
    'Modern Fitness Center',
  ]

  const stats = [
    { icon: Users, value: counters.athletes, suffix: '+', label: 'Athletes Trained' },
    { icon: Trophy, value: counters.champions, suffix: '+', label: 'National Champions' },
    { icon: Award, value: counters.coaches, suffix: '+', label: 'Expert Coaches' },
    { icon: Calendar, value: counters.programs, suffix: '', label: 'Sports Programs' },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 bg-white dark:bg-[#081e0c] transition-colors duration-300"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/about-image.jpg"
                  alt="Sports Training Facility"
                  className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081e0c]/50 to-transparent" />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-8 -right-8 bg-white dark:bg-[#1a2a1e] rounded-2xl shadow-xl p-6 max-w-[250px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-[#3bb42e]/20 flex items-center justify-center">
                    <Award size={24} className="text-[#3bb42e]" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#081e0c] dark:text-white">15+</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Years Experience</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Building champions since 2010 with world-class training programs.
                </p>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#d8fe0f]/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 left-1/2 w-32 h-32 bg-[#3bb42e]/20 rounded-full blur-2xl" />
            </div>
          </div>

          {/* Right - Content */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
            }`}
          >
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-0.5 bg-[#3bb42e]" />
              <span className="text-[#3bb42e] font-semibold uppercase tracking-wider text-sm">
                About Us
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-bold text-[#081e0c] dark:text-white mb-6 leading-tight">
              Building Champions <br />
              <span className="text-[#3bb42e]">Since 2010</span>
            </h2>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
              ProSports Pakistan has been at the forefront of athletic excellence, nurturing talent 
              from grassroots to professional levels. Our state-of-the-art facilities and expert 
              coaches have produced national champions across multiple disciplines.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 group"
                >
                  <CheckCircle
                    size={20}
                    className="text-[#3bb42e] group-hover:scale-110 transition-transform"
                  />
                  <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 bg-[#081e0c] dark:bg-white text-white dark:text-[#081e0c] px-8 py-4 rounded-full font-semibold hover:bg-[#3bb42e] dark:hover:bg-[#3bb42e] dark:hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Learn More About Us
            </a>
          </div>
        </div>

        {/* Stats Bar */}
        <div
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-[#1a2a1e] rounded-2xl p-6 text-center group hover:bg-[#3bb42e] dark:hover:bg-[#3bb42e] transition-all duration-500 cursor-pointer"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[#3bb42e]/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                <stat.icon size={28} className="text-[#3bb42e] group-hover:text-white transition-colors" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-[#081e0c] dark:text-white group-hover:text-white transition-colors">
                {stat.value}{stat.suffix}
              </p>
              <p className="text-gray-500 dark:text-gray-400 group-hover:text-white/80 transition-colors text-sm mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
