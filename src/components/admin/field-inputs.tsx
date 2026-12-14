"use client";

import { useRef, useState } from "react";
import { ChevronDown, ChevronUp, Plus, Trash2, Upload, Loader2 } from "lucide-react";
import { ICON_OPTIONS, resolveIcon } from "@/lib/content/icon-registry";
import type { FieldDef } from "@/lib/content/types";
import { formatImageValue, objectPosition, parseImageValue, type ImageSettings } from "@/lib/image-value";

/* ------------------------------------------------------------------ */
/* Shared primitives                                                  */
/* ------------------------------------------------------------------ */

const inputCls =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

function Label({ def }: { def: FieldDef }) {
  return (
    <div className="mb-1.5">
      <label className="block text-sm font-600 text-ink">{def.label}</label>
      {def.help && <p className="text-xs text-slate-400">{def.help}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Image field — upload or paste a path                               */
/* ------------------------------------------------------------------ */

/** Longest side, in pixels, that uploads are resized to. */
const MAX_EDGE = 2400;

/**
 * Shrink a photo in the browser before uploading: phone photos are often
 * 3–8 MB, which makes pages slow and goes over the hosting upload limit
 * (4.5 MB). Resizes to MAX_EDGE and re-encodes (JPEG, or WebP when the image
 * has transparency). Falls back to the original file if anything fails or
 * the result isn't smaller. GIFs are left alone (they may be animated).
 */
async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type)) return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const w = Math.round(bitmap.width * scale);
    const h = Math.round(bitmap.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, w, h);
    bitmap.close();
    const keepAlpha = file.type === "image/png" || file.type === "image/webp";
    const type = keepAlpha ? "image/webp" : "image/jpeg";
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.85));
    if (!blob || blob.size >= file.size) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + (keepAlpha ? ".webp" : ".jpg");
    return new File([blob], name, { type });
  } catch {
    return file;
  }
}

