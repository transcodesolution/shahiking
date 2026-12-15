"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import { IoPlay } from "react-icons/io5";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const promotionalPosts = [
  {
    id: 1,
    src: "/Promotional-Content/posts/happy-makhana-post.webp",
    alt: "Healthy Crunch Happy Munch - Shahiking Peri-Peri Makhana",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: 2,
    src: "/Promotional-Content/posts/shahiking-journey.webp",
    alt: "From Indian Farms to Global Markets - Shahiking Makhana",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: 3,
    src: "/Promotional-Content/posts/new-season-snack-post.webp",
    alt: "New Season New Snack Obsession - Shahiking Makhana Flavors",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: 4,
    src: "/Promotional-Content/posts/ganesh-chaturthi-post.webp",
    alt: "Happy Ganesh Chaturthi - Shahiking Makhana",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: 5,
    src: "/Promotional-Content/posts/something-eat-post.webp",
    alt: "Just Something To Eat - Shahiking Travel Snack",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: 6,
    src: "/Promotional-Content/posts/Post 9.png",
    alt: "The Crunch & The Spice - Shahiking 100% Natural",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: 7,
    src: "/Promotional-Content/posts/benifits-peri-makhana.webp",
    alt: "Benefits of Peri-Peri Makhana - Shahiking",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: 8,
    src: "/Promotional-Content/posts/navratri-post.webp",
    alt: "Happy Navratri - Shahiking Roasted Makhana",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: 9,
    src: "/Promotional-Content/posts/smart-crunch-post.webp",
    alt: "Smart Crunch - Shahiking Roasted Makhana",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: 10,
    src: "/Promotional-Content/posts/tofu-recipies.webp",
    alt: "5 Delicious Tofu High Protein Lunches - Shahiking",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: 11,
    src: "/Promotional-Content/posts/guiltless-crunch-post.webp",
    alt: "Eat Light Feel Right - Shahiking Makhana Guiltless Crunch",
    aspectClass: "aspect-square",
  },
  {
    id: 12,
    src: "/Promotional-Content/posts/healthy-choice-post.webp",
    alt: "Healthy Choice - Shahiking Makhana",
    aspectClass: "aspect-square",
  },
  {
    id: 13,
    src: "/Promotional-Content/posts/janmashtsmi-post.webp",
    alt: "Happy Janmashtami - Shahiking",
    aspectClass: "aspect-square",
  },
  {
    id: 14,
    src: "/Promotional-Content/posts/peri-peri-poster-post.webp",
    alt: "Peri-Peri Makhana Poster - Shahiking",
    aspectClass: "aspect-square",
  },
  {
    id: 15,
    src: "/Promotional-Content/posts/smart-snacking-post.webp",
    alt: "Smart Snacking For Kids - Shahiking Peri-Peri Makhana",
    aspectClass: "aspect-square",
  },
  {
    id: 16,
    src: "/Promotional-Content/posts/snack-post.webp",
    alt: "Snack Ishq - The Magic of Makhana with Monsoon",
    aspectClass: "aspect-square",
  },
];

const promotionalVideos = [
  {
    id: "ad-1",
    src: "/Promotional-Content/vid/makhana-ad.mp4",
    poster: "/Promotional-Content/vid/video-banner.webp",
    title: "Shahiking Peri-Peri Makhana Ad",
    layoutClass: "col-span-2 aspect-video lg:col-span-1",
  },
  {
    id: "reel-1",
    src: "/Promotional-Content/vid/reel-1.mp4",
    title: "Shahiking Makhana Reel 1",
    layoutClass: "col-span-1 aspect-[9/16]",
  },
  {
    id: "reel-2",
    src: "/Promotional-Content/vid/reel-2.mp4",
    title: "Shahiking Makhana Reel 2",
    layoutClass: "col-span-1 aspect-[9/16]",
  },
];

