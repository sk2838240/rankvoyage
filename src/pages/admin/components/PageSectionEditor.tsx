import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { PageSection, SectionType } from '../../../types/cms';
import { SortableList } from '../../../components/ui/SortableList';
import { ImageUploadField } from '../../../components/admin/ImageUploadField';
import { RichTextEditor } from '../../../components/admin/RichTextEditor';

interface PageSectionEditorProps {
  sections: PageSection[];
  onChange: (sections: PageSection[]) => void;
}

const SECTION_TYPE_LABELS: { value: SectionType; label: string }[] = [
  { value: 'text', label: 'Text block' },
  { value: 'featureCards', label: 'Feature cards' },
  { value: 'imageChecklist', label: 'Image + checklist' },
  { value: 'processSteps', label: 'Process steps' },
  { value: 'faq', label: 'FAQ' },
  { value: 'servicesGrid', label: 'Services grid' },
  { value: 'blogPosts', label: 'Blog posts' },
  { value: 'stats', label: 'Stats bar' },
  { value: 'testimonials', label: 'Testimonials' },
  { value: 'cta', label: 'Call to action' },
  { value: 'contactForm', label: 'Contact form' },
  { value: 'hireForm', label: 'Hire form' },
];

const TYPES_WITH_EYEBROW: SectionType[] = [
  'featureCards',
  'imageChecklist',
  'processSteps',
  'faq',
  'servicesGrid',
  'blogPosts',
  'testimonials',
  'cta',
  'contactForm',
  'hireForm',
];

const TYPES_WITH_SUPPORTING: SectionType[] = [
  'featureCards',
  'imageChecklist',
  'processSteps',
  'servicesGrid',
  'blogPosts',
  'cta',
  'contactForm',
  'hireForm',
];

