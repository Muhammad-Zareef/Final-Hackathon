import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    user: 'Ayesha Khan',
    role: 'Both',
    email: 'community@helphub.ai',
    password: '••••••••'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-stretch pt-8">
      <div className="bg-brand-dark rounded-[3rem] p-16 text-white space-y-12">
        <div className="space-y-6">
          <div className="text-brand-accent/60 uppercase tracking-widest text-[10px] font-bold">Community Access</div>
          <h1 className="text-6xl font-bold tracking-tighter leading-[1] max-w-sm">
            Enter the support network.
          </h1>
          <p className="text-white/40 text-base font-medium leading-relaxed max-w-sm">
            Choose a demo identity, set your role, and jump into a multi-page product flow designed for asking, offering, and tracking help with a premium interface.
          </p>
        </div>

        <ul className="space-y-6 text-white/60 font-medium">
          <li className="flex items-start gap-3">
            <span className="text-xl">•</span>
            <span>Role-based entry for Need Help, Can Help, or Both</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-xl">•</span>
            <span>Direct path into dashboard, requests, AI Center, and community feed</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-xl">•</span>
            <span>Persistent demo session powered by LocalStorage</span>
          </li>
        </ul>
      </div>

      <div className="bg-brand-card-alt rounded-[3rem] p-16 border border-brand-dark/5 space-y-12">
        <div className="space-y-3">
          <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Login / Signup</div>
          <h2 className="text-5xl font-bold tracking-tight max-w-md leading-[1.1]">
            Authenticate your community profile
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-4">
            <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Select demo user</label>
            <select 
              value={formData.user}
              onChange={(e) => setFormData({...formData, user: e.target.value})}
              className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 appearance-none bg-[url('https://api.iconify.design/lucide:chevron-down.svg')] bg-[length:22px] bg-[right_1.5rem_center] bg-no-repeat"
            >
              <option>Ayesha Khan</option>
              <option>Hassan Ali</option>
              <option>Sara Noor</option>
            </select>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Role selection</label>
            <select 
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 appearance-none bg-[url('https://api.iconify.design/lucide:chevron-down.svg')] bg-[length:22px] bg-[right_1.5rem_center] bg-no-repeat"
            >
              <option>Both</option>
              <option>Helper</option>
              <option>Requester</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Email</label>
              <input 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Password</label>
              <input 
                type="text"
                value={formData.password}
                readOnly
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-brand-accent text-white py-5 rounded-2xl font-bold text-base shadow-xl shadow-brand-accent/20 hover:scale-[1.01] active:scale-[0.99] transition-all mt-4"
          >
            Continue to dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
