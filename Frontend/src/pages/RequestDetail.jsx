import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockRequests, mockUsers } from '../data/mockData';

export default function RequestDetail() {
  const { id } = useParams();
  const request = mockRequests.find(r => r.id === parseInt(id)) || mockRequests[1];
  const helpers = mockUsers.slice(0, 2);

  return (
    <div className="space-y-12">
      <div className="bg-brand-dark rounded-[3rem] p-12 text-white space-y-6">
        <div className="text-brand-accent/60 uppercase tracking-widest text-[10px] font-bold">Request Detail</div>
        <div className="flex gap-2">
          <span className="bg-brand-accent/10 text-brand-accent text-[10px] font-bold px-3 py-1 rounded-full border border-brand-accent/20">{request.category}</span>
          <span className="bg-rose-500/10 text-rose-500 text-[10px] font-bold px-3 py-1 rounded-full border border-rose-500/20">{request.urgency}</span>
          <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-bold px-3 py-1 rounded-full border border-emerald-500/20">{request.status}</span>
        </div>
        <h1 className="text-5xl font-bold tracking-tight max-w-4xl leading-tight">
          {request.title}
        </h1>
        <p className="text-white/40 text-sm font-medium">{request.description}</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_450px] gap-8 items-start">
        <div className="space-y-8">
          <div className="bg-brand-card-alt p-12 rounded-[3.5rem] border border-brand-dark/5 space-y-10">
            <div className="space-y-2">
              <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">AI Summary</div>
              <p className="text-brand-dark text-lg font-medium leading-relaxed">
                {request.description}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {request.tags.map(tag => (
                <span key={tag} className="bg-brand-accent/10 text-brand-accent text-xs font-bold px-5 py-2 rounded-full border border-brand-accent/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-brand-card-alt p-12 rounded-[3.5rem] border border-brand-dark/5 space-y-8">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Actions</div>
            <div className="flex gap-4">
              <button className="bg-brand-accent text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-brand-accent/20 hover:scale-[1.01] transition-all text-sm">
                I can help
              </button>
              <button className="bg-white border border-brand-dark/5 px-8 py-4 rounded-2xl font-bold hover:bg-brand-dark hover:text-white transition-all text-sm">
                Mark as solved
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-brand-card-alt p-12 rounded-[3.5rem] border border-brand-dark/5 space-y-4">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Requester</div>
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-brand-dark rounded-full flex items-center justify-center text-white font-bold text-xs">
                {request.author.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <div className="font-bold">{request.author}</div>
                <div className="text-xs text-brand-dark/40 font-medium">{request.location}</div>
              </div>
            </div>
          </div>

          <div className="bg-brand-card-alt p-12 rounded-[3.5rem] border border-brand-dark/5 space-y-8">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Helpers</div>
            <div className="space-y-6">
              <div className="text-xl font-bold">People ready to support</div>
              {helpers.map(helper => (
                <div key={helper.id} className="bg-white p-6 rounded-3xl border border-brand-dark/5 card-shadow space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#eeb04e] rounded-full flex items-center justify-center text-white font-bold text-xs">
                        {helper.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-bold text-sm">{helper.name}</div>
                        <div className="text-[10px] text-brand-dark/40 font-medium">{helper.skills.slice(0, 3).join(', ')}</div>
                      </div>
                    </div>
                    <div className="bg-brand-accent/10 text-brand-accent text-[10px] font-bold px-3 py-1 rounded-full border border-brand-accent/20">
                      Trust {helper.trustScore}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
