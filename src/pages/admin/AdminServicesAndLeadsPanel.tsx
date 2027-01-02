import React from 'react';
import { Plus, Layers, Inbox, Star, Tag, BarChart3, ChevronDown, Trash2 } from 'lucide-react';
import { ServiceItem, TestimonialItem } from '../../types/cms';
import { useCMS } from '../../context/cmsContextObject';
import { SortableList } from '../../components/ui/SortableList';
import { TwoStepDeleteButton } from '../../components/ui/TwoStepDeleteButton';
import { ImageUploadField } from '../../components/admin/ImageUploadField';

const ICON_NAMES = [
  'Compass',
  'Sparkles',
  'ShieldCheck',
  'TrendingUp',
  'Layers',
  'Globe',
  'Mail',
  'MessageCircle',
  'Monitor',
  'Video',
  'ShoppingBag',
] as const;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

let uidCounter = 0;
const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${(uidCounter++).toString(36)}`;

export const AdminServicesManager: React.FC<{ onNotify: (m: string) => void }> = ({
  onNotify,
}) => {
  const { cms, updateServices, updateTestimonials, updatePricingTiers, updateStats } = useCMS();

  const addService = () => {
    const next: ServiceItem = {
      id: `srv-${Date.now()}`,
      slug: `new-service-${Date.now().toString(36)}`,
      title: 'New Growth Capability',
      badge: 'Custom',
      shortDesc: 'Describe your new marketing or SEO capability clearly.',
      deliverables: [
        'Senior strategy diagnostic & roadmap',
        'Monthly execution & KPI reporting',
      ],
      outcomeMetric: '+100% Pipeline Velocity',
      iconName: 'Compass',
      priceFrom: 'Custom scope',
      heroImage: '/images/services-hub.jpg',
      overview: 'Describe how this engagement runs, in one or two calm paragraphs.',
      included: [],
      process: [],
      faqs: [],
    };
    updateServices([next, ...cms.services]);
    onNotify('Added new service card!');
  };

  const addTestimonial = () => {
    const next: TestimonialItem = {
      id: `test-${Date.now()}`,
      quote: 'Rank Voyage transformed our organic pipeline with calm, senior execution.',
      clientName: 'Jordan Lee',
      clientRole: 'CMO',
      company: 'Horizon SaaS',
      resultPill: '+120% Organic Revenue',
      rating: 5,
      featured: false,
    };
    updateTestimonials([next, ...cms.testimonials]);
    onNotify('Added client story!');
  };

  const patchService = (id: string, patch: Partial<ServiceItem>) => {
    updateServices(cms.services.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const patchTestimonial = (id: string, patch: Partial<TestimonialItem>) => {
    updateTestimonials(cms.testimonials.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  return (
    <div className="space-y-8">
      {/* Services List */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-white border border-blue-100 p-6 shadow-xs">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[#1D63ED]" />
            <div>
              <h2 className="text-xl font-extrabold text-[#0B2240]">
                Services Cards (Drag to Reorder)
              </h2>
              <p className="text-xs text-slate-500">
                Powers Home, Services, and each /service/:slug detail page. Expand a card to edit
                its detail-page content.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={addService}
            className="rv-pill-btn inline-flex items-center gap-1.5 bg-[#1D63ED] text-white px-4 py-2.5 text-xs font-extrabold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Service</span>
          </button>
        </div>

        <SortableList
          items={cms.services}
          onReorder={(reordered) => {
            updateServices(reordered);
            onNotify('Reordered services!');
          }}
          renderItem={(srv) => (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 flex-1">
                  <input
                    type="text"
                    value={srv.title}
                    onChange={(e) => patchService(srv.id, { title: e.target.value })}
                    aria-label="Service title"
                    className="flex-1 min-w-[200px] rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-sm font-extrabold text-[#0B2240]"
                  />
                  <input
                    type="text"
                    value={srv.badge}
                    onChange={(e) => patchService(srv.id, { badge: e.target.value })}
                    aria-label="Service badge"
                    className="w-36 rounded-xl bg-blue-50/70 border border-blue-100 px-3 py-1.5 text-xs font-bold text-[#1D63ED]"
                  />
                  <select
                    value={srv.iconName}
                    onChange={(e) => patchService(srv.id, { iconName: e.target.value })}
                    aria-label="Service icon"
                    className="rounded-xl bg-blue-50/70 border border-blue-100 px-3 py-1.5 text-xs font-bold text-[#1D63ED] cursor-pointer"
                  >
                    {ICON_NAMES.map((name) => (
                      <option key={name} value={name}>
                        Icon: {name}
                      </option>
                    ))}
                  </select>
                </div>
                <TwoStepDeleteButton
                  compact
                  itemLabel={srv.title}
                  onConfirmDelete={() => {
                    updateServices(cms.services.filter((s) => s.id !== srv.id));
                    onNotify(`Deleted service "${srv.title}".`);
                  }}
                />
              </div>

              <textarea
                rows={2}
                value={srv.shortDesc}
                onChange={(e) => patchService(srv.id, { shortDesc: e.target.value })}
                aria-label="Service short description"
                className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={srv.deliverables.join(' | ')}
                  onChange={(e) =>
                    patchService(srv.id, {
                      deliverables: e.target.value.split('|').map((d) => d.trim()).filter(Boolean),
                    })
                  }
                  placeholder="Deliverables separated by |"
                  aria-label="Service deliverables"
                  className="rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
                />
                <input
                  type="text"
                  value={srv.outcomeMetric}
                  onChange={(e) => patchService(srv.id, { outcomeMetric: e.target.value })}
                  placeholder="Outcome metric badge"
                  aria-label="Service outcome metric"
                  className="rounded-xl bg-emerald-50/60 border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-800"
                />
                <input
                  type="text"
                  value={srv.priceFrom}
                  onChange={(e) => patchService(srv.id, { priceFrom: e.target.value })}
                  placeholder="Price from (e.g. $2,500 / mo)"
                  aria-label="Service price from"
                  className="rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
                />
              </div>

              {/* Detail page content (collapsible) */}
              <details className="group rounded-2xl border border-blue-100 bg-[#F9FBFF] open:bg-white transition-colors">
                <summary className="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="text-xs font-extrabold text-[#0B2240] inline-flex items-center gap-2">
                    <Tag className="w-3.5 h-3.5 text-[#1D63ED]" />
                    Detail page content (/service/{srv.slug})
                  </span>
                  <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" />
                </summary>

                <div className="px-4 pb-4 space-y-4 border-t border-blue-100/70 pt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block text-xs font-bold text-[#0B2240]">
                      URL slug
                      <div className="mt-1 flex gap-2">
                        <input
                          type="text"
                          value={srv.slug}
                          onChange={(e) => patchService(srv.id, { slug: slugify(e.target.value) })}
                          className="flex-1 rounded-xl bg-white border border-blue-100 px-3 py-2 text-xs font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => patchService(srv.id, { slug: slugify(srv.title) })}
                          className="rounded-xl bg-blue-50 text-[#1D63ED] px-3 text-[11px] font-bold cursor-pointer"
                        >
                          From title
                        </button>
                      </div>
                    </label>
                    <ImageUploadField
                      label="Detail hero image"
                      value={srv.heroImage}
                      onChange={(v) => patchService(srv.id, { heroImage: v })}
                    />
                  </div>

                  <label className="block text-xs font-bold text-[#0B2240]">
                    Overview ("How We Work" paragraphs — blank line between paragraphs)
                    <textarea
                      rows={4}
                      value={srv.overview}
                      onChange={(e) => patchService(srv.id, { overview: e.target.value })}
                      className="mt-1 w-full rounded-xl bg-white border border-blue-100 px-3 py-2 text-xs font-normal text-slate-600"
                    />
                  </label>

                  {/* What's included */}
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-[#0B2240]">What’s included</span>
                    {srv.included.map((item) => (
                      <div key={item.id} className="flex gap-2">
                        <input
                          value={item.title}
                          onChange={(e) =>
                            patchService(srv.id, {
                              included: srv.included.map((i) =>
                                i.id === item.id ? { ...i, title: e.target.value } : i
                              ),
                            })
                          }
                          placeholder="Item title"
                          aria-label="Included item title"
                          className="w-44 rounded-xl bg-white border border-blue-100 px-3 py-2 text-xs"
                        />
                        <input
                          value={item.text}
                          onChange={(e) =>
                            patchService(srv.id, {
                              included: srv.included.map((i) =>
                                i.id === item.id ? { ...i, text: e.target.value } : i
                              ),
                            })
                          }
                          placeholder="Description"
                          aria-label="Included item description"
                          className="flex-1 rounded-xl bg-white border border-blue-100 px-3 py-2 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            patchService(srv.id, {
                              included: srv.included.filter((i) => i.id !== item.id),
                            })
                          }
                          aria-label="Remove included item"
                          className="rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        patchService(srv.id, {
                          included: [...srv.included, { id: uid('inc'), title: 'New item', text: '' }],
                        })
                      }
                      className="text-xs font-bold text-[#1D63ED] hover:underline cursor-pointer"
                    >
                      + Add included item
                    </button>
                  </div>

                  {/* Process */}
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-[#0B2240]">Engagement process</span>
                    {srv.process.map((step) => (
                      <div key={step.id} className="flex gap-2">
                        <input
                          value={step.label || ''}
                          onChange={(e) =>
                            patchService(srv.id, {
                              process: srv.process.map((s) =>
                                s.id === step.id ? { ...s, label: e.target.value } : s
                              ),
                            })
                          }
                          placeholder="Stage 01"
                          aria-label="Process stage label"
                          className="w-24 rounded-xl bg-white border border-blue-100 px-3 py-2 text-xs"
                        />
                        <input
                          value={step.title}
                          onChange={(e) =>
                            patchService(srv.id, {
                              process: srv.process.map((s) =>
                                s.id === step.id ? { ...s, title: e.target.value } : s
                              ),
                            })
                          }
                          placeholder="Stage title"
                          aria-label="Process stage title"
                          className="w-44 rounded-xl bg-white border border-blue-100 px-3 py-2 text-xs"
                        />
                        <input
                          value={step.text}
                          onChange={(e) =>
                            patchService(srv.id, {
                              process: srv.process.map((s) =>
                                s.id === step.id ? { ...s, text: e.target.value } : s
                              ),
                            })
                          }
                          placeholder="Stage description"
                          aria-label="Process stage description"
                          className="flex-1 rounded-xl bg-white border border-blue-100 px-3 py-2 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            patchService(srv.id, {
                              process: srv.process.filter((s) => s.id !== step.id),
                            })
                          }
                          aria-label="Remove process stage"
                          className="rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        patchService(srv.id, {
                          process: [
                            ...srv.process,
                            {
                              id: uid('pro'),
                              label: `Stage ${String(srv.process.length + 1).padStart(2, '0')}`,
                              title: 'New stage',
                              text: '',
                            },
                          ],
                        })
                      }
                      className="text-xs font-bold text-[#1D63ED] hover:underline cursor-pointer"
                    >
                      + Add stage
                    </button>
                  </div>

                  {/* Service FAQs */}
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-[#0B2240]">Service FAQs</span>
                    {srv.faqs.map((faq) => (
                      <div key={faq.id} className="space-y-1.5 rounded-xl bg-white border border-blue-100 p-3">
                        <div className="flex gap-2">
                          <input
                            value={faq.question}
                            onChange={(e) =>
                              patchService(srv.id, {
                                faqs: srv.faqs.map((f) =>
                                  f.id === faq.id ? { ...f, question: e.target.value } : f
                                ),
                              })
                            }
                            placeholder="Question"
                            aria-label="Service FAQ question"
                            className="flex-1 rounded-xl bg-slate-50 border border-blue-100 px-3 py-2 text-xs font-bold"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              patchService(srv.id, {
                                faqs: srv.faqs.filter((f) => f.id !== faq.id),
                              })
                            }
                            aria-label="Remove service FAQ"
                            className="rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={faq.answer}
                          onChange={(e) =>
                            patchService(srv.id, {
                              faqs: srv.faqs.map((f) =>
                                f.id === faq.id ? { ...f, answer: e.target.value } : f
                              ),
                            })
                          }
                          placeholder="Answer"
                          aria-label="Service FAQ answer"
                          className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-2 text-xs text-slate-600"
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        patchService(srv.id, {
                          faqs: [...srv.faqs, { id: uid('faq'), question: 'New question?', answer: '' }],
                        })
                      }
                      className="text-xs font-bold text-[#1D63ED] hover:underline cursor-pointer"
                    >
                      + Add FAQ
                    </button>
                  </div>
                </div>
              </details>
            </div>
          )}
        />
      </div>

      {/* Pricing tiers (CMS-driven; used by Hire Us & service detail pages) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-white border border-blue-100 p-6 shadow-xs">
          <div className="flex items-center gap-2.5">
            <Tag className="w-5 h-5 text-[#1D63ED]" />
            <div>
              <h3 className="text-xl font-extrabold text-[#0B2240]">Pricing Tiers</h3>
              <p className="text-xs text-slate-500">
                Powers the Hire Us budget options and service detail pricing cards.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              updatePricingTiers([
                ...cms.pricingTiers,
                {
                  id: uid('tier'),
                  name: 'New Tier',
                  subtitle: 'Who this tier fits.',
                  monthlyPrice: '$1,000',
                  cadenceNote: '/ mo',
                  highlighted: false,
                  features: ['Feature one'],
                  ctaText: 'Start This Tier',
                },
              ])
            }
            className="rv-pill-btn inline-flex items-center gap-1.5 bg-blue-50 text-[#1D63ED] hover:bg-blue-100 px-4 py-2 text-xs font-extrabold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Tier</span>
          </button>
        </div>

        <SortableList
          items={cms.pricingTiers}
          onReorder={(tiers) => updatePricingTiers(tiers)}
          renderItem={(tier) => (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  value={tier.name}
                  onChange={(e) =>
                    updatePricingTiers(
                      cms.pricingTiers.map((t) => (t.id === tier.id ? { ...t, name: e.target.value } : t))
                    )
                  }
                  placeholder="Tier name"
                  aria-label="Tier name"
                  className="rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs font-extrabold text-[#0B2240]"
                />
                <input
                  value={tier.monthlyPrice}
                  onChange={(e) =>
                    updatePricingTiers(
                      cms.pricingTiers.map((t) => (t.id === tier.id ? { ...t, monthlyPrice: e.target.value } : t))
                    )
                  }
                  placeholder="$2,400"
                  aria-label="Tier price"
                  className="w-28 rounded-xl bg-blue-50 border border-blue-100 px-3 py-1.5 text-xs font-bold text-[#1D63ED]"
                />
                <input
                  value={tier.cadenceNote}
                  onChange={(e) =>
                    updatePricingTiers(
                      cms.pricingTiers.map((t) => (t.id === tier.id ? { ...t, cadenceNote: e.target.value } : t))
                    )
                  }
                  placeholder="/ mo"
                  aria-label="Tier cadence note"
                  className="w-20 rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
                />
                <input
                  value={tier.ctaText}
                  onChange={(e) =>
                    updatePricingTiers(
                      cms.pricingTiers.map((t) => (t.id === tier.id ? { ...t, ctaText: e.target.value } : t))
                    )
                  }
                  placeholder="CTA text"
                  aria-label="Tier CTA text"
                  className="w-36 rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
                />
                <button
                  type="button"
                  onClick={() =>
                    updatePricingTiers(
                      cms.pricingTiers.map((t) =>
                        t.id === tier.id ? { ...t, highlighted: !t.highlighted } : t
                      )
                    )
                  }
                  className={`rounded-full px-3 py-1.5 text-[11px] font-bold cursor-pointer ${
                    tier.highlighted
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {tier.highlighted ? '★ Highlighted' : 'Highlight'}
                </button>
                <TwoStepDeleteButton
                  compact
                  itemLabel={tier.name}
                  onConfirmDelete={() =>
                    updatePricingTiers(cms.pricingTiers.filter((t) => t.id !== tier.id))
                  }
                />
              </div>
              <textarea
                rows={1}
                value={tier.subtitle}
                onChange={(e) =>
                  updatePricingTiers(
                    cms.pricingTiers.map((t) => (t.id === tier.id ? { ...t, subtitle: e.target.value } : t))
                  )
                }
                placeholder="Tier subtitle"
                aria-label="Tier subtitle"
                className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
              />
              <textarea
                rows={2}
                value={tier.features.join('\n')}
                onChange={(e) =>
                  updatePricingTiers(
                    cms.pricingTiers.map((t) =>
                      t.id === tier.id
                        ? { ...t, features: e.target.value.split('\n').map((f) => f.trim()).filter(Boolean) }
                        : t
                    )
                  )
                }
                placeholder={'Features, one per line'}
                aria-label="Tier features"
                className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
              />
            </div>
          )}
        />
      </div>

      {/* Stats */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-white border border-blue-100 p-6 shadow-xs">
          <div className="flex items-center gap-2.5">
            <BarChart3 className="w-5 h-5 text-[#1D63ED]" />
            <div>
              <h3 className="text-xl font-extrabold text-[#0B2240]">Home Stats</h3>
              <p className="text-xs text-slate-500">Animated numbers in the home stats section.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              updateStats([
                ...cms.stats,
                { id: uid('stat'), value: '10+', label: 'New Stat', detail: 'Describe this stat.' },
              ])
            }
            className="rv-pill-btn inline-flex items-center gap-1.5 bg-blue-50 text-[#1D63ED] hover:bg-blue-100 px-4 py-2 text-xs font-extrabold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Stat</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {cms.stats.map((stat) => (
            <div key={stat.id} className="rounded-2xl border border-blue-100 bg-white p-4 space-y-2">
              <div className="flex gap-2">
                <input
                  value={stat.value}
                  onChange={(e) =>
                    updateStats(cms.stats.map((s) => (s.id === stat.id ? { ...s, value: e.target.value } : s)))
                  }
                  placeholder="7+"
                  aria-label="Stat value"
                  className="w-24 rounded-xl bg-blue-50 border border-blue-100 px-3 py-1.5 text-xs font-extrabold text-[#1D63ED]"
                />
                <input
                  value={stat.label}
                  onChange={(e) =>
                    updateStats(cms.stats.map((s) => (s.id === stat.id ? { ...s, label: e.target.value } : s)))
                  }
                  placeholder="Label"
                  aria-label="Stat label"
                  className="flex-1 rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs font-bold text-[#0B2240]"
                />
                <button
                  type="button"
                  onClick={() => updateStats(cms.stats.filter((s) => s.id !== stat.id))}
                  aria-label="Remove stat"
                  className="rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <input
                value={stat.detail}
                onChange={(e) =>
                  updateStats(cms.stats.map((s) => (s.id === stat.id ? { ...s, detail: e.target.value } : s)))
                }
                placeholder="Supporting detail"
                aria-label="Stat detail"
                className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials List */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-white border border-blue-100 p-6 shadow-xs">
          <div className="flex items-center gap-2.5">
            <Star className="w-5 h-5 text-[#1D63ED]" />
            <div>
              <h3 className="text-xl font-extrabold text-[#0B2240]">
                Client Testimonials (Drag to Reorder)
              </h3>
              <p className="text-xs text-slate-500">
                Social proof cards on Home. Featured testimonials lead every list.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={addTestimonial}
            className="rv-pill-btn inline-flex items-center gap-1.5 bg-blue-50 text-[#1D63ED] hover:bg-blue-100 px-4 py-2 text-xs font-extrabold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Testimonial</span>
          </button>
        </div>

        <SortableList
          items={cms.testimonials}
          onReorder={(items) => {
            updateTestimonials(items);
            onNotify('Reordered testimonials!');
          }}
          renderItem={(t) => (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={t.clientName}
                    onChange={(e) => patchTestimonial(t.id, { clientName: e.target.value })}
                    aria-label="Client name"
                    className="rounded-xl bg-slate-50 border border-blue-100 px-3 py-1 text-xs font-bold text-[#0B2240]"
                  />
                  <input
                    type="text"
                    value={t.company}
                    onChange={(e) => patchTestimonial(t.id, { company: e.target.value })}
                    aria-label="Company"
                    className="rounded-xl bg-slate-50 border border-blue-100 px-3 py-1 text-xs text-slate-600"
                  />
                  <input
                    type="text"
                    value={t.resultPill}
                    onChange={(e) => patchTestimonial(t.id, { resultPill: e.target.value })}
                    aria-label="Result pill"
                    className="rounded-xl bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-bold text-[#1D63ED]"
                  />
                  {/* Rating picker */}
                  <span className="inline-flex items-center gap-0.5" role="group" aria-label="Rating">
                    {([1, 2, 3, 4, 5] as const).map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => patchTestimonial(t.id, { rating: n })}
                        aria-label={`Set rating ${n} star${n === 1 ? '' : 's'}`}
                        className="cursor-pointer p-0.5"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            n <= t.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </span>
                  <button
                    type="button"
                    onClick={() => patchTestimonial(t.id, { featured: !t.featured })}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold cursor-pointer ${
                      t.featured ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {t.featured ? '★ Featured' : 'Feature'}
                  </button>
                </div>
                <TwoStepDeleteButton
                  compact
                  itemLabel={t.clientName}
                  onConfirmDelete={() => {
                    updateTestimonials(cms.testimonials.filter((x) => x.id !== t.id));
                    onNotify('Deleted testimonial.');
                  }}
                />
              </div>
              <textarea
                rows={2}
                value={t.quote}
                onChange={(e) => patchTestimonial(t.id, { quote: e.target.value })}
                aria-label="Testimonial quote"
                className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
              />
              <input
                type="text"
                value={t.clientRole}
                onChange={(e) => patchTestimonial(t.id, { clientRole: e.target.value })}
                placeholder="Client role (e.g. CMO)"
                aria-label="Client role"
                className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-slate-600"
              />
            </div>
          )}
        />
      </div>
    </div>
  );
};

