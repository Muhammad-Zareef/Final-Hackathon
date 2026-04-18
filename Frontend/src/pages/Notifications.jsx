import React from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { mockNotifications } from '../data/mockData';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Notifications() {
  return (
    <div className="space-y-12">
      <div className="bg-brand-dark rounded-[3rem] p-12 text-white space-y-6">
        <div className="text-brand-accent/60 uppercase tracking-widest text-[10px] font-bold">Notifications</div>
        <h1 className="text-5xl font-bold tracking-tight max-w-4xl leading-tight">
          Stay updated on requests, helpers, and trust signals.
        </h1>
        <p className="text-white/40 text-sm font-medium">A live feed of actions and events from your community interactions.</p>
      </div>

      <div className="bg-brand-card-alt p-12 rounded-[3.5rem] border border-brand-dark/5 space-y-10">
        <div className="space-y-2">
          <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Live Updates</div>
          <h2 className="text-4xl font-bold">Notification feed</h2>
        </div>

        <div className="space-y-4">
          {mockNotifications.map(notif => (
            <div key={notif.id} className="bg-white p-8 rounded-[2rem] border border-brand-dark/5 card-shadow flex items-center justify-between group cursor-pointer hover:border-brand-accent/30 transition-all">
              <div className="space-y-3">
                <h3 className="font-bold text-lg">{notif.title}</h3>
                <div className="text-brand-dark/40 text-xs font-medium">
                  {notif.type} • {notif.time}
                </div>
              </div>
              <div className={clsx(
                "px-5 py-2 rounded-full text-[10px] font-bold border transition-colors",
                notif.status === 'unread' ? "bg-brand-accent/10 text-brand-accent border-brand-accent/20 group-hover:bg-brand-accent group-hover:text-white" : "bg-brand-dark/5 text-brand-dark/40 border-brand-dark/10"
              )}>
                {notif.status === 'unread' ? 'Unread' : 'Read'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