export default function PromotionalContent() {
  const videoRefs = useRef({});
  const [startedIds, setStartedIds] = useState({});
  const [playingId, setPlayingId] = useState(null);

  const handlePlay = (id) => {
    Object.entries(videoRefs.current).forEach(([key, video]) => {
      if (video && key !== id && !video.paused) {
        video.pause();
      }
    });

    const targetVideo = videoRefs.current[id];
    if (!targetVideo) return;

    if (!startedIds[id]) {
      targetVideo.currentTime = 0;
      setStartedIds((prev) => ({ ...prev, [id]: true }));
    }

    const playPromise = targetVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setPlayingId(null);
      });
    }

    setPlayingId(id);
  };

  const handlePause = (id) => {
    const targetVideo = videoRefs.current[id];
    if (targetVideo?.seeking) return;

    setPlayingId((current) => (current === id ? null : current));
  };

  const handleEnded = (id) => {
    setStartedIds((prev) => ({ ...prev, [id]: false }));
    setPlayingId((current) => (current === id ? null : current));
  };

  return (
    <section className="overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      <div className="page-container">
        <h2 className="text-center text-[28px] font-bold leading-tight text-primary sm:text-[34px] md:text-[38px] lg:text-[42px] xl:text-[46px]">
          Recipes Preview
        </h2>
      </div>

      {/* Auto-Scrolling Promotional Posts */}
      <div className="mx-auto mt-8 w-full max-w-480 pl-4 sm:mt-10 sm:pl-6 md:pl-10 lg:mt-12 lg:pl-14 xl:pl-25">
        <Swiper
          modules={[Autoplay]}
          slidesPerView="auto"
          spaceBetween={16}
          loop
          speed={600}
          grabCursor
          autoplay={{
            delay: 1800,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: {
              spaceBetween: 20,
            },
            1024: {
              spaceBetween: 24,
            },
            1280: {
              spaceBetween: 30,
            },
          }}
        >
          {promotionalPosts.map((post) => (
            <SwiperSlide key={post.id} className="w-auto!">
              <div
                className={`relative h-65 overflow-hidden rounded-md border border-[#E5E2DA] bg-[#FAF8F2] sm:h-75 md:h-82.5 lg:h-87.5 xl:h-95 2xl:h-102.5 ${post.aspectClass}`}
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 639px) 220px, (max-width: 1023px) 270px, 340px"
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Featured Video & Reels */}
      <div className="page-container mt-8 sm:mt-10 lg:mt-12">
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-[256fr_81fr_81fr] lg:gap-6 xl:gap-7">
          {promotionalVideos.map((videoItem) => {
            const isPlaying = playingId === videoItem.id;
            const hasStarted = Boolean(startedIds[videoItem.id]);

            return (
              <div
                key={videoItem.id}
                className={`group relative w-full overflow-hidden rounded-md bg-[#E6E6E6] sm:rounded-lg ${videoItem.layoutClass}`}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[videoItem.id] = el;
                  }}
                  src={
                    videoItem.poster ? videoItem.src : `${videoItem.src}#t=0.5`
                  }
                  poster={videoItem.poster}
                  preload="metadata"
                  playsInline
                  controls={isPlaying}
                  aria-label={videoItem.title}
                  onPause={() => handlePause(videoItem.id)}
                  onEnded={() => handleEnded(videoItem.id)}
                  className="h-full w-full object-cover"
                />

                {videoItem.poster && !hasStarted && (
                  <Image
                    src={videoItem.poster}
                    alt={videoItem.title}
                    fill
                    sizes="(max-width: 1023px) 95vw, 60vw"
                    className="object-cover"
                  />
                )}

                {!isPlaying && (
                  <button
                    type="button"
                    onClick={() => handlePlay(videoItem.id)}
                    aria-label={`Play ${videoItem.title}`}
                    className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-md transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
                      <IoPlay
                        className="ml-0.5 text-xl sm:text-2xl"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
