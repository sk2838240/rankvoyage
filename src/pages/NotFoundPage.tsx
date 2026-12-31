import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Compass, Home, Wrench } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'SEO Briefings', path: '/blogs' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
];

/** Branded 404 page (noindex) shown when a URL matches no CMS page or post. */
export const NotFoundPage: React.FC = () => {
  const location = useLocation();

  return (
    <div className="rv-ambient-bg">
      <SEOHead
        seo={{
          focusKeyphrase: '',
          metaTitle: 'Page Not Found · 404 | Rank Voyage',
          metaDescription: 'This course drifted off the charted horizon. Return to Rank Voyage.',
          metaKeywords: '',
          robotsIndex: false,
          robotsFollow: true,
          ogTitle: 'Page Not Found',
          ogDescription: 'This course drifted off the charted horizon.',
          ogImage: '/images/home-hero.jpg',
          twitterCard: 'summary',
          schemaType: 'WebPage',
        }}
        pageBreadcrumbName="404"
      />
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-4 text-center space-y-6">
          <span className="inline-block rounded-full bg-blue-50 text-[#1D63ED] border border-blue-100 px-4 py-1 text-xs font-bold">
            404 · Off the Charted Horizon
          </span>
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-br from-[#1D63ED] to-[#0EA5E9] text-white shadow-[0_20px_45px_-15px_rgba(29,99,237,0.5)]">
            <Compass className="w-10 h-10" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B2240] tracking-tight">
            This course drifted off the map
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We couldn’t find{' '}
            <code className="text-sm bg-blue-50 px-2 py-0.5 rounded">
              {location.pathname}
            </code>
            . It may have been retired, renamed, or never charted.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/"
              className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-6 py-3.5 text-sm font-bold shadow-md"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/contact"
              className="rv-pill-btn inline-flex items-center gap-2 bg-white border border-blue-200 text-[#0B2240] px-6 py-3.5 text-sm font-bold"
            >
              <span>Tell us what you were looking for</span>
              <ArrowRight className="w-4 h-4 text-[#1D63ED]" />
            </Link>
          </div>
          <div className="pt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-slate-500">
            {QUICK_LINKS.map((link) => (
              <Link key={link.path} to={link.path} className="hover:text-[#1D63ED] transition">
                {link.label}
              </Link>
            ))}
          </div>
          <p className="pt-6 text-xs text-slate-400 inline-flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5" />
            Site owner? Create a page or add a 301 redirect for this URL in the Admin Panel.
          </p>
        </div>
      </section>
    </div>
  );
};