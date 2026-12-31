import React, { useState } from 'react';
import {
  Plus,
  Compass,
  Phone,
  Sparkles,
  PanelBottom,
  Save,
} from 'lucide-react';
import { NavLinkItem, FooterColumn, FooterLinkItem } from '../../types/cms';
import { useCMS } from '../../context/cmsContextObject';
import { SortableList } from '../../components/ui/SortableList';
import { TwoStepDeleteButton } from '../../components/ui/TwoStepDeleteButton';

interface AdminNavFooterPanelProps {
  initialSubTab?: string | null;
  onNotify: (msg: string) => void;
}

export const AdminNavFooterPanel: React.FC<AdminNavFooterPanelProps> = ({
  initialSubTab,
  onNotify,
}) => {
  const { cms, updateNavFooter } = useCMS();
  const [draft, setDraft] = useState(cms.navFooter);
  const [subTab, setSubTab] = useState<'navbar' | 'footer' | 'contact'>(() => {
    if (initialSubTab === 'footer' || initialSubTab === 'contact') return initialSubTab;
    return 'navbar';
  });

  // Sync the sub-tab from the URL when it changes (render-time adjustment,
  // not an effect). Local pill clicks still win because they don't change the
  // URL, so this only fires when navigation actually targets a new sub-tab.
  const validSubTab =
    initialSubTab === 'navbar' || initialSubTab === 'footer' || initialSubTab === 'contact'
      ? initialSubTab
      : null;
  const [prevValidSubTab, setPrevValidSubTab] = useState(validSubTab);
  if (validSubTab && validSubTab !== prevValidSubTab) {
    setPrevValidSubTab(validSubTab);
    setSubTab(validSubTab);
  }

  const handleSaveAll = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    updateNavFooter(draft);
    onNotify('Saved Navigation, Brand Subtext, Independent Footer & Contact Details!');
  };

  // Navbar Helpers
  const addNavbarLink = () => {
    const next: NavLinkItem = {
      id: `nav-${Date.now()}`,
      label: 'New Link',
      path: '/services',
      isButton: false,
      visible: true,
      openInNewTab: false,
    };
    setDraft({ ...draft, navbarLinks: [...draft.navbarLinks, next] });
  };

  // Independent Footer Column & Link Helpers
  const addFooterColumn = () => {
    const col: FooterColumn = {
      id: `fcol-${Date.now()}`,
      heading: 'New Footer Column',
      links: [
        {
          id: `fl-${Date.now()}`,
          label: 'Sample Footer Link',
          path: '/services',
          openInNewTab: false,
        },
      ],
    };
    setDraft({ ...draft, footerColumns: [...draft.footerColumns, col] });
  };

  const addLinkToFooterColumn = (colId: string) => {
    const newLink: FooterLinkItem = {
      id: `fl-${Date.now()}`,
      label: 'New Footer Item',
      path: '/contact',
      openInNewTab: false,
    };
    setDraft({
      ...draft,
      footerColumns: draft.footerColumns.map((c) =>
        c.id === colId ? { ...c, links: [...c.links, newLink] } : c
      ),
    });
  };

  return (
    <form onSubmit={handleSaveAll} className="space-y-6">
      {/* Top Bar */}
      <div className="sticky top-20 z-20 flex flex-wrap items-center justify-between gap-4 rounded-[26px] bg-white/95 backdrop-blur-xl border border-blue-200 px-6 py-4 shadow-md">
        <div>
          <h2 className="text-xl font-extrabold text-[#0B2240]">
            Nav &amp; Footer + Contact Governance
          </h2>
          <p className="text-xs text-slate-500">
            Manage navbar links, brand subtext, independent footer navigation, tagline, copyright,
            notes, and FormSubmit contact placeholders.
          </p>
        </div>

        <button
          type="submit"
          className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-6 py-2.5 text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Save All Changes</span>
        </button>
      </div>

      {/* Sub-Section Switcher Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSubTab('navbar')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
            subTab === 'navbar'
              ? 'bg-[#1D63ED] text-white shadow-md'
              : 'bg-white border border-blue-100 text-slate-600 hover:bg-blue-50'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>1. Brand Subtext &amp; Navbar Links</span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab('footer')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
            subTab === 'footer'
              ? 'bg-[#1D63ED] text-white shadow-md'
              : 'bg-white border border-blue-100 text-slate-600 hover:bg-blue-50'
          }`}
        >
          <PanelBottom className="w-4 h-4" />
          <span>2. Footer Copy &amp; Independent Footer Nav</span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab('contact')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
            subTab === 'contact'
              ? 'bg-[#1D63ED] text-white shadow-md'
              : 'bg-white border border-blue-100 text-slate-600 hover:bg-blue-50'
          }`}
        >
          <Phone className="w-4 h-4" />
          <span>3. Contact, FormSubmit &amp; Social Links</span>
        </button>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: BRAND IDENTITY, SUBTEXT & EDITABLE NAVBAR LINKS            */}
      {/* ================================================================= */}
      {subTab === 'navbar' && (
        <div className="space-y-6">
          <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-4">
            <h3 className="text-lg font-extrabold text-[#0B2240] pb-2 border-b border-blue-100">
              Brand Name &amp; Brand Subtext
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={draft.brandName}
                  onChange={(e) => setDraft({ ...draft, brandName: e.target.value })}
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm font-bold text-[#0B2240]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                  Brand Subtext (Shown under Logo in Header &amp; Footer)
                </label>
                <input
                  type="text"
                  value={draft.brandSubtext}
                  onChange={(e) => setDraft({ ...draft, brandSubtext: e.target.value })}
                  placeholder="Calm, Futuristic Search Growth"
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#0B2240]">
                  Top Navbar Links (Drag to Reorder)
                </h3>
                <p className="text-xs text-slate-500">
                  Independent from footer navigation. Toggle "CTA Pill" to highlight links like Hire Us.
                </p>
              </div>
              <button
                type="button"
                onClick={addNavbarLink}
                className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-4 py-2 text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Navbar Link</span>
              </button>
            </div>

            <SortableList
              items={draft.navbarLinks}
              onReorder={(navbarLinks) => setDraft({ ...draft, navbarLinks })}
              renderItem={(lnk) => (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                  <div className="md:col-span-4">
                    <label className="block text-[10px] font-bold uppercase text-slate-400 mb-0.5">
                      Label
                    </label>
                    <input
                      type="text"
                      value={lnk.label}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          navbarLinks: draft.navbarLinks.map((item) =>
                            item.id === lnk.id ? { ...item, label: e.target.value } : item
                          ),
                        })
                      }
                      className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs font-bold text-[#0B2240]"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <label className="block text-[10px] font-bold uppercase text-slate-400 mb-0.5">
                      Route / URL
                    </label>
                    <input
                      type="text"
                      value={lnk.path}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          navbarLinks: draft.navbarLinks.map((item) =>
                            item.id === lnk.id ? { ...item, path: e.target.value } : item
                          ),
                        })
                      }
                      className="w-full rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs font-mono text-[#0B2240]"
                    />
                  </div>
                  <div className="md:col-span-4 flex flex-wrap items-center justify-end gap-3 pt-2 md:pt-0">
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={lnk.isButton}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            navbarLinks: draft.navbarLinks.map((item) =>
                              item.id === lnk.id ? { ...item, isButton: e.target.checked } : item
                            ),
                          })
                        }
                      />
                      <span>CTA Pill</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={lnk.visible}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            navbarLinks: draft.navbarLinks.map((item) =>
                              item.id === lnk.id ? { ...item, visible: e.target.checked } : item
                            ),
                          })
                        }
                      />
                      <span>Visible</span>
                    </label>
                    <TwoStepDeleteButton
                      compact
                      itemLabel={lnk.label}
                      onConfirmDelete={() =>
                        setDraft({
                          ...draft,
                          navbarLinks: draft.navbarLinks.filter((item) => item.id !== lnk.id),
                        })
                      }
                    />
                  </div>
                </div>
              )}
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: FOOTER TAGLINE, COPYRIGHT, NOTES & INDEPENDENT FOOTER NAV  */}
      {/* ================================================================= */}
      {subTab === 'footer' && (
        <div className="space-y-6">
          <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-4">
            <h3 className="text-lg font-extrabold text-[#0B2240] pb-2 border-b border-blue-100">
              Footer Tagline, Copyright &amp; Notes
            </h3>

            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                Footer Tagline
              </label>
              <textarea
                rows={2}
                value={draft.footerTagline}
                onChange={(e) => setDraft({ ...draft, footerTagline: e.target.value })}
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                  Footer Copyright Line
                </label>
                <input
                  type="text"
                  value={draft.footerCopyright}
                  onChange={(e) => setDraft({ ...draft, footerCopyright: e.target.value })}
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1.5">
                  Footer Notes / Disclaimer
                </label>
                <input
                  type="text"
                  value={draft.footerNotes}
                  onChange={(e) => setDraft({ ...draft, footerNotes: e.target.value })}
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240]"
                />
              </div>
            </div>
          </div>

          {/* Independent Footer Columns & Drag-to-Reorder Links */}
          <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#0B2240]">
                  Independent Footer Navigation Columns (Drag Columns &amp; Links to Reorder)
                </h3>
                <p className="text-xs text-slate-500">
                  Completely independent from the top navbar—organize deep blog links, resources,
                  and governance links freely.
                </p>
              </div>
              <button
                type="button"
                onClick={addFooterColumn}
                className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-4 py-2 text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Footer Column</span>
              </button>
            </div>

            <SortableList
              items={draft.footerColumns}
              onReorder={(footerColumns) => setDraft({ ...draft, footerColumns })}
              renderItem={(col) => (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-blue-50">
                    <input
                      type="text"
                      value={col.heading}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          footerColumns: draft.footerColumns.map((c) =>
                            c.id === col.id ? { ...c, heading: e.target.value } : c
                          ),
                        })
                      }
                      className="rounded-xl bg-blue-50/60 border border-blue-100 px-3.5 py-1.5 text-sm font-extrabold text-[#0B2240]"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => addLinkToFooterColumn(col.id)}
                        className="rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 px-3 py-1.5 text-xs font-bold cursor-pointer"
                      >
                        + Add Link
                      </button>
                      <TwoStepDeleteButton
                        compact
                        itemLabel={col.heading}
                        onConfirmDelete={() =>
                          setDraft({
                            ...draft,
                            footerColumns: draft.footerColumns.filter((c) => c.id !== col.id),
                          })
                        }
                      />
                    </div>
                  </div>

                  {/* Nested Drag-to-Reorder Links inside this Footer Column */}
                  <SortableList
                    items={col.links}
                    onReorder={(reorderedLinks) =>
                      setDraft({
                        ...draft,
                        footerColumns: draft.footerColumns.map((c) =>
                          c.id === col.id ? { ...c, links: reorderedLinks } : c
                        ),
                      })
                    }
                    className="space-y-2"
                    renderItem={(fl) => (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          value={fl.label}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              footerColumns: draft.footerColumns.map((c) =>
                                c.id === col.id
                                  ? {
                                      ...c,
                                      links: c.links.map((l) =>
                                        l.id === fl.id ? { ...l, label: e.target.value } : l
                                      ),
                                    }
                                  : c
                              ),
                            })
                          }
                          placeholder="Link label"
                          className="sm:col-span-5 rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs font-semibold text-[#0B2240]"
                        />
                        <input
                          type="text"
                          value={fl.path}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              footerColumns: draft.footerColumns.map((c) =>
                                c.id === col.id
                                  ? {
                                      ...c,
                                      links: c.links.map((l) =>
                                        l.id === fl.id ? { ...l, path: e.target.value } : l
                                      ),
                                    }
                                  : c
                              ),
                            })
                          }
                          placeholder="/path or https://..."
                          className="sm:col-span-4 rounded-xl bg-slate-50 border border-blue-100 px-3 py-1.5 text-xs font-mono text-slate-600"
                        />
                        <div className="sm:col-span-3 flex items-center justify-end gap-2">
                          <label className="inline-flex items-center gap-1 text-[11px] text-slate-500 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={fl.openInNewTab}
                              onChange={(e) =>
                                setDraft({
                                  ...draft,
                                  footerColumns: draft.footerColumns.map((c) =>
                                    c.id === col.id
                                      ? {
                                          ...c,
                                          links: c.links.map((l) =>
                                            l.id === fl.id
                                              ? { ...l, openInNewTab: e.target.checked }
                                              : l
                                          ),
                                        }
                                      : c
                                  ),
                                })
                              }
                            />
                            <span>New Tab</span>
                          </label>
                          <TwoStepDeleteButton
                            compact
                            itemLabel={fl.label}
                            onConfirmDelete={() =>
                              setDraft({
                                ...draft,
                                footerColumns: draft.footerColumns.map((c) =>
                                  c.id === col.id
                                    ? {
                                        ...c,
                                        links: c.links.filter((l) => l.id !== fl.id),
                                      }
                                    : c
                                ),
                              })
                            }
                          />
                        </div>
                      </div>
                    )}
                  />
                </div>
              )}
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: CONTACT DETAILS, FORMSUBMIT PLACEHOLDER & POPUP SETTINGS   */}
      {/* ================================================================= */}
      {subTab === 'contact' && (
        <div className="space-y-6">
          <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex items-center gap-2 pb-2 border-b border-blue-100">
              <Sparkles className="w-5 h-5 text-[#1D63ED]" />
              <h3 className="text-lg font-extrabold text-[#0B2240]">
                Contact Details &amp; FormSubmit Recipient (Placeholders Ready to Swap)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1">
                  FormSubmit Recipient Email (Chatbot, Popup, Contact &amp; Hire Us)
                </label>
                <input
                  type="email"
                  value={draft.contact.formSubmitEmail}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, formSubmitEmail: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl bg-amber-50/50 border border-amber-200 px-4 py-2.5 text-sm font-mono text-[#0B2240]"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  Replace placeholder with your real email to activate live FormSubmit inbox delivery.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1">
                  Public Display Email (Floating Email Button &amp; Footer)
                </label>
                <input
                  type="email"
                  value={draft.contact.publicEmail}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, publicEmail: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm font-mono text-[#0B2240]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1">
                  Phone Display Label
                </label>
                <input
                  type="text"
                  value={draft.contact.phoneDisplay}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, phoneDisplay: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1">
                  Phone tel: Dial String
                </label>
                <input
                  type="text"
                  value={draft.contact.phoneHref}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, phoneHref: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2.5 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1">
                  WhatsApp Number (Digits Only)
                </label>
                <input
                  type="text"
                  value={draft.contact.whatsappNumber}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, whatsappNumber: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2.5 text-sm font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2240] mb-1">
                WhatsApp Default Prefilled Greeting
              </label>
              <input
                type="text"
                value={draft.contact.whatsappPrefill}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, whatsappPrefill: e.target.value },
                  })
                }
                className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-4 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1">
                  Office Address
                </label>
                <input
                  type="text"
                  value={draft.contact.officeAddress}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, officeAddress: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1">
                  Working Hours
                </label>
                <input
                  type="text"
                  value={draft.contact.workingHours}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, workingHours: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2240] mb-1">
                  Automatic Canonical Base Domain
                </label>
                <input
                  type="text"
                  value={draft.contact.canonicalBaseUrl}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, canonicalBaseUrl: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs font-mono"
                />
              </div>
            </div>
          </div>

          {/* Social profile links (footer + MarketingAgency sameAs schema) */}
          <div className="rounded-[28px] bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-4">
            <div className="pb-2 border-b border-blue-100">
              <h3 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#1D63ED]" />
                Social Profiles & Schema sameAs Links
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Shown in the footer and emitted as <code className="font-mono">sameAs</code> links
                in the MarketingAgency JSON-LD schema.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(
                [
                  ['linkedinUrl', 'LinkedIn URL'],
                  ['twitterUrl', 'X / Twitter URL'],
                  ['youtubeUrl', 'YouTube URL'],
                  ['instagramUrl', 'Instagram URL'],
                ] as const
              ).map(([field, label]) => (
                <div key={field}>
                  <label className="block text-xs font-bold text-[#0B2240] mb-1">{label}</label>
                  <input
                    type="url"
                    value={draft.contact[field]}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: { ...draft.contact, [field]: e.target.value },
                      })
                    }
                    placeholder="https://…"
                    className="w-full rounded-2xl bg-blue-50/40 border border-blue-100 px-3.5 py-2 text-xs font-mono"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </form>
  );
};
