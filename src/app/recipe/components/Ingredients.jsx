"use client";

import { useParams } from "next/navigation";
import { recipeIngredientsData } from "@/data/ui/recipes";
import Link from "next/link";
import React, { useState } from "react";
import { FaArrowRightLong, FaCheck } from "react-icons/fa6";

export default function Ingredients({ recipeSlug }) {
  const params = useParams();
  const id = recipeSlug || params?.id || params?.slug;
  const [checkedItems, setCheckedItems] = useState({});

  const product =
    recipeIngredientsData.find(
      (p) => p.slug?.toLowerCase() === id?.toLowerCase()
    ) || recipeIngredientsData[0];

  const toggleItem = (index) => {
    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="rounded-3xl border border-[#EBE4D5] bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-center justify-between border-b border-[#EBE4D5] pb-4">
        <h2 className="font-heading text-2xl font-bold text-primary">
          Ingredients
        </h2>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
          {product?.ingredient?.length || 0} items
        </span>
      </div>

      <ul className="mt-4 space-y-2.5">
        {product?.ingredient?.length > 0 &&
          product.ingredient.map((item, index) => {
            const isChecked = !!checkedItems[index];
            return (
              <li key={`${item.details}-${index}`}>
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-pressed={isChecked}
                  className="flex w-full cursor-pointer items-start gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-[#FAF8F3]"
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isChecked
                        ? "border-primary bg-primary text-white"
                        : "border-[#E3DCC4] bg-[#FAF8F3] text-transparent"
                    }`}
                  >
                    <FaCheck className="h-3 w-3" />
                  </span>
                  <span
                    className={`text-[15px] leading-relaxed transition-colors ${
                      isChecked
                        ? "text-[#7C7C7E] line-through"
                        : "text-[#222222]"
                    }`}
                  >
                    {item.details}
                  </span>
                </button>
              </li>
            );
          })}
      </ul>

      <div className="mt-6 border-t border-[#EBE4D5] pt-5">
        <Link
          href="/product"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors duration-300 hover:bg-[#654d0e]"
        >
          <span>Shop Shahiking Ingredients</span>
          <FaArrowRightLong className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
