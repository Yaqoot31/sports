import { useEffect, useRef, useState } from 'react'
import { 
  Trophy, 
  Calendar, 
  Clock, 
  Activity,
  TrendingUp,
  Circle,
  ChevronRight
} from 'lucide-react'

const LiveScores = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<'cricket' | 'football'>('cricket')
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

  const cricketMatches = [
    {
      id: 1,
      tournament: 'Pakistan Super League',
      team1: { name: 'Karachi Kings', score: '185/4', overs: '20.0' },
      team2: { name: 'Lahore Qalandars', score: '156/8', overs: '18.2' },
      status: 'live',
      result: 'Karachi Kings won by 29 runs',
    },
    {
      id: 2,
      tournament: 'National T20 Cup',
      team1: { name: 'Central Punjab', score: '142/6', overs: '18.5' },
      team2: { name: 'Khyber Pakhtunkhwa', score: '143/3', overs: '17.2' },
      status: 'live',
      result: 'KPK needs 1 run from 16 balls',
    },
    {
      id: 3,
      tournament: 'Test Series: PAK vs AUS',
      team1: { name: 'Pakistan', score: '450 & 120/3', overs: '' },
      team2: { name: 'Australia', score: '380', overs: '' },
      status: 'upcoming',
      result: 'Day 4 - Pakistan lead by 190 runs',
    },
  ]

  const footballMatches = [
    {
      id: 1,
      tournament: 'Pakistan Premier League',
      team1: { name: 'KRL FC', score: '2' },
      team2: { name: 'WAPDA FC', score: '1' },
      status: 'live',
      time: "78'",
      result: 'KRL FC leading',
    },
    {
      id: 2,
      tournament: 'National Challenge Cup',
      team1: { name: 'Army FC', score: '0' },
      team2: { name: 'Navy FC', score: '0' },
      status: 'live',
      time: "45'",
      result: 'Half Time',
    },
    {
      id: 3,
      tournament: 'AFC Asian Cup Qualifiers',
      team1: { name: 'Pakistan', score: '-' },
      team2: { name: 'Syria', score: '-' },
      status: 'upcoming',
      time: 'Tomorrow, 8:00 PM',
      result: 'Group Stage Match',
    },
  ]

  const news = [
    {
      id: 1,
      title: 'Pakistan Cricket Team Announces Squad for Australia Series',
      category: 'Cricket',
      time: '2 hours ago',
    },
    {
      id: 2,
      title: 'Shahzaib Rind Defends KC Lightweight World Championship',
      category: 'Boxing',
      time: '4 hours ago',
    },
    {
      id: 3,
      title: 'Arshad Nadeem Wins Gold at Islamic Solidarity Games',
      category: 'Athletics',
      time: '6 hours ago',
    },
    {
      id: 4,
      title: 'Pakistan Football Federation Announces New League Format',
      category: 'Football',
      time: '8 hours ago',
    },
  ]

  return (
    <section
      id="live-scores"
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
      <div className="absolute top-20 right-10 w-64 h-64 bg-[#3bb42e]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-[#d8fe0f]/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block text-[#d8fe0f] font-semibold uppercase tracking-wider text-sm mb-4">
            Live Updates
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Scores & <span className="text-[#3bb42e]">News</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Stay updated with live scores, match schedules, and the latest sports news from Pakistan and around the world.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Live Scores */}
          <div
            className={`lg:col-span-2 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-white/10">
                <button
                  onClick={() => setActiveTab('cricket')}
                  className={`flex-1 py-4 px-6 font-semibold text-sm uppercase tracking-wider transition-all ${
                    activeTab === 'cricket'
                      ? 'bg-[#3bb42e] text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Trophy size={18} />
                    Cricket
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('football')}
                  className={`flex-1 py-4 px-6 font-semibold text-sm uppercase tracking-wider transition-all ${
                    activeTab === 'football'
                      ? 'bg-[#3bb42e] text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Circle size={18} />
                    Football
                  </div>
                </button>
              </div>

              {/* Matches */}
              <div className="p-6">
                {(activeTab === 'cricket' ? cricketMatches : footballMatches).map((match) => (
                  <div
                    key={match.id}
                    className="bg-white/5 rounded-2xl p-5 mb-4 last:mb-0 hover:bg-white/10 transition-colors"
                  >
                    {/* Tournament */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[#d8fe0f] text-xs font-medium uppercase tracking-wider">
                        {match.tournament}
                      </span>
                      {match.status === 'live' && (
                        <span className="flex items-center gap-1 text-red-400 text-xs font-medium">
                          <Activity size={12} className="animate-pulse" />
                          LIVE
                        </span>
                      )}
                      {match.status === 'upcoming' && (
                        <span className="flex items-center gap-1 text-gray-400 text-xs">
                          <Clock size={12} />
                          Upcoming
                        </span>
                      )}
                    </div>

                    {/* Teams */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex-1">
                        <p className="text-white font-semibold text-lg">{match.team1.name}</p>
                        <p className="text-[#3bb42e] font-bold text-2xl">{match.team1.score}</p>
                        {'overs' in match.team1 && match.team1.overs && (
                          <p className="text-gray-400 text-xs">{match.team1.overs} overs</p>
                        )}
                      </div>

                      <div className="px-6">
                        <span className="text-gray-500 font-bold">VS</span>
                        {'time' in match && match.time && (
                          <p className="text-[#d8fe0f] text-xs text-center mt-1">{match.time}</p>
                        )}
                      </div>

                      <div className="flex-1 text-right">
                        <p className="text-white font-semibold text-lg">{match.team2.name}</p>
                        <p className="text-[#3bb42e] font-bold text-2xl">{match.team2.score}</p>
                        {'overs' in match.team2 && match.team2.overs && (
                          <p className="text-gray-400 text-xs">{match.team2.overs} overs</p>
                        )}
                      </div>
                    </div>

                    {/* Result */}
                    <p className="text-gray-400 text-sm text-center">{match.result}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* News Sidebar */}
          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp size={20} className="text-[#3bb42e]" />
                <h3 className="text-white font-bold text-xl">Latest News</h3>
              </div>

              <div className="space-y-4">
                {news.map((item) => (
                  <a
                    key={item.id}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="block group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#3bb42e] mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
                      <div>
                        <span className="text-[#d8fe0f] text-xs font-medium uppercase">
                          {item.category}
                        </span>
                        <h4 className="text-white text-sm font-medium group-hover:text-[#3bb42e] transition-colors line-clamp-2">
                          {item.title}
                        </h4>
                        <p className="text-gray-500 text-xs mt-1 flex items-center gap-1">
                          <Clock size={10} />
                          {item.time}
                        </p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="flex items-center justify-center gap-2 mt-6 pt-6 border-t border-white/10 text-[#3bb42e] font-medium text-sm hover:text-[#d8fe0f] transition-colors"
              >
                View All News
                <ChevronRight size={16} />
              </a>
            </div>

            {/* Upcoming Events */}
            <div className="bg-gradient-to-br from-[#3bb42e]/20 to-[#d8fe0f]/10 rounded-3xl p-6 mt-6 border border-[#3bb42e]/30">
              <div className="flex items-center gap-2 mb-4">
                <Calendar size={20} className="text-[#d8fe0f]" />
                <h3 className="text-white font-bold text-lg">Upcoming Events</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex flex-col items-center justify-center">
                    <span className="text-[#d8fe0f] text-xs font-bold">FEB</span>
                    <span className="text-white text-lg font-bold">20</span>
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">National Swimming Championships</p>
                    <p className="text-gray-400 text-xs">Islamabad Sports Complex</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex flex-col items-center justify-center">
                    <span className="text-[#d8fe0f] text-xs font-bold">FEB</span>
                    <span className="text-white text-lg font-bold">25</span>
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Pakistan Open Tennis</p>
                    <p className="text-gray-400 text-xs">Defence Club, Lahore</p>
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

export default LiveScores
