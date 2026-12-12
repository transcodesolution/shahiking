import ExportProductHero from "../[id]/_components/ExportProductHero";
import ExportRelatedProducts from "../[id]/_components/ExportRelatedProducts";
import Testimonials from "@/components/common/Testimonials";
import { getExportCategoryListingPath } from "@/data/export/products";

const SITE_URL = "https://shahiking.in";

const powderSpiceProduct = {
  name: "Powder Spice",
  slug: "powder-spices",
  category: "Pure Powder Spices",
  img: "/Image/product/export/golden-spice-powder.webp",
};

const powderSpiceSpec = {
  name: "Powder Spice",
  category: "Powder Spice",
  hsnCode: null,
  shelfLife: "Long",
  qualityGrade: null,
  variety: "Conventional, IPM",
  skus: "Custom Packs (5 kg, 10 kg, 25 kg)",
  packagingOption: "PP Bags, Cartons, Kraft Bags, Tin foil packs",
  description: null,
  containerCapacity: "20 ft: 19 MT; 40 ft: 27 MT",
  cultivationType: "Conventional / IPM / Organic",
  packagingSolutions:
    "Custom SKU packs and bulk packs (5 kg, 10 kg, 25 kg); PP bags, cartons, Kraft bags, tin foil packs and vacuum packs.",
  healthBenefits: null,
  storageTips:
    "Keep tightly sealed in a cool, dry place, protected from sunlight and humidity. After opening, use airtight or moisture-resistant containers to help prevent clumping and preserve aroma.",
};

export const metadata = {
  title: "Powder Spice | Shahiking Export",
  description: "Explore Powder Spice export specifications and bulk packaging from Shahiking.",
  alternates: {
    canonical: `${SITE_URL}/export/products/powder-spices`,
  },
  openGraph: {
    title: "Powder Spice | Shahiking Export",
    description: "Explore Powder Spice export specifications and bulk packaging from Shahiking.",
    url: `${SITE_URL}/export/products/powder-spices`,
    type: "website",
    images: [{ url: powderSpiceProduct.img, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Powder Spice | Shahiking Export",
    description: "Explore Powder Spice export specifications and bulk packaging from Shahiking.",
    images: [powderSpiceProduct.img],
  },
};

export default function PowderSpicesDetailPage() {
  return (
    <>
      <ExportProductHero
        product={powderSpiceProduct}
        spec={powderSpiceSpec}
        disableFallbackDescription
        categoryName="Powder Spice"
        categoryHref={getExportCategoryListingPath("Pure Powder Spices")}
      />

      <ExportRelatedProducts
        currentSlug={powderSpiceProduct.slug}
        category="Pure Powder Spices"
        title="Powder Spice Products"
        maxItems={20}
      />

      <Testimonials />
    </>
  );
}
