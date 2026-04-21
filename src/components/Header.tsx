import { Search, Bell, Settings, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export default function Header() {
  return (
    <header className="h-16 border-b border-white/5 bg-[#030308]/80 backdrop-blur-md px-4 md:px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-6 min-w-0">
        <div className="hidden sm:flex items-center gap-2 text-slate-500 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 focus-within:border-neon-blue/50 transition-colors max-w-xs">
          <Search className="size-4" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent border-none outline-none text-sm w-32 md:w-48 placeholder:text-slate-700 text-white font-mono"
          />
        </div>
        
        <div className="flex items-center gap-4 border-l border-white/5 pl-6 hidden lg:flex">
          <div className="flex flex-col">
            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest leading-none">OS Build</span>
            <span className="text-[10px] font-bold text-slate-200 uppercase mt-0.5">v1.0.5-CYBER</span>
          </div>
          <div className="h-6 w-px bg-white/5" />
          <div className="flex items-center gap-3">
            <div className="size-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none">System Status</span>
              <span className="text-[10px] font-bold text-green-500 uppercase mt-0.5">ONLINE</span>
            </div>
          </div>
          <div className="h-6 w-px bg-white/5" />
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none">Load</span>
            <span className="text-[10px] font-bold text-neon-blue uppercase mt-0.5">🟡 HIGH (82%)</span>
          </div>
          <div className="h-6 w-px bg-white/5" />
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none">Active Alerts</span>
            <span className="text-[10px] font-bold text-neon-pink uppercase mt-0.5 animate-pulse">🔴 3 CRITICAL</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-neon-blue transition-colors group">
          <Bell className="size-5 group-hover:scale-110 transition-transform" />
          <span className="absolute top-2 right-2 size-2 bg-neon-pink rounded-full border-2 border-black" />
        </button>
        <button className="p-2 text-slate-400 hover:text-white transition-colors">
          <Settings className="size-5" />
        </button>
        <div className="h-8 w-px bg-white/5 mx-2" />
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] text-slate-500 font-mono uppercase">Current Session</p>
            <p className="text-xs font-bold text-slate-200">14:24:33 UTC</p>
          </div>
        </div>
      </div>
    </header>
  );
}
