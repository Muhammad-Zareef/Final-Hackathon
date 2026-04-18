import React, { useState } from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { mockMessages } from '../data/mockData';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Messages() {
  const [target, setTarget] = useState('Ayesha Khan');

  return (
    <div className="space-y-12">
      <div className="bg-brand-dark rounded-[3rem] p-12 text-white space-y-6">
        <div className="text-brand-accent/60 uppercase tracking-widest text-[10px] font-bold">Interaction / Messaging</div>
        <h1 className="text-5xl font-bold tracking-tight max-w-4xl leading-tight">
          Keep support moving through direct communication.
        </h1>
        <p className="text-white/40 text-sm font-medium">Basic messaging gives helpers and requesters a clear follow-up path once a match happens.</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_450px] gap-8 items-start">
        {/* Messages List */}
        <div className="bg-brand-card-alt p-12 rounded-[3rem] border border-brand-dark/5 space-y-10">
          <div className="space-y-2">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Conversation Stream</div>
            <h2 className="text-4xl font-bold">Recent messages</h2>
          </div>

          <div className="space-y-4">
            {mockMessages.map(msg => (
              <div key={msg.id} className="bg-white p-8 rounded-3xl border border-brand-dark/5 card-shadow flex items-start justify-between group cursor-pointer hover:border-brand-accent/30 transition-all">
                <div className="space-y-4 flex-1 pr-6">
                  <div className="font-bold text-base">{msg.from} → {msg.to}</div>
                  <p className="text-brand-dark/40 text-sm font-medium leading-relaxed">{msg.text}</p>
                </div>
                <div className={clsx(
                  "flex flex-col items-center justify-center min-w-[56px] h-[56px] rounded-full text-[10px] font-bold border",
                  msg.status === 'unread' ? "bg-brand-accent/10 text-brand-accent border-brand-accent/20" : "bg-brand-dark/5 text-brand-dark/40 border-brand-dark/10"
                )}>
                  <div>{msg.time.split(' ')[0]}</div>
                  <div>{msg.time.split(' ')[1]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Send Message Form */}
        <div className="bg-brand-card-alt p-12 rounded-[3rem] border border-brand-dark/5 space-y-10 lg:sticky lg:top-32">
          <div className="space-y-2">
            <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Send Message</div>
            <h2 className="text-4xl font-bold">Start a conversation</h2>
          </div>

          <form className="space-y-8">
            <div className="space-y-4">
              <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">To</label>
              <select 
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-5 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 appearance-none bg-[url('https://api.iconify.design/lucide:chevron-down.svg')] bg-[length:22px] bg-[right_1.5rem_center] bg-no-repeat"
              >
                <option>Ayesha Khan</option>
                <option>Hassan Ali</option>
                <option>Sara Noor</option>
              </select>
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-bold text-brand-dark/40 uppercase tracking-wider">Message</label>
              <textarea 
                placeholder="Share support details, ask for files, or suggest next steps."
                className="w-full bg-white border border-brand-dark/10 rounded-2xl px-6 py-8 h-48 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 resize-none"
              />
            </div>

            <button type="button" className="w-full bg-brand-accent text-white py-5 rounded-2xl font-bold text-base shadow-xl shadow-brand-accent/20 hover:scale-[1.01] active:scale-[0.99] transition-all">
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
