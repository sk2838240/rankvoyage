import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Lock, ArrowLeft, ShieldCheck, User, KeyRound } from 'lucide-react';
import { motion } from 'framer-motion';
import { verifyCredentials } from '../../lib/adminAuth';

/**
 * Admin sign-in gate backed by hardcoded credentials (adminAuth.ts).
 * Same screen as the online Rank Voyage admin, but the credentials are fixed
 * for every browser instead of being created per-browser.
 */
export const AdminPasscodeGate: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (verifyCredentials(username, password)) {
      onUnlock();
    } else {
      setError('Incorrect username or password.');
    }
  };

  return (
    <div className="min-h-screen rv-ambient-bg flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-md"
      >
        <div className="rv-card p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D63ED] to-[#0EA5E9] text-white shadow-md">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#0B2240]">Admin sign in</h1>
              <p className="text-xs text-slate-500 mt-0.5">
                This locks the editor until you sign in.
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Enter the admin credentials to open the content editor. Edits stay local
            until you publish them.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-username" className="text-xs font-bold text-[#0B2240]">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-username"
                  type="text"
                  autoFocus
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full rounded-2xl border border-blue-200 bg-white pl-10 pr-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="text-xs font-bold text-[#0B2240]">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full rounded-2xl border border-blue-200 bg-white pl-10 pr-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="rv-pill-btn w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-6 py-3.5 text-sm font-bold shadow-[0_16px_35px_-8px_rgba(29,99,237,0.5)] cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Sign in to admin</span>
            </button>
          </form>

          <div className="pt-2 border-t border-blue-100 flex items-center justify-between text-xs">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-500 hover:text-[#1D63ED] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to website</span>
            </Link>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <Compass className="w-3.5 h-3.5" />
              <span>Rank Voyage Admin</span>
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};