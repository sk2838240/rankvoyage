import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass, Sparkles, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCMS } from '../../context/cmsContextObject';

export const Navbar: React.FC = () => {
  const { cms, showImageSpecs, setShowImageSpecs } = useCMS();
  const { brandName, brandSubtext, navbarLinks } = cms.navFooter;
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleLinks = navbarLinks.filter((l) => l.visible);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 pt-3 pb-2">
      <div className="mx-auto max-w-7xl">
        <div className="relative flex items-center justify-between rounded-full bg-white/88 backdrop-blur-xl border border-blue-100/90 px-4 sm:px-6 py-3 shadow-[0_14px_40px_-14px_rgba(11,34,64,0.10)]">
          {/* Brand Logo + Editable Brand Subtext */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-3 min-w-0"
          >
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D63ED] via-[#2584FF] to-[#38BDF8] text-white shadow-[0_8px_20px_-4px_rgba(29,99,237,0.45)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <Compass className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0B2240] truncate">
                  {brandName}
                </span>
                <span className="hidden xl:inline-block h-2 w-2 rounded-full bg-sky-400" />
              </div>
              {brandSubtext && (
                <p className="text-[11px] sm:text-xs font-medium text-slate-500 truncate max-w-[190px] sm:max-w-[240px]">
                  {brandSubtext}
                </p>
              )}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1.5">
            {visibleLinks.map((item) => {
              const active = isActive(item.path);
              const isExternal = item.path.startsWith('http');

              if (item.isButton) {
                return isExternal ? (
                  <a
                    key={item.id}
                    href={item.path}
                    target={item.openInNewTab ? '_blank' : undefined}
                    rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                    className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_-6px_rgba(29,99,237,0.45)] hover:shadow-[0_14px_30px_-6px_rgba(29,99,237,0.6)] hover:-translate-y-0.5 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_-6px_rgba(29,99,237,0.45)] hover:shadow-[0_14px_30px_-6px_rgba(29,99,237,0.6)] hover:-translate-y-0.5 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </Link>
                );
              }

              return isExternal ? (
                <a
                  key={item.id}
                  href={item.path}
                  target={item.openInNewTab ? '_blank' : undefined}
                  rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:text-[#1D63ED] hover:bg-blue-50/70 transition"
                >
                  <span>{item.label}</span>
                  {item.openInNewTab && <ArrowUpRight className="w-3.5 h-3.5" />}
                </a>
              ) : (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    active
                      ? 'text-[#1D63ED] bg-blue-50/90 shadow-inner'
                      : 'text-slate-600 hover:text-[#0B2240] hover:bg-blue-50/50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utility: Image Spec Toggle + Admin CMS Shortcut + Mobile Burger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowImageSpecs(!showImageSpecs)}
              title="Toggle Demo Image Recreation Size Badges"
              className={`hidden md:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition cursor-pointer ${
                showImageSpecs
                  ? 'bg-sky-50 border-sky-200 text-sky-700'
                  : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700'
              }`}
            >
              <span>Img Specs: {showImageSpecs ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden inline-flex items-center justify-center rounded-full p-2.5 text-[#0B2240] bg-blue-50/80 hover:bg-blue-100 transition cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Curvy Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden mt-2.5 rounded-[28px] bg-white/95 backdrop-blur-xl border border-blue-100 p-5 shadow-2xl"
            >
              <div className="flex flex-col gap-2">
                {visibleLinks.map((item) => {
                  const active = isActive(item.path);
                  const isExternal = item.path.startsWith('http');
                  const linkClass = `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    item.isButton
                      ? 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-md mt-1 justify-center'
                      : active
                      ? 'bg-blue-50 text-[#1D63ED]'
                      : 'text-slate-700 hover:bg-blue-50/60'
                  }`;
                  if (isExternal) {
                    return (
                      <a
                        key={item.id}
                        href={item.path}
                        target={item.openInNewTab ? '_blank' : undefined}
                        rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={linkClass}
                      >
                        <span>{item.label}</span>
                        {item.openInNewTab && <ArrowUpRight className="w-3.5 h-3.5" />}
                      </a>
                    );
                  }
                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={linkClass}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
                <div className="pt-2 mt-1 border-t border-blue-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setShowImageSpecs(!showImageSpecs)}
                    className="text-xs font-medium text-slate-600 px-3 py-1.5 rounded-full bg-slate-100"
                  >
                    Demo Image Specs: {showImageSpecs ? 'Visible' : 'Hidden'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
