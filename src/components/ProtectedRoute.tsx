import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { motion } from 'motion/react';
import { ShieldAlert } from 'lucide-react';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading, isAdmin, is2FAVerified } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity }}
          className="size-12 border-4 border-brand-start border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-8 text-center">
         <div className="p-6 rounded-3xl bg-red-500/10 border border-red-500/20 mb-6">
            <ShieldAlert className="size-16 text-red-500 animate-pulse" />
         </div>
         <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white mb-4">Access Restricted</h1>
         <p className="text-slate-400 max-w-md mb-8">
           This terminal is reserved for FGFS Super Admins only. Your account lacks the necessary neural clearances.
         </p>
         <button 
           onClick={() => window.location.href = '/login'}
           className="px-8 py-3 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-all"
         >
           Re-authenticate
         </button>
      </div>
    );
  }

  if (!is2FAVerified) {
    return <Navigate to="/login" state={{ from: location, step: '2fa' }} replace />;
  }

  return <>{children}</>;
}
