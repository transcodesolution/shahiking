
"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { recipeData } from "@/data/ui/recipes";

export default function Recipes() {
  const swiperRef = useRef(null);
  const iframeRefs = useRef([]);

  // YouTube Embed URL
  const getEmbedUrl = (url) => {
    if (!url) return "";

    const match = url.match(
      /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([^&?]+)/
    );

    return match
      ? `https://www.youtube.com/embed/${match[1]}?enablejsapi=1&mute=1&playsinline=1`
      : url;
  };

  // Play active video and pause inactive videos
  const controlVideos = (activeIdx) => {
    iframeRefs.current.forEach((iframe, index) => {
      if (!iframe) return;

      iframe.contentWindow?.postMessage(
        JSON.stringify({
          event: "command",
          func: index === activeIdx ? "playVideo" : "pauseVideo",
          args: [],
        }),
        "*"
      );
    });
  };

  return (
    <section className="overflow-hidden bg-secondary py-8 sm:py-10 md:py-16">
      <div className="page-container">

        {/* Heading */}
        <div className="text-center">
          <h2 className="display-heading font-semibold text-primary">
            Recipes Preview
          </h2>

          <p className="body-md mt-4 text-black">
            Healthy Recipes & Smart Snack Ideas
          </p>
        </div>

        {/* Recipe Slider */}
        <div className="py-8 sm:py-10 md:py-12">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={16}
            slidesPerView={1}
            loop={recipeData.length > 1}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              controlVideos(swiper.realIndex);
            }}
            breakpoints={{
              480: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 28,
              },
            }}
          >
            {recipeData.map((item, index) => (
              <SwiperSlide key={item.id} className="h-auto!">
                {/* Fixed Height Card */}
                <div className="m-2 flex h-157.5 flex-col overflow-hidden rounded-[40px] bg-secondary shadow-sm shadow-[#0000004D]">

                  {/* Video - Fixed 495px */}
                  <div className="relative z-10 h-123.75 w-full shrink-0 overflow-hidden rounded-t-[40px] border-2 border-secondary shadow-sm shadow-[#0000004D]">
                    <iframe
                      ref={(element) => {
                        iframeRefs.current[index] = element;
                      }}
                      src={getEmbedUrl(item.video)}
                      className="relative z-10 h-full w-full rounded-t-[38px]"
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      loading="lazy"
                      title={item.title}
                    />
                  </div>

                  {/* Content - Equal Height */}
                  <div className="h-33.75 shrink-0 overflow-hidden rounded-b-[40px] border-2 border-secondary p-4 inset-shadow-sm inset-shadow-[#BABABA40] sm:p-5 lg:p-6">

                    <h3 className="body-md line-clamp-2 font-medium text-black">
                      {item.title}
                    </h3>

                    <p className="body-sm mt-2 line-clamp-3 text-black">
                      {item.details}
                    </p>

                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Arrows */}
          <div className="mt-6 flex justify-end gap-4 sm:mt-8">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous recipes"
              className="cursor-pointer rounded-full border-2 border-secondary bg-white p-3 shadow-sm shadow-[#0000004D] transition hover:shadow-md"
            >
              <IoIosArrowBack className="text-[18px] md:text-[24px]" />
            </button>

            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next recipes"
              className="cursor-pointer rounded-full border-2 border-secondary bg-white p-3 shadow-sm shadow-[#0000004D] transition hover:shadow-md"
            >
              <IoIosArrowForward className="text-[18px] md:text-[24px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
