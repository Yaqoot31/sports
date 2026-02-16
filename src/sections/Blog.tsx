import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Calendar, User, Clock } from 'lucide-react'

const Blog = () => {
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

  const posts = [
    {
      id: 1,
      title: 'National Cricket Championship Winners 2024',
      excerpt: 'Our academy team clinches the national title for the third consecutive year, producing 5 players who went on to represent Pakistan at the international level.',
      image: '/blog-champions.jpg',
      author: 'ProSports Team',
      date: 'January 15, 2024',
      readTime: '5 min read',
      category: 'Cricket',
      featured: true,
    },
    {
      id: 2,
      title: 'New Swimming Program Launch',
      excerpt: 'Introducing our advanced competitive swimming program designed for aspiring athletes aiming for national and international competitions.',
      image: '/sports-swimming.jpg',
      author: 'Maria Khan',
      date: 'January 10, 2024',
      readTime: '3 min read',
      category: 'Swimming',
      featured: false,
    },
    {
      id: 3,
      title: 'Coach Sarah Ahmed: Building Champions',
      excerpt: 'An exclusive interview with our head cricket coach on training methodologies, mental conditioning, and the secrets to producing champions.',
      image: '/coach-sarah.jpg',
      author: 'Editorial Team',
      date: 'January 5, 2024',
      readTime: '8 min read',
      category: 'Interview',
      featured: false,
    },
  ]

  const featuredPost = posts.find((post) => post.featured)
  const regularPosts = posts.filter((post) => !post.featured)

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="py-24 bg-gray-50 dark:bg-[#0a1a0e] transition-colors duration-300"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end md:justify-between mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div>
            <span className="inline-block text-[#3bb42e] font-semibold uppercase tracking-wider text-sm mb-4">
              Latest News
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#081e0c] dark:text-white mb-4">
              From Our <span className="text-[#3bb42e]">Blog</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-xl text-lg">
              Stay updated with the latest stories, achievements, and insights from our athletic community.
            </p>
          </div>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-2 text-[#3bb42e] font-semibold hover:gap-3 transition-all mt-6 md:mt-0"
          >
            View All Articles
            <ArrowRight size={20} />
          </a>
        </div>

        {/* Blog Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          {featuredPost && (
            <div
              className={`group relative bg-white dark:bg-[#1a2a1e] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081e0c] via-[#081e0c]/50 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 bg-[#3bb42e] text-white text-sm font-medium rounded-full">
                    {featuredPost.category}
                  </span>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-center gap-4 text-white/70 text-sm mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {featuredPost.readTime}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-[#d8fe0f] transition-colors">
                    {featuredPost.title}
                  </h3>
                  <p className="text-white/80 line-clamp-2 mb-4">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#3bb42e] flex items-center justify-center text-white text-xs font-bold">
                      {featuredPost.author.charAt(0)}
                    </div>
                    <span className="text-white/80 text-sm">{featuredPost.author}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Regular Posts */}
          <div className="space-y-6">
            {regularPosts.map((post, index) => (
              <div
                key={post.id}
                className={`group bg-white dark:bg-[#1a2a1e] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: `${(index + 1) * 200}ms` }}
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Image */}
                  <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* Content */}
                  <div className="sm:w-3/5 p-6 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-[#3bb42e]/10 text-[#3bb42e] text-xs font-medium rounded-full">
                        {post.category}
                      </span>
                      <span className="text-gray-400 text-xs flex items-center gap-1">
                        <Calendar size={12} />
                        {post.date}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#081e0c] dark:text-white mb-2 group-hover:text-[#3bb42e] transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User size={14} className="text-gray-400" />
                        <span className="text-gray-500 dark:text-gray-400 text-sm">{post.author}</span>
                      </div>
                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="inline-flex items-center gap-1 text-[#3bb42e] text-sm font-medium hover:gap-2 transition-all"
                      >
                        Read More
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div
          className={`mt-16 bg-gradient-to-r from-[#3bb42e] to-[#2a9a1e] rounded-3xl p-8 md:p-12 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-white/80">
                Get the latest news, training tips, and exclusive offers delivered to your inbox.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="px-8 py-4 bg-white text-[#3bb42e] font-semibold rounded-full hover:bg-[#d8fe0f] hover:text-[#081e0c] transition-all duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Blog
