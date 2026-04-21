import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { mockActions } from '../data/mock';
import { cn } from '../lib/utils';

export default function RecommendedActions() {
  const [actions, setActions] = React.useState(mockActions);

  const handleExecute = (id: string) => {
    setActions(prev => prev.map(a => a.id === id ? { ...a, status: 'executed' } : a));
  };

  const handleIgnore = (id: string) => {
    setActions(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="size-4 text-orange-500" />
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">Recommended Actions</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {actions.map((action) => (
            <motion.div
              layout
              key={action.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={cn(
                "p-4 rounded-xl border transition-all flex flex-col justify-between",
                action.status === 'executed' 
                  ? "bg-emerald-950/20 border-emerald-500/30 opacity-60" 
                  : "bg-slate-900/40 border-slate-800 hover:border-orange-500/30"
              )}
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[9px] font-mono text-orange-500 uppercase tracking-widest">Neural Trigger</span>
                  <span className="text-[9px] font-bold text-emerald-500 uppercase px-1.5 py-0.5 bg-emerald-500/10 rounded">{action.impactLabel}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-100">{action.title}</h4>
                <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{action.context}</p>
                <div className="mt-4 p-2 rounded bg-slate-950/40 border border-slate-800/60 flex items-center gap-2">
                  <ArrowRight className="size-3 text-orange-500" />
                  <p className="text-[10px] italic text-slate-300">{action.action}</p>
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                {action.status === 'executed' ? (
                  <div className="w-full py-1.5 flex items-center justify-center gap-2 text-emerald-500 text-[10px] font-bold uppercase tracking-widest bg-emerald-500/10 rounded-lg">
                    <CheckCircle2 className="size-3" /> Executed
                  </div>
                ) : (
                  <>
                    <button 
                      onClick={() => handleExecute(action.id)}
                      className="flex-1 py-1.5 bg-orange-600 text-black text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-orange-500 transition-colors"
                    >
                      Execute
                    </button>
                    <button 
                      onClick={() => handleIgnore(action.id)}
                      className="p-1.5 bg-slate-800 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
                    >
                      <XCircle className="size-4" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
