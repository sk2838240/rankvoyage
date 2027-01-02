import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Calendar,
  Compass,
  Star,
  Send,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useCMS } from '../../context/cmsContextObject';
import { PageSection } from '../../types/cms';
import { livePosts } from '../../lib/posts';
import { submitViaFormSubmit } from '../../lib/formSubmit';
import { hasRichMarkup, safeHtmlProps } from '../../lib/sanitizeHtml';
import { HoneypotField } from '../widgets/HoneypotField';
import { DemoImageFrame } from './DemoImageFrame';
import { CountUp } from './Motion';
import { RV_EASE } from './motionEase';
import { ICON_MAP } from './serviceIcons';
import { WaveDivider } from './WaveDivider';

const SectionHeading: React.FC<{
  eyebrow?: string;
  heading: string;
  supportingText?: string;
  align?: 'center' | 'left';
}> = ({ eyebrow, heading, supportingText, align = 'center' }) => (
  <div
    className={`max-w-3xl space-y-4 mb-12 ${align === 'center' ? 'mx-auto text-center' : ''}`}
  >
    {eyebrow && (
      <span className="inline-block rounded-full bg-blue-50 border border-blue-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#1D63ED]">
        {eyebrow}
      </span>
    )}
    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2240]">{heading}</h2>
    {supportingText && (
      <p className="text-slate-600 text-base sm:text-lg leading-relaxed">{supportingText}</p>
    )}
  </div>
);

/** Compact lead form used by the contactForm / hireForm page sections. */
const SectionLeadForm: React.FC<{ source: 'Contact Page' | 'Hire Us Proposal'; goal: string }> = ({
  source,
  goal,
}) => {
  const { cms, addLead } = useCMS();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [business, setBusiness] = useState('');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || sending) return;
    setSending(true);
    const res = await submitViaFormSubmit(cms.navFooter.contact.formSubmitEmail, {
      source: source === 'Hire Us Proposal' ? 'Hire Us Brief' : 'Contact Now Form',
      honeypot: honey,
      visitorName: name.trim(),
      businessName: business.trim(),
      email: email.trim(),
      serviceInterest: goal,
      message: message.trim(),
    });
    setSending(false);
    if (res.ok) {
      setDone(true);
      addLead({
        source,
        visitorName: name.trim(),
        businessName: business.trim(),
        email: email.trim(),
        phoneOrWhatsapp: '',
        websiteUrl: '',
        serviceInterest: goal,
        budgetRange: '',
        message: message.trim(),
        customAnswers: [],
        deliveryMode: res.isPlaceholderRecipient
          ? 'placeholder-preview'
          : res.endpointUsed === 'honeypot'
            ? 'honeypot'
            : 'formsubmit-live',
      });
    }
  };

  if (done) {
    return (
      <div className="rv-card p-8 text-center space-y-3 max-w-xl mx-auto">
        <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
        <h3 className="text-lg font-bold text-[#0B2240]">Thank you — message received.</h3>
        <p className="text-sm text-slate-600">
          A senior strategist replies within 4 business hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative rv-card p-7 sm:p-9 max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <HoneypotField value={honey} onChange={setHoney} />
      <div className="space-y-1.5">
        <label htmlFor={`sec-${source}-name`} className="text-xs font-bold text-[#0B2240]">
          Your name *
        </label>
        <input
          id={`sec-${source}-name`}
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
        />
      </div>
      <div className="space-y-1.5">
        <label htmlFor={`sec-${source}-email`} className="text-xs font-bold text-[#0B2240]">
          Work email *
        </label>
        <input
          id={`sec-${source}-email`}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
        />
      </div>
      <div className="space-y-1.5 sm:col-span-2">
        <label htmlFor={`sec-${source}-business`} className="text-xs font-bold text-[#0B2240]">
          Business / website
        </label>
        <input
          id={`sec-${source}-business`}
          value={business}
          onChange={(e) => setBusiness(e.target.value)}
          placeholder="Company name or URL"
          className="w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
        />
      </div>
      <div className="space-y-1.5 sm:col-span-2">
        <label htmlFor={`sec-${source}-message`} className="text-xs font-bold text-[#0B2240]">
          How can we help? *
        </label>
        <textarea
          id={`sec-${source}-message`}
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] px-7 py-3.5 text-sm font-bold text-white shadow-[0_16px_35px_-8px_rgba(29,99,237,0.5)] disabled:opacity-60 cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>{sending ? 'Sending…' : source === 'Hire Us Proposal' ? 'Request My Proposal' : 'Send Message'}</span>
        </button>
      </div>
    </form>
  );
};

