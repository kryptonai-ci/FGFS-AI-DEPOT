import React from 'react';
import { 
  Users, 
  Target, 
  TrendingUp, 
  ArrowUpRight, 
  Search, 
  Filter, 
  Download,
  Zap,
  UserCheck,
  Brain,
  Mail,
  MoreHorizontal,
  AlertTriangle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { mockDonors } from '../data/mock';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const stats = [
  { label: 'Donateurs Uniques', value: '18,240', trend: '+12%', icon: Users },
  { label: 'Rétention Rate', value: '74%', trend: '+5%', icon: UserCheck },
  { label: 'Average LTV', value: '145k FCFA', trend: '+18%', icon: TrendingUp },
  { label: 'Predicted Churn', value: '4.2%', trend: '-1.5%', icon: AlertTriangle },
];

export default function Donors() {
  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-slate-800 text-slate-300">
                <stat.icon className="size-4" />
              </div>
              <span className={cn(
                "text-[10px] font-mono px-2 py-0.5 rounded-full border",
                stat.trend.startsWith('+') ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"
              )}>
                {stat.trend}
              </span>
            </div>
            <p className="text-slate-500 text-xs font-mono uppercase tracking-widest">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Segmentation IA & LTV Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50">
           <div className="flex items-center justify-between mb-8">
             <div>
                <h2 className="text-lg font-bold">Segmentation Engine (NEURAL_LTV)</h2>
                <p className="text-xs text-slate-500 font-mono uppercase">AI-driven donor value analysis</p>
             </div>
             <Brain className="size-5 text-purple-500" />
           </div>
           
           <div className="space-y-6">
             {mockDonors.slice(0, 3).map((donor) => (
                <div key={donor.id} className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/60 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="size-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-slate-400">
                        {donor.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-200">{donor.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono uppercase">LTV: {donor.ltv?.toLocaleString()} FCFA</p>
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-8">
                      <div className="text-right">
                         <p className="text-[9px] text-slate-500 font-mono uppercase mb-1">Churn Risk</p>
                         <div className="flex items-center gap-2">
                           <div className="h-1.5 w-24 bg-slate-800 rounded-full overflow-hidden">
                             <div 
                               className={cn(
                                 "h-full transition-all duration-1000",
                                 (donor.churnProbability || 0) > 50 ? "bg-red-500" : (donor.churnProbability || 0) > 20 ? "bg-orange-500" : "bg-emerald-500"
                               )} 
                               style={{ width: `${donor.churnProbability}%` }} 
                             />
                           </div>
                           <span className={cn(
                             "text-[10px] font-bold font-mono",
                             (donor.churnProbability || 0) > 50 ? "text-red-500" : (donor.churnProbability || 0) > 20 ? "text-orange-500" : "text-emerald-500"
                           )}>{donor.churnProbability}%</span>
                         </div>
                      </div>
                      
                      {(donor.churnProbability || 0) > 20 ? (
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-orange-600/10 border border-orange-500/20 text-orange-500 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-orange-500 hover:text-black transition-all">
                           <Mail className="size-3" /> Re-engage
                        </button>
                      ) : (
                        <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-lg text-[10px] font-bold uppercase tracking-widest cursor-default">
                          Stable VIP
                        </div>
                      )}
                   </div>
                </div>
             ))}
           </div>
           
           <button className="w-full mt-6 py-2 text-[10px] font-mono uppercase tracking-widest text-slate-500 hover:text-orange-500 border border-slate-800 hover:border-orange-500/30 rounded-lg transition-all">
             Full Segmentation Report
           </button>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50">
           <div className="flex items-center justify-between mb-8">
             <div>
                <h2 className="text-lg font-bold">Top Donors</h2>
                <p className="text-xs text-slate-500 font-mono uppercase italic">VIP Leaderboard</p>
             </div>
             <Zap className="size-5 text-orange-500" />
           </div>

           <div className="space-y-4">
             {mockDonors.sort((a,b) => (b.totalDonated - a.totalDonated)).map((donor, i) => (
                <div key={donor.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/20 transition-colors">
                   <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-slate-600 w-4">{i + 1}.</span>
                      <p className="text-xs font-semibold text-slate-300">{donor.name}</p>
                   </div>
                   <p className="text-xs font-bold text-orange-500">{donor.totalDonated.toLocaleString()} FCFA</p>
                </div>
             ))}
           </div>
        </div>
      </div>

      {/* Donor Management Table */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <h2 className="text-xl font-bold tracking-tight text-white">Base Donateurs</h2>
          <div className="flex gap-2">
             <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-500" />
               <input 
                 className="bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-slate-700 w-64" 
                 placeholder="Search donor..."
               />
             </div>
             <button className="p-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition-colors">
               <Filter className="size-4" />
             </button>
             <button className="flex items-center gap-2 px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-300 text-sm font-medium hover:text-white transition-colors">
               <Download className="size-4" /> Export
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] text-slate-500 font-mono uppercase tracking-widest bg-slate-800/10">
                <th className="px-6 py-4 font-medium">Donor</th>
                <th className="px-6 py-4 font-medium">Segment</th>
                <th className="px-6 py-4 font-medium text-right">Frequency</th>
                <th className="px-6 py-4 font-medium text-right">Total Donated</th>
                <th className="px-6 py-4 font-medium text-right">Prediction</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {mockDonors.map((donor) => (
                <tr key={donor.id} className="hover:bg-slate-800/20 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-200">{donor.name}</p>
                    <p className="text-[10px] text-slate-600 mt-0.5 italic">Last: {donor.lastActivity}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full border",
                      donor.segment === 'VIP' ? "bg-orange-500/10 text-orange-500 border-orange-500/20" : "bg-blue-500/10 text-blue-500 border-blue-500/20"
                    )}>
                      {donor.segment}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-[11px] font-mono text-slate-500 uppercase">{donor.frequency}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p className="font-bold text-slate-200">{donor.totalDonated.toLocaleString()} FCFA</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <span className={cn(
                       "text-[10px] font-bold",
                       (donor.churnProbability || 0) > 50 ? "text-red-500 shrink-0" : "text-emerald-500 shrink-0"
                     )}>
                       {(donor.churnProbability || 0) > 50 ? 'Churn Risk' : 'Retained'}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-500 hover:text-orange-500 transition-colors">
                       <MoreHorizontal className="size-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
