import React, { useState } from 'react';
import { GripVertical, ArrowUp, ArrowDown } from 'lucide-react';

interface SortableListProps<T extends { id: string }> {
  items: T[];
  onReorder: (newItems: T[]) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
  emptyMessage?: string;
  className?: string;
}

export function SortableList<T extends { id: string }>({
  items,
  onReorder,
  renderItem,
  emptyMessage = 'No items in this list yet.',
  className = 'space-y-3',
}: SortableListProps<T>) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const moveItem = (from: number, to: number) => {
    if (to < 0 || to >= items.length || from === to) return;
    const updated = [...items];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    onReorder(updated);
  };

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-blue-200 bg-blue-50/40 p-8 text-center text-sm text-slate-500">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={className}>
      {items.map((item, idx) => {
        const isDragging = draggedIndex === idx;
        const isOver = overIndex === idx && draggedIndex !== idx;

        return (
          <div
            key={item.id}
            draggable
            onDragStart={(e) => {
              setDraggedIndex(idx);
              e.dataTransfer.effectAllowed = 'move';
              e.dataTransfer.setData('text/plain', String(idx));
            }}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
              if (overIndex !== idx) setOverIndex(idx);
            }}
            onDragLeave={() => {
              if (overIndex === idx) setOverIndex(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              const fromIdx =
                draggedIndex !== null ? draggedIndex : Number(e.dataTransfer.getData('text/plain'));
              if (!Number.isNaN(fromIdx)) {
                moveItem(fromIdx, idx);
              }
              setDraggedIndex(null);
              setOverIndex(null);
            }}
            onDragEnd={() => {
              setDraggedIndex(null);
              setOverIndex(null);
            }}
            className={`group relative flex items-stretch gap-3 rounded-[26px] border bg-white p-3.5 sm:p-4 transition-all duration-200 ${
              isDragging
                ? 'opacity-55 scale-[0.99] border-blue-400 shadow-xl'
                : isOver
                ? 'border-[#1D63ED] ring-2 ring-blue-200 bg-blue-50/40'
                : 'border-blue-100/90 hover:border-blue-200 hover:shadow-[0_14px_34px_-14px_rgba(29,99,237,0.14)] shadow-[0_8px_24px_-14px_rgba(11,34,64,0.07)]'
            }`}
          >
            {/* Curvy Soft-Blue Drag Pill + Up/Down Controls */}
            <div className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-[#F4F8FF] border border-blue-100/80 px-1.5 py-1.5 select-none shrink-0">
              <span className="text-[9px] font-mono font-bold text-blue-400 leading-none">
                #{idx + 1}
              </span>
              <div
                title="Drag to reorder"
                className="cursor-grab active:cursor-grabbing p-0.5 rounded-lg text-slate-400 hover:text-[#1D63ED] transition"
              >
                <GripVertical className="w-4 h-4" />
              </div>
              <div className="flex flex-col gap-0.5">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveItem(idx, idx - 1)}
                  title="Move up"
                  className="p-0.5 rounded-md text-slate-400 hover:text-[#1D63ED] hover:bg-white disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
                >
                  <ArrowUp className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  disabled={idx === items.length - 1}
                  onClick={() => moveItem(idx, idx + 1)}
                  title="Move down"
                  className="p-0.5 rounded-md text-slate-400 hover:text-[#1D63ED] hover:bg-white disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
                >
                  <ArrowDown className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="flex-1 min-w-0">{renderItem(item, idx)}</div>
          </div>
        );
      })}
    </div>
  );
}
