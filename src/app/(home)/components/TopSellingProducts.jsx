import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoArrowForward } from "react-icons/io5";

const topSellingProducts = [
  {
    id: 1,
    name: "Cheesy Masala Makhana",
    price: 300,
    originalPrice: 500,
    img: "/Image/product/buy/cheesy-masala-makhana.webp",
    href: "/product/cheesy-masala-makhana",
  },
  {
    id: 2,
    name: "Lemon Taste",
    price: 300,
    originalPrice: 500,
    img: "/Image/product/buy/lemon-taste.webp",
    href: "/product/lemon-taste",
  },
  {
    id: 3,
    name: "Mint Pudina Makhana",
    price: 300,
    originalPrice: 500,
    img: "/Image/product/buy/mint-pudina-makhana-pack.webp",
    href: "/product/mint-pudina-makhana",
  },
  {
    id: 4,
    name: "Peri Peri Masala",
    price: 300,
    originalPrice: 500,
    img: "/Image/product/buy/peri-peri.webp",
    href: "/product/peri-peri-masala",
  },
  {
    id: 5,
    name: "Cream & Onion Makhana",
    price: 300,
    originalPrice: 500,
    img: "/Image/product/buy/cream-onion-makhana-pack.webp",
    href: "/product/cream-and-onion-makhana",
  },
  {
    id: 6,
    name: "Chaat Masala Makhana",
    price: 300,
    originalPrice: 500,
    img: "/Image/product/buy/chat-masala-makhana.webp",
    href: "/product/chaat-masala-makhana",
  },
  {
    id: 7,
    name: "Tangy Tomato",
    price: 300,
    originalPrice: 500,
    img: "/Image/product/buy/tangy-tomato.webp",
    href: "/product/tangy-tomato",
  },
  {
    id: 8,
    name: "Jain Peri Peri Masala",
    price: 300,
    originalPrice: 500,
    img: "/Image/product/buy/jain-peri-peri.webp",
    href: "/product/jain-peri-peri-masala",
  },
  {
    id: 9,
    name: "Pudina Burst",
    price: 300,
    originalPrice: 500,
    img: "/Image/product/buy/pudina-burst.webp",
    href: "/product/pudina-burst",
  },
  {
    id: 10,
    name: "Tomato Cheese",
    price: 300,
    originalPrice: 500,
    img: "/Image/product/buy/tomato-cheese.webp",
    href: "/product/tomato-cheese",
  },
];

export default function TopSellingProducts() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="page-container">
        <h2 className="text-center text-[28px] font-bold leading-tight text-primary sm:text-[34px] md:text-[38px] lg:text-[42px] xl:text-[46px]">
          Top Selling Products
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-3 lg:mt-12 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5 2xl:gap-8">
          {topSellingProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col rounded-2xl border border-[#C1C1C1] bg-secondary p-3 transition-shadow duration-300 hover:shadow-md sm:p-4"
            >
              <Link
                href={product.href}
                className="relative block aspect-[4/4.1] w-full overflow-hidden border-b border-[#D2D2D2] pb-3 sm:pb-4"
              >
                <Image
                  src={product.img}
                  alt={product.name}
                  fill
                  sizes="(max-width: 639px) 45vw, (max-width: 767px) 45vw, (max-width: 1023px) 30vw, (max-width: 1279px) 22vw, 18vw"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-105 sm:p-3"
                />
              </Link>

              <div className="flex flex-1 flex-col pt-3 sm:pt-4">
                <Link href={product.href} className="block">
                  <h3 className="line-clamp-1 text-sm font-medium text-[#1E1B16] transition-colors group-hover:text-primary sm:text-[15px] xl:text-base">
                    {product.name}
                  </h3>
                </Link>

                <div className="mt-1 flex items-center gap-2 text-xs sm:text-sm xl:text-[15px]">
                  <span className="font-medium text-[#33302A]">
                    ₹{product.price.toFixed(2)}
                  </span>
                  <span className="text-accent line-through">
                    ₹{product.originalPrice.toFixed(2)}
                  </span>
                </div>

                <Link
                  href={product.href}
                  className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-medium text-white transition-colors duration-300 hover:bg-[#654d0e] sm:mt-4 sm:py-2.5 sm:text-sm"
                >
                  <span>Buy Online</span>
                  <IoArrowForward
                    aria-hidden="true"
                    className="text-sm transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
