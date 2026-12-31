import React, { useRef, useState } from 'react';
import {
  Settings,
  Mail,
  Globe,
  Download,
  Upload,
  History,
  Database,
  RotateCcw,
  KeyRound,
  Lock,
  Trash2,
  FileJson,
} from 'lucide-react';
import { useCMS } from '../../context/cmsContextObject';
import { changePasscode } from '../../lib/adminAuth';

interface AdminSettingsPanelProps {
  onLock: () => void;
  onNotify: (msg: string) => void;
}

/**
 * Settings: delivery recipient, site URL, export/import published.json,
 * auto-snapshot history, storage meter, passcode change, and lock admin.
 */
export const AdminSettingsPanel: React.FC<AdminSettingsPanelProps> = ({ onLock, onNotify }) => {
  const {
    cms,
    updateNavFooter,
    exportCmsJson,
    importCmsJson,
    snapshots,
    restoreSnapshot,
    deleteSnapshot,
    storageUsedBytes,
    resetCmsToDefaults,
  } = useCMS();

  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [currentCode, setCurrentCode] = useState('');
  const [newCode, setNewCode] = useState('');
  const [passcodeMsg, setPasscodeMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const contact = cms.navFooter.contact;

  const handleExport = () => {
    const blob = new Blob([exportCmsJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'published.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    onNotify('published.json exported — run "npm run apply-content" with this file to bake it into the site.');
  };

  const handleImportFile = async (file: File) => {
    const text = await file.text();
    const result = importCmsJson(text);
    if (result.ok) {
      onNotify('Content imported. Review and export published.json when ready to publish.');
    } else {
      onNotify(`Import failed: ${result.error}`);
    }
  };

  const handleChangePasscode = (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeMsg(null);
    if (changePasscode(currentCode, newCode)) {
      setPasscodeMsg({ ok: true, text: 'Passcode updated.' });
      setCurrentCode('');
      setNewCode('');
    } else {
      setPasscodeMsg({ ok: false, text: 'Current passcode wrong, or new passcode shorter than 6 characters.' });
    }
  };

  const storagePercent = Math.min(100, Math.round((storageUsedBytes / (5 * 1024 * 1024)) * 100));

  return (
    <div className="space-y-6">
      {/* Delivery & site URL */}
      <div className="rv-admin-card p-6 sm:p-7 space-y-5">
        <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#1D63ED]" />
          Site & Delivery Settings
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <label className="block">
            <span className="text-xs font-bold text-[#0B2240] inline-flex items-center gap-1.5 mb-1.5">
              <Mail className="w-3.5 h-3.5 text-[#1D63ED]" />
              FormSubmit recipient email
            </span>
            <input
              type="email"
              value={contact.formSubmitEmail}
              onChange={(e) =>
                updateNavFooter({
                  ...cms.navFooter,
                  contact: { ...contact, formSubmitEmail: e.target.value },
                })
              }
              className="w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
            />
            <span className="block mt-1.5 text-[11px] text-slate-400">
              Leads, chatbot answers, and newsletter signups are emailed here via FormSubmit.
              Replace the placeholder with your verified address to go live.
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-bold text-[#0B2240] inline-flex items-center gap-1.5 mb-1.5">
              <Globe className="w-3.5 h-3.5 text-[#1D63ED]" />
              Canonical site URL
            </span>
            <input
              type="text"
              value={contact.canonicalBaseUrl}
              onChange={(e) =>
                updateNavFooter({
                  ...cms.navFooter,
                  contact: { ...contact, canonicalBaseUrl: e.target.value },
                })
              }
              className="w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
            />
            <span className="block mt-1.5 text-[11px] text-slate-400">
              Used for canonical URLs, sitemap.xml, and feed.xml.
            </span>
          </label>
        </div>
      </div>

      {/* Export / import */}
      <div className="rv-admin-card p-6 sm:p-7 space-y-4">
        <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
          <FileJson className="w-5 h-5 text-[#1D63ED]" />
          Export & Import published.json
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed">
          Your content lives in this browser. Export it as <code className="font-mono">published.json</code>,
          then run <code className="font-mono">npm run apply-content</code> with that file to bake it
          into the site source for production deploys. Import restores a previously exported file.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="rv-pill-btn inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-5 py-2.5 text-xs font-bold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export published.json</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleImportFile(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="rv-pill-btn inline-flex items-center gap-2 bg-white border border-blue-200 text-[#0B2240] px-5 py-2.5 text-xs font-bold cursor-pointer"
          >
            <Upload className="w-4 h-4 text-[#1D63ED]" />
            <span>Import published.json</span>
          </button>
        </div>
      </div>

      {/* Snapshots + storage */}
      <div className="rv-admin-card p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
            <History className="w-5 h-5 text-[#1D63ED]" />
            Auto-snapshots
          </h2>
          <span className="text-[11px] text-slate-400">
            Up to 8 snapshots, saved automatically every 8s after edits.
          </span>
        </div>

        <div className="rv-admin-inset p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#0B2240]">
            <span className="inline-flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-[#1D63ED]" />
              Browser storage used
            </span>
            <span>
              {(storageUsedBytes / 1024).toFixed(0)} KB / ~5 MB ({storagePercent}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-blue-100 overflow-hidden">
            <div
              className={`h-full rounded-full ${storagePercent > 80 ? 'bg-rose-500' : 'bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9]'}`}
              style={{ width: `${Math.max(2, storagePercent)}%` }}
            />
          </div>
        </div>

        {snapshots.length === 0 ? (
          <p className="text-xs text-slate-400">
            No snapshots yet — make any edit and the first one saves automatically.
          </p>
        ) : (
          <ul className="divide-y divide-blue-100/70 rounded-2xl border border-blue-100 overflow-hidden">
            {snapshots.map((snap) => (
              <li key={snap.id} className="flex items-center justify-between gap-3 px-4 py-2.5 bg-white">
                <span className="text-xs text-slate-600">
                  <span className="font-bold text-[#0B2240]">
                    {new Date(snap.createdAt).toLocaleString()}
                  </span>
                  <span className="ml-2 text-slate-400">{(snap.sizeBytes / 1024).toFixed(0)} KB</span>
                </span>
                <span className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (restoreSnapshot(snap.id)) {
                        onNotify(`Restored snapshot from ${new Date(snap.createdAt).toLocaleTimeString()}.`);
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-blue-50 text-[#1D63ED] px-3 py-1 text-[11px] font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> Restore
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteSnapshot(snap.id)}
                    aria-label="Delete snapshot"
                    className="inline-flex items-center justify-center rounded-full bg-rose-50 text-rose-600 p-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Passcode + lock */}
      <div className="rv-admin-card p-6 sm:p-7 space-y-5">
        <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
          <KeyRound className="w-5 h-5 text-[#1D63ED]" />
          Passcode & Lock
        </h2>
        <form onSubmit={handleChangePasscode} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="password"
            value={currentCode}
            onChange={(e) => setCurrentCode(e.target.value)}
            placeholder="Current passcode"
            aria-label="Current passcode"
            className="rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
          <input
            type="password"
            value={newCode}
            onChange={(e) => setNewCode(e.target.value)}
            placeholder="New passcode (6+ chars)"
            aria-label="New passcode"
            className="rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
          <button
            type="submit"
            className="rv-pill-btn bg-white border border-blue-200 text-[#0B2240] px-5 py-2.5 text-xs font-bold cursor-pointer"
          >
            Change passcode
          </button>
        </form>
        {passcodeMsg && (
          <p
            role="status"
            className={`text-xs font-semibold ${passcodeMsg.ok ? 'text-emerald-700' : 'text-rose-600'}`}
          >
            {passcodeMsg.text}
          </p>
        )}
        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={onLock}
            className="rv-pill-btn inline-flex items-center gap-2 bg-[#0B2240] text-white px-5 py-2.5 text-xs font-bold cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            <span>Lock admin now</span>
          </button>
          {confirmDiscard ? (
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-rose-600">
              Discard all browser edits and restore seed content?
              <button
                type="button"
                onClick={() => {
                  resetCmsToDefaults();
                  setConfirmDiscard(false);
                  onNotify('Local edits discarded — seed content restored.');
                }}
                className="rounded-full bg-rose-600 text-white px-3.5 py-1.5 font-bold cursor-pointer"
              >
                Yes, discard
              </button>
              <button
                type="button"
                onClick={() => setConfirmDiscard(false)}
                className="rounded-full bg-white border border-blue-200 text-[#0B2240] px-3.5 py-1.5 font-bold cursor-pointer"
              >
                Cancel
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDiscard(true)}
              className="rv-pill-btn inline-flex items-center gap-2 bg-white border border-rose-200 text-rose-600 px-5 py-2.5 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Discard local edits…</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};