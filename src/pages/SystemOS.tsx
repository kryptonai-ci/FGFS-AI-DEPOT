import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Server, 
  Cpu, 
  Globe, 
  Database, 
  CreditCard, 
  Layout, 
  Zap, 
  Activity, 
  ShieldAlert, 
  Terminal,
  ArrowRight,
  Share2,
  RefreshCw
} from 'lucide-react';
import { cn } from '../lib/utils';
import { mockSystemNodes, mockSystemEvents } from '../data/mock';
import { SystemNode, SystemEvent } from '../types';

export default function SystemOS() {
  const [selectedNode, setSelectedNode] = useState<SystemNode | null>(null);
  const [events, setEvents] = useState<SystemEvent[]>(mockSystemEvents);
  const [isNeuralLinking, setIsNeuralLinking] = useState(false);

  // Simulation of live events
  useEffect(() => {
    const interval = setInterval(() => {
      const newEvent: SystemEvent = {
        id: Math.random().toString(),
        type: ['donation.created', 'payout.validated', 'latency.spike', 'ai.rebalanced'][Math.floor(Math.random() * 4)],
        source: ['Lynn', 'FikoPay', 'NeuralBridge', 'CoreStack'][Math.floor(Math.random() * 4)],
        payload: 'Runtime event captured successfully',
        timestamp: new Date().toLocaleTimeString(),
        severity: Math.random() > 0.8 ? 'warning' : 'info'
      };
      setEvents(prev => [newEvent, ...prev].slice(0, 10));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'experience': return Layout;
      case 'core': return Server;
      case 'fintech': return CreditCard;
      case 'data': return Database;
      case 'ai': return Cpu;
      case 'control': return Zap;
      default: return Globe;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-neon-blue/10 border border-neon-blue/20 rounded text-[10px] font-mono text-neon-blue font-bold tracking-widest uppercase">Version 1.0.5-CYBER</span>
            <span className="px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded text-[10px] font-mono text-green-500 font-bold tracking-widest uppercase">Nodes Synchronized</span>
          </div>
          <h1 className="text-3xl font-black tracking-tighter uppercase italic text-white">FGFS OS <span className="text-neon-pink">Architecture</span></h1>
          <p className="text-slate-500 text-sm mt-1">Full-stack Neural Ecosystem & Data Flows.</p>
        </div>
        <div className="flex gap-4">
           <button 
             onClick={() => setIsNeuralLinking(!isNeuralLinking)}
             className={cn(
               "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all flex items-center gap-2",
               isNeuralLinking 
                 ? "bg-bridge text-white border-white/20 shadow-[0_0_20px_rgba(0,212,255,0.4)]" 
                 : "bg-black/40 text-slate-500 border-white/10 hover:border-neon-blue/50"
             )}
           >
             <Share2 className="size-4" />
             {isNeuralLinking ? 'Neural Link Active' : 'Enable Neural Link'}
           </button>
           <button className="px-4 py-2 bg-black/40 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white hover:border-white/20 transition-all flex items-center gap-2">
             <RefreshCw className="size-4" />
             Cold Reboot
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Architecture Map */}
        <div className="lg:col-span-2 space-y-8">
           <div className="relative p-12 rounded-[2.5rem] bg-black/40 border border-white/5 overflow-hidden">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(0,212,255,0.1)_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
              
              {/* Neural Lines (SVG) */}
              <svg className="absolute inset-0 size-full pointer-events-none">
                 <AnimatePresence>
                   {isNeuralLinking && (
                     <motion.path 
                       initial={{ pathLength: 0, opacity: 0 }}
                       animate={{ pathLength: 1, opacity: 1 }}
                       exit={{ pathLength: 0, opacity: 0 }}
                       transition={{ duration: 1.5, ease: "easeInOut" }}
                       d="M 120,80 L 120,450 M 120,265 L 600,265 M 600,80 L 600,450"
                       stroke="rgba(0,212,255,0.4)"
                       strokeWidth="1"
                       fill="none"
                       strokeDasharray="4 4"
                     />
                   )}
                 </AnimatePresence>
              </svg>

              <div className="relative z-10 grid grid-cols-2 gap-x-24 gap-y-16">
                 {mockSystemNodes.map((node) => {
                    const Icon = getNodeIcon(node.type);
                    return (
                      <motion.div 
                        key={node.id}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setSelectedNode(node)}
                        className={cn(
                          "relative p-6 rounded-2xl border transition-all cursor-pointer group",
                          selectedNode?.id === node.id 
                            ? "bg-black/60 border-neon-blue shadow-[0_0_30px_rgba(0,212,255,0.1)]" 
                            : "bg-black/40 border-white/10 hover:border-white/20"
                        )}
                      >
                         <div className="flex items-start justify-between mb-4">
                            <div className={cn(
                              "p-3 rounded-xl border",
                              selectedNode?.id === node.id ? "bg-bridge text-white border-white/10" : "bg-black text-slate-500 border-white/5"
                            )}>
                               <Icon className="size-6" />
                            </div>
                            <div className="text-right">
                               <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest italic">{node.type}</p>
                               <div className="flex items-center gap-2 mt-1">
                                  <div className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                                  <span className="text-[10px] font-bold text-green-500 font-mono">NODE_OK</span>
                                </div>
                            </div>
                         </div>
                         
                         <h3 className="text-sm font-bold text-slate-200 tracking-tight">{node.label}</h3>
                         <p className="text-[11px] text-slate-500 mt-1 leading-relaxed line-clamp-1">{node.description}</p>
                         
                         <div className="mt-6 flex items-center justify-between">
                            <div className="flex-1 max-w-[100px] space-y-1">
                               <div className="flex justify-between text-[9px] font-mono text-slate-500">
                                  <span>LOAD</span>
                                  <span>{node.load}%</span>
                               </div>
                               <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                  <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${node.load}%` }}
                                    className={cn("h-full", node.load > 80 ? "bg-neon-pink" : "bg-neon-blue")} 
                                  />
                               </div>
                            </div>
                            <ArrowRight className="size-4 text-slate-600 group-hover:text-neon-blue group-hover:translate-x-1 transition-all" />
                         </div>

                         {/* Pulse effect if selected */}
                         {selectedNode?.id === node.id && (
                           <motion.div 
                             layoutId="nodePulse"
                             className="absolute inset-0 border-2 border-neon-blue rounded-2xl"
                             initial={{ opacity: 0.5, scale: 1 }}
                             animate={{ opacity: 0, scale: 1.1 }}
                             transition={{ duration: 1, repeat: Infinity }}
                           />
                         )}
                      </motion.div>
                    );
                 })}
              </div>
           </div>

           {/* System Console */}
           <div className="p-6 rounded-[2.5rem] bg-black/40 border border-white/5 font-mono overflow-hidden">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/5">
                 <div className="flex items-center gap-3">
                    <Terminal className="size-4 text-neon-blue" />
                    <span className="text-xs font-bold text-slate-300 tracking-tighter uppercase">FGFS OS Kernel Log</span>
                 </div>
                 <div className="flex gap-2">
                    <div className="size-2 rounded-full bg-neon-pink" />
                    <div className="size-2 rounded-full bg-neon-gold" />
                    <div className="size-2 rounded-full bg-neon-blue" />
                 </div>
              </div>
              <div className="space-y-2 h-48 overflow-y-auto custom-scrollbar text-[11px]">
                 {events.map((event) => (
                   <div key={event.id} className="flex gap-4 group">
                      <span className="text-slate-600">[{event.timestamp}]</span>
                      <span className={cn(
                        "font-bold uppercase",
                        event.severity === 'critical' ? "text-neon-pink" : event.severity === 'warning' ? "text-neon-gold" : "text-neon-blue"
                      )}>{event.type}</span>
                      <span className="text-slate-500 italic">source: {event.source}</span>
                      <span className="text-slate-400 group-hover:text-white transition-colors">{event.payload}</span>
                   </div>
                 ))}
                 <div className="flex gap-2 text-green-500 animate-pulse">
                    <span>{'>'}</span>
                    <span>Waiting for system hardware interrupts...</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Node Inspector */}
        <div className="space-y-6">
           <AnimatePresence mode="wait">
             {selectedNode ? (
               <motion.div 
                 key={selectedNode.id}
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="p-8 rounded-[2.5rem] bg-black/60 border border-white/5"
               >
                  <div className="flex items-center gap-4 mb-8">
                     <div className="p-4 rounded-2xl bg-neon-blue text-black shadow-lg shadow-neon-blue/20">
                        {React.createElement(getNodeIcon(selectedNode.type), { className: "size-8" })}
                     </div>
                     <div>
                        <h2 className="text-xl font-black italic uppercase tracking-tighter text-white">{selectedNode.label}</h2>
                        <p className="text-xs font-mono text-slate-500">UID: {selectedNode.id}</p>
                     </div>
                  </div>

                  <div className="space-y-8">
                     <div className="space-y-4">
                        <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Technical Description</h4>
                        <p className="text-sm text-slate-300 leading-relaxed font-serif italic">
                           {selectedNode.description}. Layer integrated via event-bus orchestration using FGFS Core protocols.
                        </p>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-black border border-white/5 text-center">
                           <p className="text-[9px] font-mono text-slate-500 uppercase mb-1">Health State</p>
                           <p className="text-xs font-bold text-green-500 uppercase">Synchronized</p>
                        </div>
                        <div className="p-4 rounded-xl bg-black border border-white/5 text-center">
                           <p className="text-[9px] font-mono text-slate-500 uppercase mb-1">Latency</p>
                           <p className="text-xs font-bold text-neon-blue uppercase">12ms</p>
                        </div>
                     </div>

                     <div className="space-y-4">
                        <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Node Controls</h4>
                        <div className="space-y-2">
                           <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">Flush L3 Cache</button>
                           <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">Force Re-Sync</button>
                           <button className="w-full py-3 bg-neon-pink/10 hover:bg-neon-pink/20 text-neon-pink border border-neon-pink/30 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">Isolation Mode</button>
                        </div>
                     </div>
                  </div>
               </motion.div>
             ) : (
               <div className="h-full flex flex-col items-center justify-center p-12 text-center rounded-[2.5rem] bg-black/20 border-2 border-dashed border-white/5">
                  <div className="p-6 rounded-full bg-black/40 mb-6">
                     <Globe className="size-12 text-slate-700 animate-spin-slow" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Select a Node to inspect</h3>
                  <p className="text-xs text-slate-600 mt-2 max-w-[200px]">Click on any architectural node to view real-time metrics and controls.</p>
               </div>
             )}
           </AnimatePresence>

           <div className="p-6 rounded-[2rem] bg-neon-blue/5 border border-neon-blue/20">
              <div className="flex items-center gap-3 mb-4">
                 <ShieldAlert className="size-5 text-neon-blue" />
                 <h3 className="text-sm font-bold uppercase tracking-widest text-neon-blue">Security Guard</h3>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
                 All data packets traversing the Control Layer are signed with FGFS Neural Keys. Anomalies trigger automatic isolation.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