const FaqAccordion: React.FC<{ items: { id: string; question: string; answer: string }[] }> = ({
  items,
}) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);
  return (
    <div className="max-w-3xl mx-auto space-y-3.5">
      {items.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className="rounded-3xl border border-blue-100 bg-[#F9FBFF] overflow-hidden transition"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-bold text-[#0B2240] cursor-pointer"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#1D63ED] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">{faq.answer}</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Renders one CMS page section. Section types mirror the online Rank Voyage
 * admin page builder: text, feature cards, image + checklist, process steps,
 * FAQ, services grid, blog posts, stats, testimonials, CTA, contact form,
 * and hire form.
 */
export const SectionRenderer: React.FC<{ section: PageSection }> = ({ section }) => {
  const { cms } = useCMS();

  switch (section.type) {
    case 'text':
      return (
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            {section.eyebrow && (
              <span className="inline-block rounded-full bg-blue-50 border border-blue-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#1D63ED]">
                {section.eyebrow}
              </span>
            )}
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2240]">{section.heading}</h2>
            {hasRichMarkup(section.body) ? (
              <div
                className="rich-content text-slate-600 text-base text-left"
                {...safeHtmlProps(section.body)}
              />
            ) : (
              // Legacy/imported plain-text bodies keep their line breaks: HTML
              // rendering would collapse \n into spaces.
              <p className="text-slate-600 text-base leading-relaxed whitespace-pre-line text-left">
                {section.body}
              </p>
            )}
          </div>
        </section>
      );

    case 'featureCards':
      return (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={section.eyebrow}
              heading={section.heading}
              supportingText={section.supportingText}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {section.items.map((item, idx) => {
                const IconComp = ICON_MAP[item.iconName || ''] || Compass;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08, ease: RV_EASE }}
                    className="rounded-[30px] bg-gradient-to-b from-[#F5F9FF] to-white border border-blue-100/90 p-7 sm:p-8 shadow-[0_16px_40px_-18px_rgba(29,99,237,0.12)] hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      {item.badge && (
                        <span className="inline-block rounded-full bg-white border border-blue-200 px-3.5 py-1 text-xs font-semibold text-[#1D63ED] shadow-xs">
                          {item.badge}
                        </span>
                      )}
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-[#1D63ED]">
                        <IconComp className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0B2240] leading-snug">{item.title}</h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">{item.text}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      );

    case 'imageChecklist':
      return (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <DemoImageFrame
                src={section.image}
                alt={section.imageAlt}
                aspectClass="aspect-[3/2]"
              />
              <div className="space-y-6">
                {section.eyebrow && (
                  <span className="inline-block rounded-full bg-sky-50 border border-sky-200 px-4 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
                    {section.eyebrow}
                  </span>
                )}
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2240]">{section.heading}</h2>
                {section.supportingText && (
                  <p className="text-slate-600 text-base leading-relaxed">{section.supportingText}</p>
                )}
                <ul className="space-y-3">
                  {section.checklist.map((item) => (
                    <li key={item.id} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      );

    case 'processSteps':
      return (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={section.eyebrow}
              heading={section.heading}
              supportingText={section.supportingText}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {section.steps.map((step, idx) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, ease: RV_EASE }}
                  className="rv-card rv-card-hover p-7 space-y-3"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1D63ED] to-[#0EA5E9] text-white text-sm font-extrabold shadow-md">
                    {idx + 1}
                  </div>
                  {step.label && (
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#1D63ED]">
                      {step.label}
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-[#0B2240] leading-snug">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'faq':
      return (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow={section.eyebrow} heading={section.heading} />
            <FaqAccordion items={section.items} />
          </div>
        </section>
      );

    case 'servicesGrid':
      return (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl space-y-3">
                {section.eyebrow && (
                  <span className="inline-block rounded-full bg-sky-50 border border-sky-200 px-4 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
                    {section.eyebrow}
                  </span>
                )}
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2240]">{section.heading}</h2>
                {section.supportingText && (
                  <p className="text-slate-600 text-base">{section.supportingText}</p>
                )}
              </div>
              <Link
                to="/services"
                className="rv-pill-btn self-start inline-flex items-center gap-2 bg-white border border-blue-200 px-5 py-3 text-sm font-bold text-[#1D63ED] hover:bg-blue-50 shadow-xs"
              >
                <span>Explore All Services & Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {cms.services.map((srv) => {
                const IconComp = ICON_MAP[srv.iconName] || Compass;
                return (
                  <div key={srv.id} className="rv-card rv-card-hover p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-sky-100 text-[#1D63ED] border border-blue-100">
                          <IconComp className="w-6 h-6" />
                        </div>
                        <span className="rounded-full bg-blue-50/90 px-3 py-1 text-[11px] font-bold text-[#1D63ED] border border-blue-100">
                          {srv.badge}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-[#0B2240]">{srv.title}</h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{srv.shortDesc}</p>
                      <ul className="mt-5 space-y-2 border-t border-blue-50 pt-4">
                        {srv.deliverables.slice(0, 3).map((d, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                            <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 pt-4 border-t border-blue-50 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                        {srv.outcomeMetric}
                      </span>
                      <Link
                        to={`/service/${srv.slug}`}
                        className="text-xs font-bold text-[#1D63ED] hover:underline shrink-0"
                      >
                        Explore →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      );

    case 'blogPosts': {
      const posts = livePosts(cms.blogs).slice(0, Math.max(1, section.limit || 3));
      if (posts.length === 0) return null;
      return (
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-2xl">
                {section.eyebrow && (
                  <span className="inline-block rounded-full bg-blue-50 border border-blue-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#1D63ED]">
                    {section.eyebrow}
                  </span>
                )}
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2240]">{section.heading}</h2>
                {section.supportingText && (
                  <p className="text-slate-600 text-base">{section.supportingText}</p>
                )}
              </div>
              <Link
                to="/blogs"
                className="rv-pill-btn self-start inline-flex items-center gap-2 bg-[#1D63ED] text-white px-6 py-3 text-sm font-bold shadow-md hover:bg-blue-700"
              >
                <span>Read All {livePosts(cms.blogs).length} Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {posts.map((blog) => (
                <Link
                  key={blog.id}
                  to={`/blogs/${blog.slug}`}
                  className="rv-card rv-card-hover overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div className="p-3 pb-0">
                      <DemoImageFrame
                        src={blog.featuredImage}
                        alt={blog.featuredImageAlt}
                        specLabel={blog.featuredImageSpec}
                        aspectClass="aspect-[16/9]"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="rounded-full bg-blue-50 text-[#1D63ED] font-bold px-3 py-0.5">
                          {blog.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {blog.readTimeMinutes} min read
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0B2240] group-hover:text-[#1D63ED] transition leading-snug">
                        {blog.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">{blog.excerpt}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-blue-50 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={blog.author.avatarUrl}
                        alt={blog.author.name}
                        className="h-8 w-8 rounded-full object-cover border border-blue-200"
                      />
                      <div className="text-xs">
                        <div className="font-bold text-[#0B2240]">{blog.author.name}</div>
                        <div className="text-slate-400 inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {blog.publishedAt}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#1D63ED] group-hover:translate-x-0.5 transition">
                      Read →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      );
    }

    case 'stats':
      return (
        <section className="py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {section.heading && (
              <h2 className="sr-only">{section.heading}</h2>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {cms.stats.map((st, idx) => (
                <motion.div
                  key={st.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, ease: RV_EASE }}
                  className="rv-card rv-card-hover p-6"
                >
                  <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] bg-clip-text text-transparent">
                    <CountUp value={st.value} />
                  </div>
                  <div className="mt-1.5 text-base font-bold text-[#0B2240]">{st.label}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{st.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'testimonials': {
      const ordered = [
        ...cms.testimonials.filter((t) => t.featured),
        ...cms.testimonials.filter((t) => !t.featured),
      ].slice(0, Math.max(1, section.limit || 6));
      if (ordered.length === 0) return null;
      return (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow={section.eyebrow} heading={section.heading} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {ordered.map((t) => (
                <div
                  key={t.id}
                  className="rounded-[28px] bg-[#F7FAFF] border border-blue-100 p-7 flex flex-col justify-between shadow-sm hover:shadow-md transition"
                >
                  <div>
                    <div className="flex items-center gap-0.5 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < t.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`}
                        />
                      ))}
                    </div>
                    {t.resultPill && (
                      <span className="inline-block rounded-full bg-blue-100/80 text-[#1D63ED] px-3 py-1 text-xs font-bold mb-4">
                        {t.resultPill}
                      </span>
                    )}
                    <p className="text-slate-700 text-[15px] leading-relaxed italic">“{t.quote}”</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-blue-100">
                    <div className="font-bold text-sm text-[#0B2240]">{t.clientName}</div>
                    <div className="text-xs text-slate-500">
                      {t.clientRole} · {t.company}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    case 'cta':
      return (
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[36px] bg-gradient-to-br from-[#0E2B56] via-[#133A73] to-[#1A529E] text-white p-9 sm:p-14 text-center space-y-6 shadow-[0_28px_65px_-16px_rgba(11,34,64,0.35)]">
              {section.eyebrow && (
                <span className="inline-block rounded-full bg-sky-400/20 border border-sky-300/30 px-4 py-1 text-xs font-semibold text-sky-200">
                  {section.eyebrow}
                </span>
              )}
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{section.heading}</h2>
              {section.supportingText && (
                <p className="text-blue-100/85 text-base max-w-2xl mx-auto">{section.supportingText}</p>
              )}
              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <Link
                  to={section.primaryCtaLink || '/hire-us'}
                  className="rv-pill-btn inline-flex items-center gap-2 bg-white text-[#0B2240] px-7 py-4 text-sm sm:text-base font-bold shadow-lg"
                >
                  <span>{section.primaryCtaText || 'Start Your Growth Voyage'}</span>
                  <ArrowRight className="w-4 h-4 text-[#1D63ED]" />
                </Link>
                {section.secondaryCtaText && section.secondaryCtaLink && (
                  <Link
                    to={section.secondaryCtaLink}
                    className="rv-pill-btn inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 border border-white/20 px-6 py-4 text-sm sm:text-base font-semibold text-white"
                  >
                    <span>{section.secondaryCtaText}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      );

    case 'contactForm':
      return (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={section.eyebrow}
              heading={section.heading}
              supportingText={section.supportingText}
            />
            <SectionLeadForm source="Contact Page" goal="General enquiry" />
          </div>
        </section>
      );

    case 'hireForm':
      return (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={section.eyebrow}
              heading={section.heading}
              supportingText={section.supportingText}
            />
            <SectionLeadForm source="Hire Us Proposal" goal="Proposal request" />
          </div>
        </section>
      );

    default:
      return null;
  }
};

export const SectionsRenderer: React.FC<{ sections: PageSection[] }> = ({ sections }) => (
  <>
    {sections.map((section, index) => (
      <React.Fragment key={section.id}>
        {index > 0 && <WaveDivider />}
        <SectionRenderer section={section} />
      </React.Fragment>
    ))}
  </>
);