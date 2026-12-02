"use client";

import { recipePreparationsData } from "@/data/ui/recipes";
import { useParams } from "next/navigation";
import React from "react";

export default function Preparations({ recipeSlug }) {
  const params = useParams();
  const id = recipeSlug || params?.id || params?.slug;

  const product =
    recipePreparationsData.find(
      (p) => p.slug?.toLowerCase() === id?.toLowerCase()
    ) || recipePreparationsData[0];

  return (
    <section aria-labelledby="preparation-steps-heading" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EBE4D5] pb-4">
        <h2
          id="preparation-steps-heading"
          className="font-heading text-2xl font-bold text-primary sm:text-[28px] md:text-[32px]"
        >
          Cooking Instructions
        </h2>
        <span className="rounded-full border border-[#E3DCC4] bg-white px-4 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          {product?.preparation?.length || 0} STEPS
        </span>
      </div>

      <ol className="space-y-4">
        {product?.preparation?.length > 0 &&
          product.preparation.map((item, index) => (
            <li
              key={`${item.title}-${index}`}
              className="mt-3 flex items-start gap-4 rounded-[20px] border border-[#EBE4D5] bg-white p-5 shadow-xs transition-colors duration-200 sm:gap-5 sm:p-6"
            >
              <span className="font-heading text-2xl font-semibold leading-none text-[#C4A864] sm:text-[28px]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-lg font-bold text-primary sm:text-[20px]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.7] text-[#333333] sm:text-[16px]">
                  {item.details}
                </p>
              </div>
            </li>
          ))}
      </ol>
    </section>
  );
}
