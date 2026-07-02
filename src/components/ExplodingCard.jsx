import React, { useState } from 'react';

export default function ExplodingCard({ triggerLog }) {
  const [isDeploying, setIsDeploying] = useState(false);

  const handleDeployModule = () => {
    if (isDeploying) return;
    setIsDeploying(true);
    triggerLog('ACTION ENGINE: Booting natural language parsing telemetry model...');

    setTimeout(() => {
      setIsDeploying(false);
      triggerLog('COMPLETED: Extracted 3 loose slack comments into structural jira items. Deadlines secured.');
    }, 2000);
  };

  return (
    <div 
      onClick={handleDeployModule}
      className={`p-8 rounded-3xl bg-gradient-to-br from-[#121829] to-[#0a0d18] border relative overflow-hidden group cursor-pointer shadow-2xl transition-all duration-300 transform active:scale-98 ${isDeploying ? 'border-emerald-500/50 shadow-emerald-500/5' : 'border-white/[0.08] hover:border-amber-400/40'}`}
    >
      <div className="h-full flex flex-col justify-between">
        <div>
          <div className={`h-12 w-12 rounded-2xl flex items-center justify-center text-xs border shadow-inner transition-colors ${isDeploying ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 animate-spin' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
            {isDeploying ? '⚙️' : '⚡'}
          </div>
          <h3 className="text-2xl font-black text-white mt-8 tracking-tight group-hover:text-amber-400 transition-colors">
            Autonomous Action Model
          </h3>
          <p className="text-sm text-slate-400 mt-3 leading-relaxed font-normal">
            Bypasses communication bloat. Extracts loose commitments from channels, auto-assigns owners, and locks down execution vectors.
          </p>
        </div>
        
        <div className="mt-12 pt-4 border-t border-white/[0.04] flex items-center justify-between text-xs font-bold text-amber-400 uppercase tracking-widest">
          <span>{isDeploying ? 'Processing Commitments...' : 'Initialize Module'}</span>
          <span className="transform group-hover:translate-x-2 transition-transform duration-300">→</span>
        </div>
      </div>
    </div>
  );
}