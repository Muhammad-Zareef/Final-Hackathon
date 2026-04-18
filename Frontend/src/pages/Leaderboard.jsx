import React from 'react';
import { mockUsers } from '../data/mockData';

export default function Leaderboard() {
  return (
    <div className="space-y-12">
      <div className="bg-brand-dark rounded-[3rem] p-12 text-white space-y-6">
        <div className="text-brand-accent/60 uppercase tracking-widest text-[10px] font-bold">Leaderboard</div>
        <h1 className="text-5xl font-bold tracking-tight max-w-4xl leading-tight">
          Recognize the people who keep the community moving.
        </h1>
        <p className="text-white/40 text-sm font-medium">Trust score, contribution count, and badges create visible momentum for reliable helpers.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Rankings */}
        <div className="bg-brand-card-alt p-12 rounded-[3rem] border border-brand-dark/5 space-y-12">
          <div className="space-y-2">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Top Helpers</div>
            <h2 className="text-4xl font-bold">Rankings</h2>
          </div>

          <div className="space-y-4">
            {mockUsers.sort((a, b) => b.trustScore - a.trustScore).map((user, i) => (
              <div key={user.id} className="bg-white p-8 rounded-3xl border border-brand-dark/5 card-shadow flex items-center justify-between group">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-brand-dark rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="space-y-1">
                    <div className="font-bold text-lg">#{i + 1} {user.name}</div>
                    <div className="text-brand-dark/40 text-xs font-medium">{user.skills.join(', ')}</div>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="font-bold text-lg">{user.trustScore}%</div>
                  <div className="text-brand-dark/40 text-[10px] font-bold uppercase tracking-wider">{user.contributions} contributions</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement System */}
        <div className="bg-brand-card-alt p-12 rounded-[3rem] border border-brand-dark/5 space-y-12">
          <div className="space-y-2">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Badge System</div>
            <h2 className="text-4xl font-bold">Trust and achievement</h2>
          </div>

          <div className="space-y-4">
            {[
              { name: "Hassan Ali", badge: "Code Rescuer • Bug Hunter", progress: 88, color: "brand-accent" },
              { name: "Sara Noor", badge: "Community Voice", progress: 74, color: "emerald-500" },
              { name: "Ayesha Khan", badge: "Design Ally • Top Mentor", progress: 100, color: "brand-green-text" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-brand-dark/5 card-shadow space-y-6">
                <div className="space-y-2">
                  <div className="font-bold text-lg leading-tight">{item.name}</div>
                  <div className="text-brand-dark/40 text-sm font-medium">{item.badge}</div>
                </div>
                <div className="h-4 bg-brand-dark/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-brand-accent transition-all duration-1000`} 
                    style={{ width: `${item.progress}%`, backgroundColor: item.progress === 100 ? '#0fa385' : item.progress > 80 ? '#0e8a71' : '#10b981' }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
