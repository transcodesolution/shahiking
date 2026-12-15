
"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const bannerSlides = [
  {
    id: 1,
    image: "/Image/homepage/home-hero.webp",
    alt: "Tasty Foxnuts snacks reimagined - Shahiking Chaat Masala Makhana",
  },
  {
    id: 2,
    image: "/Image/homepage/home-hero.webp",
    alt: "Light, crunchy and flavorful snacking for every moment - Shahiking Makhana",
  },
  {
    id: 3,
    image: "/Image/homepage/home-hero.webp",
    alt: "Shahiking roasted in olive oil Makhana snack pack",
  },
];

export default function Hero() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full overflow-hidden bg-white pt-14 sm:pt-15 lg:pt-14 xl:pt-16 2xl:pt-17">
      <h1 className="sr-only">Tasty Foxnuts snacks reimagined</h1>

      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        speed={900}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-full"
      >
        {bannerSlides.map((slide, index) => (
          <SwiperSlide key={slide.id} className="w-full">
            {/* Mobile Hero Layout (taller & readable on small screens) */}
            <div className="bg-linear-to-b from-[#FDF4EB] via-[#F9EBDC] to-[#F5E2CF] sm:hidden">
              <div className="px-5 pt-6 pb-2">
                <p className="text-[28px] font-bold leading-[1.08] tracking-tight text-[#2B2622]">
                  Tasty <span className="text-primary">Foxnuts</span>{" "}
                  <span className="block">snacks reimagined</span>
                </p>
                <p className="mt-2 max-w-67.5 text-[13px] leading-relaxed text-[#4F4539]">
                  Light, crunchy and flavorful snacking for every moment.
                </p>
              </div>

              <div className="relative aspect-5/4 w-full overflow-hidden">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover object-right"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-linear-to-b from-[#F9EBDC] to-transparent"
                />
              </div>
            </div>

            {/* Tablet & Desktop Hero Banner */}
            <div className="relative hidden aspect-16/7 w-full overflow-hidden sm:block md:aspect-16/6">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Pagination Dots */}
      <div className="absolute bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 shadow-sm backdrop-blur-sm sm:bottom-4 sm:gap-2 sm:px-3 sm:py-1.5 md:bottom-5">
        {bannerSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeIndex === index ? "true" : undefined}
            onClick={() => swiperRef.current?.slideToLoop(index)}
            className={`h-2 cursor-pointer rounded-full transition-all duration-500 sm:h-2.5 ${
              activeIndex === index
                ? "w-6 bg-primary sm:w-8"
                : "w-2 bg-[#D9D9D9] hover:bg-primary/60 sm:w-2.5"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
