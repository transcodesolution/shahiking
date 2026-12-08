
"use client";

import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { faq } from "@/data/ui/faq";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-secondary py-12 sm:py-16 md:py-20 lg:py-25">
      <div className="page-container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12 xl:gap-16">

          {/* FAQ Introduction */}
          <div className="w-full lg:sticky lg:top-24 lg:w-1/3 lg:shrink-0">

            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E3DCC4] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary sm:text-base">
              <span className="h-2 w-2 shrink-0 rounded-full bg-secondary" />
              FAQ
            </p>

            <h2 className="display-heading mb-4 font-bold text-primary">
              Frequently Asked Questions
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-accent sm:text-base">
              Find answers to common questions about our products and brand.
            </p>

            <p className="mt-6 text-base font-semibold text-primary sm:text-lg md:text-xl">
              Still curious? Contact Us
            </p>

          </div>

          {/* FAQ Accordion */}
          <div className="w-full min-w-0 lg:flex-1">
            <div className="flex w-full flex-col gap-4">

              {faq.map((item, index) => {
                const isActive = activeIndex === index;
                const answerId = `home-faq-answer-${index}`;

                return (
                  <div
                    key={item.question}
                    className={`rounded-4xl border bg-white px-4 py-5 shadow-sm transition-colors duration-300 sm:px-6 md:px-8 lg:px-10 ${isActive
                        ? "border-primary"
                        : "border-secondary"
                      }`}
                  >

                    <button
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isActive}
                      aria-controls={answerId}
                      className="flex w-full items-center justify-between gap-3 text-left sm:gap-4"
                    >
                      <h3 className="body-md min-w-0 flex-1 font-medium">
                        {item.question}
                      </h3>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary sm:h-9 sm:w-9">
                        <IoIosArrowDown
                          aria-hidden="true"
                          className={`text-xl text-primary transition-transform duration-300 ${isActive ? "rotate-180" : ""
                            }`}
                        />
                      </span>
                    </button>

                    {/* FAQ Answer */}
                    <div
                      id={answerId}
                      aria-hidden={!isActive}
                      className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-in-out ${isActive
                          ? "mt-4 grid-rows-[1fr] opacity-100"
                          : "mt-0 grid-rows-[0fr] opacity-0"
                        }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="body-sm border-t-2 border-secondary pt-3 leading-relaxed text-accent">
                          {item.answer}
                        </p>
                      </div>
                    </div>

                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
