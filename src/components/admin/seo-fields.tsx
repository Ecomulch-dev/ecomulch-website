"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";

export type Seo = { title?: string; description?: string };

const inputCls =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

/** Rough limits before Google cuts the text off with "...". */
const TITLE_MAX = 60;
const DESC_MAX = 160;

function Count({ n, max }: { n: number; max: number }) {
  return (
    <span className={`text-xs tabular-nums ${n > max ? "font-700 text-rust-600" : "text-muted"}`}>
      {n} / {max}
    </span>
  );
}

/**
 * "Search listing" card: the page's title and description in Google results
 * and link previews. Blank boxes use the standard wording, shown greyed out.
 */
export function SeoFields({
  value,
  defaults,
  path,
  absolute = false,
  onChange,
}: {
  value: Seo;
  defaults: { title: string; description: string } | null;
  path: string;
  /** The homepage title is used as-is; others get " | EcoMulch" added. */
  absolute?: boolean;
  onChange: (next: Seo) => void;
}) {
  const [open, setOpen] = useState(false);
  const title = value.title ?? "";
  const description = value.description ?? "";
  const shownTitle = (title.trim() || defaults?.title || "") + (absolute ? "" : " | EcoMulch");
  const shownDesc = description.trim() || defaults?.description || "";

  return (
    <section className="mb-4 rounded-2xl border border-line bg-white shadow-card">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="press flex w-full items-center gap-3 rounded-2xl px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
      >
        <Search className="h-4 w-4 shrink-0 text-brand-600" />
        <span className="flex-1">
          <span className="block font-display text-base font-600 text-ink">Search listing</span>
          <span className="block text-xs text-muted">How this page appears on Google and when its link is shared.</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted transition-transform duration-300 ease-out-expo ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="space-y-4 border-t border-line px-5 pb-5 pt-4">
          <div className="rounded-xl border border-line bg-surface-tint p-4" aria-label="Preview">
            <p className="truncate text-xs text-muted">ecomulch.co.ke{path === "/" ? "" : path}</p>
            <p className="mt-0.5 line-clamp-1 text-[1.05rem] font-600 text-accent-slate">{shownTitle}</p>
            <p className="mt-0.5 line-clamp-2 text-sm leading-snug text-ink-light">{shownDesc}</p>
          </div>

          <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <label htmlFor="seo-title" className="text-sm font-600 text-ink">
                Title
              </label>
              <Count n={(title.trim() || defaults?.title || "").length} max={TITLE_MAX} />
            </div>
            <p className="-mt-1 mb-1.5 text-xs text-muted">
              {absolute ? "Used exactly as written." : "“ | EcoMulch” is added after it."} Leave blank for the standard title.
            </p>
            <input
              id="seo-title"
              type="text"
              value={title}
              placeholder={defaults?.title ?? ""}
              onChange={(e) => onChange({ ...value, title: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <label htmlFor="seo-description" className="text-sm font-600 text-ink">
                Description
              </label>
              <Count n={(description.trim() || defaults?.description || "").length} max={DESC_MAX} />
            </div>
            <p className="-mt-1 mb-1.5 text-xs text-muted">
              One or two sentences shown under the title. Leave blank for the standard description.
            </p>
            <textarea
              id="seo-description"
              rows={3}
              value={description}
              placeholder={defaults?.description ?? ""}
              onChange={(e) => onChange({ ...value, description: e.target.value })}
              className={`${inputCls} resize-y`}
            />
          </div>
        </div>
      )}
    </section>
  );
}
