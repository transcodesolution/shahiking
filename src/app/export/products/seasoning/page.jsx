import ExportProductHero from "../[id]/_components/ExportProductHero";
import ExportRelatedProducts from "../[id]/_components/ExportRelatedProducts";
import Testimonials from "@/components/common/Testimonials";
import { getExportCategoryListingPath } from "@/data/export/products";

const SITE_URL = "https://shahiking.in";

const seasoningProduct = {
  name: "Seasoning",
  slug: "seasoning",
  category: "Seasoning",
  img: "/Image/product/export/lemon-taste.webp",
};

const seasoningSpec = {
  name: "Seasoning",
  category: "Seasoning",
  hsnCode: "21039040",
  shelfLife: "Long",
  qualityGrade: null,
  variety: "Conventional, IPM",
  skus: "Custom Packs (5 kg, 10 kg, 25 kg)",
  packagingOption: "PP Bags, Cartons, Kraft Bags, Tin foil packs",
  description: null,
  containerCapacity: null,
  cultivationType: "Conventional / IPM / Organic",
  packagingSolutions: null,
  healthBenefits: null,
  storageTips: null,
};

export const metadata = {
  title: "Seasoning | Shahiking Export",
  description: "Explore Seasoning export specifications and bulk packaging from Shahiking.",
  alternates: {
    canonical: `${SITE_URL}/export/products/seasoning`,
  },
  openGraph: {
    title: "Seasoning | Shahiking Export",
    description: "Explore Seasoning export specifications and bulk packaging from Shahiking.",
    url: `${SITE_URL}/export/products/seasoning`,
    type: "website",
    images: [{ url: seasoningProduct.img, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seasoning | Shahiking Export",
    description: "Explore Seasoning export specifications and bulk packaging from Shahiking.",
    images: [seasoningProduct.img],
  },
};

export default function SeasoningDetailPage() {
  return (
    <>
      <ExportProductHero
        product={seasoningProduct}
        spec={seasoningSpec}
        disableFallbackDescription
        categoryName="Seasoning"
        categoryHref={getExportCategoryListingPath("Seasoning")}
      />

      <ExportRelatedProducts
        currentSlug={seasoningProduct.slug}
        category="Seasoning"
        title="Seasoning Products"
        maxItems={20}
      />

      <Testimonials />
    </>
  );
}
