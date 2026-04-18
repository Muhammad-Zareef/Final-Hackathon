export default function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left content */}
        <div>
          <p className="text-[#1B6B62] text-xs font-bold tracking-widest mb-6 uppercase">
            SMIT GRAND CODING NIGHT 2024
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Find help faster. Become help that matters.
          </h1>
          <p className="text-gray-600 text-base leading-relaxed mb-8">
            HelpHub AI is a community-powered support network for students, mentors, creators, and builders. Ask for help, offer help, track impact, and let AI surface smarter matches across the platform.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mb-12">
            <button className="bg-[#1B6B62] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#155952] transition">
              Open product demo
            </button>
            <button className="text-gray-900 px-6 py-3 font-semibold border-b-2 border-gray-900 hover:text-gray-700 transition">
              Post a request
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            {/* Stat 1 */}
            <div className="bg-white rounded-2xl p-6">
              <p className="text-[#1B6B62] text-xs font-bold tracking-widest mb-3 uppercase">
                Members
              </p>
              <p className="text-4xl font-bold text-gray-900 mb-3">384+</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Students, mentors, and helpers in the loop.
              </p>
            </div>

            {/* Stat 2 */}
            <div className="bg-white rounded-2xl p-6">
              <p className="text-[#1B6B62] text-xs font-bold tracking-widest mb-3 uppercase">
                Requests
              </p>
              <p className="text-4xl font-bold text-gray-900 mb-3">72+</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Support posts across learning journeys.
              </p>
            </div>

            {/* Stat 3 */}
            <div className="bg-white rounded-2xl p-6">
              <p className="text-[#1B6B62] text-xs font-bold tracking-widest mb-3 uppercase">
                Solved
              </p>
              <p className="text-4xl font-bold text-gray-900 mb-3">69+</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Problems resolved through fast community action.
              </p>
            </div>
          </div>
        </div>

        {/* Right content - Dark panel */}
        <div className="bg-[#2D4A48] rounded-3xl p-8 text-white">
          <p className="text-xs font-bold tracking-widest mb-6 uppercase text-[#A8D5D0]">
            LIVE PRODUCT FEEL
          </p>
          
          <div className="flex items-start justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              More than a form. More like an ecosystem.
            </h2>
            <div className="w-20 h-20 bg-yellow-300 rounded-full shrink-0 ml-4"></div>
          </div>

          <p className="text-sm leading-relaxed text-gray-200 mb-8">
            A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, contribution signals, notifications, and leaderboard moments built directly in HTML, CSS, JavaScript, and LocalStorage.
          </p>

          {/* Feature cards */}
          <div className="space-y-4">
            {/* Card 1 */}
            <div className="bg-white text-gray-900 rounded-2xl p-5">
              <h3 className="font-bold text-base mb-2">AI request intelligence</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Auto-categorization, urgency detection, tags, rewrite suggestions, and trend snapshots.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white text-gray-900 rounded-2xl p-5">
              <h3 className="font-bold text-base mb-2">Community trust graph</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Badges, helper rankings, trust score boosts, and visible contribution history.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white text-gray-900 rounded-2xl p-5">
              <h3 className="font-bold text-base mb-2">100%</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Top trust score currently active across the sample mentor network.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
