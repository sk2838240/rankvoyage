import React, { useEffect, useRef, useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Pilcrow,
  Heading2,
  Heading3,
  Quote,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link2,
  Unlink,
  Undo2,
  Redo2,
  Eraser,
  Code2,
} from 'lucide-react';
import { sanitizeHtml } from '../../lib/sanitizeHtml';

/** Brand color swatches (target palette). */
const BRAND_COLORS = [
  { name: 'Voyage Blue', value: '#1D63ED' },
  { name: 'Sky Cyan', value: '#0EA5E9' },
  { name: 'Deep Navy', value: '#0B2240' },
  { name: 'Slate', value: '#476082' },
];

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  /** compact hides block formats, alignment, and color swatches */
  compact?: boolean;
  minHeightClass?: string;
}

type ToolButtonProps = {
  onMouseDown: (e: React.MouseEvent) => void;
  label: string;
  active?: boolean;
  children: React.ReactNode;
};

const ToolButton: React.FC<ToolButtonProps> = ({ onMouseDown, label, active, children }) => (
  <button
    type="button"
    title={label}
    aria-label={label}
    aria-pressed={active}
    onMouseDown={onMouseDown}
    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border text-xs transition-colors cursor-pointer ${
      active
        ? 'border-[#1D63ED] bg-[#1D63ED]/10 text-[#1D63ED]'
        : 'border-blue-100 bg-white text-slate-600 hover:bg-[#F5F9FF] hover:text-[#1D63ED]'
    }`}
  >
    {children}
  </button>
);

/**
 * contentEditable rich text editor with a formatting toolbar and an HTML
 * source mode. Output is sanitized before it is stored or rendered.
 */
export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  placeholder = 'Write…',
  compact = false,
  minHeightClass = 'min-h-40',
}) => {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const [sourceMode, setSourceMode] = useState(false);
  const [sourceText, setSourceText] = useState('');

  // Sync value into the surface only when the editor is not focused, so
  // external updates (imports, resets) land without breaking the caret.
  useEffect(() => {
    const el = surfaceRef.current;
    if (!el || sourceMode) return;
    if (document.activeElement === el) return;
    const clean = sanitizeHtml(value || '');
    if (el.innerHTML !== clean) {
      el.innerHTML = clean;
    }
  }, [value, sourceMode]);

  const exec = (command: string, cmdValue?: string) => {
    surfaceRef.current?.focus();
    document.execCommand(command, false, cmdValue);
    if (surfaceRef.current) {
      onChange(surfaceRef.current.innerHTML);
    }
  };

  const keepSelection = (e: React.MouseEvent) => {
    e.preventDefault(); // keep the caret/selection in the editable surface
  };

  const insertLink = () => {
    const current = window.getSelection()?.toString() || '';
    const url = window.prompt('Link URL (https://, mailto:, tel:, or /relative):', 'https://');
    if (!url) return;
    const trimmed = url.trim();
    const normalized = /^(https?:|mailto:|tel:|\/)/i.test(trimmed) ? trimmed : `https://${trimmed}`;
    if (current) {
      exec('createLink', normalized);
    } else {
      exec('insertHTML', `<a href="${sanitizeHtml(normalized)}">${sanitizeHtml(normalized)}</a>`);
    }
  };

  const toggleSourceMode = () => {
    if (!sourceMode) {
      setSourceText(sanitizeHtml(surfaceRef.current?.innerHTML || ''));
      setSourceMode(true);
    } else {
      const cleaned = sanitizeHtml(sourceText);
      setSourceMode(false);
      onChange(cleaned);
      if (surfaceRef.current) {
        surfaceRef.current.innerHTML = cleaned;
      }
    }
  };

  if (sourceMode) {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between rounded-t-xl border border-blue-100 bg-[#0B2240] px-3 py-1.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-300">
            <Code2 className="h-3.5 w-3.5" /> HTML source (sanitized on save)
          </span>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={toggleSourceMode}
            className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-white hover:bg-white/20 cursor-pointer"
          >
            Back to visual editor
          </button>
        </div>
        <textarea
          value={sourceText}
          onChange={(e) => setSourceText(e.target.value)}
          spellCheck={false}
          className="w-full rounded-b-xl border border-blue-100 bg-[#0B2240] p-3 font-mono text-xs leading-relaxed text-emerald-300 focus:outline-none"
          style={{ minHeight: '12rem' }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-1.5 rounded-t-xl border border-blue-100 bg-[#F5F9FF] px-2 py-1.5">
        <ToolButton onMouseDown={(e) => { keepSelection(e); exec('bold'); }} label="Bold">
          <Bold className="h-3.5 w-3.5" />
        </ToolButton>
        <ToolButton onMouseDown={(e) => { keepSelection(e); exec('italic'); }} label="Italic">
          <Italic className="h-3.5 w-3.5" />
        </ToolButton>
        <ToolButton onMouseDown={(e) => { keepSelection(e); exec('underline'); }} label="Underline">
          <Underline className="h-3.5 w-3.5" />
        </ToolButton>
        <ToolButton onMouseDown={(e) => { keepSelection(e); exec('strikeThrough'); }} label="Strikethrough">
          <Strikethrough className="h-3.5 w-3.5" />
        </ToolButton>

        {!compact && (
          <>
            <span className="mx-1 h-5 w-px bg-blue-100" aria-hidden="true" />
            <ToolButton onMouseDown={(e) => { keepSelection(e); exec('formatBlock', '<p>'); }} label="Paragraph">
              <Pilcrow className="h-3.5 w-3.5" />
            </ToolButton>
            <ToolButton onMouseDown={(e) => { keepSelection(e); exec('formatBlock', '<h2>'); }} label="Heading 2">
              <Heading2 className="h-3.5 w-3.5" />
            </ToolButton>
            <ToolButton onMouseDown={(e) => { keepSelection(e); exec('formatBlock', '<h3>'); }} label="Heading 3">
              <Heading3 className="h-3.5 w-3.5" />
            </ToolButton>
            <ToolButton onMouseDown={(e) => { keepSelection(e); exec('formatBlock', '<blockquote>'); }} label="Blockquote">
              <Quote className="h-3.5 w-3.5" />
            </ToolButton>
          </>
        )}

        <span className="mx-1 h-5 w-px bg-blue-100" aria-hidden="true" />
        <ToolButton onMouseDown={(e) => { keepSelection(e); exec('insertUnorderedList'); }} label="Bullet list">
          <List className="h-3.5 w-3.5" />
        </ToolButton>
        <ToolButton onMouseDown={(e) => { keepSelection(e); exec('insertOrderedList'); }} label="Numbered list">
          <ListOrdered className="h-3.5 w-3.5" />
        </ToolButton>

        {!compact && (
          <>
            <span className="mx-1 h-5 w-px bg-blue-100" aria-hidden="true" />
            <ToolButton onMouseDown={(e) => { keepSelection(e); exec('justifyLeft'); }} label="Align left">
              <AlignLeft className="h-3.5 w-3.5" />
            </ToolButton>
            <ToolButton onMouseDown={(e) => { keepSelection(e); exec('justifyCenter'); }} label="Align center">
              <AlignCenter className="h-3.5 w-3.5" />
            </ToolButton>
            <ToolButton onMouseDown={(e) => { keepSelection(e); exec('justifyRight'); }} label="Align right">
              <AlignRight className="h-3.5 w-3.5" />
            </ToolButton>
          </>
        )}

        <span className="mx-1 h-5 w-px bg-blue-100" aria-hidden="true" />
        <ToolButton onMouseDown={(e) => { keepSelection(e); insertLink(); }} label="Insert link">
          <Link2 className="h-3.5 w-3.5" />
        </ToolButton>
        <ToolButton onMouseDown={(e) => { keepSelection(e); exec('unlink'); }} label="Remove link">
          <Unlink className="h-3.5 w-3.5" />
        </ToolButton>

        {!compact && (
          <>
            <span className="mx-1 h-5 w-px bg-blue-100" aria-hidden="true" />
            {BRAND_COLORS.map((color) => (
              <button
                key={color.value}
                type="button"
                title={`Text color: ${color.name}`}
                aria-label={`Text color: ${color.name}`}
                onMouseDown={(e) => { keepSelection(e); exec('foreColor', color.value); }}
                className="h-5 w-5 rounded-full border border-white shadow-sm cursor-pointer"
                style={{ backgroundColor: color.value }}
              />
            ))}
          </>
        )}

        <span className="mx-1 h-5 w-px bg-blue-100" aria-hidden="true" />
        <ToolButton onMouseDown={(e) => { keepSelection(e); exec('undo'); }} label="Undo">
          <Undo2 className="h-3.5 w-3.5" />
        </ToolButton>
        <ToolButton onMouseDown={(e) => { keepSelection(e); exec('redo'); }} label="Redo">
          <Redo2 className="h-3.5 w-3.5" />
        </ToolButton>
        <ToolButton
          onMouseDown={(e) => { keepSelection(e); exec('removeFormat'); }}
          label="Clear formatting"
        >
          <Eraser className="h-3.5 w-3.5" />
        </ToolButton>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={toggleSourceMode}
          className="ml-auto inline-flex items-center gap-1 rounded-lg border border-blue-100 bg-white px-2 py-1 text-[10px] font-bold text-slate-500 hover:text-[#1D63ED] cursor-pointer"
        >
          <Code2 className="h-3 w-3" /> HTML
        </button>
      </div>

      <div
        ref={surfaceRef}
        contentEditable
        role="textbox"
        aria-multiline="true"
        aria-label={placeholder}
        data-placeholder={placeholder}
        suppressContentEditableWarning
        onInput={() => {
          if (surfaceRef.current) onChange(surfaceRef.current.innerHTML);
        }}
        onBlur={() => {
          // Sanitize stored output once editing settles.
          if (surfaceRef.current) {
            const cleaned = sanitizeHtml(surfaceRef.current.innerHTML);
            if (cleaned !== surfaceRef.current.innerHTML) {
              surfaceRef.current.innerHTML = cleaned;
            }
            onChange(cleaned);
          }
        }}
        className={`rich-editor-surface w-full rounded-b-xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-700 focus:ring-2 focus:ring-[#1D63ED]/25 ${minHeightClass}`}
      />
    </div>
  );
};