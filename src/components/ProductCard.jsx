import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product, detailHref = "/product" }) {
  if (!product) return null;

  return (
    <article className="group flex h-full min-h-125 flex-col overflow-hidden rounded-[40px] bg-secondary shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary">

      <div className="relative h-75 w-full shrink-0 overflow-hidden rounded-t-[40px] border-2 border-secondary shadow-sm sm:h-80 lg:h-75 xl:h-80 2xl:h-85">
        {product.img && (
          <Image
            src={product.img}
            alt={product.name || "Product image"}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
            className="rounded-t-[38px] object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col rounded-b-[40px] border-2 border-secondary p-4 inset-shadow-sm inset-shadow-[#BABABA40] sm:p-5">

        <div className="flex-1">
          <h3 className="body-md font-heading font-semibold text-primary">
            {product.name}
          </h3>

          {product.desc && (
            <p className="mt-2 text-black">
              {product.desc}
            </p>
          )}
        </div>

        {/* Button */}
        <div className="mt-2 lg:mt-6">
          <Link
            href={detailHref}
            className="inline-flex items-center justify-center rounded-full border border-primary bg-primary px-7 py-2.5 body-sm font-medium text-secondary transition-colors duration-300 hover:bg-secondary hover:text-primary"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
