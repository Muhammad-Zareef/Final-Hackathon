export default function CoreFlowSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col lg:flex-row items-start justify-between mb-12">
        <div>
          <p className="text-[#1B6B62] text-xs font-bold tracking-widest mb-4 uppercase">
            CORE FLOW
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            From struggling alone to solving together
          </h2>
        </div>
        <p className="text-gray-700 font-medium mt-6 lg:mt-0">Try onboarding AI</p>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-8 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Ask for help clearly</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Create structured requests with category, urgency, AI suggestions, and tags that attract the right people.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-8 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Discover the right people</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Use the explorer feed, helper lists, notifications, and messaging to move quickly once a match happens.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-8 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Track real contribution</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Trust scores, badges, solved requests, and rankings help the community recognize meaningful support.
          </p>
        </div>
      </div>
    </section>
  );
}