function ImageField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", await shrinkImage(file));
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) onChange(data.url); // a new photo starts centred and cropped
      else setErr(data.error || "Upload failed");
    } catch {
      setErr("Upload failed");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const img = parseImageValue(value);
  const set = (next: Partial<ImageSettings>) => onChange(formatImageValue({ ...img, ...next }));

  /** Click on the full photo sets the point that must stay in view. */
  function pickFocus(e: React.MouseEvent<HTMLImageElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    set({ focus: { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 } });
  }

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-3">
        <div className="flex-1">
          <input
            type="text"
            value={img.src}
            onChange={(e) => onChange(formatImageValue({ ...img, src: e.target.value }))}
            placeholder="/images/example.jpg"
            className={inputCls}
          />
          {err && <p className="mt-1 text-xs text-rust-600">{err}</p>}
        </div>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-brand-600/40 px-3 py-2.5 text-xs font-600 text-brand-700 transition-colors hover:bg-brand-50 disabled:opacity-60"
        >
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
          Upload new photo
        </button>
        <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="hidden" />
      </div>

      {img.src ? (
        <div className="mt-3 rounded-xl border border-line bg-surface p-3">
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <p className="text-xs font-600 text-ink">Click the part of the photo that must always stay in view</p>
              <div className="relative mt-2 inline-block max-w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt=""
                  onClick={pickFocus}
                  className="block max-h-64 max-w-full cursor-crosshair rounded-lg"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-brand-600 shadow-[0_0_0_1px_rgba(0,0,0,0.4)]"
                  style={{ left: `${img.focus?.x ?? 50}%`, top: `${img.focus?.y ?? 50}%` }}
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                <label className="inline-flex cursor-pointer items-center gap-2 font-600 text-ink">
                  <input
                    type="checkbox"
                    checked={img.fit === "contain"}
                    onChange={(e) => set({ fit: e.target.checked ? "contain" : "cover" })}
                    className="h-4 w-4 accent-brand-600"
                  />
                  Show whole photo (never crop it)
                </label>
                {img.focus && (
                  <button type="button" onClick={() => set({ focus: null })} className="font-600 text-brand-700 hover:underline">
                    Reset to centre
                  </button>
                )}
              </div>
            </div>
            <div>
              <p className="text-xs font-600 text-ink">How it will look in different box shapes</p>
              <p className="text-[11px] text-slate-500">
                The same photo is shown in wide boxes on laptops and taller boxes on phones.
              </p>
              <div className="mt-2 flex items-end gap-2">
                {[
                  { label: "Wide", cls: "aspect-video w-[45%]" },
                  { label: "Square", cls: "aspect-square w-[26%]" },
                  { label: "Tall", cls: "aspect-[3/4] w-[22%]" },
                ].map((b) => (
                  <figure key={b.label} className={b.cls}>
                    <div className="relative h-full w-full overflow-hidden rounded-md border border-line bg-white">
                      {img.fit === "contain" && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={img.src} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-md" />
                      )}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.src}
                        alt=""
                        className={`absolute inset-0 h-full w-full ${img.fit === "contain" ? "object-contain" : "object-cover"}`}
                        style={{ objectPosition: objectPosition(img.focus) }}
                      />
                    </div>
                    <figcaption className="mt-1 text-center text-[11px] text-slate-500">{b.label}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-2 text-xs text-slate-500">No photo yet. Upload one or paste its address above.</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Icon field — dropdown with a live preview                          */
/* ------------------------------------------------------------------ */

function IconField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const Icon = resolveIcon(value);
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
        <Icon className="h-5 w-5" strokeWidth={1.9} />
      </span>
      <select
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className={inputCls}
      >
        {ICON_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* List field — repeatable group of sub-fields                        */
/* ------------------------------------------------------------------ */

function ListField({
  def,
  value,
  onChange,
}: {
  def: FieldDef;
  value: Record<string, unknown>[];
  onChange: (v: Record<string, unknown>[]) => void;
}) {
  const items = Array.isArray(value) ? value : [];
  const itemFields = def.itemFields ?? [];

  function updateItem(idx: number, key: string, v: unknown) {
    const next = items.map((it, i) => (i === idx ? { ...it, [key]: v } : it));
    onChange(next);
  }
  function move(idx: number, dir: -1 | 1) {
    const to = idx + dir;
    if (to < 0 || to >= items.length) return;
    const next = [...items];
    [next[idx], next[to]] = [next[to], next[idx]];
    onChange(next);
  }
  function remove(idx: number) {
    onChange(items.filter((_, i) => i !== idx));
  }
  function add() {
    const blank: Record<string, unknown> = {};
    for (const f of itemFields) blank[f.key] = f.type === "list" ? [] : "";
    onChange([...items, blank]);
  }

  const atMax = def.maxItems != null && items.length >= def.maxItems;

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="rounded-xl border border-line bg-surface-tint p-3.5"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-700 uppercase tracking-wider text-slate-400">
              {def.itemLabel || "Item"} {idx + 1}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => move(idx, -1)}
                disabled={idx === 0}
                className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-ink disabled:opacity-30"
                aria-label="Move up"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => move(idx, 1)}
                disabled={idx === items.length - 1}
                className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-ink disabled:opacity-30"
                aria-label="Move down"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => remove(idx)}
                className="rounded-md p-1 text-rust-500 hover:bg-rust-50"
                aria-label="Remove"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="space-y-3">
            {itemFields.map((f) => (
              <FieldInput
                key={f.key}
                def={f}
                value={item[f.key]}
                onChange={(v) => updateItem(idx, f.key, v)}
              />
            ))}
          </div>
        </div>
      ))}
      {!atMax && (
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-2 rounded-lg border border-dashed border-brand-300 px-3 py-2 text-sm font-600 text-brand-700 transition-colors hover:bg-brand-50"
        >
          <Plus className="h-4 w-4" />
          Add {def.itemLabel || "item"}
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dispatcher                                                         */
/* ------------------------------------------------------------------ */

export function FieldInput({
  def,
  value,
  onChange,
}: {
  def: FieldDef;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  if (def.type === "list") {
    return (
      <div>
        <Label def={def} />
        <ListField
          def={def}
          value={value as Record<string, unknown>[]}
          onChange={onChange}
        />
      </div>
    );
  }

  const str = typeof value === "string" ? value : "";

  return (
    <div>
      <Label def={def} />
      {def.type === "textarea" ? (
        <textarea
          value={str}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className={`${inputCls} resize-y`}
        />
      ) : def.type === "image" ? (
        <ImageField value={str} onChange={onChange} />
      ) : def.type === "icon" ? (
        <IconField value={str} onChange={onChange} />
      ) : def.type === "select" ? (
        <select
          value={str}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        >
          {(def.options ?? []).map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type="text"
          value={str}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        />
      )}
    </div>
  );
}
