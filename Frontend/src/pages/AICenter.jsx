import React from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function AICenter() {
  return (
    <div className="space-y-12">
      <div className="bg-brand-dark rounded-[3rem] p-12 text-white space-y-6">
        <div className="text-brand-accent/60 uppercase tracking-widest text-[10px] font-bold">AI Center</div>
        <h1 className="text-5xl font-bold tracking-tight max-w-4xl leading-tight">
          See what the platform intelligence is noticing.
        </h1>
        <p className="text-white/40 text-sm font-medium">Al-like insights summarize demand trends, helper readiness, urgency signals, and request recommendations.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-brand-card-alt p-10 rounded-[2.5rem] border border-brand-dark/5 space-y-6">
          <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Trend Pulse</div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Web Development</h2>
            <p className="text-brand-dark/50 text-sm leading-relaxed font-medium">Most common support area based on active community requests.</p>
          </div>
        </div>
        
        <div className="bg-brand-card-alt p-10 rounded-[2.5rem] border border-brand-dark/5 space-y-6">
          <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Urgency Watch</div>
          <div className="space-y-2">
            <h2 className="text-4xl font-bold">2</h2>
            <p className="text-brand-dark/50 text-sm leading-relaxed font-medium">Requests currently flagged high priority by the urgency detector.</p>
          </div>
        </div>

        <div className="bg-brand-card-alt p-10 rounded-[2.5rem] border border-brand-dark/5 space-y-6">
          <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">Mentor Pool</div>
          <div className="space-y-2">
            <h2 className="text-4xl font-bold">2</h2>
            <p className="text-brand-dark/50 text-sm leading-relaxed font-medium">Trusted helpers with strong response history and contribution signals.</p>
          </div>
        </div>
      </div>

      <div className="bg-brand-card-alt p-12 rounded-[3rem] border border-brand-dark/5 space-y-10">
        <div className="space-y-2">
          <div className="text-brand-accent uppercase tracking-widest text-[10px] font-bold">AI Recommendations</div>
          <h2 className="text-4xl font-bold">Requests needing attention</h2>
        </div>

        <div className="space-y-4">
          {[
            { title: "Need help", desc: "AI summary: Web Development request with high urgency. Best suited for members with relevant expertise.", tags: ["Web Development", "High"] },
            { title: "Need help making my portfolio responsive before demo day", desc: "Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries.", tags: ["Web Development", "High"] },
            { title: "Looking for Figma feedback on a volunteer event poster", desc: "A visual design critique request where feedback on hierarchy, spacing, and messaging would create the most value.", tags: ["Design", "Medium"] },
            { title: "Need mock interview support for internship applications", desc: "Career coaching request focused on confidence-building, behavioral answers, and entry-level frontend interviews.", tags: ["Career", "Low"] }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-brand-dark/5 card-shadow space-y-4">
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-brand-dark/40 text-sm font-medium">{item.desc}</p>
              <div className="flex gap-2">
                {item.tags.map(tag => (
                  <span key={tag} className={clsx(
                    "text-[10px] font-bold px-3 py-1 rounded-full",
                    tag === 'High' ? "bg-rose-500/10 text-rose-500" :
                    tag === 'Medium' ? "bg-amber-500/10 text-amber-500" :
                    tag === 'Low' ? "bg-brand-accent/10 text-brand-accent" :
                    "bg-brand-dark/5 text-brand-dark/40"
                  )}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
