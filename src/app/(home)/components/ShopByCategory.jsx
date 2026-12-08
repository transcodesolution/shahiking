"use client";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { categories, productsData } from "@/data/buy/categories";
import ProductCard from "@/components/ProductCard";

export default function ShopCategory() {
  const [activeCategory, setActiveCategory] = useState("protein");
  const [indicatorLeft, setIndicatorLeft] = useState(null);
  const categoryTrackRef = useRef(null);
  const categoryButtonRefs = useRef(new Map());

  const products = productsData[activeCategory] || [];

  useLayoutEffect(() => {
    const track = categoryTrackRef.current;
    const activeButton = categoryButtonRefs.current.get(activeCategory);

    if (!track || !activeButton) return undefined;

    const updateIndicatorPosition = () => {
      const trackRect = track.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();
      setIndicatorLeft(buttonRect.left - trackRect.left + buttonRect.width / 2);
    };

    updateIndicatorPosition();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateIndicatorPosition);
      return () => window.removeEventListener("resize", updateIndicatorPosition);
    }

    const resizeObserver = new ResizeObserver(updateIndicatorPosition);
    resizeObserver.observe(track);
    categoryButtonRefs.current.forEach((button) => resizeObserver.observe(button));

    return () => resizeObserver.disconnect();
  }, [activeCategory]);

  return (
    <section className="relative z-0 overflow-hidden bg-secondary py-8 sm:py-10 md:py-16">
      <div className="page-container relative">
        <Image
          src="/Image/homepage/category_leaf.webp"
          alt=""
          aria-hidden="true"
          width={72}
          height={128}
          className="pointer-events-none absolute right-10 top-12 z-0 hidden h-32 w-18 -rotate-170 object-cover blur-[2px] lg:block xl:right-60"
        />
        <Image
          src="/Image/homepage/category_leaf.webp"
          alt=""
          aria-hidden="true"
          width={72}
          height={128}
          className="pointer-events-none absolute left-10 top-30 z-0 hidden h-32 w-18 -rotate-195 scale-x-[-1] object-cover blur-[2px] lg:block xl:left-55"
        />

        {/* Heading */}
        <div className="relative z-10 text-center">
          <h2 className="display-heading font-semibold text-primary">
            Shop By Category
          </h2>
          <p className="body-md mt-2 text-black">
            Better Food. Better Living.
          </p>
        </div>

        {/* Categories */}
        <div
          className="relative z-10 mt-5 overflow-x-auto scrollbar-hide"
          role="group"
          aria-label="Product categories">
          <div
            ref={categoryTrackRef}
            className="relative flex w-max min-w-full items-stretch justify-center gap-8 px-4 sm:gap-12 md:gap-16 lg:gap-20 xl:gap-24"
          >
            {categories.map((item) => {
              const isActive = activeCategory === item.id;

              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    if (node) categoryButtonRefs.current.set(item.id, node);
                    else categoryButtonRefs.current.delete(item.id);
                  }}
                  type="button"
                  onClick={() => setActiveCategory(item.id)}
                  aria-pressed={isActive}
                  className="relative flex w-24 shrink-0 cursor-pointer flex-col items-center text-center sm:w-28 md:w-32 lg:w-35"
                >
                  <div
                    className={`mt-4 aspect-square w-24 overflow-hidden rounded-full border-2 border-secondary shadow-md shadow-[#0000004D] transition-transform duration-300 sm:w-27.5 md:w-30 lg:w-35 ${isActive ? "scale-105" : "group-hover:scale-105"
                      }`}
                  >
                    <Image
                      src={item.img}
                      alt={item.name}
                      width={140}
                      height={140}
                      sizes="(max-width: 639px) 96px, (max-width: 767px) 110px, (max-width: 1023px) 120px, 140px"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <span className="body-md mt-3 mb-4 flex min-h-12 w-full items-center justify-center font-medium text-black">
                    {item.name}
                  </span>
                </button>
              );
            })}

            <div className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-full bg-white" />
            <div
              className="pointer-events-none absolute bottom-0 z-20 h-0.75 rounded-full bg-primary transition-all duration-300"
              style={{
                width: "100px",
                left: indicatorLeft === null ? "50%" : `${indicatorLeft}px`,
                transform: "translateX(-50%)",
              }}
            />
          </div>
        </div>

        <div
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8 xl:grid-cols-4 xl:gap-10"
        >
          {products.length > 0 ? (
            products.map((item) => (
              <ProductCard
                key={item.id || item.slug || item.name}
                product={item}
                detailHref={
                  item.slug === "pure-bean-fit-tofu"
                    ? "/product/pure-bean-fit-tofu"
                    : "/product"
                }
              />
            ))
          ) : (
            <p className="col-span-full py-10 text-center text-black">
              No products found
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
