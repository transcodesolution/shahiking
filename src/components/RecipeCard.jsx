import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

export default function RecipeCard({ item }) {
  if (!item) return null;

  const slug = item.slug || "high-protein-makhana-pizza-wreath";
  const title = item.title || "High-Protein Makhana Pizza Wreath";
  const image = item.img || "/Image/recipe/recipe_img1.webp";
  const category = item.category || "Healthy Recipes";
  const time = item.time || 45;
  const date = item.date || "";
  const description =
    item.description ||
    "A crisp, savory makhana pizza wreath topped with fresh vegetables and herbs.";
  const recipeUrl = `/recipe/${slug}`;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#EBE4D5] bg-white shadow-xs transition-shadow duration-300 hover:shadow-md">
      <Link
        href={recipeUrl}
        className="relative block h-47.5 w-full shrink-0 overflow-hidden sm:h-52.5 xl:h-58.75"
        aria-label={`View ${title} recipe`}
      >
        <Image
          src={image}
          alt={title}
          width={546}
          height={310}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-semibold text-primary shadow-xs sm:text-xs">
          {category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#7C7C7E] sm:text-[13px]">
          <span>{time} min cook</span>
          {date && (
            <>
              <span aria-hidden="true">•</span>
              <span>{date}</span>
            </>
          )}
          <span aria-hidden="true">•</span>
          <span>By Shahiking Kitchen</span>
        </div>

        <h3 className="font-heading text-lg font-bold leading-[1.35] text-primary sm:text-[20px]">
          <Link href={recipeUrl} className="transition-colors hover:text-[#5F470B]">
            {title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-[13px] leading-[1.6] text-[#7C7C7E] sm:text-[14px]">
          {description}
        </p>

        <div className="mt-auto pt-4 sm:pt-5">
          <Link
            href={recipeUrl}
            className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-[#5F470B] sm:text-[15px]"
          >
            <span>View Recipe</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-primary transition-transform duration-300 group-hover/btn:translate-x-0.5">
              <FaArrowRight className="text-[10px]" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
