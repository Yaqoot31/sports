import { useEffect, useRef, useState } from 'react'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'

const Testimonials = () => {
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

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const testimonials = [
    {
      id: 1,
      name: 'Ahmed Khan',
      role: 'Cricket Trainee',
      image: '/coach-ali.jpg',
      rating: 5,
      text: 'ProSports transformed my game completely. The coaches here don\'t just teach technique, they build character. Under Coach Sarah\'s guidance, I went from a beginner to representing my district in just 2 years.',
      sport: 'Cricket',
    },
    {
      id: 2,
      name: 'Zara Malik',
      role: 'Swimming Program',
      image: '/coach-maria.jpg',
      rating: 5,
      text: 'From a beginner to competing at national level in just 2 years. The personalized attention made all the difference. Coach Maria believed in me when I didn\'t believe in myself.',
      sport: 'Swimming',
    },
    {
      id: 3,
      name: 'Omar Farooq',
      role: 'Football Academy',
      image: '/coach-ali.jpg',
      rating: 5,
      text: 'The facilities are world-class, but it\'s the community that keeps me coming back every day. The friendships I\'ve made here will last a lifetime. Best decision I ever made!',
      sport: 'Football',
    },
    {
      id: 4,
      name: 'Ayesha Rahman',
      role: 'Tennis Training',
      image: '/coach-sarah.jpg',
      rating: 5,
      text: 'As a female athlete, I found incredible support here. My coach believed in me before I believed in myself. ProSports is more than an academy – it\'s a family that supports your dreams.',
      sport: 'Tennis',
    },
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section
      id="testimonials"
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
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#081e0c] dark:text-white mb-4">
            What Athletes <span className="text-[#3bb42e]">Say</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            Real stories from our community of athletes who have transformed their lives through sports.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div
          className={`relative max-w-4xl mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Quote Icon */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-[#3bb42e] rounded-full flex items-center justify-center shadow-xl z-10">
            <Quote size={32} className="text-white" />
          </div>

          {/* Main Card */}
          <div className="bg-white dark:bg-[#1a2a1e] rounded-3xl shadow-xl pt-16 pb-10 px-8 md:px-16 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#3bb42e]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#d8fe0f]/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            {/* Content */}
            <div className="relative z-10">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`transition-all duration-500 ${
                    index === currentIndex
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-10 absolute inset-0 pointer-events-none'
                  }`}
                >
                  {/* Rating */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-[#d8fe0f] fill-[#d8fe0f]" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 text-center leading-relaxed mb-8 italic">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-4 border-[#3bb42e]/20">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-lg font-bold text-[#081e0c] dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-[#3bb42e] text-sm font-medium">{testimonial.role}</p>
                    <span className="mt-2 px-3 py-1 bg-gray-100 dark:bg-[#2a3a2e] rounded-full text-xs text-gray-500 dark:text-gray-400">
                      {testimonial.sport}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#2a3a2e] flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-[#3bb42e] hover:text-white transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-[#3bb42e] w-8'
                        : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#2a3a2e] flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-[#3bb42e] hover:text-white transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {[
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '500+', label: 'Active Members' },
            { value: '50+', label: 'National Champions' },
            { value: '15+', label: 'Years of Excellence' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-[#3bb42e]">{stat.value}</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
