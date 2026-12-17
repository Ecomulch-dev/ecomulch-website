"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { resolveIcon } from "@/lib/content/icon-registry";
import type { IconComponent } from "@/components/icons";

export type PrincipleItem = {
  label: string;
  subtitle: string;
  icon: string;
  title: string;
  body: string;
};

/**
 * 12 principle tiles with one detail panel.
 * Desktop (4 across): the panel sits under the whole grid.
 * Phones (2 across): the panel opens directly under the row of the tile
 * that was tapped, so the answer appears where the reader is looking.
 */
export function PrinciplesExplorer({ items }: { items: PrincipleItem[] }) {
  const principles = items.map((p, i) => ({
    ...p,
    n: String(i + 1).padStart(2, "0"),
    icon: resolveIcon(p.icon) as unknown as IconComponent,
  }));
  const [active, setActive] = useState(0);
  if (principles.length === 0) return null;
  const last = principles.length - 1;
  const index = Math.min(active, last);
  const current = principles[index];
  const ActiveIcon = current.icon;

  const go = (dir: -1 | 1) => setActive((i) => Math.min(last, Math.max(0, i + dir)));

  // Tiles take even order values; the panel slots in after the active tile's row of two.
  const phoneOrder = (Math.floor(index / 2) * 2 + 1) * 2 + 1;

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4 md:gap-3.5">
      {principles.map((p, i) => {
        const selected = i === index;
        const Icon = p.icon;
        return (
          <button
            key={p.n}
            type="button"
            aria-pressed={selected}
            aria-controls="principle-panel"
            onClick={() => setActive(i)}
            style={{ order: i * 2 }}
            className={`group relative flex min-h-[8.6rem] flex-col items-center rounded-xl border px-2.5 pb-4 pt-3 text-center transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 md:min-h-[9.9rem] md:px-3 ${
              selected
                ? "border-brand-500 bg-brand-50"
                : "border-line bg-white hover:border-brand-300 hover:bg-brand-50/60"
            }`}
          >
            <span className="absolute left-3 top-2.5 text-[1rem] font-800 text-brand-600 md:left-4 md:top-3.5 md:text-[1.1rem]">
              {p.n}
            </span>
            <Icon
              className="mt-0.5 h-11 w-11 text-brand-600 transition-transform duration-300 group-hover:-translate-y-0.5 md:h-[3.4rem] md:w-[3.4rem]"
              strokeWidth={1.8}
            />
            <span className="mt-2 text-[0.98rem] font-800 leading-tight text-ink md:text-[1.06rem]">{p.label}</span>
            <span className="mt-1.5 max-w-[9.6rem] text-[0.8rem] leading-[1.3] text-ink-light md:text-[0.84rem]">
              {p.subtitle}
            </span>
          </button>
        );
      })}

      {/* Detail panel */}
      <div
        id="principle-panel"
        role="region"
        aria-live="polite"
        aria-label={`Principle ${current.n} of ${principles.length}`}
        style={{ "--o-m": phoneOrder, "--o-d": 1000 } as React.CSSProperties}
        className="col-span-full rounded-2xl bg-brand-100/60 px-4 py-4 [order:var(--o-m)] sm:px-6 md:mt-1 md:px-8 md:py-5 md:[order:var(--o-d)]"
      >
        <div className="flex gap-0 md:items-stretch">
          <div className="hidden shrink-0 items-center justify-center md:flex md:w-[10rem] md:border-r md:border-brand-200 md:pr-6">
            <span className="grid h-[6.75rem] w-[6.75rem] place-items-center rounded-full border border-brand-200 bg-white">
              <ActiveIcon
                key={current.n}
                className="h-[4.4rem] w-[4.4rem] animate-fade-up text-brand-600"
                strokeWidth={1.7}
              />
            </span>
          </div>

          <div className="min-w-0 flex-1 md:pl-6">
            <div key={current.n} className="animate-fade-up">
              <h3 className="text-[1.12rem] font-800 leading-snug text-ink md:text-[1.35rem]">
                <span className="mr-1">{current.n}.</span> {current.title}
              </h3>
              <p className="mt-2 max-w-[44rem] text-[0.94rem] leading-[1.42] text-ink-light md:text-[1rem]">
                {current.body}
              </p>
            </div>

            <div className="mt-3 grid grid-cols-3 items-center border-t border-brand-200 pt-3">
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={index === 0}
                className="inline-flex items-center gap-2.5 justify-self-start text-[0.95rem] text-ink-light transition-colors hover:text-brand-600 disabled:cursor-default disabled:opacity-50 disabled:hover:text-ink-light"
              >
                <ArrowLeft className="h-5 w-5 text-brand-600" strokeWidth={2} />
                Previous
              </button>
              <span className="justify-self-center text-[0.95rem] tabular-nums text-ink">
                {current.n} of {principles.length}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={index === last}
                className="inline-flex items-center gap-2.5 justify-self-end text-[0.95rem] font-700 text-brand-600 transition-colors hover:text-brand-700 disabled:cursor-default disabled:font-400 disabled:text-ink-light/50"
              >
                Next
                <ArrowRight className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
