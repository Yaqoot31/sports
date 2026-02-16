import { useEffect, useRef, useState } from 'react'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle,
  User,
  MessageSquare,
  Calendar
} from 'lucide-react'

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sport: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', email: '', phone: '', sport: '', message: '' })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['ProSports Pakistan Complex', 'Main Gulberg, Lahore', 'Pakistan'],
      color: '#3bb42e',
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+92 312 6406045', '+92 300 6993801'],
      color: '#d8fe0f',
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@prosportspakistan.com', 'coaching@prosportspakistan.com'],
      color: '#00b4d8',
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Mon - Sat: 6:00 AM - 10:00 PM', 'Sunday: 8:00 AM - 6:00 PM'],
      color: '#ff6b35',
    },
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
    'Other',
  ]

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 bg-white dark:bg-[#081e0c] transition-colors duration-300"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block text-[#3bb42e] font-semibold uppercase tracking-wider text-sm mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#081e0c] dark:text-white mb-4">
            Start Your <span className="text-[#3bb42e]">Journey</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            Ready to transform your athletic potential? Contact us today for a free consultation and trial session.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className={`bg-gray-50 dark:bg-[#1a2a1e] rounded-2xl p-6 flex items-start gap-4 hover:shadow-lg transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${info.color}20` }}
                >
                  <info.icon size={24} style={{ color: info.color }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#081e0c] dark:text-white mb-2">
                    {info.title}
                  </h3>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-gray-600 dark:text-gray-300 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div
            className={`lg:col-span-2 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="bg-gray-50 dark:bg-[#1a2a1e] rounded-3xl p-8 md:p-10">
              <h3 className="text-2xl font-bold text-[#081e0c] dark:text-white mb-6">
                Send Us a Message
              </h3>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-20 h-20 rounded-full bg-[#3bb42e]/20 flex items-center justify-center mb-4">
                    <CheckCircle size={40} className="text-[#3bb42e]" />
                  </div>
                  <h4 className="text-2xl font-bold text-[#081e0c] dark:text-white mb-2">
                    Message Sent!
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-center">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Name
                      </label>
                      <div className="relative">
                        <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Your name"
                          className="w-full pl-12 pr-4 py-4 bg-white dark:bg-[#2a3a2e] border border-gray-200 dark:border-gray-700 rounded-xl text-[#081e0c] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#3bb42e] focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="your@email.com"
                          className="w-full pl-12 pr-4 py-4 bg-white dark:bg-[#2a3a2e] border border-gray-200 dark:border-gray-700 rounded-xl text-[#081e0c] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#3bb42e] focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="+92 300 1234567"
                          className="w-full pl-12 pr-4 py-4 bg-white dark:bg-[#2a3a2e] border border-gray-200 dark:border-gray-700 rounded-xl text-[#081e0c] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#3bb42e] focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    {/* Sport */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Interested Sport
                      </label>
                      <div className="relative">
                        <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <select
                          name="sport"
                          value={formData.sport}
                          onChange={handleChange}
                          required
                          className="w-full pl-12 pr-4 py-4 bg-white dark:bg-[#2a3a2e] border border-gray-200 dark:border-gray-700 rounded-xl text-[#081e0c] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3bb42e] focus:border-transparent transition-all appearance-none"
                        >
                          <option value="">Select a sport</option>
                          {sports.map((sport) => (
                            <option key={sport} value={sport}>
                              {sport}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Message
                    </label>
                    <div className="relative">
                      <MessageSquare size={18} className="absolute left-4 top-4 text-gray-400" />
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        placeholder="Tell us about your goals and experience..."
                        className="w-full pl-12 pr-4 py-4 bg-white dark:bg-[#2a3a2e] border border-gray-200 dark:border-gray-700 rounded-xl text-[#081e0c] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#3bb42e] focus:border-transparent transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#3bb42e] hover:bg-[#d8fe0f] text-white hover:text-[#081e0c] py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-[1.02]"
                  >
                    <Send size={20} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div
          className={`mt-12 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="bg-gray-200 dark:bg-[#1a2a1e] rounded-3xl h-80 flex items-center justify-center overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3bb42e]/20 to-[#d8fe0f]/20" />
            <div className="text-center relative z-10">
              <MapPin size={48} className="text-[#3bb42e] mx-auto mb-4" />
              <h4 className="text-xl font-bold text-[#081e0c] dark:text-white mb-2">
                ProSports Pakistan Complex
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                Main Gulberg, Lahore, Pakistan
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-[#3bb42e] font-medium hover:underline"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
