
import { makhanaProductOptions } from "@/data/export/makhana";

const MAX_LENGTHS = {
  productName: 100,
  fullName: 120,
  companyName: 160,
  businessEmail: 254,
  phone: 30,
  country: 100,
  quantity: 100,
  packagingRequirements: 1000,
  additionalMessage: 2000,
};

function cleanField(value, maxLength) {
  return typeof value === "string"
    ? value.trim().slice(0, maxLength)
    : "";
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid quote request." },
      { status: 400 },
    );
  }

  const quote = Object.fromEntries(
    Object.entries(MAX_LENGTHS).map(([field, maxLength]) => [
      field,
      cleanField(body?.[field], maxLength),
    ]),
  );

  const requiredFields = [
    "productName",
    "fullName",
    "companyName",
    "businessEmail",
    "phone",
    "country",
    "quantity",
    "packagingRequirements",
  ];

  if (requiredFields.some((field) => !quote[field])) {
    return Response.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    );
  }

  if (!makhanaProductOptions.includes(quote.productName)) {
    return Response.json(
      { error: "Select a valid Makhana product." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quote.businessEmail)) {
    return Response.json(
      { error: "Enter a valid business email address." },
      { status: 400 },
    );
  }

  // Quote EmailJS Configuration
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_QUOTE_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    console.error(
      "Quote EmailJS environment variables are not fully configured.",
    );

    return Response.json(
      { error: "The quote service is not configured." },
      { status: 500 },
    );
  }

  const message = [
    "New Makhana export quote request",
    "",
    `Product: ${quote.productName}`,
    `Full Name: ${quote.fullName}`,
    `Company: ${quote.companyName}`,
    `Business Email: ${quote.businessEmail}`,
    `Contact Number: ${quote.phone}`,
    `Country: ${quote.country}`,
    `Required Quantity: ${quote.quantity}`,
    `Packaging Requirements: ${quote.packagingRequirements}`,
    `Additional Message: ${quote.additionalMessage || "Not provided"}`,
  ].join("\n");

  try {
    const emailResponse = await fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          accessToken: privateKey,
          template_params: {
            user_name: quote.fullName,
            user_email: quote.businessEmail,
            user_phone: quote.phone,
            message,
          },
        }),
      },
    );

    if (!emailResponse.ok) {
      const providerError = (await emailResponse.text()).slice(0, 500);

      console.error("EmailJS rejected a Makhana quote request", {
        status: emailResponse.status,
        response: providerError,
      });

      return Response.json(
        {
          error: "We could not send your request. Please try again later.",
          code: "EMAIL_PROVIDER_REJECTED",
        },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Quote EmailJS request failed:", error);

    return Response.json(
      {
        error: "The quote service is unavailable. Please try again later.",
      },
      { status: 502 },
    );
  }
}
