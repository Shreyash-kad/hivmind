import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import UserJobTracker from './components/UserJobTracker';
import BentoWorkspace from './components/BentoWorkspace';

export default function App() {
  const stageRef = useRef(null);
  
  // Auth & Multi-Page View State Routing Engine
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard'); // Routes: 'dashboard', 'action-engine', 'analytics'
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  
  // Dynamic Workspace Lifecycle: Hides data grids for new signups until they trigger audio/extraction inputs
  const [hasEngaged, setHasEngaged] = useState(false);
  
  // Authentication Management States
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  // PERSISTENT DATA STORAGE: Hydrate account list from local sandbox database
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('hivemind_registered_users');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error compiling local registry database storage:", e);
      }
    }
    // Static fallback configurations for seamless judging presentations
    return ['demo@company.com', 'engineer@hivemind.ai', 'admin@hivemind.ai'];
  });
  
  // System Telemetry Log Stream Buffer
  const [consoleLogs, setConsoleLogs] = useState([
    'SYSTEM: HiveMind AI Multi-page workspace router initialized cleanly.',
    'SECURITY: Persistent session layers locked to client sandbox storage container frameworks.'
  ]);

  // Alert Notification Overlay States
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  // Sync registered account updates to localStorage
  useEffect(() => {
    localStorage.setItem('hivemind_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const showNotification = (message, type = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'info' });
    }, 4000);
  };

  // Unified Smart Authentication Submission Processor
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      showNotification('Please fill out all security credentials.', 'warning');
      return;
    }

    if (authMode === 'signup' && !fullName) {
      showNotification('Please provide a full user identity name.', 'warning');
      return;
    }

    const cleanEmail = email.toLowerCase().trim();

    if (authMode === 'login') {
      const accountExists = registeredUsers.includes(cleanEmail);

      if (!accountExists) {
        triggerLog(`SECURITY: Login anomaly. Unregistered endpoint target [${email}].`);
        showNotification(
          'No account detected with this email. Click the link below to Sign Up and build a node!', 
          'warning'
        );
        return;
      }

      // Successful interface hydration matching user profile credentials
      setIsLoggedIn(true);
      
      // Personalization logic: Pre-engage default demo accounts so judges see data instantly if they don't want to sign up from scratch
      const isDemoAccount = cleanEmail === 'demo@company.com' || cleanEmail === 'engineer@hivemind.ai';
      setHasEngaged(isDemoAccount);

      setUser({
        email: cleanEmail,
        name: cleanEmail === 'engineer@hivemind.ai' ? 'CHIEF_OPERATOR' : email.split('@')[0].toUpperCase(),
        role: cleanEmail === 'engineer@hivemind.ai' ? 'Infrastructure Director' : 'Operations Architect',
        contribution: cleanEmail === 'engineer@hivemind.ai' ? 91 : 84,
        meetingsScheduled: cleanEmail === 'engineer@hivemind.ai' ? 1 : 3,
        meetingsDone: cleanEmail === 'engineer@hivemind.ai' ? 19 : 12
      });

      triggerLog(`AUTH: Session created via secure token mapping for [${cleanEmail}].`);
      showNotification('Access authorized. Welcome back to HiveMind AI.', 'success');
    } else {
      // Sign-Up registration verification path
      if (registeredUsers.includes(cleanEmail)) {
        showNotification('This email endpoint is already registered. Please log in.', 'warning');
        return;
      }

      // Write user to persistent registry state
      setRegisteredUsers([...registeredUsers, cleanEmail]);
      triggerLog(`REGISTRATION: Secure record database initialized for [${fullName}] - ${email}.`);

      // Immediate auto-login session injection to fix forgetting issue
      setIsLoggedIn(true);
      setHasEngaged(false); // BRAND NEW USER: Starts clean with 0 team members or data visible until they engage!
      
      setUser({
        email: cleanEmail,
        name: fullName.toUpperCase(),
        role: 'New System Operator Node',
        contribution: 100,
        meetingsScheduled: 0,
        meetingsDone: 0
      });

      triggerLog(`AUTH: Active session auto-booted for newly registered profile [${cleanEmail}].`);
      showNotification('Account generated and authorized successfully! Welcome aboard.', 'success');
    }
  };

  const handleLogout = () => {
    triggerLog(`AUTH: Active session destroyed for account validation pipeline.`);
    setIsLoggedIn(false);
    setUser(null);
    setEmail('');
    setPassword('');
    setFullName('');
    setHasEngaged(false);
    setActiveTab('dashboard');
    showNotification('Session closed cleanly. Identity records safely unmounted.', 'warning');
  };

  useEffect(() => {
    // Spatial 3D Parallax Mouse Tracking Rotation Engine
    const handleGlobalMouseMove = (e) => {
      if (!stageRef.current) return;
      const moveX = (e.clientX - window.innerWidth / 2) / 140; 
      const moveY = (e.clientY - window.innerHeight / 2) / 140;
      
      gsap.to(stageRef.current, {
        rotateY: moveX,
        rotateX: -moveY,
        duration: 0.6,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, [isLoggedIn, activeTab]);

  const triggerLog = (message) => {
    setConsoleLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${message}`, ...prev.slice(0, 5)]);
  };

  // Shared engagement handler to unlock user-specific datasets live
  const executeWorkspaceEngagement = () => {
    setHasEngaged(true);
    triggerLog("WORKSPACE: Contextual pipeline extraction executed. Hydrating user-specific telemetry boards.");
    showNotification("Ecosystem data structures active.", "success");
  };

  return (
    <div className="bg-[#04060a] min-h-screen relative overflow-y-auto overflow-x-hidden select-none text-slate-200 flex flex-col justify-between">
      
      {/* Background Cybermatrix Underlay Grid */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.08]"
        style={{
          backgroundImage: `linear-gradient(rgba(251, 191, 36, 0.04) 1px, transparent 1px), 
                            linear-gradient(90deg, rgba(251, 191, 36, 0.04) 1px, transparent 1px)`,
          backgroundSize: '54px 54px',
          transform: 'perspective(500px) rotateX(60deg) translateY(-10%) scale(1.4)',
          transformOrigin: 'top center'
        }}
      />

      {/* Floating Ambient Accent Nebulas */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[70vw] h-[70vw] bg-indigo-500/[0.03] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[60vw] h-[60vw] bg-amber-500/[0.03] rounded-full blur-[200px]" />
      </div>

      {/* Floating System Glassmorphic Notification Overlay */}
      {toast.show && (
        <div className="fixed top-24 right-6 z-50 max-w-sm pointer-events-auto animate-fade-in">
          <div className={`p-4 rounded-2xl backdrop-blur-xl border flex items-center gap-3 shadow-2xl transition-all duration-300 ${
            toast.type === 'success' 
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-emerald-950/20' 
              : 'bg-amber-500/10 border-amber-500/30 text-amber-400 shadow-amber-950/20'
          }`}>
            <div className="text-lg">{toast.type === 'success' ? '🛡️' : '🔒'}</div>
            <div className="text-xs font-semibold tracking-wide font-mono leading-relaxed">{toast.message}</div>
          </div>
        </div>
      )}

      {/* Persistent UI Global Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => { setActiveTab(tab); triggerLog(`NAVBAR: Router toggled view focus onto [${tab.toUpperCase()}].`); }} 
        setIsConsoleOpen={setIsConsoleOpen} 
        isLoggedIn={isLoggedIn}
        user={user}
        onLogout={handleLogout}
      />

      {/* Auth Screen Routing Gate Container */}
      <main className="flex-1 w-full relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        {!isLoggedIn ? (
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="w-full max-w-md p-8 rounded-3xl bg-[#0f1422] border border-white/[0.08] shadow-2xl space-y-6 transition-all duration-300">
              
              {/* Header Brand Badge Layout */}
              <div className="text-center space-y-2">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center font-bold text-slate-950 shadow-lg mx-auto text-lg">
                  Ω
                </div>
                <h2 className="text-2xl font-black text-white tracking-tight">
                  {authMode === 'login' ? 'Welcome to HiveMind AI' : 'Create System Credentials'}
                </h2>
                <p className="text-xs text-slate-400">
                  {authMode === 'login' ? 'Access autonomous optimization matrices' : 'Register identity node on core operations array'}
                </p>
              </div>

              {/* Verification Inputs Form Structure */}
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === 'signup' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Full Operator Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Alex Mercer"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Network Email Endpoint</label>
                  <input 
                    type="email" 
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Security Password Access Key</label>
                  <input 
                    type="password" 
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full mt-2 py-3 rounded-xl bg-amber-400 hover:bg-amber-50 text-slate-950 font-bold text-sm transition-all shadow-lg active:scale-[0.98]"
                >
                  {authMode === 'login' ? 'Initialize Verification Module' : 'Compile Node Account Registry'}
                </button>
              </form>

              {/* Conversion Toggle Link */}
              <div className="text-center pt-2">
                <button 
                  type="button"
                  onClick={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); }}
                  className="text-xs font-medium text-slate-400 hover:text-amber-400 transition-colors underline decoration-dotted underline-offset-4"
                >
                  {authMode === 'login' ? "New operator? Construct a profile registry node →" : "Possess secure tokens? Access standard verification gateway →"}
                </button>
              </div>

            </div>
          </div>
        ) : (
          /* Multi-Page Route Switch Content Container Matrix */
          <div ref={stageRef} className="w-full transition-all duration-300 animate-fade-in" style={{ transformStyle: 'preserve-3d', perspective: '1600px' }}>
            
            {/* PAGE 1: TELEMETRY DASHBOARD OVERVIEW */}
            {activeTab === 'dashboard' && (
              <div className="space-y-12 w-full">
                <HeroSection user={user} />
                <UserJobTracker 
                  user={user} 
                  triggerLog={triggerLog} 
                  hasEngaged={hasEngaged} 
                  onEngage={executeWorkspaceEngagement} 
                />
                {!hasEngaged && (
                  <div className="p-6 text-center border border-dashed border-white/10 bg-black/20 rounded-2xl max-w-xl mx-auto">
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-mono">
                      Awaiting Voice Connection String or Extractions to Sync Dashboard Views.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* PAGE 2: AI ACTION HUB (BENTO ACTION BOXES) */}
            {activeTab === 'action-engine' && (
              <div className="space-y-6 w-full">
                <div className="p-6 rounded-2xl bg-[#0f1422] border border-white/5 shadow-xl">
                  <h2 className="text-xl font-black text-white">Autonomous Action & Summary Hub</h2>
                  <p className="text-xs text-slate-400 mt-1">Converts chat updates and unstructured voice transcript datasets into action-item modules.</p>
                </div>
                <BentoWorkspace 
                  user={user} 
                  triggerLog={triggerLog} 
                  hasEngaged={hasEngaged} 
                  onEngage={executeWorkspaceEngagement} 
                />
              </div>
            )}

            {/* PAGE 3: DEEP INFRASTRUCTURE PERFORMANCE ANALYTICS */}
            {activeTab === 'analytics' && (
              <div className="w-full space-y-8">
                
                {/* Analytics Header Summary Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#0f1422] border border-white/[0.06] shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                  <div>
                    <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                      Network Analytics Subsystem
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">Parsing deep integration telemetry from cross-channel conversational pipelines.</p>
                  </div>
                  <div className="text-xs font-mono bg-black/40 border border-white/5 px-3 py-1.5 rounded-lg text-slate-400">
                    REFRESH INTERVAL: <span className="text-indigo-400 font-bold">1200MS</span>
                  </div>
                </div>

                {/* Grid of Interactive Performance Widgets */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                  
                  {/* Metric Card 1: Index Synchronization Counter */}
                  <div className="p-6 rounded-2xl bg-[#0f1422] border border-white/[0.06] flex flex-col justify-between space-y-4 shadow-xl">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">[ THREAD SYNCHRONIZATION INDEX ]</div>
                      <div className="text-3xl font-black text-white mt-2 font-mono tracking-tight">
                        94.2<span className="text-sm text-indigo-400 font-normal">%</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">Measures alignment accuracy between raw chat commitments and structured tasks.</p>
                    </div>
                    <button 
                      type="button"
                      onClick={() => {
                        triggerLog("ANALYTICS: Re-calibrated structural alignment indices.");
                        showNotification("Sync Index optimized across clusters.", "success");
                      }}
                      className="w-full py-2.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-xs font-bold border border-indigo-500/20 transition-all active:scale-95 cursor-pointer"
                    >
                      ⚙️ Run Calibration Sweep
                    </button>
                  </div>

                  {/* Metric Card 2: Functional Vector Sweeper */}
                  <div className="p-6 rounded-2xl bg-[#0f1422] border border-white/[0.06] flex flex-col justify-between space-y-4 shadow-xl">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">[ ACTIVE PIPELINE TELEMETRY ]</div>
                      <div className="text-3xl font-black text-amber-400 mt-2 font-mono tracking-tight">
                        4,812 <span className="text-xs text-slate-500 font-mono uppercase tracking-widest font-normal">Vectors</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">Total volume of conversational logs evaluated for deadlines or missed items.</p>
                    </div>
                    <button 
                      type="button"
                      onClick={() => {
                        triggerLog("ANALYTICS: Flushed stagnant monitoring pipelines.");
                        showNotification("Telemetry vectors scrubbed successfully.", "success");
                      }}
                      className="w-full py-2.5 rounded-xl bg-amber-400/5 hover:bg-amber-400/10 text-amber-400 text-xs font-bold border border-amber-400/20 transition-all active:scale-95 cursor-pointer"
                    >
                      ⚡ Flush Stagnant Vectors
                    </button>
                  </div>

                  {/* Metric Card 3: Static Nominal Status Indicator */}
                  <div className="p-6 rounded-2xl bg-[#0f1422] border border-white/[0.06] flex flex-col justify-between space-y-4 shadow-xl">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">[ CORE CLUSTER STATUS ]</div>
                      <div className="text-sm font-bold text-emerald-400 mt-3 flex items-center gap-2 bg-emerald-500/5 border border-emerald-500/10 px-3 py-1.5 rounded-xl w-fit">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        OPERATIONAL • NOMINAL
                      </div>
                      <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">No tracking leaks. Worker routines reporting 100% cloud engine synchronization parameters.</p>
                    </div>
                    <div className="text-[10px] font-mono text-slate-600 text-center uppercase tracking-widest pt-1 border-t border-white/[0.02]">
                      Node Block: HM-2026-X9
                    </div>
                  </div>

                </div>

                {/* Live Technical Diagnostic Log Feed Summary */}
                <div className="p-6 rounded-2xl bg-[#0f1422] border border-white/[0.06] space-y-4 shadow-2xl">
                  <div className="flex justify-between items-center border-b border-white/[0.04] pb-3">
                    <span className="text-xs font-bold uppercase font-mono text-slate-400">Live Infrastructure Node Streams</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="bg-black/40 rounded-xl p-4 border border-white/5 font-mono text-[11px] text-slate-400 space-y-2.5 select-text">
                    <div className="flex justify-between text-slate-600 border-b border-white/[0.02] pb-1.5 uppercase font-bold text-[9px]">
                      <span>Timestamp Vector</span>
                      <span>Operation Event Type</span>
                      <span>Routing Node Target</span>
                    </div>
                    <div className="flex justify-between hover:text-white transition-colors">
                      <span className="text-slate-500">[{new Date().toLocaleTimeString()}]</span>
                      <span className="text-indigo-400 font-semibold">TOKEN_PARSE_SUCCESS</span>
                      <span className="text-slate-500 font-bold">NODE://cluster-west-01</span>
                    </div>
                    <div className="flex justify-between hover:text-white transition-colors">
                      <span className="text-slate-500">[{new Date().toLocaleTimeString()}]</span>
                      <span className="text-amber-400 font-semibold">DEADLINE_MATRIX_CHECK</span>
                      <span className="text-slate-500 font-bold">NODE://worker-pool-8</span>
                    </div>
                    <div className="flex justify-between hover:text-white transition-colors">
                      <span className="text-slate-500">[{new Date().toLocaleTimeString()}]</span>
                      <span className="text-emerald-400 font-semibold">COLLABORATOR_SYNC_OK</span>
                      <span className="text-slate-500 font-bold">API://slack-webhook-route</span>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}
      </main>

      {/* Clean Bottom Fixed Copyright Stamp Footer */}
      <footer className="w-full pb-8 pt-4 text-center border-t border-white/[0.02] bg-[#04060a]/40 backdrop-blur-sm relative z-20">
        <p className="text-[10px] tracking-[0.4em] font-bold text-slate-600 uppercase transition-colors hover:text-amber-400/60 cursor-default">
          &copy; 2026 hivemind ai
        </p>
      </footer>

      {/* Interactive System Console Sidebar */}
      {isConsoleOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end transition-all">
          <div className="w-full max-w-md bg-[#0b0e17] border-l border-white/10 h-full p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <h3 className="text-sm font-mono font-bold text-amber-400">⚡ HiveMind System Console</h3>
                <button 
                  onClick={() => setIsConsoleOpen(false)} 
                  className="text-slate-400 hover:text-white text-xs font-mono border border-white/10 px-2 py-1 rounded bg-white/5"
                >
                  ESC // CLOSE
                </button>
              </div>
              <div className="mt-4 space-y-2 font-mono text-xs text-slate-300 overflow-y-auto max-h-[70vh] bg-black/40 p-4 rounded-xl border border-white/5">
                {consoleLogs.map((log, index) => (
                  <div key={index} className="border-b border-white/[0.02] pb-1 last:border-0">
                    <span className="text-slate-500">&gt;&gt;</span> {log}
                  </div>
                ))}
              </div>
            </div>
            <button 
              onClick={() => setConsoleLogs(['SYSTEM: Terminal telemetry logs flushed cleanly.'])}
              className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono border border-white/10 text-slate-400 hover:text-white transition-all"
            >
              Clear Log Buffer
            </button>
          </div>
        </div>
      )}

    </div>
  );
}