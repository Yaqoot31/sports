import { useEffect, useRef, useState } from 'react'
import { 
  Users, 
  Building2, 
  Target, 
  Trophy, 
  Heart, 
  Clock,
  CheckCircle2
} from 'lucide-react'

const WhyChooseUs = () => {
  const [isVisible, setIsVisible] = useState(false)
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

  const features = [
    {
      icon: Users,
      title: 'Expert Coaches',
      description: 'Learn from certified professionals with years of experience at national and international levels.',
      color: '#3bb42e',
    },
    {
      icon: Building2,
      title: 'Modern Facilities',
      description: 'Train in state-of-the-art facilities equipped with the latest sports technology and equipment.',
      color: '#d8fe0f',
    },
    {
      icon: Target,
      title: 'Personalized Training',
      description: 'Programs tailored to your individual goals, skill level, and athletic aspirations.',
      color: '#00b4d8',
    },
    {
      icon: Trophy,
      title: 'Proven Results',
      description: 'Track record of producing national champions and professional athletes across disciplines.',
      color: '#ff6b35',
    },
    {
      icon: Heart,
      title: 'Supportive Community',
      description: 'Join a family of athletes who support and motivate each other to achieve greatness.',
      color: '#f15bb5',
    },
    {
      icon: Clock,
      title: 'Flexible Schedule',
      description: 'Training times that work for you, with morning, evening, and weekend sessions available.',
      color: '#9b5de5',
    },
  ]

  const highlights = [
    'PCB & UEFA Certified Coaches',
    'Olympic Standard Equipment',
    'Personalized Training Plans',
    'Regular Progress Assessments',
    'Nutrition & Fitness Guidance',
    'Competition Opportunities',
  ]

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="py-24 bg-[#081e0c] relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#3bb42e]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#d8fe0f]/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block text-[#d8fe0f] font-semibold uppercase tracking-wider text-sm mb-4">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Sets Us <span className="text-[#3bb42e]">Apart</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We combine world-class facilities, expert coaching, and a supportive community to help you reach your full potential.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#3bb42e]/50 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <feature.icon size={28} style={{ color: feature.color }} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Right - Highlights */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="bg-gradient-to-br from-[#3bb42e]/20 to-[#d8fe0f]/10 rounded-3xl p-8 md:p-10 border border-[#3bb42e]/30">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                The ProSports <span className="text-[#d8fe0f]">Advantage</span>
              </h3>
              
              <p className="text-gray-300 mb-8 leading-relaxed">
                When you choose ProSports Pakistan, you're not just joining a sports academy – 
                you're becoming part of a legacy of excellence that has produced champions for over a decade.
              </p>

              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#3bb42e]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#3bb42e] transition-colors">
                      <CheckCircle2 size={14} className="text-[#3bb42e] group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-gray-200 group-hover:text-white transition-colors">{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3bb42e] to-[#d8fe0f] border-2 border-[#081e0c] flex items-center justify-center text-white text-xs font-bold"
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-white font-semibold">500+ Happy Athletes</p>
                    <p className="text-gray-400 text-sm">Join our growing family</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
