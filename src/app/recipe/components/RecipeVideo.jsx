"use client";

import { recipeDetailsData } from "@/data/ui/recipes";
import { useParams } from "next/navigation";

export default function RecipeVideo() {
  const params = useParams();
  const id = params?.id;

  const product = recipeDetailsData.find(
    (p) => p.slug?.toLowerCase() === id?.toLowerCase()
  );

  return (
    <div className="w-full">
      {product?.videoData?.length > 0 &&
        product.videoData.map((item) => (
          <video
            key={item.video}
            className="block w-full rounded-3xl border border-[#f0e5d3] object-cover"
            style={{ aspectRatio: "16 / 10" }}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            poster="/Image/recipe/makhana-pizza.webp"
          >
            <source src={item.video} type="video/mp4" />
          </video>
        ))}
    </div>
  );
}
