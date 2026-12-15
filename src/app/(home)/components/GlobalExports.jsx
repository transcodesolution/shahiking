import Image from "next/image";
import Link from "next/link";

export default function GlobalExports() {
  return (
    <section className="bg-white py-10 sm:py-14 lg:py-16 xl:py-20">
      <div className="page-container">
        <div className="relative overflow-hidden rounded-2xl bg-[#F6EDE4] sm:rounded-3xl md:flex md:min-h-85 md:items-center lg:aspect-1720/580 lg:min-h-0">
          {/* Tablet & Desktop Background Artwork */}
          <Image
            src="/Image/homepage/india-to-world-banner.webp"
            alt="Indian spices, roasted makhana sacks, and export packaging boxes"
            fill
            sizes="(max-width: 767px) 0px, (max-width: 1279px) 92vw, 1720px"
            className="hidden object-cover object-right md:block"
          />

          {/* Subtle Left Scrim for Medium Viewports */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-3/4 bg-linear-to-r from-[#F6EDE4] via-[#F6EDE4]/85 via-55% to-transparent md:block lg:hidden"
          />

          {/* Text Content */}
          <div className="relative z-10 w-full px-5 pt-7 pb-4 sm:px-8 sm:pt-9 sm:pb-6 md:px-10 md:py-10 lg:px-[clamp(36px,5.2vw,100px)] lg:py-8">
            <h2 className="text-[28px] font-bold leading-[1.08] tracking-[-0.02em] text-[#1D1B18] sm:text-[34px] md:text-[36px] lg:text-[clamp(32px,3.2vw,60px)]">
              <span className="block sm:whitespace-nowrap">
                From India Ingredients
              </span>
              <span className="block text-primary sm:whitespace-nowrap">
                to the world Markets.
              </span>
            </h2>

            <p className="mt-3.5 max-w-120 text-sm leading-[1.58] text-[#4A433B] sm:mt-4 sm:text-base lg:mt-[clamp(12px,1.2vw,24px)] lg:max-w-[clamp(330px,30vw,580px)] lg:text-[clamp(13px,1.05vw,20px)]">
              Partner with Shahiking for consistent bulk supply, export-ready
              packaging, and private-label makhana and spice solutions for
              international retail and wholesale markets.
            </p>

            <div className="mt-6 sm:mt-7 lg:mt-[clamp(18px,1.8vw,34px)]">
              <Link
                href="/export"
                className="inline-flex items-center justify-center rounded-[20px] bg-primary px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#654D0E] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:px-10 sm:py-3 sm:text-base lg:px-[clamp(28px,2.8vw,54px)] lg:py-[clamp(10px,0.85vw,16px)] lg:text-[clamp(13px,1vw,18px)]"
              >
                Global Exports
              </Link>
            </div>
          </div>

          {/* Mobile Artwork */}
          <div className="relative h-52 w-full sm:h-64 md:hidden">
            <Image
              src="/Image/homepage/india-to-world-banner.webp"
              alt="Indian spices, roasted makhana sacks, and export packaging boxes"
              fill
              sizes="(max-width: 767px) 95vw, 0px"
              className="object-cover object-[76%_bottom]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-linear-to-b from-[#F6EDE4] to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
