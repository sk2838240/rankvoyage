import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { useCMS } from '../../context/cmsContextObject';
import { NewsletterSignup } from './NewsletterSignup';

export const Footer: React.FC = () => {
  const { cms, triggerPopupNow } = useCMS();
  const {
    brandName,
    brandSubtext,
    footerTagline,
    footerCopyright,
    footerNotes,
    footerColumns,
    contact,
  } = cms.navFooter;

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    contact.whatsappPrefill
  )}`;

  return (
    <footer className="relative mt-16 overflow-hidden bg-gradient-to-b from-[#0D284D] via-[#0B2240] to-[#07182E] text-white">
      {/* Top Curved Wave Transition */}
      <div className="w-full overflow-hidden leading-none pointer-events-none select-none -mt-px">
        <svg
          viewBox="0 0 1440 74"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-14 md:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V32C1200 74 960 74 720 38C480 2 240 2 0 42V0Z"
            fill="#F6FAFF"
          />
        </svg>
      </div>

      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-14">
        {/* Comfy Top Horizon Banner */}
        <div className="mb-14 rounded-[32px] bg-gradient-to-r from-[#153B73]/90 via-[#1B4C94]/85 to-[#12457A]/90 border border-sky-300/20 p-7 sm:p-10 shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 border border-sky-300/25 px-3.5 py-1 text-xs font-semibold text-sky-200 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Ready for Calm, Compounding Search Growth?
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Let’s map your next 90 days of organic & paid revenue.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/hire-us"
              className="rv-pill-btn inline-flex items-center gap-2 bg-white text-[#0B2240] hover:bg-sky-50 px-6 py-3.5 text-sm font-bold shadow-lg"
            >
              <span>Hire Rank Voyage</span>
              <ArrowUpRight className="w-4 h-4 text-[#1D63ED]" />
            </Link>
            <button
              type="button"
              onClick={triggerPopupNow}
              className="rv-pill-btn inline-flex items-center gap-2 bg-sky-400/15 hover:bg-sky-400/25 text-sky-100 border border-sky-300/30 px-5 py-3.5 text-sm font-semibold cursor-pointer"
            >
              <span>Quick Connect Popup</span>
            </button>
          </div>
        </div>

        {/* Newsletter lead magnet */}
        <NewsletterSignup />

        {/* Main Footer Grid: Brand + Contact Details + Independent Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D63ED] to-[#38BDF8] text-white shadow-lg">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xl font-extrabold tracking-tight text-white">{brandName}</div>
                {brandSubtext && (
                  <div className="text-xs font-medium text-sky-300">{brandSubtext}</div>
                )}
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-blue-100/80 max-w-md">{footerTagline}</p>

            {/* Editable Contact Details */}
            <div className="space-y-2.5 pt-1 text-sm text-blue-100/85">
              <a
                href={`tel:${contact.phoneHref}`}
                className="flex items-center gap-2.5 hover:text-sky-300 transition"
              >
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{contact.phoneDisplay}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-sky-300 transition"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp: +{contact.whatsappNumber}</span>
              </a>
              <a
                href={`mailto:${contact.publicEmail}`}
                className="flex items-center gap-2.5 hover:text-sky-300 transition"
              >
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{contact.publicEmail}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{contact.officeAddress}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-blue-200/70">
                <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{contact.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Independent Footer Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {footerColumns.map((col) => (
              <div key={col.id} className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((lnk) => {
                    const isExternal = lnk.path.startsWith('http');
                    return (
                      <li key={lnk.id}>
                        {isExternal ? (
                          <a
                            href={lnk.path}
                            target={lnk.openInNewTab ? '_blank' : undefined}
                            rel={lnk.openInNewTab ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-1 text-sm text-blue-100/80 hover:text-white hover:translate-x-0.5 transition-all"
                          >
                            <span>{lnk.label}</span>
                          </a>
                        ) : (
                          <Link
                            to={lnk.path}
                            className="inline-flex items-center gap-1 text-sm text-blue-100/80 hover:text-white hover:translate-x-0.5 transition-all"
                          >
                            <span>{lnk.label}</span>
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright & Editable Footer Notes */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-blue-200/75">
          <p className="font-medium">{footerCopyright}</p>
          {footerNotes && (
            <p className="max-w-xl text-blue-200/65 bg-white/5 rounded-2xl px-4 py-2 border border-white/10">
              {footerNotes}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
};
