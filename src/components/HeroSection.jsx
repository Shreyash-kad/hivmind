import React from 'react';

export default function HeroSection() {
  return (
    <section className="relative pt-16 pb-12 text-center px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Dynamic Context Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 shadow-[0_0_15px_rgba(251,191,36,0.05)]">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-amber-400 text-xs font-black tracking-[0.2em] uppercase">
            HiveMind AI • Operations Engine
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
          Kill Team Chaos. <br />
          <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-500 bg-clip-text text-transparent">
            Automate Project Velocity.
          </span>
        </h1>
        
        <p className="text-lg text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed">
          Stop forgotten tasks, useless meetings, and message overflow. HiveMind synthesizes team chatter into self-executing workflows and bulletproof deadline tracking.
        </p>
      </div>
    </section>
  );
}