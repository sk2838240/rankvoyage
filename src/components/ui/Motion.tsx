import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

/**
 * Animated number counter for stat strips. Counts up once when scrolled into
 * view; shows the final value immediately for reduced-motion users.
 * Supports numeric values with suffixes such as "7+", "120+", "48h", "96.4%".
 */
export const CountUp: React.FC<{
  value: string;
  duration?: number;
  className?: string;
}> = ({ value, duration = 1.4, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / (duration * 1000));
      setProgress(p);
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value, duration]);

  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  let display = value;
  if (match && !reduceMotion) {
    const target = parseFloat(match[1]);
    const suffix = match[2];
    if (progress >= 1) {
      display = value;
    } else if (!inView) {
      display = `0${suffix}`;
    } else {
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = target * eased;
      display =
        (Number.isInteger(target)
          ? Math.round(current).toString()
          : current.toFixed(1)) + suffix;
    }
  }

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};