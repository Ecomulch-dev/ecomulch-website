import Image from "next/image";
import Link from "next/link";

/** The EcoMulch wordmark (logo artwork supplied by the client, December 2026). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center ${className}`}
      aria-label="EcoMulch home"
    >
      <Image
        src="/images/brand/ecomulch-logo.png"
        alt="EcoMulch, Sustainable Urban Greening"
        width={900}
        height={304}
        priority
        sizes="(max-width: 640px) 150px, 200px"
        className="h-[50px] w-auto transition-transform duration-300 group-hover:-rotate-1 sm:h-[58px] lg:h-[50px] xl:h-[60px] 2xl:h-[66px]"
      />
    </Link>
  );
}
