import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Users, MessageSquare, CheckCircle2 } from 'lucide-react';
import { mockRequests } from '../data/mockData';

const StatCard = ({ title, value, description, icon: Icon }) => (
  <div className="bg-brand-card-alt p-6 rounded-[2rem] border border-brand-dark/5 flex flex-col gap-4">
    <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">{title}</div>
    <div className="text-4xl font-bold tracking-tight">{value}</div>
    <div className="text-sm text-brand-dark/50 leading-relaxed font-medium">{description}</div>
  </div>
);

const RequestCard = ({ request }) => (
  <Link to={`/request/${request.id}`} className="block group">
    <div className="bg-white p-6 rounded-3xl border border-brand-dark/5 card-shadow transition-all group-hover:-translate-y-1">
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="bg-brand-accent/10 text-brand-green-text text-[10px] font-bold px-3 py-1 rounded-full">{request.category}</span>
        <span className="bg-rose-500/10 text-rose-500 text-[10px] font-bold px-3 py-1 rounded-full">{request.urgency}</span>
        <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-bold px-3 py-1 rounded-full">{request.status}</span>
      </div>
      <h3 className="text-lg font-bold mb-2 group-hover:text-brand-accent transition-colors">{request.title}</h3>
      <p className="text-sm text-brand-dark/50 mb-6 line-clamp-2">{request.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {request.tags.map(tag => (
          <span key={tag} className="bg-brand-dark/5 text-brand-dark/60 text-[10px] font-bold px-2 py-0.5 rounded-md">{tag}</span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-brand-dark/5">
        <div>
          <div className="text-sm font-bold">{request.author}</div>
          <div className="text-[10px] text-brand-dark/40 font-medium">{request.location} • {request.helpers} helper interested</div>
        </div>
        <div className="bg-brand-card-alt text-brand-dark text-[10px] font-bold px-4 py-2 rounded-full group-hover:bg-brand-dark group-hover:text-white transition-colors">
          Open details
        </div>
      </div>
    </div>
  </Link>
);

export default function Home() {
  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-8 py-12">
          <div className="text-brand-dark/40 uppercase tracking-widest text-xs font-bold">Smit Grand Coding Night 2026</div>
          <h1 className="text-7xl font-bold leading-[0.9] tracking-tighter">
            Find help faster.<br />
            Become help that<br />
            matters.
          </h1>
          <p className="text-brand-dark/50 text-base leading-relaxed max-w-lg font-medium">
            HelpHub AI is a community-powered support network for students, mentors, creators, and builders. 
            Ask for help, offer help, track impact, and let AI surface smarter matches across the platform.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/explore" className="bg-brand-accent text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-brand-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Open product demo
            </Link>
            <Link to="/create-request" className="bg-white border border-brand-dark/5 px-8 py-4 rounded-full font-bold hover:bg-brand-dark hover:text-white transition-all">
              Post a request
            </Link>
          </div>
          
          <div className="grid grid-cols-3 gap-4 pt-8">
            <StatCard 
              title="Members" 
              value="384+" 
              description="Students, mentors, and helpers in the loop."
            />
            <StatCard 
              title="Requests" 
              value="72+" 
              description="Support posts shared across learning journeys."
            />
            <StatCard 
              title="Solved" 
              value="69+" 
              description="Problems resolved through fast community action."
            />
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-brand-dark rounded-[3rem] p-12 text-white space-y-12 relative overflow-hidden"
        >
          <div className="absolute top-12 right-12 w-16 h-16 bg-[#eeb04e] rounded-full blur-[2px] opacity-80" />
          
          <div className="space-y-6">
            <div className="text-brand-accent/60 uppercase tracking-widest text-[10px] font-bold">Live product feel</div>
            <h2 className="text-5xl font-bold leading-tight tracking-tight">
              More than a form.<br />
              More like an<br />
              ecosystem.
            </h2>
            <p className="text-white/40 text-sm leading-relaxed max-w-md font-medium">
              A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, 
              contribution signals, notifications, and leaderboard momentum built directly in HTML, CSS, JavaScript, and LocalStorage.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
              <h3 className="font-bold text-lg mb-2">AI request intelligence</h3>
              <p className="text-white/50 text-xs font-medium">Auto-categorization, urgency detection, tags, rewrite suggestions, and trend snapshots.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
              <h3 className="font-bold text-lg mb-2">Community trust graph</h3>
              <p className="text-white/50 text-xs font-medium">Badges, helper rankings, trust score boosts, and visible contribution history.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
              <h3 className="font-bold text-lg mb-2 text-brand-accent">100%</h3>
              <p className="text-white/50 text-xs font-medium">Top trust score currently active across the sample mentor network.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Core Flow Section */}
      <section className="space-y-12">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Core flow</div>
            <h2 className="text-4xl font-bold tracking-tight">From struggling alone to solving together</h2>
          </div>
          <Link to="/auth" className="bg-white border border-brand-dark/5 px-6 py-3 rounded-full text-sm font-bold hover:bg-brand-dark hover:text-white transition-all">
            Try onboarding AI
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-brand-card-alt p-8 rounded-[2rem] border border-brand-dark/5 space-y-4">
            <h3 className="font-bold text-lg">Ask for help clearly</h3>
            <p className="text-brand-dark/40 text-sm leading-relaxed font-medium">Create structured requests with category, urgency, AI suggestions, and tags that attract the right people.</p>
          </div>
          <div className="bg-brand-card-alt p-8 rounded-[2rem] border border-brand-dark/5 space-y-4">
            <h3 className="font-bold text-lg">Discover the right people</h3>
            <p className="text-brand-dark/40 text-sm leading-relaxed font-medium">Use the explore feed, helper lists, notifications, and messaging to move quickly once a match happens.</p>
          </div>
          <div className="bg-brand-card-alt p-8 rounded-[2rem] border border-brand-dark/5 space-y-4">
            <h3 className="font-bold text-lg">Track real contribution</h3>
            <p className="text-brand-dark/40 text-sm leading-relaxed font-medium">Trust scores, badges, solved requests, and rankings help the community recognize meaningful support.</p>
          </div>
        </div>
      </section>

      {/* Featured Requests Section */}
      <section className="space-y-12">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Featured requests</div>
            <h2 className="text-4xl font-bold tracking-tight">Community problems currently in motion</h2>
          </div>
          <Link to="/explore" className="bg-white border border-brand-dark/5 px-6 py-3 rounded-full text-sm font-bold hover:bg-brand-dark hover:text-white transition-all">
            View full feed
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {mockRequests.slice(0, 3).map(request => (
            <RequestCard key={request.id} request={request} />
          ))}
        </div>
      </section>
    </div>
  );
}
