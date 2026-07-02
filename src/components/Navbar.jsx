import React from 'react';

export default function Navbar({ activeTab, setActiveTab, setIsConsoleOpen, isLoggedIn, user, onLogout }) {
  // Configured page paths map links to maximize space separation parameters
  const navigationRoutes = [
    { id: 'dashboard', label: '📊 Dashboard Overview' },
    { id: 'action-engine', label: '⚡ AI Action Hub' },
    { id: 'analytics', label: '📈 Deep Analytics' }
  ];

  return (
    <nav className="border-b border-white/10 bg-[#0f1422]/80 backdrop-blur-md fixed top-0 left-0 w-full z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Company Title Brand */}
        <div 
          onClick={() => isLoggedIn && typeof setActiveTab === 'function' && setActiveTab('dashboard')} 
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center font-bold text-slate-950 shadow-md transform group-hover:rotate-6 transition-transform">Ω</div>
          <span className="text-lg font-black tracking-tight text-white">HiveMind <span className="text-amber-400 font-medium">AI</span></span>
        </div>

        {/* Stateful Dynamic Workspace Router Links */}
        {isLoggedIn && (
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-semibold uppercase tracking-wider">
            {navigationRoutes.map((route) => (
              <button 
                key={route.id}
                type="button"
                onClick={() => setActiveTab(route.id)}
                className="relative cursor-pointer py-1 bg-transparent border-0 outline-none transition-all duration-200"
              >
                <span className={activeTab === route.id ? 'text-amber-400 font-black' : 'text-slate-400 hover:text-white'}>
                  {route.label}
                </span>
                {activeTab === route.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-400 rounded-full animate-pulse" />
                )}
              </button>
            ))}

            {/* --- ADDED: OPERATOR IDENTITY PROFILE CHIP CARD BLOCK --- */}
            {user?.name && (
              <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl font-mono text-[11px] text-slate-200 shadow-inner select-none">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-slate-400 font-normal">OP:</span>
                <span className="text-white font-bold tracking-wide max-w-[120px] truncate">
                  {user.name}
                </span>
              </div>
            )}

            {/* Logout control trigger */}
            <button 
              type="button"
              onClick={() => { if (typeof onLogout === 'function') onLogout(); }}
              className="px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 text-[11px] font-bold transition-all cursor-pointer"
            >
              Sign Out
            </button>

            {/* Console log slider trigger button */}
            <button 
              type="button"
              onClick={() => { if (typeof setIsConsoleOpen === 'function') setIsConsoleOpen(true); }}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-amber-400 hover:text-slate-950 border border-white/10 text-[11px] font-bold transition-all cursor-pointer relative z-50"
            >
              Terminal Console
            </button>
          </div>
        )}

      </div>
    </nav>
  );
}