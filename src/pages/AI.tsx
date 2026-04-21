import React from 'react';
import { mockInsights } from '../data/mock';
import { cn } from '../lib/utils';
import { 
  Cpu, 
  Lightbulb, 
  Zap, 
  BarChart, 
  RefreshCcw, 
  Rocket, 
  BrainCircuit,
  Settings2,
  Sparkles,
  Command,
  Play,
  ShieldAlert,
  Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AIPage() {
  const [autoMode, setAutoMode] = React.useState('semi'); // assisted, semi, full

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Global Command Center */}
      <section className="p-1 px-1 bg-bridge rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(234,88,12,0.2)]">
        <div className="p-8 bg-slate-950 rounded-[22px] border border-brand-start/30 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-start/5 to-transparent opacity-50" />
          <div className="relative z-10 space-y-2">
             <div className="flex items-center gap-2 text-brand-start bg-brand-start/10 border border-brand-start/20 px-3 py-1 rounded-full w-fit">
                <Command className="size-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Global Command Protocol</span>
             </div>
             <h2 className="text-3xl font-black tracking-tight text-white italic">NEURAL ORCHESTRATION</h2>
             <p className="text-slate-400 text-sm max-w-lg">One-click execution for national impact waves and emergency surges.</p>
          </div>
          
          <div className="relative z-10 flex flex-wrap gap-4">
             <button className="px-6 py-4 bg-bridge hover:opacity-90 text-black font-black uppercase tracking-widest text-xs rounded-2xl transition-all shadow-xl shadow-brand-start/20 active:scale-95 flex items-center gap-3">
                <Rocket className="size-5" /> Launch National Wave
             </button>
             <button className="px-6 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-black uppercase tracking-widest text-xs rounded-2xl transition-all active:scale-95 flex items-center gap-3">
                <Target className="size-5" /> Donation Surge
             </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           {/* Autonomy Modes Selector */}
           <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
              <div className="flex items-center justify-between mb-8">
                <div>
                   <h3 className="text-sm font-black uppercase tracking-widest text-slate-500 mb-1">Execution Autonomy</h3>
                   <p className="text-xs text-slate-400">Select the permission level for neural actions</p>
                </div>
                 <BrainCircuit className="size-5 text-brand-start" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 {[
                   { id: 'assisted', label: 'ASSISTED', desc: 'AI suggests → Admin validates', icon: Lightbulb, color: 'text-blue-400' },
                   { id: 'semi', label: 'SEMI-AUTO', desc: 'AI executes minor actions', icon: Zap, color: 'text-brand-start' },
                   { id: 'full', label: 'FULL AUTO', desc: 'AI runs ecosystem autonomously', icon: Sparkles, color: 'text-emerald-400' },
                 ].map((mode) => (
                   <button
                     key={mode.id}
                     onClick={() => setAutoMode(mode.id)}
                     className={cn(
                       "p-4 rounded-xl border text-left transition-all relative overflow-hidden group",
                       autoMode === mode.id 
                         ? "bg-slate-950 border-brand-start/50 ring-1 ring-brand-start/30" 
                         : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
                     )}
                   >
                     {autoMode === mode.id && <motion.div layoutId="active-bg" className="absolute inset-0 bg-brand-start/5" />}
                     <div className={cn("p-2 rounded-lg bg-slate-800 w-fit mb-3 transition-colors", autoMode === mode.id ? mode.color : "text-slate-500")}>
                        <mode.icon className="size-4" />
                     </div>
                     <p className={cn("text-xs font-black tracking-widest leading-none mb-1", autoMode === mode.id ? "text-slate-100" : "text-slate-500")}>{mode.label}</p>
                     <p className="text-[10px] text-slate-500">{mode.desc}</p>
                   </button>
                 ))}
              </div>
           </div>

           {/* Insights Board */}
           <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center gap-2 mb-2">
                 <Sparkles className="size-4 text-brand-start" />
                 <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">Neural Intelligence Stream</h3>
              </div>
              {mockInsights.map((insight, i) => (
                <motion.div 
                   key={insight.id}
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className={cn(
                     "p-6 rounded-2xl border flex items-start gap-6 group transition-all relative overflow-hidden",
                     insight.type === 'risk' ? "bg-red-950/10 border-red-900/30" : 
                     insight.type === 'optimization' ? "bg-orange-950/10 border-orange-900/30" : 
                     "bg-blue-950/10 border-blue-900/30"
                   )}
                >
                   <div className={cn(
                     "size-12 rounded-xl flex items-center justify-center shrink-0 border",
                     insight.type === 'risk' ? "bg-red-500/10 border-red-500/20 text-red-500" : 
                     insight.type === 'optimization' ? "bg-brand-start/10 border-brand-start/20 text-brand-start" : 
                     "bg-blue-500/10 border-blue-500/20 text-blue-500"
                   )}>
                      {insight.type === 'risk' ? <ShieldAlert className="size-6" /> : <Lightbulb className="size-6" />}
                   </div>
                   <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold tracking-tight">{insight.title}</h3>
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest border",
                          insight.impact === 'high' ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-slate-800 text-slate-500 border-slate-700"
                        )}>
                          Impact: {insight.impact}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed mb-4">{insight.description}</p>
                      <div className="flex items-center gap-3">
                         <button className="px-4 py-1.5 bg-bridge text-black rounded-lg text-xs font-bold hover:opacity-90 transition-all uppercase tracking-widest flex items-center gap-2">
                           <Play className="size-3" /> {insight.actionLabel}
                         </button>
                         <button className="px-4 py-1.5 bg-slate-900 text-slate-400 border border-slate-800 rounded-lg text-xs font-bold hover:text-slate-200 transition-all uppercase tracking-widest">
                           Ignore
                         </button>
                      </div>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>

        <div className="space-y-6">
           {/* Real-time Automation Monitor */}
           <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
              <div className="flex items-center gap-2 mb-8">
                 <RefreshCcw className="size-5 text-brand-start animate-spin-slow" />
                 <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">Execution Pipeline</h3>
              </div>
              
              <div className="space-y-6">
                 {[
                   { label: 'Auto-Boost Protocol', active: true, load: 85 },
                   { label: 'Fraud Defense Shield', active: true, load: 12 },
                   { label: 'Donor Churn Optimizer', active: false, load: 0 },
                 ].map((pipe) => (
                   <div key={pipe.label} className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-mono uppercase">
                         <span className="text-slate-400">{pipe.label}</span>
                         <span className={pipe.active ? "text-emerald-500" : "text-slate-600"}>{pipe.active ? 'ACTIVE' : 'IDLE'}</span>
                      </div>
                      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                         <div className={cn("h-full transition-all duration-1000", pipe.active ? "bg-bridge" : "bg-slate-700")} style={{ width: `${pipe.load}%` }} />
                      </div>
                   </div>
                 ))}

                 <div className="pt-6 border-t border-slate-800">
                    <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/60">
                       <p className="text-[10px] text-slate-500 font-mono uppercase mb-4">Pipeline Stats</p>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="text-center">
                             <p className="text-xl font-bold">142</p>
                             <p className="text-[9px] text-slate-600 uppercase">Actions Run</p>
                          </div>
                          <div className="text-center">
                             <p className="text-xl font-bold text-emerald-500">99.8%</p>
                             <p className="text-[9px] text-slate-600 uppercase">Accuracy</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-800 text-white relative overflow-hidden group">
              <Sparkles className="absolute top-0 right-0 size-24 text-white/10 -rotate-12 translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform" />
              <div className="relative z-10">
                 <h3 className="text-lg font-black uppercase tracking-tighter italic">NEURAL LTV PREDICTOR</h3>
                 <p className="text-xs font-medium text-white/70 mt-2 mb-6">Analysing donor behavior patterns to predict next 30-day social impact. Current prediction: **+18.5% Growth**.</p>
                 <div className="flex items-center gap-2 text-[10px] font-bold uppercase border-t border-white/10 pt-4">
                    <RefreshCcw className="size-3 animate-spin-slow" />
                    Calculating LTV Projections...
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
