import React, { useState } from 'react';

export default function UserJobTracker({ user, triggerLog, hasEngaged, onEngage }) {
  const [messagesDeflected, setMessagesDeflected] = useState(1420);
  const [isListening, setIsListening] = useState(false);

  // Dynamic User-Specific Team Associated Matrix Arrays
  const getTeamForUser = () => {
    if (user?.email === 'engineer@hivemind.ai') {
      return [
        { name: 'Marcus Vance', role: 'DevOps Director', status: 'In Sync', avatarColor: 'from-orange-500 to-red-500', currentTask: 'Cluster Autoscaling Vectors' },
        { name: 'Chloe Vance', role: 'Security Lead', status: 'Reviewing', avatarColor: 'from-teal-500 to-emerald-500', currentTask: 'Penetration Telemetry Defenses' }
      ];
    }
    // Default hydration for fallback demo profiles
    return [
      { name: 'Sarah Jenkins', role: 'Product Manager', status: 'In Sync', avatarColor: 'from-purple-500 to-indigo-500', currentTask: 'Refining Sprint Velocity' },
      { name: 'Devon Miles', role: 'Backend Lead', status: 'Reviewing', avatarColor: 'from-cyan-500 to-blue-500', currentTask: 'Optimizing Pipeline Webhooks' },
      { name: 'Elena Rostova', role: 'AI Researcher', status: 'Processing', avatarColor: 'from-pink-500 to-rose-500', currentTask: 'Tuning Task Extraction Models' }
    ];
  };

  const currentTeam = getTeamForUser();

  // Simulated Voice Input Capture Processing Engine Focus
  const handleVoiceInputTrigger = () => {
    if (isListening) return;
    setIsListening(true);
    triggerLog("VOICE: Initializing audio pipeline listener frequency vectors...");

    setTimeout(() => {
      setIsListening(false);
      onEngage(); // Fires engagement workflow to hydrate lists
      triggerLog("VOICE CAPTURE: 'Elena please finish parsing the azure blob log arrays before the midnight sprint audit' -> Synthesized cleanly.");
    }, 2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Core User Metrics Stream */}
      <div className="p-6 rounded-2xl bg-[#0f1422] border border-white/[0.06] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
        
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Operational Workspace Module
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Active Scope: <span className="text-amber-400 font-semibold">{hasEngaged ? 'Project Core Velocity Pipeline (Sprint 3)' : 'Awaiting Task Stream Engagement Buffer'}</span>
          </p>
        </div>

        {/* Feature Triggers Row Layer */}
        <div className="flex flex-wrap items-center gap-4 bg-black/20 p-4 rounded-xl border border-white/5">
          {/* ✅ VOICE INPUT INTEGRATION KEY */}
          <button 
            onClick={handleVoiceInputTrigger}
            className={`px-4 py-2 border text-xs font-bold rounded-xl transition-all active:scale-95 shadow-md flex items-center gap-2 ${
              isListening 
                ? 'bg-red-500/20 border-red-500/40 text-red-400 animate-pulse' 
                : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
            }`}
          >
            {isListening ? '🎙️ Listening to Stream...' : '🎙️ Initialize Voice Input'}
          </button>

          {hasEngaged && (
            <div className="flex items-center gap-4 text-xs font-mono px-2">
              <div className="border-l border-white/10 pl-4">
                <span className="text-slate-500 block uppercase text-[9px]">Impact Summary</span>
                <span className="text-sm font-bold text-amber-400">{user?.contribution}%</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ASSOCIATED CO-WORKERS REGISTRY PANEL CONTAINER */}
      {!hasEngaged ? (
        /* Realism Check: If a new user has not engaged yet, display clean welcoming card placeholder instead of leaking data */
        <div className="p-6 text-center rounded-xl border border-dashed border-white/10 bg-white/[0.01]">
          <p className="text-xs text-slate-500 uppercase tracking-widest">
            Identity node connected cleanly. Activate voice sync input or trigger extraction components below to assemble team matrix.
          </p>
        </div>
      ) : (
        /* Render personalized team list configuration smoothly once activated */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
          {currentTeam.map((colleague, index) => (
            <div 
              key={index}
              className="p-4 rounded-xl bg-[#0f1422]/60 border border-white/[0.04] flex items-start gap-4 hover:border-white/10 transition-colors group"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${colleague.avatarColor} flex items-center justify-center font-bold text-white text-xs shadow-md shrink-0 uppercase`}>
                {colleague.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-black text-white truncate">{colleague.name}</h4>
                  <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {colleague.status}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium font-mono uppercase">{colleague.role}</p>
                <div className="pt-2 mt-1 border-t border-white/[0.02] flex flex-col">
                  <span className="text-[9px] text-slate-500 uppercase font-medium">Active Assignment:</span>
                  <span className="text-[11px] text-slate-300 truncate group-hover:text-amber-400 transition-colors">
                    {colleague.currentTask}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}