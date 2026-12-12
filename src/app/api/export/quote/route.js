import { exportCatalogProducts } from "@/data/export/products";

const EXPORT_QUOTE_PRODUCT_SLUGS = new Set([
  "cheddar-cheese",
  "tangy-tomato",
  "pudina-burst",
  "pizza-and-pasta",
  "jain-peri-peri-masala",
  "peri-peri-masala",
  "garlic-bread",
  "tomato-cheese",
  "lemon-taste",
  "chaat-masala",
]);

const MAX_LENGTHS = {
  product_name: 100,
  user_name: 120,
  company_name: 160,
  user_email: 254,
  user_phone: 30,
  country: 100,
  required_quantity: 100,
  packaging_requirements: 1000,
  additional_message: 2000,
};

const cleanField = (value, maxLength) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid quote request." }, { status: 400 });
  }

  const quote = Object.fromEntries(
    Object.entries(MAX_LENGTHS).map(([field, maxLength]) => [
      field,
      cleanField(body?.[field], maxLength),
    ]),
  );

  const requiredFields = [
    "product_name",
    "user_name",
    "company_name",
    "user_email",
    "user_phone",
    "country",
    "required_quantity",
    "packaging_requirements",
  ];

  if (requiredFields.some((field) => !quote[field])) {
    return Response.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    );
  }

  const validExportProduct = exportCatalogProducts.some(
    (product) =>
      EXPORT_QUOTE_PRODUCT_SLUGS.has(product.slug) &&
      product.name === quote.product_name,
  );

  if (!validExportProduct) {
    return Response.json(
      { error: "Select a valid export product." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quote.user_email)) {
    return Response.json(
      { error: "Enter a valid business email address." },
      { status: 400 },
    );
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_QUOTE_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    console.error("Quote EmailJS environment variables are not fully configured.");
    return Response.json(
      { error: "The quote service is not configured." },
      { status: 500 },
    );
  }

  try {
    const emailResponse = await fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          accessToken: privateKey,
          template_params: quote,
        }),
      },
    );

    if (!emailResponse.ok) {
      const providerError = (await emailResponse.text()).slice(0, 500);
      console.error("EmailJS rejected an export quote inquiry", {
        status: emailResponse.status,
        response: providerError,
      });
      return Response.json(
        { error: "We could not send your inquiry. Please try again later." },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Export quote EmailJS request failed:", error);
    return Response.json(
      { error: "The quote service is unavailable. Please try again later." },
      { status: 502 },
    );
  }
}
