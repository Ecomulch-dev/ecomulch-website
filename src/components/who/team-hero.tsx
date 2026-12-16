import { getImageProps } from "next/image";
import { objectPosition, parseImageValue } from "@/lib/image-value";

/**
 * Who We Are banner: a team photo with the headline over a dark-green fade.
 *
 * Phones get their own (taller) photo when one is set; the browser downloads
 * only the photo for its screen size. Focus points chosen in the admin are
 * kept for each photo.
 */
export function TeamHero({
  image,
  imageAlt,
  mobileImage,
  heading,
}: {
  image: string;
  imageAlt: string;
  mobileImage?: string;
  heading: string;
}) {
  const desktop = parseImageValue(image);
  const mobile = mobileImage ? parseImageValue(mobileImage) : null;
  const common = { alt: imageAlt, fill: true, priority: true, quality: 85, sizes: "100vw" } as const;
  const { props: desktopProps } = getImageProps({ ...common, src: desktop.src });
  const mobileProps = mobile ? getImageProps({ ...common, src: mobile.src }).props : null;

  const position = {
    "--pos-d": objectPosition(desktop.focus) ?? "50% 0%",
    "--pos-m": objectPosition(mobile?.focus ?? desktop.focus) ?? "50% 0%",
  } as React.CSSProperties;

  return (
    <section className="relative isolate overflow-hidden bg-pine-deep" style={position}>
      <picture>
        {mobileProps && (
          <source media="(max-width: 767px)" srcSet={mobileProps.srcSet} sizes={mobileProps.sizes} />
        )}
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img
          {...desktopProps}
          className="-z-10 object-cover [object-position:var(--pos-m)] max-md:!h-[82%] md:[object-position:var(--pos-d)]"
        />
      </picture>
      {/* Phones: the photo fills the top and fades into solid green behind the headline. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-pine-deep from-[18%] via-pine-deep/45 via-[34%] to-transparent to-[58%] md:from-pine-deep/95 md:from-0% md:via-pine-deep/40 md:via-30% md:to-55%" />
      <div className="container-page flex h-[clamp(26rem,120vw,38rem)] flex-col items-center justify-end pb-7 text-center md:h-[clamp(25rem,28.5vw,35rem)] md:pb-[clamp(2rem,2.2vw,3rem)]">
        <h1 className="text-shadow-hero max-w-[52rem] text-[1.75rem] lg:max-w-[64rem] font-800 leading-[1.18] tracking-[-0.015em] !text-white sm:text-[2.3rem] lg:text-[clamp(2.6rem,3.15vw,3.5rem)]">
          {heading}
        </h1>
      </div>
    </section>
  );
}
