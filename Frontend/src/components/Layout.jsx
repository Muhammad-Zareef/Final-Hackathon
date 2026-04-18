import React from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';
  const isLandingPage = location.pathname === '/';
  const isExplorePage = location.pathname === '/explore';
  const isLeaderboardPage = location.pathname === '/leaderboard';
  const isAICenterPage = location.pathname === '/ai-center';
  const isMessagesPage = location.pathname === '/messages';
  const isProfilePage = location.pathname === '/profile';
  const isCreatePage = location.pathname === '/create-request';
  const isNotificationsPage = location.pathname === '/notifications';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-panel px-6 py-3">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-brand-accent rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform">
            H
          </div>
          <span className="font-bold text-lg tracking-tight">HelpHub AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {isLandingPage || isAuthPage ? (
            <>
              <NavLink to="/" className={({ isActive }) => cn("px-4 py-2 rounded-full text-sm font-medium transition-colors", isActive ? "bg-brand-accent/10 text-brand-green-text" : "hover:bg-brand-accent/5")}>Home</NavLink>
              <NavLink to="/explore" className={({ isActive }) => cn("px-4 py-2 rounded-full text-sm font-medium transition-colors", isActive ? "bg-brand-accent/10 text-brand-green-text" : "hover:bg-brand-accent/5")}>Explore</NavLink>
              <NavLink to="/leaderboard" className={({ isActive }) => cn("px-4 py-2 rounded-full text-sm font-medium transition-colors", isActive ? "bg-brand-accent/10 text-brand-green-text" : "hover:bg-brand-accent/5")}>Leaderboard</NavLink>
              <NavLink to="/ai-center" className={({ isActive }) => cn("px-4 py-2 rounded-full text-sm font-medium transition-colors", isActive ? "bg-brand-accent/10 text-brand-green-text" : "hover:bg-brand-accent/5")}>AI Center</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/" className={({ isActive }) => cn("px-4 py-2 rounded-full text-sm font-medium transition-colors", isActive ? "bg-brand-accent/10 text-brand-green-text" : "hover:bg-brand-accent/5")}>Dashboard</NavLink>
              <NavLink to="/explore" className={({ isActive }) => cn("px-4 py-2 rounded-full text-sm font-medium transition-colors", isActive ? "bg-brand-accent/10 text-brand-green-text" : "hover:bg-brand-accent/5")}>Explore</NavLink>
              <NavLink to="/create-request" className={({ isActive }) => cn("px-4 py-2 rounded-full text-sm font-medium transition-colors", isActive ? "bg-brand-accent/10 text-brand-green-text" : "hover:bg-brand-accent/5")}>Create Request</NavLink>
              <NavLink to="/messages" className={({ isActive }) => cn("px-4 py-2 rounded-full text-sm font-medium transition-colors", isActive ? "bg-brand-accent/10 text-brand-green-text" : "hover:bg-brand-accent/5")}>Messages</NavLink>
              <NavLink to="/profile" className={({ isActive }) => cn("px-4 py-2 rounded-full text-sm font-medium transition-colors", isActive ? "bg-brand-accent/10 text-brand-green-text" : "hover:bg-brand-accent/5")}>Profile</NavLink>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden lg:block text-xs font-medium text-brand-dark/50">Live community signals</span>
          <Link to="/auth" className="bg-brand-accent text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg shadow-brand-accent/20 hover:bg-brand-accent/90 transition-all hover:scale-[1.02] active:scale-[0.98]">
            Join the platform
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default function Layout() {
  return (
    <div className="min-h-screen gradient-bg pt-28 pb-12 px-6">
      <Navbar />
      <main className="max-w-7xl mx-auto">
        <Outlet />
      </main>
      <footer className="max-w-7xl mx-auto mt-20 pt-8 border-t border-brand-dark/5 text-center">
        <p className="text-sm text-brand-dark/40">HelpHub AI is built as a premium-feel, multi-page community support product using HTML, CSS, JavaScript, and LocalStorage.</p>
      </footer>
    </div>
  );
}
