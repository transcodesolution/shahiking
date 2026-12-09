
"use client";

import React, { useState } from "react";
import { toast } from "react-toastify";
import { FiMail, FiPhone, FiSend, FiUser } from "react-icons/fi";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    agree: false,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill all the fields");
      return;
    }

    if (!formData.agree) {
      toast.error("Please accept privacy policy");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message");
      }

      toast.success("Message sent successfully");

      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
        agree: false,
      });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      toast.error(error?.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative z-10">
      <div className="rounded-[20px] border border-stroke bg-secondary p-6 sm:p-8 lg:p-9 xl:p-10">
        <form onSubmit={handleSubmit}>
          <h2 className="display-heading font-semibold text-primary">
            Let&apos;s Get in Touch
          </h2>

          <p className="mt-3 max-w-146.75 text-[14px] leading-6 text-[#5D594D] md:text-[16px]">
            Fill out the royal inquiry form below and our dedicated culinary
            advisors will respond with utmost promptness.
          </p>

          <div className="grid grid-cols-1 gap-x-6 gap-y-4 pt-5 md:grid-cols-2">
            {/* Name */}
            <div>
              <label className="block text-[14px] text-[#0E0E0E]">
                Name<span className="text-red-600">*</span>
              </label>

              <div className="relative mt-2">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name*"
                  required
                  className="block w-full rounded-full border border-[#E7DDBE] bg-[#FCFCFC] py-3 pl-5 pr-12 text-[14px] outline-none transition focus:border-primary"
                />

                <FiUser
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[18px] text-[#BDBDBD]"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-[14px] text-[#0E0E0E]">
                Phone Number<span className="text-red-600">*</span>
              </label>

              <div className="relative mt-2">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number*"
                  required
                  className="block w-full rounded-full border border-[#E7DDBE] bg-[#FCFCFC] py-3 pl-5 pr-12 text-[14px] outline-none transition focus:border-primary"
                />

                <FiPhone
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[18px] text-[#BDBDBD]"
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="mt-4">
            <label className="block text-[14px] text-[#0E0E0E]">
              Email<span className="text-red-600">*</span>
            </label>

            <div className="relative mt-2">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email*"
                required
                className="block w-full rounded-full border border-[#E7DDBE] bg-[#FCFCFC] py-3 pl-5 pr-12 text-[14px] outline-none transition focus:border-primary"
              />

              <FiMail
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[18px] text-[#BDBDBD]"
              />
            </div>
          </div>

          {/* Message */}
          <div className="mt-4">
            <label className="block text-[14px] text-[#0E0E0E]">
              Your Message <span className="text-red-600">*</span>
            </label>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Leave us a message..."
              rows={5}
              required
              className="mt-2 block w-full resize-y rounded-3xl border border-[#E7DDBE] bg-[#FCFCFC] px-5 py-4 text-[14px] outline-none transition focus:border-primary"
            />
          </div>

          {/* Privacy Policy */}
          <div className="mt-4 mb-1 flex items-center">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                className="peer sr-only"
              />

              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border border-[#E7DDBE] bg-[#FCFCFC] transition-all peer-checked:border-primary peer-checked:bg-primary">
                <svg
                  className="h-4 w-4 text-secondary"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <span className="text-[14px] text-[#5D594D]">
                I agree to with friendly{" "}
                <span className="underline underline-offset-4 decoration-accent decoration-1">
                  privacy policy.
                </span>
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 inline-flex min-w-54.75 items-center justify-center rounded-full border border-primary bg-primary px-7 py-3 text-[14px] font-semibold text-white shadow-md transition hover:bg-[#654D0F] disabled:cursor-wait disabled:opacity-70"
          >
            {loading ? (
              "Sending..."
            ) : (
              <>
                Send Message
                <FiSend
                  aria-hidden="true"
                  className="ml-2 text-[16px]"
                />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
