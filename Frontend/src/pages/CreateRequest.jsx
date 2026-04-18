import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CreateRequest() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    category: 'Web Development',
    urgency: 'Low'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/explore');
  };

  return (
    <div className="space-y-12">
      <div className="bg-brand-dark rounded-[3rem] p-12 text-white space-y-6">
        <div className="text-brand-accent/60 uppercase tracking-widest text-[10px] font-bold">Create Request</div>
        <h1 className="text-5xl font-bold tracking-tight max-w-4xl leading-tight">
          Turn a rough problem into a clear help request.
        </h1>
        <p className="text-white/40 text-sm font-medium">Use built-in AI suggestions for category, urgency, tags, and a stronger description rewrite.</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_450px] gap-8 items-start">
        <div className="bg-brand-card-alt p-12 rounded-[3.5rem] border border-brand-dark/5">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Title</label>
              <input 
                type="text"
                placeholder="Need review on my JavaScript quiz app before submission"
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Description</label>
              <textarea 
                placeholder="Explain the challenge, your current progress, deadline, and what kind of help would be useful."
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-8 h-48 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 resize-none"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Tags</label>
                <input 
                  type="text"
                  placeholder="JavaScript, Debugging, Review"
                  className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                  value={formData.tags}
                  onChange={(e) => setFormData({...formData, tags: e.target.value})}
                />
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Category</label>
                <select 
                  className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 appearance-none bg-[url('https://api.iconify.design/lucide:chevron-down.svg')] bg-[length:22px] bg-[right_1.5rem_center] bg-no-repeat"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option>Web Development</option>
                  <option>Design</option>
                  <option>Career</option>
                  <option>Marketing</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Urgency</label>
              <select 
                className="w-[300px] bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 appearance-none bg-[url('https://api.iconify.design/lucide:chevron-down.svg')] bg-[length:22px] bg-[right_1.5rem_center] bg-no-repeat"
                value={formData.urgency}
                onChange={(e) => setFormData({...formData, urgency: e.target.value})}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-brand-dark/5">
              <button type="button" className="bg-white border border-brand-dark/5 px-8 py-4 rounded-2xl font-bold hover:bg-brand-dark hover:text-white transition-all text-sm">
                Apply AI suggestions
              </button>
              <button type="submit" className="bg-brand-accent text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-brand-accent/20 hover:scale-[1.01] transition-all text-sm">
                Publish request
              </button>
            </div>
          </form>
        </div>

        <div className="bg-brand-card-alt p-12 rounded-[3.5rem] border border-brand-dark/5 space-y-10 lg:sticky lg:top-32">
          <div className="space-y-2">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">AI Assistant</div>
            <h2 className="text-4xl font-bold">Smart request guidance</h2>
          </div>

          <div className="space-y-10">
            <div className="flex items-start justify-between">
              <div className="text-sm font-bold text-brand-dark/50">Suggested category</div>
              <div className="text-sm font-bold">Community</div>
            </div>
            <div className="flex items-start justify-between">
              <div className="text-sm font-bold text-brand-dark/50">Detected urgency</div>
              <div className="text-sm font-bold text-brand-dark">Low</div>
            </div>
            <div className="space-y-3">
              <div className="text-sm font-bold text-brand-dark/50">Suggested tags</div>
              <div className="text-sm font-bold leading-relaxed text-brand-dark">Add more detail for smarter tags</div>
            </div>
            <div className="space-y-3">
              <div className="text-sm font-bold text-brand-dark/50">Rewrite suggestion</div>
              <div className="text-sm font-bold leading-relaxed text-brand-dark">Start describing the challenge to generate a stronger version.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
