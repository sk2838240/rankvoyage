import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Sparkles,
  Info,
} from 'lucide-react';
import { useCMS } from '../context/cmsContextObject';
import { SEOHead } from '../components/SEOHead';
import { DemoImageFrame } from '../components/ui/DemoImageFrame';
import { submitViaFormSubmit } from '../lib/formSubmit';
import { HoneypotField } from '../components/widgets/HoneypotField';

export const ContactPage: React.FC = () => {
  const { cms, addLead } = useCMS();
  const page = cms.pages.find((p) => p.slug === '/contact') || cms.pages[3];
  const { contact } = cms.navFooter;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [subjectTopic, setSubjectTopic] = useState('SEO & Google Update Question');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSending(true);

    const res = await submitViaFormSubmit(contact.formSubmitEmail, {
      source: 'Contact Now Form',
      honeypot: honey,
      visitorName: name,
      businessName: website,
      email,
      phone,
      websiteUrl: website,
      serviceInterest: subjectTopic,
      message,
    });

    addLead({
      source: 'Contact Page',
      visitorName: name,
      businessName: website || '',
      email,
      phoneOrWhatsapp: phone,
      websiteUrl: website,
      serviceInterest: subjectTopic,
      budgetRange: '',
      message,
      customAnswers: [],
      deliveryMode: res.isPlaceholderRecipient
        ? 'placeholder-preview'
        : res.endpointUsed === 'honeypot'
          ? 'honeypot'
          : 'formsubmit-live',
    });

    setSending(false);
    setStatusMessage(res.notice);
  };

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    contact.whatsappPrefill
  )}`;

  return (
    <div className="rv-ambient-bg pb-16">
      <SEOHead seo={page.seo} pageBreadcrumbName="Contact Now" />

      <section className="pt-8 pb-12 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl space-y-4 mb-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs font-bold text-[#1D63ED]">
              <Sparkles className="w-3.5 h-3.5" />
              {page.heroBadge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B2240] tracking-tight leading-tight">
              {page.heroTitle}{' '}
              <span className="bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] bg-clip-text text-transparent">
                {page.heroHighlight}
              </span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {page.heroSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Curvy FormSubmit Contact Form */}
            <div className="lg:col-span-7 rv-card p-7 sm:p-10">
              {statusMessage ? (
                <div className="py-10 text-center space-y-5">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#0B2240]">
                    Thank You for Reaching Out!
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                    {statusMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatusMessage(null);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setWebsite('');
                      setMessage('');
                    }}
                    className="rv-pill-btn bg-[#1D63ED] text-white px-6 py-3 text-sm font-bold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-5">
                  <HoneypotField value={honey} onChange={setHoney} />
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-blue-100">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2240]">
                      Send Us a Direct Note
                    </h2>
                    <span className="text-xs font-semibold text-[#1D63ED] bg-blue-50 px-3 py-1 rounded-full">
                      Powered by FormSubmit
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@yourcompany.com"
                        className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                        Phone or WhatsApp
                      </label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                        Website URL (for free Loom mini-review)
                      </label>
                      <input
                        type="text"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://yourcompany.com"
                        className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                      Topic of Conversation
                    </label>
                    <select
                      value={subjectTopic}
                      onChange={(e) => setSubjectTopic(e.target.value)}
                      className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                    >
                      <option>SEO & Google Update Question</option>
                      <option>E-E-A-T Blog & Content Strategy</option>
                      <option>Paid Search (PPC) & Conversion Lift</option>
                      <option>Partnership or Press Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                      How Can We Help? *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us a bit about your business, current organic challenges, or timeline..."
                      className="w-full rounded-3xl bg-blue-50/40 border border-blue-100 px-4 py-3 text-sm text-[#0B2240] focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="rv-pill-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-8 py-4 text-sm font-bold shadow-[0_14px_30px_-6px_rgba(29,99,237,0.48)] cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{sending ? 'Sending via FormSubmit...' : 'Send Message Now'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Direct Contact Cards + Demo Image */}
            <div className="lg:col-span-5 space-y-6">
              <DemoImageFrame
                src={page.heroImage}
                alt={page.heroImageAlt}
                specLabel={page.heroImageSpec}
                aspectClass="aspect-[16/10]"
              />

              <div className="rv-card p-7 space-y-5">
                <h3 className="text-lg font-extrabold text-[#0B2240]">Direct Channels</h3>

                <div className="space-y-4 text-sm">
                  <a
                    href={`tel:${contact.phoneHref}`}
                    className="flex items-start gap-3.5 rounded-2xl p-3 bg-blue-50/50 hover:bg-blue-50 border border-blue-100/70 transition"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1D63ED] text-white">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400">Call Strategist Desk</div>
                      <div className="font-bold text-[#0B2240]">{contact.phoneDisplay}</div>
                    </div>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-2xl p-3 bg-emerald-50/50 hover:bg-emerald-50 border border-emerald-100/80 transition"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400">Instant WhatsApp</div>
                      <div className="font-bold text-[#0B2240]">+{contact.whatsappNumber}</div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${contact.publicEmail}`}
                    className="flex items-start gap-3.5 rounded-2xl p-3 bg-sky-50/50 hover:bg-sky-50 border border-sky-100/80 transition"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400">Email Us</div>
                      <div className="font-bold text-[#0B2240] break-all">{contact.publicEmail}</div>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 pt-2 text-xs text-slate-600">
                    <MapPin className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" />
                    <span>{contact.officeAddress}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <Clock className="w-4 h-4 text-[#1D63ED] shrink-0" />
                    <span>{contact.workingHours}</span>
                  </div>
                </div>

                {/* Friendly Owner Placeholder Reminder */}
                <div className="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-3.5 flex items-start gap-2.5 text-xs text-amber-900">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Admin Ready:</strong> Contact numbers & FormSubmit recipient (
                    <code className="text-[11px]">{contact.formSubmitEmail}</code>) use safe
                    placeholders—edit them anytime in <strong>Admin → Nav &amp; Footer</strong>.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
