import { notFound, permanentRedirect } from "next/navigation";

import { getExportCategorySlug, getExportProductPath } from "@/data/export/products";
import {
  buildExportProductMetadata,
  buildReturnQuery,
  getExportProduct,
  renderExportProductDetail,
} from "./_components/exportProductDetail";

export async function generateMetadata({ params }) {
  const { id } = await params;
  return buildExportProductMetadata(id);
}

export default async function ExportProductDetailPage({
  params,
  searchParams,
}) {
  const [{ id }, queryParams = {}] = await Promise.all([
    params,
    searchParams,
  ]);

  const product = getExportProduct(id);

  if (!product) {
    notFound();
  }

  // Redirect legacy flat spice URLs (/export/products/[slug]) to their category route.
  if (getExportCategorySlug(product.category)) {
    const returnQuery = buildReturnQuery(queryParams);
    const targetPath = getExportProductPath(product);
    permanentRedirect(`${targetPath}${returnQuery ? `?${returnQuery}` : ""}`);
  }

  return renderExportProductDetail({
    id,
    searchParams: queryParams,
  });
}
