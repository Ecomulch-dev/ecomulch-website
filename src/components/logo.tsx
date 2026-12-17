import Image from "next/image";
import Link from "next/link";

/** The EcoMulch wordmark (logo artwork supplied by the client, December 2026). */
export function Logo({ className = "", src = "" }: { className?: string; src?: string }) {
  const size = "h-[3.125rem] w-auto transition-transform duration-300 group-hover:-rotate-1 sm:h-[3.625rem] lg:h-[3.125rem] xl:h-[3.75rem] 2xl:h-[4.125rem]";
  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center ${className}`}
      aria-label="EcoMulch home"
    >
      {src ? (
        // A logo uploaded in the admin: any shape, so keep its own proportions.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="EcoMulch, Sustainable Urban Greening" className={size} />
      ) : (
        <Image
          src="/images/brand/ecomulch-logo.png"
          alt="EcoMulch, Sustainable Urban Greening"
          width={900}
          height={304}
          priority
          sizes="(max-width: 640px) 150px, 200px" /* ds-allow-hardcode */
          className={size}
        />
      )}
    </Link>
  );
}
