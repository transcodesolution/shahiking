"use client";

import { useEffect, useState } from "react";

const emptyForm = (productName) => ({
  productName,
  fullName: "",
  companyName: "",
  businessEmail: "",
  phone: "",
  country: "",
  quantity: "",
  packagingRequirements: "",
  additionalMessage: "",
});

const inputClassName =
  "mt-1.5 w-full rounded-xl border border-[#E7DDBE] bg-white px-4 py-3 text-sm text-[#0E0E0E] outline-none transition focus:border-primary";

function Field({ label, name, required = true, children }) {
  return (
    <div>
      <label htmlFor={`quote-${name}`} className="block text-sm font-medium text-[#222222]">
        {label}{required && <span className="ml-1 text-red-600">*</span>}
      </label>
      {children}
    </div>
  );
}

export default function MakhanaQuoteForm({ productName, onClose }) {
  const [formData, setFormData] = useState(() => emptyForm(productName));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.defaultPrevented) return;
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const email = formData.businessEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: "error", message: "Enter a valid business email address." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/export/makhana-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_name: formData.productName,
          user_name: formData.fullName,
          company_name: formData.companyName,
          user_email: email,
          user_phone: formData.phone,
          country: formData.country,
          required_quantity: formData.quantity,
          packaging_requirements: formData.packagingRequirements,
          additional_message: formData.additionalMessage,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "We could not send your request. Please try again.");
      }

      setStatus({
        type: "success",
        message: "Your quote request was sent successfully. Our export team will contact you soon.",
      });
      setFormData(emptyForm(productName));
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "We could not send your request. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="makhana-quote-title"
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E7DDBE] bg-[#F6F6F6] p-5 shadow-2xl sm:p-8"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="makhana-quote-title" className="text-2xl font-semibold text-primary sm:text-3xl">
              Request a Quote
            </h2>
            <p className="mt-1 text-sm text-[#5D594D]">
              Share your requirements and our export team will get in touch.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote form"
            className="rounded-full px-3 py-1 text-2xl leading-none text-primary hover:bg-white"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Product Name" name="productName">
            <input
              id="quote-productName"
              name="productName"
              value={formData.productName}
              readOnly
              className={`${inputClassName} bg-[#F8F6F0]`}
            />
          </Field>
          <Field label="Full Name" name="fullName">
            <input id="quote-fullName" name="fullName" value={formData.fullName} onChange={handleChange} autoComplete="name" required maxLength={120} className={inputClassName} />
          </Field>
          <Field label="Company Name" name="companyName">
            <input id="quote-companyName" name="companyName" value={formData.companyName} onChange={handleChange} autoComplete="organization" required maxLength={160} className={inputClassName} />
          </Field>
          <Field label="Business Email" name="businessEmail">
            <input id="quote-businessEmail" type="email" name="businessEmail" value={formData.businessEmail} onChange={handleChange} autoComplete="email" required maxLength={254} className={inputClassName} />
          </Field>
          <Field label="Contact Number" name="phone">
            <input id="quote-phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" required maxLength={30} placeholder="Include country code" className={inputClassName} />
          </Field>
          <Field label="Country" name="country">
            <input id="quote-country" name="country" value={formData.country} onChange={handleChange} autoComplete="country-name" required maxLength={100} className={inputClassName} />
          </Field>
          <Field label="Required Quantity" name="quantity">
            <input id="quote-quantity" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="e.g. 1,000 kg" required maxLength={100} className={inputClassName} />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Packaging Requirements" name="packagingRequirements">
              <textarea id="quote-packagingRequirements" name="packagingRequirements" value={formData.packagingRequirements} onChange={handleChange} rows={2} required maxLength={1000} className={inputClassName} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Additional Message" name="additionalMessage" required={false}>
              <textarea id="quote-additionalMessage" name="additionalMessage" value={formData.additionalMessage} onChange={handleChange} rows={3} maxLength={2000} className={inputClassName} />
            </Field>
          </div>

          {status.message && (
            <p role={status.type === "error" ? "alert" : "status"} className={`sm:col-span-2 text-sm ${status.type === "error" ? "text-red-700" : "text-green-800"}`}>
              {status.message}
            </p>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center rounded-full border border-primary bg-primary px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#654D0F] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
            >
              {isSubmitting ? "Sending Request..." : "Submit Quote Request"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
