import React from "react";
import Link from "next/link";

import NutritionBox from "../components/NutritionBox";
import RecipeVideo from "../components/RecipeVideo";
import RecipeVideoDetails from "../components/RecipeVideoDetails";
import Ingredients from "../components/Ingredients";
import RecipeOverviewSec from "../components/RecipeOverviewSec";
import Preparations from "../components/Preparations";

import Testimonials from "@/components/common/Testimonials";
import Recipes from "@/app/(home)/components/Recipes";
import RelatedProducts from "@/components/product/RelatedProducts";
import GetInTouch from "@/components/common/GetInTouch";

import { recipeMetadata } from "@/data/ui/recipes";

export async function generateMetadata({ params }) {
  const resolvedParams = await Promise.resolve(params);
  const currentSlug = resolvedParams?.id || resolvedParams?.slug;

  const recipe =
    recipeMetadata.find(
      (item) => item.slug === currentSlug || item.id === currentSlug
    ) || recipeMetadata[0];

  if (!recipe) {
    return {
      title: "Recipe Not Found",
    };
  }

  return {
    title: recipe.metaTitle,
    description: recipe.metaDescription,
    alternates: {
      canonical: `https://shahiking.in/recipe/${recipe.slug}`,
    },
  };
}

export default async function Page({ params }) {
  const resolvedParams = await Promise.resolve(params);
  const currentSlug = resolvedParams?.id || resolvedParams?.slug;

  const recipe =
    recipeMetadata.find(
      (item) => item.slug === currentSlug || item.id === currentSlug
    ) || recipeMetadata[0];

  if (!recipe) {
    return <div>Recipe Not Found</div>;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.name,
    image: [recipe.image],
    description: recipe.description,
    prepTime: recipe.prepTime,
    cookTime: recipe.cookTime,
    totalTime: recipe.totalTime,
    recipeYield: recipe.recipeYield,
    nutrition: {
      "@type": "NutritionInformation",
      calories: recipe.calories,
      proteinContent: recipe.protein,
    },
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.instructions.map((step) => ({
      "@type": "HowToStep",
      text: step,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />

      {/* Top Hero Band: Breadcrumb + Medium Media + Summary */}
      <section className="bg-[#F6F6F6] pt-28 pb-12 sm:pt-32 lg:pt-32 lg:pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-[#7C7C7E] sm:text-base">
              <li>
                <Link href="/" className="transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li className="select-none text-[#A0A0A0]" aria-hidden="true">
                /
              </li>
              <li>
                <Link
                  href="/recipe"
                  className="transition-colors hover:text-primary"
                >
                  Recipes
                </Link>
              </li>
              <li className="select-none text-[#A0A0A0]" aria-hidden="true">
                /
              </li>
              <li className="max-w-xs truncate font-semibold text-primary sm:max-w-md">
                {recipe.name}
              </li>
            </ol>
          </nav>

          {/* 2-Column Editorial Hero Split */}
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12">
            <div className="w-full max-w-118 shrink-0">
              <RecipeVideo recipeSlug={recipe.slug} />
            </div>
            <div className="w-full min-w-0 flex-1">
              <RecipeVideoDetails recipeSlug={recipe.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Cooking Workspace: Sticky Left (Ingredients + Nutrition) | Right (Overview + Instructions) */}
      <section
        id="recipe-workspace"
        className="scroll-mt-24 bg-[#FCFCFC] py-12 lg:py-16"
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:gap-12">
            <aside className="w-full shrink-0 space-y-6 lg:sticky lg:top-28 lg:w-[320px]">
              <Ingredients recipeSlug={recipe.slug} />
              <NutritionBox recipeSlug={recipe.slug} />
            </aside>

            <div className="min-w-0 flex-1 space-y-10">
              <RecipeOverviewSec recipeSlug={recipe.slug} />
              <Preparations recipeSlug={recipe.slug} />
            </div>
          </div>
        </div>
      </section>

      <Testimonials bg="bg-white" />
      <Recipes />
      <RelatedProducts />
      <GetInTouch />
    </>
  );
}
