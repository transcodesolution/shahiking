
import RecipeCard from "@/components/RecipeCard";
import { recipeCardData} from "@/data/ui/recipes";
import Link from "next/link";
import React from "react";

export default function OurRecipe() {
  return (
    <section id="latest-recipes"
      className="relative overflow-hidden bg-[#F6F6F6] pb-10 md:pb-12">
      <div className="page-container relative z-10">
        {/* Section Heading */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E1D3] pb-5">
          <h2 className="display-heading font-semibold text-primary">
            Latest Recipes
          </h2>

          <Link
            href="/recipe"
            className="inline-flex shrink-0 items-center gap-2 text-lg md:text-xl font-medium text-primary transition-colors hover:text-[#5F470B]">
            See All Recipes
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 pt-0 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-7 xl:gap-y-17">
          {recipeCardData.map((item) => (
            <RecipeCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}