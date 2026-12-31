import React, { useState, useEffect } from 'react';
import { Trash2, Check, X } from 'lucide-react';

interface TwoStepDeleteButtonProps {
  onConfirmDelete: () => void;
  itemLabel?: string;
  compact?: boolean;
  className?: string;
}

export const TwoStepDeleteButton: React.FC<TwoStepDeleteButtonProps> = ({
  onConfirmDelete,
  itemLabel = 'item',
  compact = false,
  className = '',
}) => {
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!confirming) return;
    const timer = setTimeout(() => setConfirming(false), 6000);
    return () => clearTimeout(timer);
  }, [confirming]);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setConfirming(true);
        }}
        title={`Delete ${itemLabel}`}
        className={`inline-flex items-center gap-1.5 rounded-full border border-rose-200/80 bg-rose-50/70 text-rose-600 hover:bg-rose-100 hover:border-rose-300 transition-all cursor-pointer ${
          compact ? 'px-2.5 py-1.5 text-xs font-medium' : 'px-3.5 py-2 text-xs font-semibold'
        } ${className}`}
      >
        <Trash2 className="w-3.5 h-3.5" />
        {!compact && <span>Delete</span>}
      </button>
    );
  }

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-300 px-2.5 py-1 shadow-sm animate-fadeIn ${className}`}
    >
      <span className="text-[11px] font-semibold text-rose-700 pl-1 whitespace-nowrap">
        Confirm delete?
      </span>
      <button
        type="button"
        onClick={() => {
          setConfirming(false);
          onConfirmDelete();
        }}
        className="inline-flex items-center gap-1 rounded-full bg-rose-600 hover:bg-rose-700 text-white px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer"
      >
        <Check className="w-3 h-3" />
        Yes
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="inline-flex items-center gap-0.5 rounded-full bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 px-2 py-1 text-[11px] font-medium transition cursor-pointer"
      >
        <X className="w-3 h-3" />
        No
      </button>
    </div>
  );
};
