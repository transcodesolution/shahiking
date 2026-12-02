"use client";

import {
  recipeCardData,
  recipeDetailsData,
  recipeMetadata,
} from "@/data/ui/recipes";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FiArrowDown,
  FiClock,
  FiShoppingBag,
  FiUsers,
} from "react-icons/fi";
import { LuChefHat, LuSparkles } from "react-icons/lu";

export default function RecipeVideoDetails({ recipeSlug }) {
  const params = useParams();
  const id = recipeSlug || params?.id || params?.slug;

  const product =
    recipeDetailsData.find(
      (p) => p.slug?.toLowerCase() === id?.toLowerCase()
    ) || recipeDetailsData[0];

  const meta =
    recipeMetadata.find((p) => p.slug?.toLowerCase() === id?.toLowerCase()) ||
    recipeMetadata[0];

  const cardItem =
    recipeCardData.find((p) => p.slug?.toLowerCase() === id?.toLowerCase()) ||
    recipeCardData[0];

  const item = product?.videoData?.[0];
  if (!item) return null;

  const servingsLabel = meta?.recipeYield
    ? meta.recipeYield.replace(/servings?/i, "Servings")
    : "4 Servings";
  const proteinLabel = meta?.protein
    ? `${meta.protein} Protein`
    : "High Protein";

  const quickFacts = [
    {
      label: "Cooking Time",
      value: `${item.time} Mins`,
      icon: <FiClock className="h-4 w-4 shrink-0 text-primary" />,
    },
    {
      label: "Servings",
      value: servingsLabel,
      icon: <FiUsers className="h-4 w-4 shrink-0 text-primary" />,
    },
    {
      label: "Difficulty",
      value: "Easy",
      icon: <LuChefHat className="h-4 w-4 shrink-0 text-primary" />,
    },
    {
      label: "Diet & Macro",
      value: `${proteinLabel} • Vegan`,
      icon: <LuSparkles className="h-4 w-4 shrink-0 text-primary" />,
    },
  ];

  const socialLinks = [
    {
      href: "https://wa.me/c/917435917404",
      src: "/Image/recipe/whatsapp_icon.webp",
      alt: "Share on WhatsApp",
    },
    {
      href: "https://www.instagram.com/shahiking_foods",
      src: "/Image/recipe/instagram.webp",
      alt: "Follow on Instagram",
    },
    {
      href: "https://www.facebook.com/ShahiKingFoods",
      src: "/Image/recipe/facebook_icon.webp",
      alt: "Share on Facebook",
    },
    {
      href: "https://in.pinterest.com/Shahiking_Foods",
      src: "/Image/recipe/pinterest.webp",
      alt: "Save on Pinterest",
    },
  ];

  return (
    <div className="flex flex-col justify-center">
      {/* Category Pill */}
      <div className="mb-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E3DCC4] bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" />
          {cardItem?.category || "Healthy Recipes"}
        </span>
      </div>

      {/* Title */}
      <h1 className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-[44px]">
        {item.title}
        {item.title_1 && <span className="block">{item.title_1}</span>}
      </h1>

      {/* Description */}
      <p className="mt-4 max-w-2xl text-sm leading-[1.7] text-[#555555] sm:text-base">
        {item.details}
      </p>

      {/* Quick Facts Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-3">
        {quickFacts.map((fact) => (
          <div
            key={fact.label}
            className="flex flex-col justify-between rounded-2xl border border-[#EBE4D5] bg-white p-4 shadow-xs"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary">
                {fact.icon}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7C7C7E]">
                {fact.label}
              </span>
            </div>
            <p className="mt-2.5 text-sm font-semibold text-[#0E0E0E]">
              {fact.value}
            </p>
          </div>
        ))}
      </div>

      {/* Action Buttons & Social Links */}
      <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
        <a
          href="#recipe-workspace"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors duration-300 hover:bg-[#654d0e]"
        >
          <span>Jump to Recipe</span>
          <FiArrowDown className="h-4 w-4" />
        </a>

        <Link
          href="/product"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E3DCC4] bg-[#FFFEFA] px-6 py-3 text-sm font-semibold text-primary transition-colors duration-300 hover:border-primary hover:bg-secondary"
        >
          <FiShoppingBag className="h-4 w-4" />
          <span>Shop Ingredients</span>
        </Link>

        <div className="flex items-center gap-2.5 sm:ml-auto">
          {socialLinks.map((social) => (
            <Link
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.alt}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBE4D5] bg-white p-1.5 shadow-xs transition-transform duration-300 hover:scale-105 hover:border-primary"
            >
              <Image
                src={social.src}
                alt={social.alt}
                width={28}
                height={28}
                className="h-full w-full object-contain"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
