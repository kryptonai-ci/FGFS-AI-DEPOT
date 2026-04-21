import React from 'react';
import { 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  ShieldCheck,
  MoreHorizontal,
  Search,
  CheckCircle2,
  AlertCircle,
  Activity,
  Zap,
  RefreshCcw,
  ShieldAlert,
  Wallet
} from 'lucide-react';
import { mockTransactions } from '../data/mock';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const stats = [
  { label: 'Volume Total (24h)', value: '14.2M FCFA', trend: '+12%', icon: CreditCard, color: 'text-brand-start' },
  { label: 'Retraits Validés', value: '8.5M FCFA', trend: '-2%', icon: ArrowDownRight, color: 'text-blue-500' },
  { label: 'Commissions FGFS', value: '1.2M FCFA', trend: '+15%', icon: Zap, color: 'text-brand-start' },
  { label: 'Success Rate', value: '99.98%', trend: '+0.01%', icon: ShieldCheck, color: 'text-emerald-500' },
];

export default function Finance() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Real-time Reconciliation Alert */}
      <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
           <RefreshCcw className="size-4 text-emerald-500 animate-spin-slow" />
           <span className="text-[11px] font-mono text-emerald-500 uppercase font-bold tracking-widest">Real-time Reconciliation: Systems Synchronized (ABJ/DKR/PAR)</span>
        </div>
        <span className="text-[10px] font-mono text-slate-500">Latency: 42ms</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Finance Control Panel</h1>
          <p className="text-slate-500 text-sm mt-1">Cash flow monitoring, commissions tracking, and audit logs.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-4">
              <div className="text-right">
                 <p className="text-[9px] text-slate-500 font-mono uppercase">Solde FGFS</p>
                 <p className="text-sm font-bold text-brand-start">12,450,000 FCFA</p>
              </div>
              <div className="size-8 rounded-lg bg-brand-start/10 border border-brand-start/20 flex items-center justify-center">
                 <Wallet className="size-4 text-brand-start" />
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
             <div className="flex justify-between items-start">
               <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}>
                 <stat.icon className="size-4" />
               </div>
               <span className={cn(
                 "text-[10px] font-mono px-2 py-0.5 rounded-full border",
                 stat.trend.startsWith('+') ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"
               )}>
                 {stat.trend}
               </span>
             </div>
             <div>
               <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest leading-none mb-1">{stat.label}</p>
               <p className="text-xl font-bold">{stat.value}</p>
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Payout Risk Audit */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold">Payout Risk Scoring</h2>
              <p className="text-xs text-slate-500 font-mono uppercase">Anomaly detection on withdrawals</p>
            </div>
            <ShieldAlert className="size-5 text-brand-start" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-[10px] text-slate-500 font-mono uppercase tracking-widest">
                  <th className="px-6 py-4">Transaction</th>
                  <th className="px-6 py-4 text-center">Risk Score</th>
                  <th className="px-6 py-4 text-right">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {mockTransactions.filter(t => t.type === 'withdrawal').map((tx) => (
                  <tr key={tx.id} className="group hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                       <p className="text-sm font-bold">{tx.amount.toLocaleString()} FCFA</p>
                       <p className="text-[10px] text-slate-500">{tx.timestamp} • {tx.location}</p>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex flex-col items-center">
                          <span className={cn(
                            "text-[10px] font-bold mb-1",
                            (tx.riskScore || 0) > 50 ? "text-red-500" : (tx.riskScore || 0) > 20 ? "text-orange-500" : "text-emerald-500"
                          )}>{tx.riskScore}%</span>
                          <div className="h-1 w-20 bg-slate-800 rounded-full overflow-hidden">
                             <div 
                               className={cn(
                                 "h-full transition-all duration-1000",
                                 (tx.riskScore || 0) > 50 ? "bg-red-500" : (tx.riskScore || 0) > 20 ? "bg-orange-500" : "bg-emerald-500"
                               )} 
                               style={{ width: `${tx.riskScore}%` }} 
                             />
                          </div>
                       </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg transition-colors border border-slate-700">Audit Flow</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Real-time Ticker */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="size-4 text-brand-start animate-pulse" />
            <h2 className="text-lg font-bold">Flow Monitor</h2>
          </div>
          
          <div className="flex-1 space-y-4">
            {mockTransactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="flex justify-between items-center p-3 rounded-xl bg-slate-950/40 border border-slate-800/40">
                 <div>
                   <p className="text-xs font-bold">{tx.amount.toLocaleString()} FCFA</p>
                   <p className="text-[10px] text-slate-500 uppercase font-mono">{tx.type} • {tx.location}</p>
                 </div>
                 <div className={cn(
                   "size-2 rounded-full",
                   tx.status === 'completed' ? "bg-emerald-500" : "bg-orange-500"
                 )} />
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800 space-y-4">
             <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-slate-500">Node Connectivity</span>
                <span className="text-emerald-500">99.9%</span>
             </div>
             <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-slate-500">Anomaly Rate</span>
                <span className="text-brand-start">0.05%</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
