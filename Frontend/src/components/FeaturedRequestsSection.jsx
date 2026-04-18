export default function FeaturedRequestsSection() {
  const requests = [
    {
      id: 1,
      category: 'Web Development',
      title: 'Need help',
      description: 'help.needed',
      user: 'Ayesha Khan',
      location: 'Karachi',
      helpers: 1,
      status: 'Open details',
      tags: ['High', 'Solved'],
    },
    {
      id: 2,
      category: 'Web Development',
      title: 'Need help making my portfolio responsive before demo day',
      description: 'My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.',
      user: 'Sara Noor',
      location: 'Karachi',
      helpers: 1,
      status: 'Open details',
      tags: ['High', 'Solved'],
      skillTags: ['HTML/CSS', 'Responsive', 'Portfolio'],
    },
    {
      id: 3,
      category: 'Design',
      title: 'Looking for Figma feedback on a volunteer event poster',
      description: 'I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.',
      user: 'Ayesha Khan',
      location: 'Lahore',
      helpers: 1,
      status: 'Open details',
      tags: ['Medium', 'Open'],
      skillTags: ['Figma', 'Poster', 'Design Review'],
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col lg:flex-row items-start justify-between mb-12">
        <div>
          <p className="text-[#1B6B62] text-xs font-bold tracking-widest mb-4 uppercase">
            FEATURED REQUESTS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Community problems currently in motion
          </h2>
        </div>
        <p className="text-gray-700 font-medium mt-6 lg:mt-0">View full feed</p>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {requests.map((request) => (
          <div key={request.id} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition">
            {/* Tags */}
            <div className="flex gap-2 mb-4 flex-wrap">
              <span className="text-xs font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                {request.category}
              </span>
              {request.tags && request.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    tag === 'High' || tag === 'Medium'
                      ? 'text-red-600 bg-red-50'
                      : tag === 'Solved'
                        ? 'text-green-600 bg-green-50'
                        : 'text-gray-600 bg-gray-100'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900 mb-3">{request.title}</h3>

            {/* Description */}
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              {request.description}
            </p>

            {/* Skill tags if present */}
            {request.skillTags && (
              <div className="flex gap-2 mb-6 flex-wrap">
                {request.skillTags.map((skillTag, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium text-[#1B6B62] bg-[#E8F3F1] px-3 py-1 rounded-full"
                  >
                    {skillTag}
                  </span>
                ))}
              </div>
            )}

            {/* User info */}
            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
              <div>
                <p className="font-semibold text-gray-900 text-sm">{request.user}</p>
                <p className="text-xs text-gray-600">
                  {request.location} • {request.helpers} helper interested
                </p>
              </div>
              <button className="text-gray-900 font-semibold text-sm hover:text-gray-700">
                {request.status}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
