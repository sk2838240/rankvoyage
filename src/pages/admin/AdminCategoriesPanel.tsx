import React, { useState } from 'react';
import { Tags, Plus, Trash2, Pencil, Check, X, AlertTriangle } from 'lucide-react';
import { useCMS } from '../../context/cmsContextObject';
import { BlogCategory } from '../../types/cms';

/**
 * Blog categories manager. Renaming a category also updates every post that
 * uses the old name, so public filters never strand content.
 */
export const AdminCategoriesPanel: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => {
  const { cms, upsertCategory, deleteCategory, renameCategory } = useCMS();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<BlogCategory>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const usageCount = (name: string) => cms.blogs.filter((b) => b.category === name).length;

  const startAdd = () => {
    setEditingId('new');
    setDraft({ name: '', slug: '', description: '' });
  };

  const startEdit = (cat: BlogCategory) => {
    setEditingId(cat.id);
    setDraft({ ...cat });
  };

  const saveDraft = () => {
    const name = (draft.name || '').trim();
    if (!name) return;
    const id = editingId === 'new' ? `cat-${Date.now().toString(36)}` : (draft.id as string);
    const slug =
      (draft.slug || '').trim() ||
      name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

    if (editingId && editingId !== 'new') {
      const old = cms.categories.find((c) => c.id === editingId);
      if (old && old.name !== name) {
        const updated = renameCategory(editingId, name);
        if (updated > 0) {
          onNotify(`Category renamed — ${updated} post${updated === 1 ? '' : 's'} updated.`);
        }
      }
    }

    upsertCategory({
      id,
      name,
      slug,
      description: (draft.description || '').trim(),
    });
    setEditingId(null);
    setDraft({});
    onNotify(editingId === 'new' ? 'Category added.' : 'Category updated.');
  };

  return (
    <div className="space-y-6">
      <div className="rv-admin-card p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
            <Tags className="w-5 h-5 text-[#1D63ED]" />
            Blog Categories
          </h2>
          <button
            type="button"
            onClick={startAdd}
            className="rv-pill-btn inline-flex items-center gap-1.5 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-4 py-2 text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add category</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {cms.categories.map((cat) => {
            const count = usageCount(cat.name);
            const isEditing = editingId === cat.id;
            return (
              <div key={cat.id} className="rv-admin-inset p-4">
                {isEditing ? (
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        value={draft.name || ''}
                        onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                        placeholder="Category name"
                        aria-label="Category name"
                        className="rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                      />
                      <input
                        value={draft.slug || ''}
                        onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                        placeholder="slug (optional)"
                        aria-label="Category slug"
                        className="rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                      />
                    </div>
                    <input
                      value={draft.description || ''}
                      onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                      placeholder="Short description (optional)"
                      aria-label="Category description"
                      className="w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={saveDraft}
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-500 text-white px-3.5 py-1.5 text-[11px] font-bold cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" /> Save
                      </button>
                      <button
                        type="button"
                        onClick={() => { setEditingId(null); setDraft({}); }}
                        className="inline-flex items-center gap-1 rounded-full bg-white border border-blue-200 text-[#0B2240] px-3.5 py-1.5 text-[11px] font-bold cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#0B2240]">
                        {cat.name}
                        <span className="ml-2 text-[11px] font-semibold text-slate-400">
                          {count} post{count === 1 ? '' : 's'}
                        </span>
                      </div>
                      {cat.description && (
                        <div className="text-xs text-slate-500 mt-0.5">{cat.description}</div>
                      )}
                      <div className="text-[11px] font-mono text-slate-400 mt-0.5">/{cat.slug}</div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEdit(cat)}
                        aria-label={`Edit ${cat.name}`}
                        className="rounded-full bg-blue-50 text-[#1D63ED] p-2 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(cat.id)}
                        aria-label={`Delete ${cat.name}`}
                        className="rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {confirmDeleteId === cat.id && (
                  <div className="mt-3 pt-3 border-t border-amber-200/70 flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-700">
                    <AlertTriangle className="w-4 h-4" />
                    {count > 0
                      ? `${count} post${count === 1 ? '' : 's'} still use “${cat.name}”. Deleting the category keeps those posts (they fall back to a free-text category).`
                      : `Delete “${cat.name}”?`}
                    <button
                      type="button"
                      onClick={() => {
                        deleteCategory(cat.id);
                        setConfirmDeleteId(null);
                        onNotify('Category deleted.');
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