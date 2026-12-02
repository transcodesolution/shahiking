"use client";
import { recipeOverviewData } from "@/data/ui/recipes";
import { useParams } from "next/navigation";
import React from "react";

export default function RecipeOverviewSec({ recipeSlug }) {
  const params = useParams();
  const id = recipeSlug || params?.id || params?.slug;

  const product =
    recipeOverviewData.find(
      (p) => p.slug?.toLowerCase() === id?.toLowerCase()
    ) || recipeOverviewData[0];

  const overviewItem = product?.overview?.[0];
  if (!overviewItem) return null;

  return (
    <div className="rounded-[20px] border-l-4 border-primary bg-[#F7F4EB] p-6 shadow-xs sm:rounded-3xl sm:p-8">
      <span className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
        RECIPE OVERVIEW
      </span>

      <h2 className="mt-1.5 font-heading text-2xl font-bold text-primary sm:text-[28px]">
        About This Dish
      </h2>

      <p className="mt-3 text-[15px] leading-[1.75] text-[#333333] sm:text-[16px]">
        {overviewItem.details}
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#E3DCC4] pt-4 md:grid-cols-3">
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#7C7C7E]">
            Author
          </span>
          <span className="mt-0.5 block text-sm font-semibold text-[#0E0E0E]">
            {overviewItem.author}
          </span>
        </div>
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#7C7C7E]">
            Cuisine
          </span>
          <span className="mt-0.5 block text-sm font-semibold text-[#0E0E0E]">
            {overviewItem.cuisine}
          </span>
        </div>
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#7C7C7E]">
            Best For
          </span>
          <span className="mt-0.5 block text-sm font-semibold text-[#0E0E0E]">
            {overviewItem.best_for}
          </span>
        </div>
      </div>
    </div>
  );
}
