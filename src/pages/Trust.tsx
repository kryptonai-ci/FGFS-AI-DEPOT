import React from 'react';
import { cn } from '../lib/utils';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Search, 
  Activity, 
  Fingerprint,
  Eye,
  AlertTriangle,
  History,
  Radio,
  UserX,
  FileCheck,
  Shield,
  Zap,
  RefreshCw,
  Globe
} from 'lucide-react';
import { mockCampaigns } from '../data/mock';
import { motion } from 'motion/react';

const stats = [
  { label: 'Security Level', value: 'MAXIMUM', color: 'text-emerald-500' },
  { label: 'Live Threats', value: '4 Detected', color: 'text-brand-start' },
  { label: 'Fraud Prevented', value: '1.2M FCFA', color: 'text-blue-500' },
  { label: 'Active Guards', value: '1,240 Nodes', color: 'text-emerald-500' },
];

export default function Trust() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Active Surveillance Banner */}
      <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
           <Radio className="size-4 text-blue-500 animate-pulse" />
           <span className="text-[11px] font-mono text-blue-500 uppercase font-bold tracking-widest">Active Surveillance: Neural Trust Engine Scanning Ecosystem...</span>
        </div>
        <div className="flex gap-4 text-[10px] font-mono text-slate-500">
           <span className="flex items-center gap-1"><div className="size-1.5 bg-emerald-500 rounded-full" /> IP_REPUTATION: CLEAR</span>
           <span className="flex items-center gap-1"><div className="size-1.5 bg-emerald-500 rounded-full" /> PATTERN_MATCH: NOMINAL</span>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Trust Engine Monitor</h1>
          <p className="text-slate-500 text-sm mt-1">AI-powered surveillance, fraud detection, and risk scoring.</p>
        </div>
        <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2">
           <ShieldCheck className="size-4 text-emerald-500" />
           <span className="text-xs font-bold text-emerald-500 uppercase font-mono">System Integrity: 99.8%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50">
            <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest mb-1">{stat.label}</p>
            <p className={cn("text-xl font-bold tracking-tight", stat.color)}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaign Risk Monitor */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50">
          <div className="flex items-center justify-between mb-8">
            <div>
               <h2 className="text-lg font-bold">Campaign Risk Surveillance</h2>
               <p className="text-xs text-slate-500 font-mono uppercase tracking-tighter">Real-time fraud & compliance scoring</p>
            </div>
            <ShieldAlert className="size-5 text-brand-start" />
          </div>

          <div className="space-y-4">
            {mockCampaigns.slice(0, 5).map((campaign) => (
              <div key={campaign.id} className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/60 flex items-center justify-between group hover:border-brand-start/30 transition-all">
                <div className="flex items-center gap-4">
                   <div className={cn(
                     "size-10 rounded-lg flex items-center justify-center border",
                     (campaign.fraudProbability || 0) > 30 ? "bg-red-500/10 border-red-500/20 text-red-500" : "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
                   )}>
                      <Shield className="size-5" />
                   </div>
                   <div>
                      <h4 className="text-sm font-bold text-slate-100">{campaign.title}</h4>
                      <p className="text-[10px] text-slate-500 font-mono uppercase italic">{campaign.category}</p>
                   </div>
                </div>

                <div className="flex items-center gap-8">
                   <div className="text-right">
                      <p className="text-[9px] text-slate-500 font-mono uppercase mb-1">Fraud Prob.</p>
                      <div className="flex items-center gap-2">
                        <div className="h-1 w-24 bg-slate-800 rounded-full overflow-hidden">
                           <div 
                             className={cn(
                               "h-full transition-all duration-1000",
                               (campaign.fraudProbability || 0) > 30 ? "bg-red-500" : "bg-bridge"
                             )} 
                             style={{ width: `${campaign.fraudProbability}%` }} 
                           />
                        </div>
                        <span className={cn(
                          "text-[10px] font-bold font-mono",
                          (campaign.fraudProbability || 0) > 30 ? "text-red-500" : "text-emerald-500"
                        )}>{campaign.fraudProbability}%</span>
                      </div>
                   </div>

                   <div className="flex items-center gap-2">
                      <button className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors border border-slate-700">
                         <Search className="size-4" />
                      </button>
                      {(campaign.fraudProbability || 0) > 30 ? (
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-red-600/10 border border-red-500/20 text-red-500 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-red-500 hover:text-white transition-colors">
                           <Lock className="size-3" /> Freeze
                        </button>
                      ) : (
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-colors">
                           <FileCheck className="size-3" /> Verify
                        </button>
                      )}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Events */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold">Security Pipeline</h2>
            <RefreshCw className="size-4 text-slate-500 animate-spin-slow" />
          </div>

          <div className="flex-1 space-y-6">
             {[
               { icon: Globe, label: 'Geo-Fencing Breach', text: 'Withdrawal attempt from unauthorized region detected.', color: 'text-brand-start' },
               { icon: Fingerprint, label: 'ID Spoofing Fix', text: 'Neural Engine blocked session mutation attempt.', color: 'text-blue-500' },
               { icon: UserX, label: 'Entity Blacklisted', text: 'NGO Alpha flagged for high-velocity transfer.', color: 'text-red-500' },
             ].map((event, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-950/40 border border-slate-800/40">
                   <div className={cn("p-2 rounded-lg bg-slate-900 h-fit", event.color)}>
                      <event.icon className="size-4" />
                   </div>
                   <div>
                      <p className="text-sm font-bold text-slate-200">{event.label}</p>
                      <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{event.text}</p>
                   </div>
                </div>
             ))}
          </div>

          <button className="w-full mt-8 py-3 bg-red-600/10 border border-red-500/30 text-red-500 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-lg shadow-red-900/20">
             Initiate Global Lockdown
          </button>
        </div>
      </div>
    </div>
  );
}
