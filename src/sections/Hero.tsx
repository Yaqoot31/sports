import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Play, Trophy, Users, Target } from 'lucide-react'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const stats = [
    { icon: Trophy, value: '500+', label: 'Athletes Trained' },
    { icon: Users, value: '50+', label: 'National Champions' },
    { icon: Target, value: '15+', label: 'Sports Programs' },
  ]

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt="Sports Background"
          className="w-full h-full object-cover scale-110 animate-ken-burns"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#081e0c]/90 via-[#081e0c]/70 to-[#081e0c]/50" />
        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-[#3bb42e]/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <span className="w-2 h-2 bg-[#d8fe0f] rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                Pakistan's Premier Sports Academy
              </span>
            </div>

            {/* Headline */}
            <h1
              className={`text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              TRAIN WITH THE{' '}
              <span className="text-[#d8fe0f]">BEST</span>
            </h1>

            {/* Subheadline */}
            <p
              className={`text-lg md:text-xl text-white/80 max-w-xl mx-auto lg:mx-0 mb-10 transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Transform your athletic potential with Pakistan's premier sports training facility. 
              World-class coaching, state-of-the-art facilities, and a legacy of champions.
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-16 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group inline-flex items-center justify-center gap-2 bg-[#3bb42e] hover:bg-[#d8fe0f] text-white hover:text-[#081e0c] px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-[#3bb42e]/30"
              >
                Start Training
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#sports"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#sports')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
              >
                <Play size={20} className="text-[#d8fe0f]" />
                Explore Programs
              </a>
            </div>

            {/* Stats */}
            <div
              className={`flex flex-wrap justify-center lg:justify-start gap-8 transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#3bb42e]/20 flex items-center justify-center">
                    <stat.icon size={24} className="text-[#d8fe0f]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-white/60">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Featured Card */}
          <div
            className={`hidden lg:block transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
            }`}
          >
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#3bb42e]/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#d8fe0f]/20 rounded-full blur-3xl" />
              
              {/* Main Card */}
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 transform hover:scale-[1.02] transition-transform duration-500">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3bb42e] to-[#d8fe0f] flex items-center justify-center">
                    <Trophy size={32} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[#d8fe0f] text-sm font-medium">Featured Achievement</p>
                    <p className="text-white text-xl font-bold">National Champions 2024</p>
                  </div>
                </div>
                
                <p className="text-white/70 mb-6">
                  Our cricket academy team clinched the National Championship title for the third consecutive year, 
                  producing 5 players who went on to represent Pakistan at the international level.
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3bb42e] to-[#d8fe0f] border-2 border-[#081e0c] flex items-center justify-center text-white text-xs font-bold"
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                  <span className="text-[#d8fe0f] text-sm font-medium">+12 more champions</span>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#d8fe0f] text-[#081e0c] px-6 py-3 rounded-2xl font-bold shadow-xl animate-bounce">
                Join Now - 20% Off!
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/60 text-sm">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-[#d8fe0f] rounded-full animate-bounce" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ken-burns {
          0% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        .animate-ken-burns {
          animation: ken-burns 20s ease-out forwards;
        }
      `}</style>
    </section>
  )
}

export default Hero
