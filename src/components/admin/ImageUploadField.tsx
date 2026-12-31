import React, { useRef, useState } from 'react';
import { ImagePlus, Loader2, Upload } from 'lucide-react';

const MAX_DATA_URL_CHARS = 3_500_000; // hard reject above ~3.5M chars
const WARN_BYTES = 800_000; // warn above ~800KB (5MB localStorage budget)
const MAX_DIMENSION = 1400; // canvas downscale cap

interface ImageUploadFieldProps {
  label: string;
  value: string; // path/URL or data: URL
  onChange: (v: string) => void;
  hint?: string;
}

/**
 * Browser-local image field: pick a file, downscale it on a canvas (max
 * 1400px), and store it as a data: URL in the CMS state. Site-wide images
 * should still live in /public/images for production builds.
 */
export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  value,
  onChange,
  hint,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [processing, setProcessing] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);

  const isDataUrl = value.startsWith('data:');

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    setProcessing(true);
    setWarning(null);

    const reader = new FileReader();
    reader.onerror = () => {
      setProcessing(false);
      setWarning('Could not read that file. Try a different image.');
    };
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => {
        setProcessing(false);
        setWarning('That file is not a readable image.');
      };
      img.onload = () => {
        try {
          const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('no canvas context');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          // Keep PNG for transparency; everything else becomes JPEG.
          const outType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          const dataUrl = canvas.toDataURL(outType, 0.82);

          if (dataUrl.length > MAX_DATA_URL_CHARS) {
            setProcessing(false);
            setWarning('Still very large after compression. Use a smaller image or a path under /public/images.');
            return;
          }
          const approxBytes = Math.round((dataUrl.length * 3) / 4);
          if (approxBytes > WARN_BYTES) {
            setWarning('Large image: browser storage is limited to ~5MB. Consider a path under /public/images for production.');
          }
          onChange(dataUrl);
        } catch {
          setWarning('Compression failed. Try a different image.');
        } finally {
          setProcessing(false);
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <span className="block text-xs font-bold text-[#0B2240]">{label}</span>
      <div className="flex items-start gap-3">
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-blue-100 bg-[#F5F9FF] flex items-center justify-center">
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="h-5 w-5 text-blue-300" />
          )}
        </div>
        <div className="flex-1 space-y-2">
          <input
            type="text"
            value={isDataUrl ? '' : value}
            placeholder={isDataUrl ? 'Uploaded image active (paste a path to replace)' : '/images/example.jpg or https://…'}
            onChange={(e) => onChange(e.target.value)}
            className="w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs text-[#0B2240] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
          <div className="flex items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              disabled={processing}
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1D63ED] px-3.5 py-1.5 text-[11px] font-bold text-white disabled:opacity-60 cursor-pointer"
            >
              {processing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              <span>{processing ? 'Processing…' : 'Upload image'}</span>
            </button>
            {isDataUrl && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="text-[11px] font-semibold text-rose-500 hover:underline cursor-pointer"
              >
                Remove upload
              </button>
            )}
          </div>
        </div>
      </div>
      {warning && <p className="text-[11px] font-semibold text-amber-600">{warning}</p>}
      {hint && <p className="text-[11px] text-slate-400">{hint}</p>}
    </div>
  );
};