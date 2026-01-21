import React from "react";

/**
 * HeroText
 * A simple centered hero copy block with an eyebrow label and large headline.
 * Defaults match the provided design.
 */
export default function HeroText({
  eyebrow = "PRODUCT",
  title = "Grow your business, establish your brand, and put your customers first.",
  className = "",
}) {
  return (
    <section className={`w-full py-12 sm:py-16 ${className}`}>
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        {/* Eyebrow */}
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
          {eyebrow}
        </p>

        {/* Title */}
        <h1 className="mt-3 text-3xl font-semibold leading-tight text-gray-900 sm:mt-4 sm:text-4xl md:text-5xl md:leading-tight">
          {title}
        </h1>
      </div>
    </section>
  );
}
