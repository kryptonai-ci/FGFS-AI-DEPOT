import React from 'react';
import { mockOrganizations } from '../data/mock';
import { cn } from '../lib/utils';
import { 
  Building2, 
  Search, 
  Filter, 
  MoreVertical, 
  Verified, 
  AlertCircle,
  Pause,
  Play,
  TrendingUp,
  Download
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Organizations() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">FGFS Organizations</h1>
          <p className="text-slate-500 text-sm mt-1">Management and monitoring of active NGOs and foundations.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm hover:text-orange-500 transition-colors">
            <Download className="size-4" /> Export Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-black font-bold rounded-lg text-sm transition-colors shadow-lg shadow-orange-600/20">
            <Building2 className="size-4" /> Add New NGO
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap gap-4 p-4 bg-slate-900/40 border border-slate-800 rounded-xl">
        <div className="flex-1 min-w-[300px] flex items-center gap-2 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg group focus-within:border-orange-500/50 transition-colors">
          <Search className="size-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search by NGO name, ID, or location..." 
            className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-slate-600"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono uppercase tracking-widest text-slate-400 hover:text-slate-200">
            <Filter className="size-3" /> Status
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono uppercase tracking-widest text-slate-400 hover:text-slate-200">
            Sort by: Performance
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Total Collecté NGOs', value: '45.8M FCFA', icon: TrendingUp },
          { label: 'Commissions FGFS', value: '2.29M FCFA', icon: Building2 },
          { label: 'Conversion Moyenne', value: '6.4%', icon: TrendingUp },
        ].map((stat, i) => (
          <div key={i} className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex items-center gap-4">
            <div className="size-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-orange-500">
              <stat.icon className="size-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">{stat.label}</p>
              <p className="text-xl font-bold text-slate-200">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Table Section */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/40 overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/80 border-b border-slate-800">
                <th className="px-6 py-4 text-[10px] font-mono uppercase tracking-widest text-slate-500">Organization</th>
                <th className="px-6 py-4 text-[10px] font-mono uppercase tracking-widest text-slate-500">Status</th>
                <th className="px-6 py-4 text-[10px] font-mono uppercase tracking-widest text-slate-500">Total Collected</th>
                <th className="px-6 py-4 text-[10px] font-mono uppercase tracking-widest text-slate-500">Trust Score</th>
                <th className="px-6 py-4 text-[10px] font-mono uppercase tracking-widest text-slate-500">Active Campaign</th>
                <th className="px-6 py-4 text-[10px] font-mono uppercase tracking-widest text-slate-500">Growth</th>
                <th className="px-6 py-4 text-right text-[10px] font-mono uppercase tracking-widest text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {mockOrganizations.map((org, i) => (
                <motion.tr 
                  key={org.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="group hover:bg-slate-900/40 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-slate-400">
                        {org.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-200">{org.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono">ID: {org.id.padStart(4, '0')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border capitalize",
                      org.status === 'verified' && "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
                      org.status === 'active' && "bg-blue-500/10 text-blue-500 border-blue-500/20",
                      org.status === 'suspended' && "bg-red-500/10 text-red-500 border-red-500/20",
                      org.status === 'pending' && "bg-orange-500/10 text-orange-500 border-orange-500/20",
                    )}>
                      {org.status === 'verified' && <Verified className="size-3" />}
                      {org.status === 'suspended' && <AlertCircle className="size-3" />}
                      {org.status}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold">{org.totalCollected.toLocaleString()} FCFA</p>
                    <p className="text-[10px] text-slate-500 font-mono">Commission: {org.fgfsCommissions.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                         <div 
                           className={cn(
                             "h-full rounded-full",
                             org.trustScore > 90 ? "bg-emerald-500" : org.trustScore > 60 ? "bg-orange-500" : "bg-red-500"
                           )}
                           style={{ width: `${org.trustScore}%` }}
                         />
                       </div>
                       <span className="text-[11px] font-mono text-slate-400">{org.trustScore}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="size-6 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 text-xs font-bold">
                        {org.activeCampaigns}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[11px] font-bold flex items-center gap-1",
                      org.growth >= 0 ? "text-emerald-500" : "text-red-500"
                    )}>
                      {org.growth >= 0 ? '+' : ''}{org.growth}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        title={org.status === 'suspended' ? "Resume" : "Suspend"}
                        className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-orange-500 transition-all"
                      >
                        {org.status === 'suspended' ? <Play className="size-4" /> : <Pause className="size-4" />}
                      </button>
                      <button className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition-all">
                        <MoreVertical className="size-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
