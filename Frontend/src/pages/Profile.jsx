import React from 'react';
import { mockUsers } from '../data/mockData';

export default function Profile() {
  const user = mockUsers[0]; // Ayesha Khan

  return (
    <div className="space-y-12">
      <div className="bg-brand-dark rounded-[3rem] p-12 text-white space-y-4">
        <div className="text-brand-accent/60 uppercase tracking-widest text-[10px] font-bold">Profile</div>
        <h1 className="text-5xl font-bold tracking-tight leading-tight">
          {user.name}
        </h1>
        <p className="text-white/40 text-sm font-medium">{user.role} • {user.location}</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_450px] gap-8 items-start">
        {/* Public Profile Info */}
        <div className="bg-brand-card-alt p-12 rounded-[3rem] border border-brand-dark/5 space-y-10">
          <div className="space-y-2">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Public Profile</div>
            <h2 className="text-4xl font-bold">Skills and reputation</h2>
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between py-6 border-b border-brand-dark/5">
              <span className="font-bold text-brand-dark/40 uppercase text-xs tracking-wider">Trust score</span>
              <span className="font-bold text-lg">{user.trustScore}%</span>
            </div>
            <div className="flex items-center justify-between py-6 border-b border-brand-dark/5">
              <span className="font-bold text-brand-dark/40 uppercase text-xs tracking-wider">Contributions</span>
              <span className="font-bold text-lg">{user.contributions}</span>
            </div>
            
            <div className="space-y-6">
              <div className="font-bold text-brand-dark/40 uppercase text-xs tracking-wider">Skills</div>
              <div className="flex flex-wrap gap-3">
                {user.skills.map(skill => (
                  <span key={skill} className="bg-brand-accent/10 text-brand-accent text-xs font-bold px-5 py-2 rounded-full border border-brand-accent/20">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-6 pt-4">
              <div className="font-bold text-brand-dark/40 uppercase text-xs tracking-wider">Badges</div>
              <div className="flex flex-wrap gap-3">
                {user.badges.map(badge => (
                  <span key={badge} className="bg-brand-green-text/10 text-brand-green-text text-xs font-bold px-5 py-2 rounded-full border border-brand-green-text/20">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Edit Profile Form */}
        <div className="bg-brand-card-alt p-12 rounded-[3rem] border border-brand-dark/5 space-y-10">
          <div className="space-y-2">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Edit Profile</div>
            <h2 className="text-4xl font-bold">Update your identity</h2>
          </div>

          <form className="space-y-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Name</label>
                <input 
                  type="text"
                  defaultValue={user.name}
                  className="w-full bg-white border border-brand-dark/10 rounded-2xl px-5 py-4 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>
              <div className="space-y-4">
                <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Location</label>
                <input 
                  type="text"
                  defaultValue={user.location}
                  className="w-full bg-white border border-brand-dark/10 rounded-2xl px-5 py-4 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Skills</label>
              <input 
                type="text"
                defaultValue={user.skills.join(', ')}
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
              />
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Interests</label>
              <input 
                type="text"
                defaultValue={user.interests.join(', ')}
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
              />
            </div>

            <button type="button" className="w-full bg-brand-accent text-white py-5 rounded-2xl font-bold text-base shadow-xl shadow-brand-accent/20 hover:scale-[1.01] active:scale-[0.99] transition-all mt-4">
              Save profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
