import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { useCMS } from '../../context/cmsContextObject';
import { submitViaFormSubmit } from '../../lib/formSubmit';
import { HoneypotField } from '../widgets/HoneypotField';

/**
 * Footer lead magnet: "next core-update briefing" email capture.
 * Delivers through the same honeypot-guarded FormSubmit pipeline as every
 * other form on the site.
 */
export const NewsletterSignup: React.FC = () => {
  const { cms, addLead } = useCMS();
  const [email, setEmail] = useState('');
  const [honey, setHoney] = useState('');
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || sending) return;
    setSending(true);
    const res = await submitViaFormSubmit(cms.navFooter.contact.formSubmitEmail, {
      source: 'Newsletter',
      honeypot: honey,
      visitorName: 'Newsletter subscriber',
      email: email.trim(),
      message: 'Requested the Rank Voyage core-update briefing newsletter.',
    });
    setSending(false);
    setNotice({
      ok: res.ok,
      text: res.ok
        ? "You're on the list — the next briefing lands in your inbox after Google moves the rankings."
        : res.notice,
    });
    if (res.ok) {
      setEmail('');
      addLead({
        source: 'Newsletter',
        visitorName: 'Newsletter subscriber',
        businessName: '',
        email: email.trim(),
        phoneOrWhatsapp: '',
        websiteUrl: '',
        serviceInterest: '',
        budgetRange: '',
        message: 'Requested the core-update briefing newsletter.',
        customAnswers: [],
        deliveryMode: res.isPlaceholderRecipient
          ? 'placeholder-preview'
          : res.endpointUsed === 'honeypot'
            ? 'honeypot'
            : 'formsubmit-live',
      });
    }
  };

  return (
    <div className="mb-12 rounded-[28px] bg-white/5 border border-sky-300/20 p-6 sm:p-7 space-y-4">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
        <div className="max-w-md">
          <div className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
            <Send className="w-5 h-5 text-sky-400 shrink-0" />
            <span>Get the next core-update briefing</span>
          </div>
          <p className="text-xs sm:text-sm text-blue-100/75 mt-1.5 leading-relaxed">
            One focused email when Google moves the rankings — recovery playbooks, no
            filler, unsubscribe anytime.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <HoneypotField value={honey} onChange={setHoney} />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            aria-label="Email address for the briefing newsletter"
            className="w-full sm:w-72 rounded-full bg-[#0D284D]/85 border border-white/18 px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
          />
          <button
            type="submit"
            disabled={sending}
            className="rv-pill-btn inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] px-5 py-2.5 text-xs sm:text-sm font-bold text-white disabled:opacity-60 cursor-pointer shrink-0"
          >
            <span>{sending ? 'Joining…' : 'Join the list'}</span>
          </button>
        </form>
      </div>

      {notice && (
        <div
          role="status"
          className={`rounded-2xl px-4 py-2.5 text-xs font-semibold flex items-center gap-2 border ${
            notice.ok
              ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
              : 'bg-rose-500/15 border-rose-400/40 text-rose-200'
          }`}
        >
          {notice.ok ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{notice.text}</span>
        </div>
      )}
    </div>
  );
};