/**
 * Drop-in replacement for next/image that applies the crop settings editors
 * choose in the admin (see src/lib/image-value.ts):
 *
 *  - focal point → the chosen spot stays in view when the box crops the photo;
 *  - "show whole photo" → the photo is fitted inside its box, never cropped,
 *    over a soft blurred copy of itself so the box doesn't look empty.
 *
 * Photos without settings render exactly as plain next/image did.
 */
import NextImage, { type ImageProps } from "next/image";
import { objectPosition, parseImageValue } from "@/lib/image-value";

export default function SmartImage(props: ImageProps) {
  if (typeof props.src !== "string" || !props.src.includes("#")) {
    return <NextImage {...props} />;
  }

  const { src, focus, fit } = parseImageValue(props.src);
  const style = { ...props.style, objectPosition: objectPosition(focus) ?? props.style?.objectPosition };

  if (fit !== "contain") {
    return <NextImage {...props} src={src} style={style} />;
  }

  const className = `${(props.className ?? "").replace(/\bobject-cover\b/g, "")} object-contain`.trim();
  const main = <NextImage {...props} src={src} style={style} className={className} />;
  if (!props.fill) return main;

  return (
    <>
      {/* Blurred fill behind a photo shown whole, so its box never looks empty. */}
      <NextImage
        src={src}
        alt=""
        aria-hidden
        fill
        sizes="96px" /* ds-allow-hardcode: srcset hint, fetch a tiny copy for the blur */
        quality={40}
        className="scale-110 object-cover opacity-70 blur-xl"
      />
      {main}
    </>
  );
}
