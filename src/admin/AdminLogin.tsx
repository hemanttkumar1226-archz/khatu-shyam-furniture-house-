import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Lock, User, Shield, AlertCircle, ArrowRight } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setErrorMsg('Please enter both username and password.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg(null);
      await login(username, password);
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid login credentials');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#2C1B13] text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#C89B3C]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full bg-[#4A2C1A]/60 border-2 border-[#C89B3C] rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-md relative z-10">
        
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#2C1B13] border-2 border-[#C89B3C] flex items-center justify-center text-[#C89B3C] mb-3 shadow-lg">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-white">
            Shri Khatu Shyam Admin
          </h1>
          <p className="text-xs text-[#D9B96A] uppercase tracking-wider mt-1">
            CMS Management Portal
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-red-900/50 border border-red-500/50 text-red-200 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-[#EFE6DA] uppercase tracking-wider mb-1.5">
              Admin Username
            </label>
            <div className="relative">
              <input
                type="text"
                required
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#2C1B13]/80 border border-[#C89B3C]/40 text-sm text-white placeholder-[#EFE6DA]/40 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
              />
              <User className="w-5 h-5 text-[#C89B3C] absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#EFE6DA] uppercase tracking-wider mb-1.5">
              Admin Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#2C1B13]/80 border border-[#C89B3C]/40 text-sm text-white placeholder-[#EFE6DA]/40 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
              />
              <Lock className="w-5 h-5 text-[#C89B3C] absolute left-3.5 top-3.5" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B96A] text-[#2C1B13] font-bold text-sm hover:brightness-110 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <span>{isSubmitting ? 'Authenticating...' : 'Sign In To Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[#C89B3C]/20 text-center">
          <a href="/" className="text-xs text-[#EFE6DA]/70 hover:text-[#C89B3C] transition-colors">
            &larr; Return to Public Website
          </a>
        </div>

      </div>
    </div>
  );
};
