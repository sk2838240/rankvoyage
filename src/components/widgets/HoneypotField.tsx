import React from 'react';

/**
 * Invisible honeypot input for public forms. Bots auto-fill it; humans never
 * see it. When its value is non-empty, submitViaFormSubmit silently drops the
 * submission instead of dispatching a lead email.
 */
export const HoneypotField: React.FC<{
  value: string;
  onChange: (v: string) => void;
}> = ({ value, onChange }) => (
  <div
    className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
    aria-hidden="true"
  >
    <label>
      Leave this field empty
      <input
        type="text"
        name="_honey"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        data-1p-ignore
      />
    </label>
  </div>
);