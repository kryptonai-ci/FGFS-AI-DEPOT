import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Building2, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck,
  Activity,
  Globe as GlobeIcon,
  BarChart3,
  Map as MapIcon,
  Sparkles
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { mockTransactions, mockCampaigns } from '../data/mock';
import { cn } from '../lib/utils';
import RecommendedActions from '../components/RecommendedActions';

const kpis = [
  { label: 'Total Collecté', value: '125M FCFA', trend: '+12.5%', icon: TrendingUp, color: 'text-neon-blue' },
  { label: 'Donateurs Actifs', value: '18,540', trend: '+8.2%', icon: Users, color: 'text-neon-purple' },
  { label: 'Organisations', value: '84', trend: '+3', icon: Building2, color: 'text-neon-gold' },
  { label: 'Cagnottes Live', value: '312', trend: '+42', icon: Zap, color: 'text-neon-pink' },
];

const forecastData = [
  { name: 'Mon', historical: 45, predicted: 45 },
  { name: 'Tue', historical: 52, predicted: 52 },
  { name: 'Wed', historical: 125, predicted: 125 },
  { name: 'Thu', historical: 85, predicted: 85 },
  { name: 'Fri', predicted: 110, historical: null },
  { name: 'Sat', predicted: 135, historical: null },
  { name: 'Sun', predicted: 160, historical: null },
];

