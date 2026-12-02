import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function CustomProductSolution() {
  return (
    <div className="py-6 md:py-12 z-0">
      <div className="page-container">
        <div className="border border-[#C1C8C2] rounded-[20px] md:rounded-[30px] overflow-hidden">
          <Image
            src="/Image/product/export/custom-product-packaging-banner.webp"
            alt="bg"
            width={1678}
            height={472}
            className="w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
