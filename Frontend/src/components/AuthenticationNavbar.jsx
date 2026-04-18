export default function AuthenticationNabar() {
  return (
    <header className="bg-[#F5F3F0] border-b border-[#E8E6E3] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#1B6B62] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">H</span>
          </div>
          <span className="font-semibold text-gray-900">HelpHub AI</span>
        </div>

        {/* Navigation */}
        {/* <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
            Home
          </a>
          <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
            Explore
          </a>
          <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
            Leaderboard
          </a>
          <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
            AI Center
          </a>
        </nav> */}

        {/* Right side */}
        <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                Home
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                Explore
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                Leaderboard
            </a>
            </nav>
        </div>
      </div>
    </header>
  );
}
