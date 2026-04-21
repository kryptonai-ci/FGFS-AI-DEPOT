import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  Zap, 
  ShieldCheck, 
  Wallet, 
  Cpu,
  Radio,
  AlertOctagon,
  LogOut
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { useAuth } from './AuthProvider';

const menuItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/' },
  { icon: Building2, label: 'Organizations', path: '/organisations' },
  { icon: Users, label: 'Donors', path: '/donors' },
  { icon: Zap, label: 'Lynn Engine', path: '/lynn' },
  { icon: ShieldCheck, label: 'Trust System', path: '/trust' },
  { icon: Wallet, label: 'Finance', path: '/finance' },
  { icon: Cpu, label: 'AI Autopilot', path: '/ai' },
  { icon: Radio, label: 'OS Architecture', path: '/os' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-black/80 border-r border-white/5 flex flex-col h-screen overflow-hidden sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="size-8 bg-bridge rounded flex items-center justify-center font-bold text-black border border-white/20 shadow-[0_0_15px_rgba(0,212,255,0.4)]">
          F
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tighter leading-none text-neon-blue">FGFS TOWER™</h1>
          <p className="text-[10px] text-neon-purple font-mono tracking-widest uppercase mt-0.5">Control Terminal</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 custom-scrollbar overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
              isActive 
                ? "bg-neon-blue/10 text-neon-blue border border-neon-blue/20" 
                : "text-slate-500 hover:text-slate-200 hover:bg-white/5 border border-transparent"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon className={cn("size-4", isActive ? "text-neon-blue drop-shadow-[0_0_8px_rgba(0,212,255,0.5)]" : "group-hover:scale-110", "transition-transform")} />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 bg-black/40 space-y-4">
        <div className="px-3 py-3 rounded-xl bg-neon-pink/10 border border-neon-pink/30 group cursor-pointer hover:bg-neon-pink/20 transition-colors">
          <div className="flex items-center gap-3 text-neon-pink">
            <AlertOctagon className="size-5 animate-pulse" />
            <span className="text-sm font-bold uppercase tracking-tight">CRISIS MODE</span>
          </div>
          <p className="text-[10px] text-neon-pink/60 mt-1 uppercase font-mono italic">Critical systems only</p>
        </div>
        
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-black border border-white/5">
          {user?.photoURL ? (
            <img src={user.photoURL} alt={user.displayName || 'User'} className="size-8 rounded-full border border-neon-blue/40 p-0.5" />
          ) : (
            <div className="size-8 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-[10px] font-mono text-neon-blue">
              {user?.email?.substring(0, 2).toUpperCase() || 'SA'}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold truncate text-slate-200 uppercase tracking-tighter">{user?.displayName || 'Super Admin'}</p>
            <p className="text-[9px] text-neon-blue font-mono uppercase animate-pulse">Neural Active</p>
          </div>
          <button 
            onClick={() => logout()}
            className="p-1.5 rounded-lg hover:bg-white/5 text-slate-500 hover:text-neon-pink transition-colors"
          >
            <LogOut className="size-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
