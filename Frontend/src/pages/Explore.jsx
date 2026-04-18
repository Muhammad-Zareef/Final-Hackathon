import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { mockRequests } from '../data/mockData';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Explore() {
  const [category, setCategory] = useState('All categories');
  const [urgency, setUrgency] = useState('All urgency levels');

  const filteredRequests = mockRequests.filter(req => {
    const categoryMatch = category === 'All categories' || req.category === category;
    const urgencyMatch = urgency === 'All urgency levels' || req.urgency === urgency;
    return categoryMatch && urgencyMatch;
  });

  return (
    <div className="space-y-12">
      <div className="bg-brand-dark rounded-[3rem] p-12 text-white space-y-6">
        <div className="text-brand-accent/60 uppercase tracking-widest text-[10px] font-bold">Explore / Feed</div>
        <h1 className="text-5xl font-bold tracking-tight max-w-2xl leading-tight">
          Browse help requests with filterable community context.
        </h1>
        <p className="text-white/40 text-sm font-medium">Filter by category, urgency, skills, and location to surface the best matches.</p>
      </div>

      <div className="grid lg:grid-cols-[350px_1fr] gap-12 items-start">
        {/* Filters Panel */}
        <aside className="bg-brand-card-alt p-10 rounded-[2.5rem] border border-brand-dark/5 space-y-10 sticky top-32">
          <div className="space-y-2">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Filters</div>
            <h2 className="text-3xl font-bold">Refine the feed</h2>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-5 py-4 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 appearance-none bg-[url('https://api.iconify.design/lucide:chevron-down.svg')] bg-[length:20px] bg-[right_1.25rem_center] bg-no-repeat"
              >
                <option>All categories</option>
                <option>Web Development</option>
                <option>Design</option>
                <option>Career</option>
                <option>Marketing</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Urgency</label>
              <select 
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-5 py-4 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 appearance-none bg-[url('https://api.iconify.design/lucide:chevron-down.svg')] bg-[length:20px] bg-[right_1.25rem_center] bg-no-repeat"
              >
                <option>All urgency levels</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Skills</label>
              <input 
                type="text"
                placeholder="React, Figma, Git/GitHub"
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-5 py-8 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
              />
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Location</label>
              <input 
                type="text"
                placeholder="Karachi, Lahore, Remote"
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-5 py-8 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
              />
            </div>
          </div>
        </aside>

        {/* Requests List */}
        <div className="space-y-6">
          {filteredRequests.map(request => (
            <div key={request.id} className="bg-white p-8 rounded-[2rem] border border-brand-dark/5 card-shadow flex flex-col gap-6 group hover:-translate-y-1 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-brand-accent/10 text-brand-green-text text-[10px] font-bold px-3 py-1 rounded-full">{request.category}</span>
                  <span className="bg-rose-500/10 text-rose-500 text-[10px] font-bold px-3 py-1 rounded-full">{request.urgency}</span>
                  <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-bold px-3 py-1 rounded-full">{request.status}</span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-brand-accent transition-colors">{request.title}</h3>
                <p className="text-sm text-brand-dark/50 leading-relaxed max-w-2xl">{request.description}</p>
              </div>

              {request.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {request.tags.map(tag => (
                    <span key={tag} className="bg-brand-dark/5 text-brand-dark/60 text-[10px] font-bold px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between pt-6 border-t border-brand-dark/5">
                <div>
                  <div className="text-base font-bold">{request.author}</div>
                  <div className="text-xs text-brand-dark/40 font-medium">{request.location} • {request.helpers} helper interested</div>
                </div>
                <Link to={`/request/${request.id}`} className="bg-brand-card-alt border border-brand-dark/5 text-brand-dark text-xs font-bold px-6 py-3 rounded-full hover:bg-brand-dark hover:text-white transition-all">
                  Open details
                </Link>
              </div>
            </div>
          ))}

          {filteredRequests.length === 0 && (
            <div className="bg-brand-card-alt p-12 rounded-[2rem] text-center border-2 border-dashed border-brand-dark/10">
              <p className="text-brand-dark/40 font-bold">No requests found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