export default function Overview() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-[2rem] bg-black/40 backdrop-blur-md border border-white/5 hover:border-neon-blue/30 transition-colors group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <kpi.icon className="size-16" />
            </div>
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-2.5 rounded-xl bg-black border border-white/5", kpi.color)}>
                <kpi.icon className="size-5" />
              </div>
              <span className={cn(
                "text-[10px] font-mono px-2 py-0.5 rounded-full border",
                kpi.trend.startsWith('+') 
                  ? "bg-neon-blue/10 text-neon-blue border-neon-blue/20" 
                  : "bg-red-500/10 text-red-500 border-red-500/20"
              )}>
                {kpi.trend}
              </span>
            </div>
            <h3 className="text-slate-500 text-xs font-mono uppercase tracking-widest">{kpi.label}</h3>
            <p className="text-2xl font-bold text-white mt-1 tracking-tight">{kpi.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Decision Engine Layer */}
      <RecommendedActions />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Forecast Engine */}
        <div className="lg:col-span-2 p-6 rounded-[2rem] bg-black/40 border border-white/5 relative overflow-hidden">
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <Sparkles className="size-4 text-neon-blue animate-pulse" />
            <span className="text-[10px] font-mono text-neon-blue uppercase font-bold">Neural Forecast active</span>
          </div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-white">Forecast Engine</h2>
              <p className="text-xs text-slate-500 font-mono uppercase">Predicted Donations vs. Historical (7D)</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData}>
                <defs>
                  <linearGradient id="colorHistory" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#00D4FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF007A" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF007A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="1 4" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="historical" stroke="#00D4FF" strokeWidth={1} fillOpacity={1} fill="url(#colorHistory)" />
                <Area type="monotone" dataKey="predicted" stroke="#FF007A" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPredicted)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex gap-6 text-[11px] font-mono justify-center border-t border-white/5 pt-4">
             <div className="flex items-center gap-2 text-neon-blue">
               <div className="size-2 bg-neon-blue rounded-full shadow-[0_0_8px_#00D4FF]" /> Historical Data
             </div>
             <div className="flex items-center gap-2 text-neon-pink">
               <div className="size-2 border-2 border-neon-pink border-dashed rounded-full" /> Neural Prediction (+18% est.)
             </div>
          </div>
        </div>

        {/* System Load / Activity */}
        <div className="p-6 rounded-[2rem] bg-black/40 border border-white/5 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Activity className="size-4 text-neon-blue animate-pulse" />
              <h2 className="text-lg font-bold tracking-tight text-white">Active Execution Feed</h2>
            </div>
            <span className="text-[10px] font-mono text-slate-500 uppercase italic">Execution Mode: Semi-Auto</span>
          </div>
          
          <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2">
            {[
              { label: 'AUTO_BOOST_DEPLOYED', context: 'Urgence Nord (+45%)', time: '1m ago', color: 'bg-neon-purple' },
              { label: 'FRAUD_BLOCK_EXECUTED', context: 'IP: 192.168.1.1 (High Risk)', time: '5m ago', color: 'bg-neon-pink' },
              { label: 'RE_ENGAGEMENT_SENT', context: 'Segment: Churn Danger (420 users)', time: '12m ago', color: 'bg-neon-blue' },
              { label: 'OPTIMIZATION_APPLIED', context: 'Home visibility reallocated', time: '1h ago', color: 'bg-emerald-500 font-bold' },
            ].map((log, i) => (
              <div key={i} className="flex items-start gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                <div className={cn("mt-1 size-2 rounded-full shrink-0", log.color.split(' ')[0])} />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <p className="text-[10px] font-bold text-slate-200">{log.label}</p>
                    <span className="text-[9px] font-mono text-slate-600">{log.time}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 uppercase mt-0.5 tracking-tighter italic">{log.context}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 py-2 text-[10px] font-mono uppercase tracking-widest text-slate-500 hover:text-neon-blue border border-white/10 hover:border-neon-blue/30 rounded-xl transition-all">
            Audit Execution Log
          </button>
        </div>
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* National Heatmap (Upgrade) */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50 relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/heatmap/1200/800')] opacity-5 grayscale group-hover:scale-105 transition-transform duration-[10s]" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-lg font-bold tracking-tight">Ecosystem Density Heatmap</h2>
                <p className="text-xs text-slate-500 font-mono uppercase">Activity concentration drill-down</p>
              </div>
              <MapIcon className="size-5 text-brand-start" />
            </div>
            
            <div className="space-y-6">
              {[
                { label: 'Abidjan / Plateau', count: 'High Density', density: 85, color: 'bg-bridge' },
                { label: 'Bouaké / Centre', count: 'Medium Density', density: 45, color: 'bg-brand-start' },
                { label: 'Yamoussoukro', count: 'Low Density', density: 15, color: 'bg-blue-500' },
                { label: 'San Pedro / Port', count: 'Medium Density', density: 32, color: 'bg-brand-start' },
              ].map((item) => (
                <div key={item.label} className="cursor-pointer group/item">
                  <div className="flex justify-between text-[11px] mb-2 font-mono uppercase tracking-wider">
                    <span className="text-slate-300 group-hover/item:text-brand-start transition-colors">{item.label}</span>
                    <span className={cn("font-bold", item.color === 'bg-bridge' ? 'text-brand-end' : item.color.replace('bg-', 'text-'))}>{item.count}</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full transition-all duration-1000", item.color)}
                      style={{ width: `${item.density}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex items-center justify-between">
               <div className="flex gap-4 text-[9px] font-mono text-slate-500">
                  <span className="flex items-center gap-1"><div className="size-2 bg-blue-500 rounded-full" /> Low</span>
                  <span className="flex items-center gap-1"><div className="size-2 bg-brand-start rounded-full" /> Med</span>
                  <span className="flex items-center gap-1"><div className="size-2 bg-bridge rounded-full" /> High</span>
               </div>
               <button className="text-[10px] font-bold text-brand-start uppercase tracking-widest hover:underline decoration-brand-start/50 underline-offset-4">Full National View →</button>
            </div>
          </div>
        </div>

        {/* Active Defense / Risk Radar */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold tracking-tight">Active Defense Engine</h2>
              <p className="text-xs text-slate-500 font-mono uppercase">Campaign Fraud Probability %</p>
            </div>
            <ShieldCheck className="size-5 text-emerald-500" />
          </div>

          <div className="space-y-4">
            {mockCampaigns.map((camp) => (
              <div key={camp.id} className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/40 relative group overflow-hidden">
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <h4 className="text-sm font-semibold">{camp.title}</h4>
                  <div className="flex flex-col items-end">
                    <span className={cn(
                      "text-[9px] font-mono font-bold uppercase",
                      camp.fraudProbability > 50 ? "text-red-500" : camp.fraudProbability > 20 ? "text-orange-500" : "text-emerald-500"
                    )}>
                      Risk: {camp.fraudProbability}%
                    </span>
                    <span className="text-[9px] text-slate-600 font-mono mt-0.5">Confidence: {camp.trustScore}%</span>
                  </div>
                </div>
                {camp.fraudProbability > 50 && (
                   <motion.div 
                     initial={{ x: '100%' }}
                     animate={{ x: 0 }}
                     className="absolute inset-0 bg-red-950/20 flex items-center justify-end px-4 backdrop-blur-[1px]"
                   >
                     <button className="px-3 py-1 bg-red-600 text-white text-[10px] font-bold uppercase rounded-lg hover:bg-red-700 transition-colors">Freeze Campaign</button>
                   </motion.div>
                )}
                <div className="flex items-center gap-4 relative z-10">
                  <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full transition-all duration-1000",
                        camp.fraudProbability > 50 ? "bg-red-500" : "bg-orange-500"
                      )} 
                      style={{ width: `${camp.progression}%` }} 
                    />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">{camp.progression}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Globe({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  );
}
