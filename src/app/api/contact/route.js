
const MAX_LENGTHS = {
  name: 120,
  email: 254,
  phone: 30,
  message: 3000,
};

function cleanField(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid contact request." },
      { status: 400 },
    );
  }

  const contact = Object.fromEntries(
    Object.entries(MAX_LENGTHS).map(([field, maxLength]) => [
      field,
      cleanField(body?.[field], maxLength),
    ]),
  );

  if (Object.values(contact).some((value) => !value)) {
    return Response.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    return Response.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }

  // Contact EmailJS Configuration
  const serviceId = process.env.EMAILJS_CONTACT_SERVICE_ID;
  const templateId = process.env.EMAILJS_CONTACT_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    console.error(
      "Contact EmailJS environment variables are not fully configured.",
    );

    return Response.json(
      { error: "The contact service is not configured." },
      { status: 500 },
    );
  }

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
            user_name: contact.name,
            user_email: contact.email,
            user_phone: contact.phone,
            message: contact.message,
          },
        }),
      },
    );

    if (!emailResponse.ok) {
      const providerError = (await emailResponse.text()).slice(0, 500);

      console.error("EmailJS rejected a contact request", {
        status: emailResponse.status,
        response: providerError,
      });

      return Response.json(
        {
          error: "We could not send your message. Please try again later.",
        },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact EmailJS request failed:", error);

    return Response.json(
      {
        error: "The contact service is unavailable. Please try again later.",
      },
      { status: 502 },
    );
  }
}
