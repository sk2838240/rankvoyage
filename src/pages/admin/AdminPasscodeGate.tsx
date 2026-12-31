import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Lock, KeyRound, ArrowLeft, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { createPasscode, verifyPasscode, isPasscodeConfigured } from '../../lib/adminAuth';

/**
 * Online-style admin passcode gate. First visit creates a passcode that locks
 * the editor in this browser; later visits ask for it. This is a screen lock
 * for browser-local edits — not server-side security.
 */
export const AdminPasscodeGate: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const configured = isPasscodeConfigured();
  const [code, setCode] = useState('');
  const [confirmCode, setConfirmCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (configured) {
      if (verifyPasscode(code)) {
        onUnlock();
      } else {
        setError('That passcode doesn’t match. Try again.');
      }
      return;
    }
    if (code.trim().length < 6) {
      setError('Choose a passcode with at least 6 characters.');
      return;
    }
    if (code !== confirmCode) {
      setError('The two passcodes don’t match.');
      return;
    }
    if (createPasscode(code)) {
      onUnlock();
    } else {
      setError('Could not save the passcode in this browser.');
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
              {configured ? <Lock className="w-6 h-6" /> : <KeyRound className="w-6 h-6" />}
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#0B2240]">
                {configured ? 'Enter your passcode' : 'Create your passcode'}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                {configured
                  ? 'This browser’s admin editor is locked.'
                  : 'This locks the editor in this browser.'}
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {configured
              ? 'Enter the passcode you created to continue editing content.'
              : 'Edits stay local until you publish them. Your passcode is stored only in this browser and acts as a screen lock — it is not server-side security.'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-passcode" className="text-xs font-bold text-[#0B2240]">
                Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                autoFocus
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={configured ? 'Your passcode' : 'At least 6 characters'}
                className="w-full rounded-2xl border border-blue-200 bg-white px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
              />
            </div>

            {!configured && (
              <div className="space-y-1.5">
                <label htmlFor="admin-passcode-confirm" className="text-xs font-bold text-[#0B2240]">
                  Confirm passcode
                </label>
                <input
                  id="admin-passcode-confirm"
                  type="password"
                  value={confirmCode}
                  onChange={(e) => setConfirmCode(e.target.value)}
                  placeholder="Repeat passcode"
                  className="w-full rounded-2xl border border-blue-200 bg-white px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                />
              </div>
            )}

            {error && (
              <p role="alert" className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="rv-pill-btn w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-6 py-3.5 text-sm font-bold shadow-[0_16px_35px_-8px_rgba(29,99,237,0.5)] cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{configured ? 'Unlock admin' : 'Create & enter'}</span>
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