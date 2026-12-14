/**
 * Crop settings for a photo, stored with the photo itself.
 *
 * Every photo field holds a URL. Editors can add two settings in the admin,
 * kept after a "#" so the address of the file itself never changes:
 *
 *   /images/bed.jpg#focus=30,70            keep the point 30% across, 70% down in view
 *   /images/bed.jpg#fit=contain            show the whole photo, never crop it
 *   /images/bed.jpg#focus=30,70&fit=contain
 *
 * A URL without settings behaves exactly as before (cropped to fill its box,
 * centred).
 */

export type ImageFit = "cover" | "contain";

export type ImageSettings = {
  /** The file's address, without settings. */
  src: string;
  /** Focal point as percentages (0–100), or null for the centre. */
  focus: { x: number; y: number } | null;
  fit: ImageFit;
};

const clamp = (n: number) => Math.min(100, Math.max(0, Math.round(n)));

export function parseImageValue(value: string | undefined | null): ImageSettings {
  const raw = value ?? "";
  const hash = raw.indexOf("#");
  if (hash < 0) return { src: raw, focus: null, fit: "cover" };
  const src = raw.slice(0, hash);
  const params = new URLSearchParams(raw.slice(hash + 1));
  let focus: ImageSettings["focus"] = null;
  const f = params.get("focus");
  if (f) {
    const [x, y] = f.split(",").map(Number);
    if (Number.isFinite(x) && Number.isFinite(y)) focus = { x: clamp(x), y: clamp(y) };
  }
  const fit: ImageFit = params.get("fit") === "contain" ? "contain" : "cover";
  return { src, focus, fit };
}

export function formatImageValue({ src, focus, fit }: ImageSettings): string {
  const parts: string[] = [];
  if (focus) parts.push(`focus=${clamp(focus.x)},${clamp(focus.y)}`);
  if (fit === "contain") parts.push("fit=contain");
  return parts.length ? `${src}#${parts.join("&")}` : src;
}

/** CSS object-position for a focal point (centre when none is set). */
export function objectPosition(focus: ImageSettings["focus"]): string | undefined {
  return focus ? `${focus.x}% ${focus.y}%` : undefined;
}
