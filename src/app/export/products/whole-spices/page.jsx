import ExportProductHero from "../[id]/_components/ExportProductHero";
import ExportRelatedProducts from "../[id]/_components/ExportRelatedProducts";
import Testimonials from "@/components/common/Testimonials";
import { getExportCategoryListingPath } from "@/data/export/products";

const SITE_URL = "https://shahiking.in";

const wholeSpicesProduct = {
  name: "Whole Spices",
  slug: "whole-spices",
  category: "Whole Spices",
  img: "/Image/product/export/black-pepper.webp",
};

const wholeSpicesSpec = {
  name: "Whole Spices",
  category: "Whole Spices",
  hsnCode: null,
  shelfLife: "Long",
  qualityGrade: null,
  variety: "Conventional, IPM",
  skus: "Custom Packs (5 kg, 10 kg, 25 kg)",
  packagingOption: "PP Bags, Cartons, Kraft Bags, Tin foil packs",
  description: null,
  containerCapacity: null,
  cultivationType: "Conventional / IPM / Organic",
  packagingSolutions:
    "Bulk export packs in moisture-resistant PP bags, Kraft bags, aluminium packs, retail pouches, jute bags or cartons. Vacuum packing for selected spices and customised private-label packing are available on request.",
  healthBenefits: null,
  storageTips:
    "Keep in a cool, dry, well-ventilated location away from sunlight and damp conditions. Use sealed packs or airtight containers to protect natural oils and aroma during storage and transit.",
};

export const metadata = {
  title: "Whole Spices | Shahiking Export",
  description: "Explore Whole Spices export specifications and bulk packaging from Shahiking.",
  alternates: {
    canonical: `${SITE_URL}/export/products/whole-spices`,
  },
  openGraph: {
    title: "Whole Spices | Shahiking Export",
    description: "Explore Whole Spices export specifications and bulk packaging from Shahiking.",
    url: `${SITE_URL}/export/products/whole-spices`,
    type: "website",
    images: [{ url: wholeSpicesProduct.img, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Whole Spices | Shahiking Export",
    description: "Explore Whole Spices export specifications and bulk packaging from Shahiking.",
    images: [wholeSpicesProduct.img],
  },
};

export default function WholeSpicesDetailPage() {
  return (
    <>
      <ExportProductHero
        product={wholeSpicesProduct}
        spec={wholeSpicesSpec}
        disableFallbackDescription
        categoryName="Whole Spices"
        categoryHref={getExportCategoryListingPath("Whole Spices")}
      />

      <ExportRelatedProducts
        currentSlug={wholeSpicesProduct.slug}
        category="Whole Spices"
        title="Whole Spices Products"
        maxItems={20}
      />

      <Testimonials />
    </>
  );
}
