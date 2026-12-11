import {
  buildExportProductMetadata,
  renderExportProductDetail,
} from "../../[id]/_components/exportProductDetail";

const CATEGORY_SLUG = "powder-spices";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildExportProductMetadata(slug, CATEGORY_SLUG);
}

export default async function PowderSpicesProductDetailPage({
  params,
  searchParams,
}) {
  const [{ slug }, queryParams = {}] = await Promise.all([
    params,
    searchParams,
  ]);

  return renderExportProductDetail({
    id: slug,
    categorySlug: CATEGORY_SLUG,
    searchParams: queryParams,
  });
}
