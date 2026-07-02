import React, { useState, useEffect, useRef } from 'react';
import ExplodingCard from './ExplodingCard';
import gsap from 'gsap';

export default function BentoWorkspace({ triggerLog, user, hasEngaged, onEngage }) {
  const containerRef = useRef(null);
  const [showSummary, setShowSummary] = useState(false);
  const [velocitySpeedup, setVelocitySpeedup] = useState(42);
  const [chartPath, setChartPath] = useState("M 0 60 Q 50 15 100 45 T 200 10 T 300 35 T 400 5 T 500 2");
  const [chartFill, setChartFill] = useState("M 0 80 L 0 60 Q 50 15 100 45 T 200 10 T 300 35 T 400 5 T 500 2 L 500 80 Z");
  const [qaQuery, setQaQuery] = useState('');
  const [qaAnswer, setQaAnswer] = useState('');

  // Structured Example Data Matrix
  const [meetingSummaries, setMeetingSummaries] = useState([
    { id: "M302-A", type: "MISSING_TASK", badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20", title: "Forgotten API Refactor Assigned", body: "Sarah mentioned casually that she would 'take a look at the broken webhook auth by Friday'.", resolution: "🤖 Auto-Created Linear Issue #482 and assigned to Sarah Jenkins.", icon: "🛑" },
    { id: "M302-B", type: "DEADLINE_LOCK", badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20", title: "Vague Deadline Quantified", body: "Devon said the database integration layer needs to be pushed 'sometime early next week'.", resolution: "📅 AI extracted operational risk threshold and locked down target date to June 8th.", icon: "⚡" },
    { id: "M302-C", type: "CHAT_BLOAT_FILTER", badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20", title: "35-Minute Debate Synthesized", body: "The team argued over choosing AWS S3 or Azure Blob storage arrays.", resolution: "📋 Consensus reached: Azure selected for hackathon engine alignment.", icon: "✨" }
  ]);

  const safeLog = (msg) => {
    if (typeof triggerLog === 'function') triggerLog(msg);
  };

  const handleChartInteraction = () => {
    if (showSummary) return;

    const deviation = Math.floor(Math.random() * 25) + 35; 
    setVelocitySpeedup(deviation);

    const randY1 = Math.floor(Math.random() * 30) + 10;
    const randY2 = Math.floor(Math.random() * 40) + 20;
    const randY3 = Math.floor(Math.random() * 25) + 5;
    
    setChartPath(`M 0 60 Q 50 ${randY1} 100 ${randY2} T 200 ${randY3} T 300 40 T 400 15 T 500 5`);
    setChartFill(`M 0 80 L 0 60 Q 50 ${randY1} 100 ${randY2} T 200 ${randY3} T 300 40 T 400 15 T 500 5 L 500 80 Z`);

    const dynamicUpdates = [...meetingSummaries];
    dynamicUpdates[1] = {
      ...dynamicUpdates[1],
      type: "LIVE_UPDATE",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      title: `Telemetry Realtime Spike Registered`,
      resolution: `⚡ System calibration modified velocity variables cleanly to +${deviation}% speedup.`
    };
    setMeetingSummaries(dynamicUpdates);
    safeLog(`VELOCITY_ENGINE: Processed matrix updates. Compiled speedup at +${deviation}%.`);
  };

  const handleHardCopyExport = () => {
    const reportContent = `HIVEMIND AI OPERATIONS REPORT\nGenerated: ${new Date().toLocaleString()}\nSpeedup Metric: +${velocitySpeedup}%`;
    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = "HiveMind_Brief.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    safeLog("EXPORT: Summary log packet saved cleanly into downloads.");
  };

  // ✅ FIXED: COMPREHENSIVE MULTI-INTENT CONVERSATIONAL KNOWLEDGE PARSER
  const handleQaSubmit = (e) => {
    e.preventDefault();
    if (!qaQuery.trim()) return;
    
    const query = qaQuery.toLowerCase().trim();
    triggerLog(`AI_Q&A: Evaluating semantic knowledge vectors for query: "${qaQuery}"`);
    setQaAnswer("Synthesizing channel context...");

    setTimeout(() => {
      // Intent 1: Deadline & Milestone Inquiries
      if (query.includes('deadline') || query.includes('when') || query.includes('date')) {
        setQaAnswer("📅 AI Verdict: The Database Integration milestone is locked for June 8th. Sarah's Webhook patch is scheduled for delivery this Friday.");
      } 
      // Intent 2: Team, Collaborator, or Responsibility Inquiries
      else if (query.includes('team') || query.includes('member') || query.includes('who')) {
        const teamDetails = user?.email === 'engineer@hivemind.ai' 
          ? "Marcus Vance (DevOps) and Chloe Vance (Security)." 
          : "Sarah Jenkins (PM), Devon Miles (Backend), and Elena Rostova (AI).";
        setQaAnswer(`👥 AI Verdict: Current cluster contains ${teamDetails} Active sync state is reporting normal collaboration velocities.`);
      } 
      // Intent 3: Progress, Speedup, Metrics, or Velocity Inquiries
      else if (query.includes('progress') || query.includes('speed') || query.includes('velocity') || query.includes('work')) {
        setQaAnswer(`📈 AI Verdict: System optimization is tracking at +${velocitySpeedup}% speedup. Automated NLP filters have successfully deflected text channel noise to protect engineer production focus.`);
      } 
      // Intent 4: Tasks, Auto-Generation, Issues, or Linear Inquiries
      else if (query.includes('task') || query.includes('issue') || query.includes('create') || query.includes('generate')) {
        setQaAnswer("🤖 AI Verdict: Meeting analytics generated Issue #482 (Assigned to Sarah for webhook bugs). If you click the 'Summarize Last Meeting' button, you can view the complete active task tree array.");
      } 
      // Intent 5: Voice Input or Audio Inquiries
      else if (query.includes('voice') || query.includes('audio') || query.includes('listen')) {
        setQaAnswer("🎙️ AI Verdict: Voice pipelines are unmuted. Activating 'Initialize Voice Input' on your dashboard parses audio chunks and auto-updates the task registry.");
      } 
      // Intent 6: Reminders or Warnings Inquiries
      else if (query.includes('reminder') || query.includes('warn') || query.includes('alert')) {
        setQaAnswer("🔔 AI Verdict: Active alerts pinpoint 2 unacknowledged assignments linked to Sarah's webhook track. Monitor the reminders board on your dashboard layout.");
      }
      // Fallback: Default Comprehensive Smart Summary
      else {
        setQaAnswer(`✨ AI Verdict: Active node session tracking indicates all channels are operational under user context [${user?.name || 'GUEST_OPERATOR'}]. Refine your query to specify deadlines, team updates, or system tasks.`);
      }
    }, 900);
  };

  useEffect(() => {
    if (showSummary) {
      gsap.fromTo(".summary-card", 
        { opacity: 0, y: 10, scale: 0.99 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.08, ease: "power2.out" }
      );
    } else {
      gsap.fromTo(".velocity-stroke-line",
        { strokeDasharray: "1000", strokeDashoffset: "1000" },
        { strokeDashoffset: "0", duration: 1, ease: "power3.out" }
      );
    }
  }, [showSummary]);

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch w-full">
      
      {/* LEFT COLUMN MAIN PANEL BLOCKS */}
      <div className="md:col-span-2 p-6 rounded-3xl bg-[#0f1422] border border-white/[0.06] shadow-2xl relative overflow-hidden flex flex-col justify-start space-y-6">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        
        {/* Module Header Controls Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full relative z-10">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-400/5 px-2.5 py-1 rounded-full border border-amber-400/10">
              Operations Matrix
            </span>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Production Velocity Vector
            </h2>
          </div>
          
          {hasEngaged && (
            <div className="flex items-center space-x-3 shrink-0 relative z-30">
              <button 
                type="button" 
                onClick={handleHardCopyExport} 
                className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs border border-white/10 transition-colors cursor-pointer"
              >
                📥 Export
              </button>
              <button 
                type="button"
                onClick={() => setShowSummary(!showSummary)}
                className="px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider hover:bg-white transition-colors shadow-md cursor-pointer"
              >
                {showSummary ? '📊 Show Chart' : '✨ Summarize Last Meeting'}
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Display Rendering Container */}
        <div className="w-full flex-1">
          {!hasEngaged ? (
            <div className="p-6 text-center border border-white/5 bg-black/20 rounded-2xl space-y-3">
              <p className="text-xs text-slate-400">This workspace stream is empty. Click below to parse channel logs.</p>
              <button onClick={onEngage} className="px-4 py-2 bg-amber-400 text-slate-950 text-xs font-bold rounded-xl uppercase tracking-wider">
                ⚡ Run Extraction
              </button>
            </div>
          ) : !showSummary ? (
            /* Real-Time Graph Component View */
            <div 
              onClick={handleChartInteraction}
              className="bg-[#080b11]/60 border border-white/[0.04] hover:border-amber-400/20 rounded-2xl p-4 flex flex-col space-y-4 relative overflow-hidden transition-colors cursor-pointer h-full justify-between"
            >
              <div className="flex justify-between items-center relative z-10">
                <span className="text-[9px] font-mono tracking-wider text-slate-500">[ CLICK CONTAINER VECTOR TO RE-OPTIMIZE ]</span>
                <span className="text-xs font-mono font-bold text-emerald-400">+{velocitySpeedup}% SPEEDUP</span>
              </div>

              <div className="w-full h-24 relative z-10 my-1">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 500 80" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="v4-glow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path d={chartFill} fill="url(#v4-glow)" className="transition-all duration-500 ease-out" />
                  <path d={chartPath} fill="none" stroke="#fbbf24" strokeWidth="2" className="velocity-stroke-line drop-shadow-[0_0_6px_rgba(251,191,36,0.3)] transition-all duration-500 ease-out" />
                </svg>
              </div>

              <div className="flex justify-between text-[8px] font-mono text-slate-600 border-t border-white/[0.02] pt-2">
                <span>CHAOS PHASE</span>
                <span>NOISE FILTERING</span>
                <span>OPTIMAL ALIGNMENT</span>
              </div>
            </div>
          ) : (
            /* Summary Grid Layout */
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative z-10 w-full animate-fade-in">
              {meetingSummaries.map((data) => (
                <div key={data.id} className="p-3.5 rounded-xl border border-white/5 bg-black/40 flex flex-col justify-between space-y-3 h-full">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border ${data.badgeColor}`}>{data.type}</span>
                      <span className="text-[9px] font-mono text-slate-600">{data.id}</span>
                    </div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wide">{data.title}</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed italic">"{data.body}"</p>
                  </div>
                  <div className="pt-2 border-t border-white/[0.04] text-[10px] text-amber-400 font-medium leading-tight">{data.resolution}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SIDEBAR COLUMN BLOCKS */}
      <div className="space-y-6 flex flex-col justify-between h-full">
        
        {/* AI Q&A Terminal Section */}
        <div className="p-5 rounded-3xl bg-[#0f1422] border border-white/[0.06] shadow-xl space-y-3 flex-1">
          <h3 className="text-[10px] font-bold font-mono tracking-widest text-slate-400 uppercase">🧠 HiveMind AI Engine Q&A</h3>
          <form onSubmit={handleQaSubmit} className="relative">
            <input 
              type="text"
              placeholder="Ask about team, deadlines, progress, tasks..."
              value={qaQuery}
              onChange={(e) => setQaQuery(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors"
            />
            <button type="submit" className="absolute right-3 top-2 text-xs text-amber-400 hover:text-white transition-colors">➔</button>
          </form>
          {qaAnswer && (
            <div className="p-2.5 rounded-xl bg-amber-400/5 border border-amber-400/10 text-[10px] font-mono text-amber-300 animate-fade-in leading-relaxed select-text">
              {qaAnswer}
            </div>
          )}
        </div>

        {/* Smart Reminders Subsystem Module */}
        {hasEngaged && (
          <div className="p-5 rounded-3xl bg-gradient-to-br from-[#121829] to-[#0a0d18] border border-white/[0.08] shadow-xl space-y-3 animate-fade-in">
            <h3 className="text-[10px] font-bold font-mono tracking-widest text-slate-400 uppercase">🔔 Smart Operation Reminders</h3>
            <div className="space-y-1.5">
              {["⚠️ Sarah has 2 unacknowledged auto-assignments", "⏰ Verify deployment endpoint tracking vectors"].map((reminder, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-white/[0.01] border border-white/5 text-[11px] text-slate-300 font-medium">
                  {reminder}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3D Action Component Card Block */}
        <div className="w-full">
          <ExplodingCard />
        </div>
      </div>

    </div>
  );
}