import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { useCMS } from '../../context/cmsContextObject';

interface DemoImageFrameProps {
  src: string;
  alt: string;
  specLabel?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export const DemoImageFrame: React.FC<DemoImageFrameProps> = ({
  src,
  alt,
  specLabel,
  aspectClass = 'aspect-[16/10]',
  className = '',
  imgClassName = '',
  priority = false,
}) => {
  const { showImageSpecs } = useCMS();

  return (
    <div
      className={`group relative overflow-hidden rounded-[28px] bg-gradient-to-br from-blue-50 via-white to-sky-50 border border-blue-100/80 shadow-[0_22px_50px_-16px_rgba(29,99,237,0.16)] ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
      />
      <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/50" />
      {specLabel && showImageSpecs && (
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex justify-start">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B2240]/75 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-sky-100 border border-white/15 shadow-sm">
            <ImageIcon className="w-3 h-3 text-sky-300 shrink-0" />
            <span className="truncate">Demo Spec: {specLabel}</span>
          </span>
        </div>
      )}
    </div>
  );
};
