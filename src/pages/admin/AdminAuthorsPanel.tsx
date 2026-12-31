import React, { useState } from 'react';
import { Users, Plus, Pencil, Trash2, Check, X, ShieldCheck } from 'lucide-react';
import { useCMS } from '../../context/cmsContextObject';
import { AuthorEEAT } from '../../types/cms';
import { ImageUploadField } from '../../components/admin/ImageUploadField';

const emptyAuthor = (): AuthorEEAT => ({
  id: `author-${Date.now().toString(36)}`,
  name: '',
  role: '',
  experienceYears: '',
  credentials: [],
  bio: '',
  avatarUrl: '',
  avatarSpec: 'Square headshot, soft daylight, calm palette',
  linkedinUrl: '',
  twitterUrl: '',
  searchCentralUrl: '',
  reviewedByName: '',
  reviewedByRole: '',
  officialSourceLabel: '',
  officialSourceUrl: '',
});

/**
 * E-E-A-T author manager. Blog posts pick an author from this list (or keep a
 * custom embedded profile), so credentials stay consistent across the site.
 */
export const AdminAuthorsPanel: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => {
  const { cms, upsertAuthor, deleteAuthor } = useCMS();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<AuthorEEAT>(emptyAuthor());
  const [credentialInput, setCredentialInput] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const postsByAuthor = (name: string) =>
    cms.blogs.filter((b) => b.author.name === name).length;

  const startAdd = () => {
    setEditingId('new');
    setDraft(emptyAuthor());
  };

  const startEdit = (author: AuthorEEAT) => {
    setEditingId(author.id);
    setDraft({ ...author });
  };

  const saveDraft = () => {
    if (!draft.name.trim()) return;
    upsertAuthor(draft);
    setEditingId(null);
    setDraft(emptyAuthor());
    onNotify(editingId === 'new' ? 'Author added.' : 'Author updated.');
  };

  const addCredential = () => {
    const cred = credentialInput.trim();
    if (!cred) return;
    setDraft((d) => ({ ...d, credentials: [...d.credentials, cred] }));
    setCredentialInput('');
  };

  return (
    <div className="space-y-6">
      <div className="rv-admin-card p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
              <Users className="w-5 h-5 text-[#1D63ED]" />
              Authors (E-E-A-T Profiles)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Verifiable author credentials power the BlogPosting Person schema and the E-E-A-T
              author box on every post.
            </p>
          </div>
          <button
            type="button"
            onClick={startAdd}
            className="rv-pill-btn inline-flex items-center gap-1.5 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-4 py-2 text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add author</span>
          </button>
        </div>

        <div className="space-y-3">
          {cms.authors.map((author) => {
            const isEditing = editingId === author.id;
            const count = postsByAuthor(author.name);
            return (
              <div key={author.id} className="rv-admin-inset p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {author.avatarUrl ? (
                      <img
                        src={author.avatarUrl}
                        alt={author.name}
                        className="h-11 w-11 rounded-2xl object-cover border border-blue-200 shrink-0"
                      />
                    ) : (
                      <div className="h-11 w-11 rounded-2xl bg-blue-50 flex items-center justify-center text-[#1D63ED] shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#0B2240] truncate">
                        {author.name}
                        <span className="ml-2 text-[11px] font-semibold text-slate-400">
                          {count} post{count === 1 ? '' : 's'}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {author.role}
                        {author.experienceYears ? ` · ${author.experienceYears}` : ''}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => (isEditing ? (setEditingId(null), setDraft(emptyAuthor())) : startEdit(author))}
                      aria-label={isEditing ? 'Close editor' : `Edit ${author.name}`}
                      className="rounded-full bg-blue-50 text-[#1D63ED] p-2 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(author.id)}
                      aria-label={`Delete ${author.name}`}
                      className="rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {isEditing && (
                  <div className="pt-3 border-t border-blue-100/70 space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block text-xs font-bold text-[#0B2240]">
                        Full name
                        <input
                          value={draft.name}
                          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                        />
                      </label>
                      <label className="block text-xs font-bold text-[#0B2240]">
                        Role / title
                        <input
                          value={draft.role}
                          onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                        />
                      </label>
                      <label className="block text-xs font-bold text-[#0B2240]">
                        Experience (e.g. “12+ years”)
                        <input
                          value={draft.experienceYears}
                          onChange={(e) => setDraft({ ...draft, experienceYears: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                        />
                      </label>
                      <label className="block text-xs font-bold text-[#0B2240]">
                        LinkedIn URL
                        <input
                          value={draft.linkedinUrl}
                          onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                        />
                      </label>
                    </div>

                    <label className="block text-xs font-bold text-[#0B2240]">
                      Bio (shown in the E-E-A-T author box)
                      <textarea
                        rows={3}
                        value={draft.bio}
                        onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                      />
                    </label>

                    <div className="space-y-2">
                      <span className="block text-xs font-bold text-[#0B2240]">Credentials / certifications</span>
                      <div className="flex flex-wrap gap-1.5">
                        {draft.credentials.map((cred, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 rounded-full bg-white border border-blue-200 px-2.5 py-1 text-[11px] font-semibold text-[#0B2240]"
                          >
                            {cred}
                            <button
                              type="button"
                              onClick={() =>
                                setDraft((d) => ({
                                  ...d,
                                  credentials: d.credentials.filter((_, i) => i !== idx),
                                }))
                              }
                              aria-label={`Remove ${cred}`}
                              className="text-rose-500 cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <input
                          value={credentialInput}
                          onChange={(e) => setCredentialInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addCredential();
                            }
                          }}
                          placeholder="e.g. Google Search Central contributor"
                          className="flex-1 rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                        />
                        <button
                          type="button"
                          onClick={addCredential}
                          className="rounded-full bg-blue-50 text-[#1D63ED] px-3.5 py-1.5 text-[11px] font-bold cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    <ImageUploadField
                      label="Avatar image"
                      value={draft.avatarUrl}
                      onChange={(v) => setDraft({ ...draft, avatarUrl: v })}
                      hint="Square image works best. Site-wide avatars should live in /public/images for production."
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block text-xs font-bold text-[#0B2240]">
                        Technical reviewer name
                        <input
                          value={draft.reviewedByName}
                          onChange={(e) => setDraft({ ...draft, reviewedByName: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                        />
                      </label>
                      <label className="block text-xs font-bold text-[#0B2240]">
                        Official source label
                        <input
                          value={draft.officialSourceLabel}
                          onChange={(e) => setDraft({ ...draft, officialSourceLabel: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                        />
                      </label>
                      <label className="block text-xs font-bold text-[#0B2240]">
                        Official source URL
                        <input
                          value={draft.officialSourceUrl}
                          onChange={(e) => setDraft({ ...draft, officialSourceUrl: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                        />
                      </label>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={saveDraft}
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-500 text-white px-4 py-2 text-xs font-bold cursor-pointer"
                      >
                        <Check className="w-4 h-4" /> Save author
                      </button>
                      <button
                        type="button"
                        onClick={() => { setEditingId(null); setDraft(emptyAuthor()); }}
                        className="inline-flex items-center gap-1 rounded-full bg-white border border-blue-200 text-[#0B2240] px-4 py-2 text-xs font-bold cursor-pointer"
                      >
                        <X className="w-4 h-4" /> Cancel
                      </button>
                    </div>
                  </div>
                )}

                {confirmDeleteId === author.id && (
                  <div className="pt-3 border-t border-amber-200/70 flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-700">
                    Delete “{author.name}”? Posts using this embedded profile keep it.
                    <button
                      type="button"
                      onClick={() => {
                        deleteAuthor(author.id);
                        setConfirmDeleteId(null);
                        onNotify('Author deleted.');
                      }}
                      className="rounded-full bg-rose-600 text-white px-3 py-1.5 cursor-pointer"
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="rounded-full bg-white border border-blue-200 text-[#0B2240] px-3 py-1.5 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};