let sectionCounter = 0;
const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${(sectionCounter++).toString(36)}`;

/** Build a fresh section of the given type with sensible defaults. */
function createSection(type: SectionType): PageSection {
  const id = uid('sec');
  const heading = 'New Section Heading';
  switch (type) {
    case 'text':
      return { id, type: 'text', heading, body: 'Write the section body text here.' };
    case 'featureCards':
      return {
        id,
        type: 'featureCards',
        heading: 'Why Teams Choose Us',
        items: [{ id: uid('fc'), badge: 'Pillar', title: 'Feature title', text: 'Feature description.' }],
      };
    case 'imageChecklist':
      return {
        id,
        type: 'imageChecklist',
        heading: 'What You Get',
        image: '/images/services-hub.jpg',
        imageAlt: 'Section image',
        checklist: [{ id: uid('ck'), text: 'First checklist point' }],
      };
    case 'processSteps':
      return {
        id,
        type: 'processSteps',
        heading: 'How We Work',
        steps: [{ id: uid('st'), label: 'Step 01', title: 'First step', text: 'Step description.' }],
      };
    case 'faq':
      return { id, type: 'faq', heading: 'Frequently Asked Questions', items: [{ id: uid('fq'), question: 'Question?', answer: 'Answer.' }] };
    case 'servicesGrid':
      return { id, type: 'servicesGrid', heading: 'Services Engineered for Revenue' };
    case 'blogPosts':
      return { id, type: 'blogPosts', heading: 'Latest Articles', limit: 3 };
    case 'stats':
      return { id, type: 'stats', heading: 'Voyage Numbers That Matter' };
    case 'testimonials':
      return { id, type: 'testimonials', heading: 'Trusted by Leaders', limit: 6 };
    case 'cta':
      return {
        id,
        type: 'cta',
        heading: 'Ready When You Are',
        supportingText: 'Start your growth voyage today.',
        primaryCtaText: 'Hire Rank Voyage',
        primaryCtaLink: '/hire-us',
        secondaryCtaText: 'Explore Services',
        secondaryCtaLink: '/services',
      };
    case 'contactForm':
      return { id, type: 'contactForm', heading: 'Send Us a Direct Note' };
    case 'hireForm':
      return { id, type: 'hireForm', heading: 'Request Your Proposal' };
    default:
      return { id, type: 'text', heading, body: '' };
  }
}

/** Convert a section to a new type while keeping common fields. */
function retypeSection(section: PageSection, type: SectionType): PageSection {
  const common = {
    id: section.id,
    heading: section.heading,
    eyebrow: 'eyebrow' in section ? section.eyebrow : undefined,
    supportingText: 'supportingText' in section ? section.supportingText : undefined,
  };
  const fresh = createSection(type);
  return {
    ...fresh,
    ...common,
    id: section.id,
  } as PageSection;
}

const inputClass =
  'w-full rounded-xl bg-slate-50 border border-blue-100 px-3.5 py-2 text-sm text-[#0B2240] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/25';
const smallInputClass =
  'rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs text-[#0B2240] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/25';

/**
 * Typed page-section editor mirroring the online Rank Voyage admin page
 * builder: every section picks a type (text, feature cards, image +
 * checklist, process steps, FAQ, grids, forms, CTA…) and edits its own
 * fields. Drag to reorder.
 */
export const PageSectionEditor: React.FC<PageSectionEditorProps> = ({ sections, onChange }) => {
  const updateSection = (id: string, patch: Partial<PageSection>) => {
    onChange(sections.map((s) => (s.id === id ? ({ ...s, ...patch } as PageSection) : s)));
  };

  const removeSection = (id: string) => {
    onChange(sections.filter((s) => s.id !== id));
  };

  const addSection = () => {
    onChange([...sections, createSection('text')]);
  };

  return (
    <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-[#0B2240]">
            Page Sections (Drag to Reorder)
          </h3>
          <p className="text-xs text-slate-500">
            Typed content blocks rendered by the page builder — text, cards, checklists, steps,
            FAQs, grids, forms, and CTAs.
          </p>
        </div>
        <button
          type="button"
          onClick={addSection}
          className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-4 py-2 text-xs font-bold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Section</span>
        </button>
      </div>

      <SortableList
        items={sections}
        onReorder={onChange}
        emptyMessage="No sections yet — add your first section."
        renderItem={(section) => (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={section.type}
                onChange={(e) =>
                  updateSection(section.id, retypeSection(section, e.target.value as SectionType))
                }
                aria-label="Section type"
                className={smallInputClass}
              >
                {SECTION_TYPE_LABELS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>

              {TYPES_WITH_EYEBROW.includes(section.type) && (
                <input
                  type="text"
                  value={section.eyebrow || ''}
                  onChange={(e) => updateSection(section.id, { eyebrow: e.target.value })}
                  placeholder="Eyebrow (optional)"
                  aria-label="Section eyebrow"
                  className={smallInputClass}
                />
              )}

              <button
                type="button"
                onClick={() => removeSection(section.id)}
                aria-label="Remove section"
                className="ml-auto rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              value={section.heading}
              onChange={(e) => updateSection(section.id, { heading: e.target.value })}
              placeholder="Section heading"
              aria-label="Section heading"
              className={inputClass + ' font-bold'}
            />

            {TYPES_WITH_SUPPORTING.includes(section.type) && (
              <textarea
                rows={2}
                value={section.supportingText || ''}
                onChange={(e) => updateSection(section.id, { supportingText: e.target.value })}
                placeholder="Supporting text (optional)"
                aria-label="Section supporting text"
                className={inputClass + ' text-xs'}
              />
            )}

            {/* Type-specific fields */}
            {section.type === 'text' && (
              <RichTextEditor
                value={section.body}
                onChange={(html) => updateSection(section.id, { body: html })}
                placeholder="Section body text…"
                compact
                minHeightClass="min-h-28"
              />
            )}

            {section.type === 'featureCards' && (
              <div className="space-y-2">
                {section.items.map((item) => (
                  <div key={item.id} className="rv-admin-inset p-3 space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <input
                        value={item.badge || ''}
                        onChange={(e) =>
                          updateSection(section.id, {
                            items: section.items.map((i) =>
                              i.id === item.id ? { ...i, badge: e.target.value } : i
                            ),
                          })
                        }
                        placeholder="Badge"
                        aria-label="Card badge"
                        className={smallInputClass}
                      />
                      <input
                        value={item.title}
                        onChange={(e) =>
                          updateSection(section.id, {
                            items: section.items.map((i) =>
                              i.id === item.id ? { ...i, title: e.target.value } : i
                            ),
                          })
                        }
                        placeholder="Card title"
                        aria-label="Card title"
                        className={"flex-1 min-w-[160px] " + smallInputClass}
                      />
                      <select
                        value={item.iconName || ''}
                        onChange={(e) =>
                          updateSection(section.id, {
                            items: section.items.map((i) =>
                              i.id === item.id ? { ...i, iconName: e.target.value } : i
                            ),
                          })
                        }
                        aria-label="Card icon"
                        className={smallInputClass}
                      >
                        <option value="">Icon (default)</option>
                        {['Compass', 'Sparkles', 'ShieldCheck', 'TrendingUp', 'Layers', 'Globe', 'Mail', 'MessageCircle', 'Monitor', 'Video', 'ShoppingBag'].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(section.id, {
                            items: section.items.filter((i) => i.id !== item.id),
                          })
                        }
                        aria-label="Remove card"
                        className="rounded-full bg-rose-50 text-rose-600 p-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={item.text}
                      onChange={(e) =>
                        updateSection(section.id, {
                          items: section.items.map((i) =>
                            i.id === item.id ? { ...i, text: e.target.value } : i
                          ),
                        })
                      }
                      placeholder="Card text…"
                      aria-label="Card text"
                      className={inputClass + ' text-xs'}
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateSection(section.id, {
                      items: [
                        ...section.items,
                        { id: uid('fc'), badge: '', title: 'New card', text: 'Card description.' },
                      ],
                    })
                  }
                  className="text-xs font-bold text-[#1D63ED] hover:underline cursor-pointer"
                >
                  + Add card
                </button>
              </div>
            )}

            {section.type === 'imageChecklist' && (
              <div className="space-y-3">
                <ImageUploadField
                  label="Section image"
                  value={section.image}
                  onChange={(v) => updateSection(section.id, { image: v })}
                />
                <input
                  value={section.imageAlt}
                  onChange={(e) => updateSection(section.id, { imageAlt: e.target.value })}
                  placeholder="Image alt text"
                  aria-label="Image alt text"
                  className={inputClass}
                />
                {section.checklist.map((item) => (
                  <div key={item.id} className="flex gap-2">
                    <input
                      value={item.text}
                      onChange={(e) =>
                        updateSection(section.id, {
                          checklist: section.checklist.map((c) =>
                            c.id === item.id ? { ...c, text: e.target.value } : c
                          ),
                        })
                      }
                      placeholder="Checklist point"
                      aria-label="Checklist point"
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateSection(section.id, {
                          checklist: section.checklist.filter((c) => c.id !== item.id),
                        })
                      }
                      aria-label="Remove checklist point"
                      className="rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateSection(section.id, {
                      checklist: [...section.checklist, { id: uid('ck'), text: 'New point' }],
                    })
                  }
                  className="text-xs font-bold text-[#1D63ED] hover:underline cursor-pointer"
                >
                  + Add point
                </button>
              </div>
            )}

            {section.type === 'processSteps' && (
              <div className="space-y-2">
                {section.steps.map((step) => (
                  <div key={step.id} className="rv-admin-inset p-3 space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <input
                        value={step.label || ''}
                        onChange={(e) =>
                          updateSection(section.id, {
                            steps: section.steps.map((s) =>
                              s.id === step.id ? { ...s, label: e.target.value } : s
                            ),
                          })
                        }
                        placeholder="Label (e.g. Step 01)"
                        aria-label="Step label"
                        className={smallInputClass}
                      />
                      <input
                        value={step.title}
                        onChange={(e) =>
                          updateSection(section.id, {
                            steps: section.steps.map((s) =>
                              s.id === step.id ? { ...s, title: e.target.value } : s
                            ),
                          })
                        }
                        placeholder="Step title"
                        aria-label="Step title"
                        className={"flex-1 min-w-[160px] " + smallInputClass}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(section.id, {
                            steps: section.steps.filter((s) => s.id !== step.id),
                          })
                        }
                        aria-label="Remove step"
                        className="rounded-full bg-rose-50 text-rose-600 p-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={step.text}
                      onChange={(e) =>
                        updateSection(section.id, {
                          steps: section.steps.map((s) =>
                            s.id === step.id ? { ...s, text: e.target.value } : s
                          ),
                        })
                      }
                      placeholder="Step description…"
                      aria-label="Step description"
                      className={inputClass + ' text-xs'}
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateSection(section.id, {
                      steps: [
                        ...section.steps,
                        { id: uid('st'), label: `Step ${String(section.steps.length + 1).padStart(2, '0')}`, title: 'New step', text: 'Step description.' },
                      ],
                    })
                  }
                  className="text-xs font-bold text-[#1D63ED] hover:underline cursor-pointer"
                >
                  + Add step
                </button>
              </div>
            )}

            {section.type === 'faq' && (
              <div className="space-y-2">
                {section.items.map((faq) => (
                  <div key={faq.id} className="rv-admin-inset p-3 space-y-2">
                    <div className="flex gap-2">
                      <input
                        value={faq.question}
                        onChange={(e) =>
                          updateSection(section.id, {
                            items: section.items.map((f) =>
                              f.id === faq.id ? { ...f, question: e.target.value } : f
                            ),
                          })
                        }
                        placeholder="Question"
                        aria-label="FAQ question"
                        className={inputClass + ' font-bold'}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(section.id, {
                            items: section.items.filter((f) => f.id !== faq.id),
                          })
                        }
                        aria-label="Remove FAQ"
                        className="rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={faq.answer}
                      onChange={(e) =>
                        updateSection(section.id, {
                          items: section.items.map((f) =>
                            f.id === faq.id ? { ...f, answer: e.target.value } : f
                          ),
                        })
                      }
                      placeholder="Answer…"
                      aria-label="FAQ answer"
                      className={inputClass + ' text-xs'}
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateSection(section.id, {
                      items: [...section.items, { id: uid('fq'), question: 'New question?', answer: 'Answer.' }],
                    })
                  }
                  className="text-xs font-bold text-[#1D63ED] hover:underline cursor-pointer"
                >
                  + Add FAQ
                </button>
              </div>
            )}

            {(section.type === 'blogPosts' || section.type === 'testimonials') && (
              <label className="block text-xs font-bold text-[#0B2240]">
                Number to show
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={section.limit}
                  onChange={(e) =>
                    updateSection(section.id, { limit: Number(e.target.value) || 3 })
                  }
                  className={"mt-1 w-28 " + smallInputClass}
                />
              </label>
            )}

            {section.type === 'cta' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  value={section.primaryCtaText}
                  onChange={(e) => updateSection(section.id, { primaryCtaText: e.target.value })}
                  placeholder="Primary button text"
                  aria-label="Primary CTA text"
                  className={inputClass}
                />
                <input
                  value={section.primaryCtaLink}
                  onChange={(e) => updateSection(section.id, { primaryCtaLink: e.target.value })}
                  placeholder="Primary link (e.g. /hire-us)"
                  aria-label="Primary CTA link"
                  className={inputClass}
                />
                <input
                  value={section.secondaryCtaText || ''}
                  onChange={(e) => updateSection(section.id, { secondaryCtaText: e.target.value })}
                  placeholder="Secondary button text (optional)"
                  aria-label="Secondary CTA text"
                  className={inputClass}
                />
                <input
                  value={section.secondaryCtaLink || ''}
                  onChange={(e) => updateSection(section.id, { secondaryCtaLink: e.target.value })}
                  placeholder="Secondary link (optional)"
                  aria-label="Secondary CTA link"
                  className={inputClass}
                />
              </div>
            )}

            {(section.type === 'servicesGrid' || section.type === 'stats' || section.type === 'contactForm' || section.type === 'hireForm') && (
              <p className="text-[11px] text-slate-400">
                {section.type === 'servicesGrid'
                  ? 'Renders all services from Admin → Services & Proof.'
                  : section.type === 'stats'
                    ? 'Renders the stat cards from Admin → Services & Proof → Stats.'
                    : 'Renders a lead form wired to your FormSubmit recipient (Admin → Settings).'}
              </p>
            )}
          </div>
        )}
      />
    </div>
  );
};