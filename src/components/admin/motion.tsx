"use client";

import { useEffect, useState } from "react";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** easeOutExpo, matching the site's --ease-out-expo curve. */
const ease = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** A number that counts up from 0 when it first appears. */
export function CountUp({ value, duration = 1100, delay = 0 }: { value: number; duration?: number; delay?: number }) {
  // Starts at 0 so the number never flashes its final value first.
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (reduced() || value === 0) return setShown(value);
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now + delay;
      const t = Math.max(0, (now - start) / duration);
      setShown(Math.round(ease(t) * value));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, delay]);

  return <span className="tabular-nums">{shown}</span>;
}

/** A bar that fills to `percent` after it mounts. */
export function FillBar({
  percent,
  tone = "brand",
  delay = 200,
  label,
}: {
  percent: number;
  tone?: "brand" | "amber";
  delay?: number;
  label: string;
}) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (reduced()) return setWidth(percent);
    const t = setTimeout(() => setWidth(percent), delay);
    return () => clearTimeout(t);
  }, [percent, delay]);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
      className="h-2 w-full overflow-hidden rounded-full bg-surface-tint"
    >
      <div
        className={`h-full rounded-full transition-[width] duration-fill ease-out-expo ${
          tone === "amber" ? "bg-accent-amber" : "bg-gradient-to-r from-brand-500 to-brand-600"
        }`}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

/** A ring that fills around to `percent` (used for launch readiness). */
export function FillRing({ percent, size = 56 }: { percent: number; size?: number }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (reduced()) return setP(percent);
    const t = setTimeout(() => setP(percent), 250);
    return () => clearTimeout(t);
  }, [percent]);
  const r = 22;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 52 52" width={size} height={size} aria-hidden="true" className="-rotate-90">
      <circle cx="26" cy="26" r={r} fill="none" strokeWidth="5" className="stroke-surface-tint" />
      <circle
        cx="26"
        cy="26"
        r={r}
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - p / 100)}
        className="stroke-brand-600 transition-[stroke-dashoffset] duration-fill-slow ease-out-expo"
      />
    </svg>
  );
}
