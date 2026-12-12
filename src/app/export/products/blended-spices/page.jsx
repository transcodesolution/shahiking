import ExportProductHero from "../[id]/_components/ExportProductHero";
import ExportRelatedProducts from "../[id]/_components/ExportRelatedProducts";
import Testimonials from "@/components/common/Testimonials";
import { getExportCategoryListingPath } from "@/data/export/products";

const SITE_URL = "https://shahiking.in";

const blendedSpicesProduct = {
  name: "Blended Spices",
  slug: "blended-spices",
  category: "Blended Spices",
  img: "/Image/product/export/garam-masala.webp",
};

const blendedSpicesSpec = {
  name: "Blended Spices",
  category: "Blended Spices",
  hsnCode: "0.0910-",
  shelfLife: "Long",
  qualityGrade: null,
  variety: "Conventional, IPM",
  skus: "Custom Packs (5 kg, 10 kg, 25 kg)",
  packagingOption: "PP Bags, Cartons, Kraft Bags, Tin foil packs",
  description: null,
  containerCapacity: "20 ft: 15 MT; 40 ft: 27 MT",
  cultivationType: "Conventional / IPM / Organic",
  packagingSolutions:
    "Custom SKU packs and bulk packs (5 kg, 10 kg, 25 kg); PP bags, cartons, Kraft bags, tin foil packs and vacuum packs.",
  healthBenefits: null,
  storageTips:
    "Keep tightly sealed in a cool, dry place, protected from sunlight and humidity. After opening, use airtight or moisture-resistant containers to help prevent clumping and preserve aroma.",
};

export const metadata = {
  title: "Blended Spices | Shahiking Export",
  description: "Explore Blended Spices export specifications and bulk packaging from Shahiking.",
  alternates: {
    canonical: `${SITE_URL}/export/products/blended-spices`,
  },
  openGraph: {
    title: "Blended Spices | Shahiking Export",
    description: "Explore Blended Spices export specifications and bulk packaging from Shahiking.",
    url: `${SITE_URL}/export/products/blended-spices`,
    type: "website",
    images: [{ url: blendedSpicesProduct.img, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blended Spices | Shahiking Export",
    description: "Explore Blended Spices export specifications and bulk packaging from Shahiking.",
    images: [blendedSpicesProduct.img],
  },
};

export default function BlendedSpicesDetailPage() {
  return (
    <>
      <ExportProductHero
        product={blendedSpicesProduct}
        spec={blendedSpicesSpec}
        disableFallbackDescription
        categoryName="Blended Spices"
        categoryHref={getExportCategoryListingPath("Blended Spices")}
      />

      <ExportRelatedProducts
        currentSlug={blendedSpicesProduct.slug}
        category="Blended Spices"
        title="Blended Spices Products"
        maxItems={20}
      />

      <Testimonials />
    </>
  );
}
