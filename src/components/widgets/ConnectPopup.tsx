import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Sparkles, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCMS } from '../../context/cmsContextObject';
import { submitViaFormSubmit } from '../../lib/formSubmit';
import { HoneypotField } from './HoneypotField';

const SESSION_KEY = 'rv_popup_dismissed';

export const ConnectPopup: React.FC = () => {
  const { cms, addLead, popupResetCounter } = useCMS();
  const { popup, contact } = cms.navFooter;
  const location = useLocation();

  // Open on mount when the admin fired "Reset Popup" (counter > 0). The counter
  // only changes while in the admin (this component is unmounted there), so the
  // initializer captures the preview flow without a setState-in-effect.
  const [open, setOpen] = useState(() => popupResetCounter > 0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [goal, setGoal] = useState('Organic SEO & Core Update Growth');
  const [honey, setHoney] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  // QA affordance: append ?no-popup=1 to any URL to suppress the popup.
  const noPopupParam = new URLSearchParams(location.search).get('no-popup') === '1';

  // Escape closes the popup and marks the session dismissed — same as the X
  // button — so the auto-trigger effect cannot re-arm and pop it back open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore storage errors
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Automatic delay-seconds OR scroll-percent trigger on any public page
  useEffect(() => {
    if (!popup.enabled || noPopupParam) return;
    if (location.pathname.startsWith('/admin')) return;

    let alreadyDismissed = false;
    try {
      alreadyDismissed = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      alreadyDismissed = false;
    }
    if (alreadyDismissed || open) return;

    let triggered = false;
    const triggerModal = () => {
      if (triggered) return;
      triggered = true;
      setOpen(true);
    };

    const delayMs = Math.max(1, popup.delaySeconds || 5) * 1000;
    const timer = window.setTimeout(triggerModal, delayMs);

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 120) {
        const pct = (scrollTop / docHeight) * 100;
        if (pct >= (popup.scrollPercent || 50)) {
          triggerModal();
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location.pathname, location.search, popup.enabled, popup.delaySeconds, popup.scrollPercent, open, noPopupParam]);

  const dismissPopup = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);

    const res = await submitViaFormSubmit(contact.formSubmitEmail, {
      source: 'Connect Popup',
      honeypot: honey,
      visitorName: name,
      businessName: website,
      email,
      websiteUrl: website,
      serviceInterest: goal,
      message: `Submitted via quick-connect popup on ${location.pathname}`,
    });

    addLead({
      source: 'Popup',
      visitorName: name,
      businessName: website || '',
      email,
      phoneOrWhatsapp: '',
      websiteUrl: website,
      serviceInterest: goal,
      budgetRange: '',
      message: `Submitted via popup trigger on ${location.pathname}`,
      customAnswers: [],
      deliveryMode: res.isPlaceholderRecipient
        ? 'placeholder-preview'
        : res.endpointUsed === 'honeypot'
          ? 'honeypot'
          : 'formsubmit-live',
    });

    setSubmitting(false);
    setSubmittedMsg(res.notice);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
  };

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    contact.whatsappPrefill
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2240]/45 backdrop-blur-sm p-4"
          onClick={dismissPopup}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-[34px] bg-white border border-blue-100 shadow-[0_32px_90px_-15px_rgba(11,34,64,0.35)]"
          >
            {/* Decorative Top Gradient Curve */}
            <div className="relative bg-gradient-to-br from-[#1D63ED] via-[#2478F8] to-[#38BDF8] px-7 pt-7 pb-8 text-white">
              <button
                type="button"
                onClick={dismissPopup}
                aria-label="Close popup"
                className="absolute top-4 right-4 rounded-full bg-white/15 hover:bg-white/25 p-2 text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Calm, Senior-Led Digital Growth
              </span>
              <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-snug">
                {popup.headline || 'Wanna connect or hire us?'}
              </h2>
              <p className="mt-2 text-sm text-blue-50/95 leading-relaxed">{popup.subtext}</p>
            </div>

            <div className="p-6 sm:p-7">
              {submittedMsg ? (
                <div className="py-4 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B2240]">We’ve got your note!</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{submittedMsg}</p>
                  <button
                    type="button"
                    onClick={dismissPopup}
                    className="rv-pill-btn bg-[#1D63ED] text-white px-6 py-2.5 text-sm font-semibold cursor-pointer"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : (
                <>
                  <form onSubmit={handleSubmit} className="relative space-y-3.5">
                    <HoneypotField value={honey} onChange={setHoney} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name *"
                        className="w-full rounded-2xl bg-blue-50/50 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] placeholder:text-slate-400 focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work Email *"
                        className="w-full rounded-2xl bg-blue-50/50 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] placeholder:text-slate-400 focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="Website URL (optional)"
                        className="w-full rounded-2xl bg-blue-50/50 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] placeholder:text-slate-400 focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                      />
                      <select
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="w-full rounded-2xl bg-blue-50/50 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                      >
                        <option>Organic SEO & Core Update Growth</option>
                        <option>E-E-A-T Content & Digital PR</option>
                        <option>Paid Search (PPC) + CRO</option>
                        <option>Full Digital Marketing Retainer</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="rv-pill-btn w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white py-3.5 text-sm font-bold shadow-[0_12px_28px_-6px_rgba(29,99,237,0.5)] cursor-pointer disabled:opacity-50"
                    >
                      <span>{submitting ? 'Sending via FormSubmit...' : popup.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>

                  <div className="mt-4 pt-4 border-t border-blue-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-3">
                      <Link
                        to="/hire-us"
                        onClick={dismissPopup}
                        className="font-semibold text-[#1D63ED] hover:underline"
                      >
                        Full Hire Us Proposal →
                      </Link>
                      <Link
                        to="/contact"
                        onClick={dismissPopup}
                        className="font-medium text-slate-500 hover:text-[#0B2240]"
                      >
                        Contact Page
                      </Link>
                    </div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={dismissPopup}
                      className="inline-flex items-center gap-1 font-semibold text-emerald-600 hover:text-emerald-700"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Chat</span>
                    </a>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
