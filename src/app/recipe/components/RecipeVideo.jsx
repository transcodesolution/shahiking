"use client";

import { recipeCardData, recipeDetailsData } from "@/data/ui/recipes";
import { useParams } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { FiImage, FiPlayCircle } from "react-icons/fi";

export default function RecipeVideo({ recipeSlug }) {
  const params = useParams();
  const id = recipeSlug || params?.id || params?.slug;
  const [viewMode, setViewMode] = useState("video");

  const product =
    recipeDetailsData.find(
      (p) => p.slug?.toLowerCase() === id?.toLowerCase()
    ) || recipeDetailsData[0];

  const cardItem =
    recipeCardData.find((p) => p.slug?.toLowerCase() === id?.toLowerCase()) ||
    recipeCardData[0];

  const videoItem = product?.videoData?.[0];
  const category = cardItem?.category || "Healthy Recipes";
  const posterImage = "/Image/recipe/makhana-pizza.webp";
  const cardImage = cardItem?.img || posterImage;
  const title = product?.name || cardItem?.title || "Shahiking Recipe";

  return (
    <div className="mx-auto w-full max-w-118 rounded-3xl border border-[#EBE4D5] bg-white p-3 shadow-xs sm:p-4 lg:mx-0">
      <div className="relative overflow-hidden rounded-[18px] bg-secondary">
        {viewMode === "video" && videoItem?.video ? (
          <video
            key={videoItem.video}
            className="block h-65 w-full object-cover sm:h-75"
            controls
            muted
            loop
            playsInline
            preload="metadata"
            poster={posterImage}
          >
            <source src={videoItem.video} type="video/mp4" />
          </video>
        ) : (
          <div className="relative h-65 w-full sm:h-75">
            <Image
              src={cardImage}
              alt={title}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 460px"
              className="object-cover"
            />
          </div>
        )}

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/95 px-4 py-1 text-[11px] font-semibold text-primary shadow-xs sm:left-4 sm:top-4 sm:text-xs">
          {category}
        </span>
      </div>

      {videoItem?.video && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="text-xs text-[#7C7C7E]">
            Watch video or view dish photo
          </p>
          <div className="inline-flex shrink-0 items-center rounded-full border border-[#EBE4D5] bg-[#FAF8F3] p-1">
            <button
              type="button"
              onClick={() => setViewMode("video")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                viewMode === "video"
                  ? "bg-primary text-white"
                  : "text-[#555555] hover:text-primary"
              }`}
            >
              <FiPlayCircle className="h-3.5 w-3.5" />
              Video
            </button>
            <button
              type="button"
              onClick={() => setViewMode("photo")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                viewMode === "photo"
                  ? "bg-primary text-white"
                  : "text-[#555555] hover:text-primary"
              }`}
            >
              <FiImage className="h-3.5 w-3.5" />
              Photo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
