"use client";

import { recipeNutritionData } from "@/data/ui/recipes";
import { useParams } from "next/navigation";
import React from "react";

export default function NutritionBox({ recipeSlug }) {
  const params = useParams();
  const id = recipeSlug || params?.id || params?.slug;

  const product =
    recipeNutritionData.find(
      (p) => p.slug?.toLowerCase() === id?.toLowerCase()
    ) || recipeNutritionData[0];

  return (
    <div className="rounded-3xl border border-[#EBE4D5] bg-[#F7F4EB] p-5 shadow-xs sm:p-6">
      <div className="border-b border-[#E3DCC4] pb-4">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          PER SERVING ESTIMATE
        </span>
        <h2 className="mt-1 font-heading text-2xl font-bold text-primary">
          Nutrition Information
        </h2>
      </div>

      <div className="mt-2">
        {product?.nutrition?.length > 0 &&
          product.nutrition.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="flex items-center justify-between border-b border-[#E3DCC4] py-3 text-[15px] last:border-b-0"
            >
              <span className="text-[#333333]">{item.name}</span>
              <span className="font-semibold text-[#0E0E0E]">{item.value}</span>
            </div>
          ))}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#7C7C7E]">
        Values are approximate and may vary slightly based on ingredient brands
        and portion sizes.
      </p>
    </div>
  );
}
