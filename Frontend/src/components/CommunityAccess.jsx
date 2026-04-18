export default function CommunityAccess() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Right content - Dark panel */}
        <div className="bg-[#2D4A48] rounded-3xl p-8 text-white">
          <p className="text-xs font-bold tracking-widest mb-6 uppercase text-[#A8D5D0]">
            Community Access
          </p>
          
          <div className="flex items-start justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Enter the support network.
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-gray-200 mb-8">
            A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, contribution signals, notifications, and leaderboard moments built directly in HTML, CSS, JavaScript, and LocalStorage.
          </p>
          <ul>
            <li>A polished multi-page experience inspired by product platforms.</li>
            <li>A polished multi-page experience inspired by product platforms.</li>
            <li>A polished multi-page experience inspired by product platforms.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
