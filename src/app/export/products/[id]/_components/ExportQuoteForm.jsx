
"use client";

import { useEffect, useState } from "react";

const fields = [
  { name: "product_name", label: "Product Name", type: "text", required: true },
  { name: "user_name", label: "Full Name", type: "text", required: true },
  { name: "company_name", label: "Company Name", type: "text", required: true },
  { name: "user_email", label: "Business Email", type: "email", required: true },
  { name: "user_phone", label: "Contact Number", type: "tel", required: true },
  { name: "country", label: "Country", type: "text", required: true },
  { name: "required_quantity", label: "Required Quantity", type: "text", required: true },
  { name: "packaging_requirements", label: "Packaging Requirements", type: "text", required: true },
];

const inputClassName =
  "mt-1.5 w-full rounded-xl border border-[#E7DDBE] bg-white px-4 py-3 text-sm text-[#0E0E0E] outline-none transition focus:border-primary";

export default function ExportQuoteForm({ productName, onClose }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    const quoteData = {
      user_name: String(formData.get("user_name") || "").trim(),
      company_name: String(formData.get("company_name") || "").trim(),
      user_email: String(formData.get("user_email") || "").trim(),
      user_phone: String(formData.get("user_phone") || "").trim(),
      product_name: String(productName || "").trim(),
      country: String(formData.get("country") || "").trim(),
      required_quantity: String(formData.get("required_quantity") || "").trim(),
      packaging_requirements: String(
        formData.get("packaging_requirements") || "",
      ).trim(),
      additional_message: String(
        formData.get("additional_message") || "",
      ).trim(),
    };

    setIsSubmitting(true);
    setSubmissionStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/export/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(quoteData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "We could not send your inquiry.",
        );
      }

      setSubmissionStatus({
        type: "success",
        message: "Your quote inquiry was sent successfully.",
      });

      formElement.reset();
    } catch (error) {
      setSubmissionStatus({
        type: "error",
        message:
          error.message || "We could not send your inquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 p-3 sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-quote-title"
        className="max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-8"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2
              id="export-quote-title"
              className="text-xl font-semibold text-primary sm:text-2xl"
            >
              Request a Quote
            </h2>
            <p className="mt-1 text-sm text-[#666]">{productName}</p>
          </div>

          <button
            type="button"
            aria-label="Close quote form"
            onClick={onClose}
            className="rounded-full px-3 py-1 text-2xl leading-none text-[#666] hover:bg-[#F5F1E7]"
          >
            &times;
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {fields.map(({ name, label, type, required }) => (
            <div key={name}>
              <label
                htmlFor={`export-quote-${name}`}
                className="block text-sm font-medium text-[#222]"
              >
                {label}
                {required && <span className="ml-1 text-red-600">*</span>}
              </label>

              <input
                id={`export-quote-${name}`}
                name={name}
                type={type}
                required={required}
                defaultValue={name === "product_name" ? productName : ""}
                readOnly={name === "product_name"}
                className={`${inputClassName} ${name === "product_name" ? "bg-[#F8F6F0]" : ""
                  }`}
              />
            </div>
          ))}

          <div className="sm:col-span-2">
            <label
              htmlFor="export-quote-additional-message"
              className="block text-sm font-medium text-[#222]"
            >
              Additional Message
            </label>

            <textarea
              id="export-quote-additional-message"
              name="additional_message"
              rows={3}
              className={inputClassName}
            />
          </div>

          {submissionStatus.message && (
            <p
              role={submissionStatus.type === "error" ? "alert" : "status"}
              className={`text-sm sm:col-span-2 ${submissionStatus.type === "error"
                  ? "text-red-700"
                  : "text-green-700"
                }`}
            >
              {submissionStatus.message}
            </p>
          )}

          <div className="flex justify-end sm:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#654d0e] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting…" : "Submit Inquiry"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
