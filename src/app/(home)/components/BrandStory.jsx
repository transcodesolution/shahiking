import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoArrowForward } from "react-icons/io5";

export default function BrandStory() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 xl:py-24">
      <div className="page-container">
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20 2xl:gap-24">
          <div className="w-full overflow-hidden rounded-2xl">
            <Image
              src="/Image/homepage/famaliy-moment.webp"
              alt="Family enjoying Shahiking roasted makhana and meals together"
              width={1672}
              height={941}
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="max-w-xl text-left">
            <h2 className="text-[32px] font-bold leading-[1.12] tracking-tight text-[#1E1B16] sm:text-[38px] md:text-[42px] lg:text-[46px] xl:text-[54px]">
              Good food.
              <span className="block text-[#986F2D]">Great moments.</span>
            </h2>

            <p className="mt-4 text-sm leading-[1.65] text-[#4F4539] sm:mt-5 sm:text-base xl:text-[18px]">
              Shahiking brings curated roasted makhana and authentic Indian
              spices to modern kitchens—combining clean ingredients, honest
              flavours, and consistent quality for everyday snacking and
              cooking.
            </p>

            <Link
              href="/aboutus"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1E1B16] transition-colors duration-300 hover:text-[#986F2D] sm:mt-7 sm:text-base"
            >
              <span>Discover Our Story</span>
              <IoArrowForward
                aria-hidden="true"
                className="text-base transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
