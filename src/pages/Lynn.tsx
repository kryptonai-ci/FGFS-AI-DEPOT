import React from 'react';
import { mockCampaigns } from '../data/mock';
import { cn } from '../lib/utils';
import { 
  Zap, 
  Search, 
  Filter, 
  ArrowUpRight, 
  AlertTriangle, 
  Rocket, 
  PauseCircle,
  BarChart3,
  ShieldAlert
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Lynn() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="size-12 bg-neon-purple/10 rounded-[1.25rem] flex items-center justify-center border border-neon-purple/30 shadow-[0_0_20px_rgba(188,19,254,0.3)]">
            <Zap className="size-6 text-neon-purple" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">LYNN <span className="text-neon-purple">Campaign Engine</span></h1>
            <p className="text-slate-500 text-sm">Real-time monitoring and active boosting of FGFS campaigns.</p>
          </div>
        </div>
        <div className="flex gap-2 p-1 bg-black/40 border border-white/10 rounded-xl">
           <button className="px-4 py-2 bg-neon-purple text-black text-xs font-black rounded-lg uppercase tracking-widest shadow-lg shadow-neon-purple/20">Monitor</button>
           <button className="px-4 py-2 text-slate-500 hover:text-slate-200 text-xs font-bold rounded-lg uppercase tracking-widest transition-colors">Global Boost</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         <div className="lg:col-span-3 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: 'Cagnottes Monitorées', value: '312', icon: BarChart3, color: 'text-neon-purple' },
                  { label: 'Volume en Cours', value: '85.4M FCFA', icon: Zap, color: 'text-neon-blue' },
                  { label: 'Alertes Suspectes', value: '12', icon: ShieldAlert, color: 'text-neon-pink' },
                ].map((stat, i) => (
                  <div key={i} className="p-6 rounded-[2rem] bg-black/40 border border-white/5 flex items-center justify-between hover:border-white/20 transition-colors">
                     <div>
                       <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest leading-none mb-2">{stat.label}</p>
                       <p className="text-2xl font-bold tracking-tight text-white">{stat.value}</p>
                     </div>
                     <stat.icon className={cn("size-6", stat.color)} />
                  </div>
                ))}
            </div>

            <div className="bg-black/40 border border-white/5 rounded-[2rem] overflow-hidden">
               <div className="p-6 border-b border-white/5 flex justify-between items-center">
                  <h3 className="text-sm font-bold tracking-tight text-white uppercase">Live Campaigns Watch</h3>
                  <div className="flex items-center gap-3">
                     <Search className="size-4 text-slate-600" />
                     <Filter className="size-4 text-slate-600" />
                  </div>
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead className="bg-white/20 border-b border-white/5">
                        <tr>
                          <th className="px-6 py-3 text-[10px] font-mono text-slate-500 uppercase">Titre</th>
                          <th className="px-6 py-3 text-[10px] font-mono text-slate-500 uppercase">Progression</th>
                          <th className="px-6 py-3 text-[10px] font-mono text-slate-500 uppercase">Trust</th>
                          <th className="px-6 py-3 text-[10px] font-mono text-slate-500 uppercase">Statut</th>
                          <th className="px-6 py-3 text-[10px] font-mono text-slate-500 uppercase text-right">Actions</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-white/5">
                        {mockCampaigns.map((camp, i) => (
                           <tr key={camp.id} className="group hover:bg-white/5 transition-colors">
                              <td className="px-6 py-4">
                                 <div>
                                   <p className="text-sm font-bold truncate max-w-[200px] text-slate-200">{camp.title}</p>
                                   <p className="text-[10px] text-slate-500 font-mono uppercase">{camp.orgName}</p>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <div className="w-full min-w-[120px]">
                                    <div className="flex justify-between text-[10px] font-mono mb-1">
                                       <span className="text-slate-400">{camp.amount.toLocaleString()}</span>
                                       <span className="text-slate-600">/ {camp.goal.toLocaleString()}</span>
                                    </div>
                                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                       <div 
                                          className="h-full bg-neon-purple shadow-[0_0_8px_rgba(188,19,254,0.5)]" 
                                          style={{ width: `${camp.progression}%` }} 
                                       />
                                    </div>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <div className={cn(
                                    "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border",
                                    camp.trustScore > 90 
                                      ? "bg-green-500/10 text-green-500 border-green-500/20" 
                                      : camp.trustScore < 30 ? "bg-neon-pink/10 text-neon-pink border-neon-pink/20 font-bold animate-glitch" : "bg-neon-gold/10 text-neon-gold border-neon-gold/20"
                                 )}>
                                    {camp.trustScore}%
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <div className={cn(
                                    "flex items-center gap-2 text-[10px] font-bold uppercase",
                                    camp.status === 'boosted' ? "text-neon-purple" : camp.status === 'suspect' ? "text-neon-pink" : "text-slate-500"
                                 )}>
                                    <div className={cn("size-2 rounded-full", camp.status === 'boosted' ? "bg-neon-purple animate-pulse shadow-[0_0_8px_#BC13FE]" : camp.status === 'suspect' ? "bg-neon-pink" : "bg-slate-500")} />
                                    {camp.status}
                                 </div>
                              </td>
                              <td className="px-6 py-4 text-right">
                                 <div className="flex items-center justify-end gap-2">
                                    <button title="Boost" className="p-1 px-3 bg-neon-purple/10 border border-neon-purple/30 rounded-lg text-neon-purple text-[10px] font-bold uppercase hover:bg-neon-purple hover:text-black transition-all">
                                       Boost
                                    </button>
                                    <button title="Pause" className="p-1.5 hover:bg-neon-pink/10 text-slate-500 hover:text-neon-pink transition-colors">
                                       <PauseCircle className="size-4" />
                                    </button>
                                 </div>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
         </div>

         <div className="space-y-6">
            <div className="p-6 rounded-[2rem] bg-black/40 border border-white/5">
               <div className="flex items-center gap-2 mb-6">
                  <Rocket className="size-4 text-neon-purple" />
                  <h3 className="text-sm font-bold uppercase tracking-widest text-white">Boost Panel</h3>
               </div>
               
               <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-neon-purple/5 border border-neon-purple/20 space-y-2">
                     <p className="text-[10px] font-bold text-neon-purple uppercase tracking-widest">Global Push</p>
                     <p className="text-xs text-slate-400 leading-relaxed">Activez une notification push globale pour les 3 cagnottes top prioritaires.</p>
                     <button className="w-full mt-2 py-2 bg-neon-purple text-black rounded-lg text-xs font-black uppercase tracking-widest hover:brightness-110 shadow-lg shadow-neon-purple/20 transition-all">🚀 Launch Push</button>
                  </div>
                  
                  <div className="p-4 rounded-xl bg-black border border-white/5 flex flex-col gap-3">
                     <label className="text-[10px] font-bold text-slate-500 uppercase">Priorité Catégorie</label>
                     <select className="bg-black/60 border border-white/10 rounded-lg py-2 px-3 text-[11px] outline-none text-slate-300">
                        <option>Santé (Impact MAX)</option>
                        <option>Éducation</option>
                        <option>Environnement</option>
                     </select>
                     <button className="w-full py-2 border border-white/5 text-slate-500 hover:text-white text-xs font-bold rounded-lg transition-colors">Update Radar</button>
                  </div>
               </div>
            </div>

            <div className="p-6 rounded-[2rem] bg-neon-pink/5 border border-neon-pink/20">
               <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="size-4 text-neon-pink" />
                  <h3 className="text-sm font-bold uppercase tracking-widest text-neon-pink">Auto-Flags</h3>
               </div>
               <div className="space-y-3">
                  <div className="p-3 bg-black/40 border border-neon-pink/30 rounded-lg">
                     <p className="text-[10px] font-bold text-neon-pink truncate">UNUSUAL_DONATION_VOLUME</p>
                     <p className="text-[9px] text-neon-pink/60 uppercase font-mono mt-1 tracking-tighter">Cagn: fake_fund_#3</p>
                  </div>
                  <div className="p-3 bg-black/40 border border-neon-pink/30 rounded-lg">
                     <p className="text-[10px] font-bold text-neon-pink truncate">IP_SPOOFING_DETECTED</p>
                     <p className="text-[9px] text-neon-pink/60 uppercase font-mono mt-1 tracking-tighter">Localisation: Unknown</p>
                  </div>
               </div>
               <button className="w-full mt-4 py-2 bg-neon-pink text-black rounded-lg text-[10px] font-black uppercase tracking-widest hover:brightness-110 shadow-lg shadow-neon-pink/20 transition-all">🛡️ Take Control</button>
            </div>
         </div>
      </div>
    </div>
  );
}
