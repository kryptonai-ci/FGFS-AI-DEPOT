import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../components/AuthProvider';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ShieldAlert, 
  Globe,
  Cpu,
  RefreshCw,
  Terminal,
  Radio
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Login() {
  const { loginWithEmail, user, loading, isAdmin, is2FAVerified, verify2FA } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState<'login' | '2fa'>(location.state?.step || 'login');
  const [isBooting, setIsBooting] = useState(true);
  const [bootText, setBootText] = useState('');
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const from = location.state?.from?.pathname || "/";

  // Boot sequence effect
  useEffect(() => {
    const lines = [
      '> Initializing FGFS OS Core...',
      '> Scanning Neural Links...',
      '> Encrypting Session AES-256...',
      '> System: READY.'
    ];
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < lines.length) {
        setBootText(lines[currentLine]);
        currentLine++;
      } else {
        clearInterval(interval);
        setTimeout(() => setIsBooting(false), 500);
      }
    }, 400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isBooting && user && isAdmin && is2FAVerified) {
      navigate(from, { replace: true });
    } else if (!isBooting && user && isAdmin && !is2FAVerified) {
      setStep('2fa');
    }
  }, [user, isAdmin, is2FAVerified, navigate, from, isBooting]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await loginWithEmail(email, password);
    } catch (err: any) {
      setError('ACCESS DENIED: IDENTITY UNKNOWN');
      setIsSubmitting(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    const code = otp.join('');
    try {
      const success = await verify2FA(code);
      if (success) {
        // Success handled by navigate
      } else {
        setError('VERIFICATION_FAILED: CODE_MISMATCH');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setError('CRITICAL_ERROR: VERIFICATION_OFFLINE');
      setIsSubmitting(false);
    }
  };

  if (isBooting) {
    return (
      <div className="min-h-screen bg-[#030308] flex items-center justify-center font-mono p-6 overflow-y-auto">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-neon-blue">
            <RefreshCw className="size-4 animate-spin" />
            <span className="text-sm font-bold tracking-[0.2em]">{bootText}</span>
          </div>
          <div className="w-64 h-1 bg-slate-900 rounded-full overflow-hidden">
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 2 }}
              className="h-full bg-neon-blue"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030308] flex flex-col items-center justify-center relative overflow-x-hidden overflow-y-auto p-6 font-sans">
      {/* Cyberpunk Environment */}
      <div className="scanline" />
      <div className="cyber-grid" />
      
      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.2, 0],
            scale: [0, 1.2, 0],
            x: Math.random() * 2000 - 1000,
            y: Math.random() * 2000 - 1000
          }}
          transition={{ 
            duration: Math.random() * 10 + 5,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
          className="absolute size-1 bg-neon-blue rounded-full blur-sm"
        />
      ))}

      <div className="relative z-10 w-full max-w-2xl">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-12"
        >
          <div className="inline-block relative mb-4">
             <motion.h1 
               animate={{ filter: ['brightness(1)', 'brightness(1.5)', 'brightness(1)'] }}
               transition={{ duration: 0.1, repeat: Infinity, repeatDelay: 5 }}
               className="font-serif text-6xl md:text-8xl font-black italic tracking-tighter text-neon-blue animate-glitch"
             >
                FGFS <span className="text-neon-pink text-neon">TOWER™</span>
             </motion.h1>
             <div className="absolute -inset-2 bg-neon-blue/20 blur-xl -z-10 rounded-full" />
          </div>
          <p className="text-neon-purple font-mono text-xs uppercase tracking-[0.5em] font-bold">Secure Access // Command Gateway</p>
          <div className="mt-4 flex items-center justify-center gap-6">
             <span className="text-[10px] text-neon-gold font-bold flex items-center gap-1.5 animate-pulse"><Radio className="size-3" /> FGFS // GLOBAL IMPACT ACTIVE</span>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {step === 'login' ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="glass-cyber p-8 md:p-12 rounded-[2.5rem] relative border-neon-blue/20"
            >
              <div className="mb-8">
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-3">
                   <Terminal className="size-5 text-neon-blue" />
                   AUTHENTICATION_REQUIRED
                </h2>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Authorized personnel only. Access level 04 required.</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-neon-blue opacity-50 group-focus-within:opacity-100 transition-opacity" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="IDENTITY@FGFS.IO"
                      className="w-full bg-black/40 border-b-2 border-neon-blue/20 focus:border-neon-blue focus:outline-none py-4 pl-12 pr-4 text-white placeholder:text-slate-700 font-mono text-sm tracking-widest uppercase transition-all"
                    />
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-neon-blue group-focus-within:w-full transition-all duration-500" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-neon-blue opacity-50 group-focus-within:opacity-100 transition-opacity" />
                    <input 
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="ACCESS_KEY"
                      className="w-full bg-black/40 border-b-2 border-neon-blue/20 focus:border-neon-blue focus:outline-none py-4 pl-12 pr-12 text-white placeholder:text-slate-700 font-mono text-sm tracking-widest uppercase transition-all"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-neon-blue opacity-50 hover:opacity-100 transition-opacity"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-neon-blue group-focus-within:w-full transition-all duration-500" />
                  </div>
                </div>

                {error && (
                  <motion.div 
                    initial={{ x: -10 }}
                    animate={{ x: [0, -10, 10, -10, 0] }}
                    className="p-4 bg-neon-pink/10 border border-neon-pink/50 text-neon-pink flex items-center gap-3 font-mono text-[10px] font-bold animate-glitch"
                  >
                    <ShieldAlert className="size-4" />
                    {error}
                  </motion.div>
                )}

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 border-2 border-neon-blue text-neon-blue font-black uppercase tracking-[0.4em] text-xs hover:bg-neon-blue/10 active:scale-95 transition-all relative overflow-hidden group disabled:opacity-50"
                >
                   <span className="relative z-10">{isSubmitting ? <RefreshCw className="size-4 animate-spin mx-auto" /> : 'ENTER CONTROL TOWER'}</span>
                   <div className="absolute inset-0 bg-neon-blue opacity-0 group-hover:opacity-5 transition-opacity" />
                   <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-[100%] transition-all duration-1000" />
                </button>
              </form>

              <div className="mt-12 flex items-center justify-between font-mono text-[8px] text-slate-500 uppercase tracking-widest border-t border-white/5 pt-6">
                 <div className="flex items-center gap-2">
                    <div className="size-1 bg-neon-blue animate-pulse rounded-full" />
                    <span>ENCRYPTION: AES-256</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="size-1 bg-neon-purple animate-pulse rounded-full" />
                    <span>STATUS: SECURE_NODES_UP</span>
                 </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="2fa"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-cyber p-8 md:p-12 rounded-[2.5rem] text-center"
            >
              <div className="mb-10">
                <div className="size-16 bg-neon-gold/10 border border-neon-gold/50 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,215,0,0.2)]">
                   <Cpu className="size-8 text-neon-gold animate-pulse" />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">SECONDARY_VERIFICATION</h2>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.2em]">IDENTIFICATION NEURALE REQUISE</p>
              </div>

              <form onSubmit={handleOtpSubmit} className="space-y-10">
                <div className="flex justify-center gap-3">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      className="size-12 md:size-14 bg-black/40 border-2 border-neon-gold/20 focus:border-neon-gold focus:outline-none rounded-xl text-center text-xl font-bold text-neon-gold transition-all"
                    />
                  ))}
                </div>

                {error && (
                   <div className="text-neon-pink font-mono text-[10px] animate-glitch uppercase font-bold tracking-widest">{error}</div>
                )}

                <div className="space-y-4">
                  <button 
                    type="submit"
                    disabled={isSubmitting || otp.some(d => !d)}
                    className="w-full py-5 bg-neon-gold text-black font-black uppercase tracking-[0.4em] text-xs hover:brightness-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,215,0,0.3)] disabled:opacity-30"
                  >
                    {isSubmitting ? <RefreshCw className="size-4 animate-spin mx-auto" /> : 'VALIDATE_CLEARANCE'}
                  </button>
                  <button 
                    type="button"
                    onClick={() => setStep('login')}
                    className="text-[10px] text-slate-500 hover:text-neon-blue transition-colors font-mono uppercase tracking-widest"
                  >
                    ABORT_LINK_INIT
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 text-center">
           <p className="text-[8px] font-mono text-slate-600 uppercase tracking-[0.5em] font-bold">
              AUTHORIZED PERSONNEL ONLY // UNAUTHORIZED ACCESS PROHIBITED
           </p>
        </div>
      </div>
    </div>
  );
}