export const AdminLeadsPanel: React.FC<{ onNotify: (m: string) => void }> = ({ onNotify }) => {
  const { cms, updateLeads } = useCMS();

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] bg-white border border-blue-100 p-6 shadow-xs">
        <div className="flex items-center gap-2.5 mb-1">
          <Inbox className="w-5 h-5 text-[#1D63ED]" />
          <h2 className="text-2xl font-extrabold text-[#0B2240]">
            FormSubmit Leads &amp; Chatbot Inquiries
          </h2>
        </div>
        <p className="text-sm text-slate-500">
          Every visitor submission from the Concierge Chatbot, Connect Popup, Contact, Hire Us,
          newsletter, and section forms is forwarded via FormSubmit to{' '}
          <code className="bg-blue-50 px-2 py-0.5 rounded text-xs text-[#1D63ED]">
            {cms.navFooter.contact.formSubmitEmail}
          </code>{' '}
          and backed up here. Drag to prioritize follow-up order.
        </p>
      </div>

      <SortableList
        items={cms.leads}
        onReorder={(leads) => {
          updateLeads(leads);
          onNotify('Updated lead priority order!');
        }}
        emptyMessage="No leads captured yet—try chatting with the right-corner Voyage Concierge!"
        renderItem={(lead) => (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-50 text-[#1D63ED] px-3 py-0.5 text-xs font-extrabold">
                  {lead.source}
                </span>
                <span className="font-extrabold text-sm text-[#0B2240]">{lead.visitorName}</span>
                <span className="text-xs text-slate-500">· {lead.businessName}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    lead.deliveryMode === 'formsubmit-live'
                      ? 'bg-emerald-50 text-emerald-700'
                      : lead.deliveryMode === 'honeypot'
                        ? 'bg-slate-100 text-slate-500'
                        : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {lead.deliveryMode}
                </span>
                <span className="text-[11px] font-mono text-slate-400">{lead.createdAt}</span>
              </div>
              <TwoStepDeleteButton
                compact
                itemLabel={lead.visitorName}
                onConfirmDelete={() => {
                  updateLeads(cms.leads.filter((l) => l.id !== lead.id));
                  onNotify(`Deleted lead from ${lead.visitorName}.`);
                }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600 pt-1">
              <div>
                <strong>Email:</strong> {lead.email}
              </div>
              <div>
                <strong>Interest:</strong> {lead.serviceInterest}
              </div>
              <div>
                <strong>Budget:</strong> {lead.budgetRange || '—'}
              </div>
            </div>
            {lead.message && (
              <p className="text-xs text-slate-500 bg-slate-50 rounded-xl px-3 py-2 border border-blue-50">
                {lead.message}
              </p>
            )}
            {lead.customAnswers && lead.customAnswers.length > 0 && (
              <div className="text-xs text-slate-500 bg-blue-50/50 rounded-xl px-3 py-2 border border-blue-100 space-y-0.5">
                {lead.customAnswers.map((answer, idx) => (
                  <div key={idx}>
                    <strong>{answer.label}:</strong> {answer.value}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      />
    </div>
  );
};