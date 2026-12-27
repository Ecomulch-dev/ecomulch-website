"use client";

/**
 * Labelled photos that open full size. Uses the browser's own <dialog>, so
 * focus stays inside it, Escape closes it and focus returns to the photo.
 */
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Image from "@/components/smart-image";
import { parseImageValue } from "@/lib/image-value";

export type GalleryPhoto = { label: string; image: string; imageAlt: string };

const ROUND_BUTTON =
  "grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-float transition-colors hover:bg-wash-mint focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-400";

export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const items = photos.filter((p) => parseImageValue(p.image).src);
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<number | null>(null);
  if (!items.length) return null;

  const show = (i: number) => {
    setAt(i);
    dialog.current?.showModal();
  };
  const move = (d: number) => setAt((i) => (i === null ? i : (i + d + items.length) % items.length));
  const current = at === null ? null : items[at];

  return (
    <div>
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
        {items.map((p, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => show(i)}
              aria-label={`Enlarge photo: ${p.label ? `${p.label}. ` : ""}${p.imageAlt}`}
              className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl shadow-lift focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-400 lg:rounded-2xl"
            >
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(max-width: 1023px) 50vw, 28vw" /* ds-allow-hardcode: srcset hint */
                priority={i < 2}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              {p.label && (
                <span className="absolute bottom-2 left-2 rounded-full border-2 border-white bg-brand-600 px-3.5 py-1 text-[0.88rem] font-800 leading-none text-white sm:bottom-3 sm:left-3 sm:px-4 sm:py-1.5 sm:text-[1rem]">
                  {p.label}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center justify-center gap-2.5 text-[1rem] font-800 text-brand-700 lg:text-[1.08rem]">
        <ZoomIn aria-hidden="true" className="h-6 w-6 shrink-0" strokeWidth={2} />
        <span className="lg:hidden">Tap any photo to enlarge.</span>
        <span className="hidden lg:inline">Click any photo to enlarge.</span>
      </p>

      <dialog
        ref={dialog}
        aria-label="Photo"
        onClose={() => setAt(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        className="m-auto w-[min(94vw,70rem)] max-w-none bg-transparent p-0 backdrop:bg-pine-deep/85"
      >
        {current && (
          <figure>
            <div className="relative h-[min(70svh,52rem)] w-full overflow-hidden rounded-2xl bg-pine-deep">
              <Image src={parseImageValue(current.image).src} alt={current.imageAlt} fill sizes="94vw" className="object-contain" />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={ROUND_BUTTON}>
                <ChevronLeft className="h-6 w-6" strokeWidth={2.4} />
              </button>
              <figcaption aria-live="polite" className="flex-1 text-center text-[1.05rem] font-800 text-white">
                {current.label}{" "}
                <span className="font-600 text-white/80">
                  ({(at ?? 0) + 1} of {items.length})
                </span>
              </figcaption>
              <button type="button" onClick={() => move(1)} aria-label="Next photo" className={ROUND_BUTTON}>
                <ChevronRight className="h-6 w-6" strokeWidth={2.4} />
              </button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className={ROUND_BUTTON}>
                <X className="h-6 w-6" strokeWidth={2.4} />
              </button>
            </div>
          </figure>
        )}
      </dialog>
    </div>
  );
}
