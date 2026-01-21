import React from "react";
import Link from "next/link";
import Image from "next/image";

/**
 * HeroCTA
 * Two-column section: text on the left, image on the right.
 * Props allow customization to reuse in multiple pages.
 */
export default function HeroCTA({
  eyebrow = "ABOUT",
  title = "Who we are",
  description =
    "Nulla vel sodales tellus, quis condimentum enim. Nunc porttitor venenatis feugiat. Etiam quis faucibus erat, non accumsan leo. Aliquam erat volutpat. Vestibulum ac faucibus eros. Cras ullamcorper gravida tellus ut consequat.",
  ctaText = "Learn more",
  ctaHref = "#",
  imageSrc = "/og-image.svg",
  imageAlt = "",
  imagePriority = false,
  className = "",
  imageOnRight = true,
}) {
  return (
    <section className={`w-full py-12 sm:py-16 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-12 md:grid-cols-2">
          {/* Text Block */}
          <div className={`${imageOnRight ? '' : 'md:order-2'}`}>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-gray-900 sm:mt-4 sm:text-4xl md:text-5xl md:leading-tight">
              {title}
            </h2>
            <p className="mt-4 max-w-prose text-base leading-7 text-gray-600 sm:text-lg">
              {description}
            </p>
            <div className="mt-8">
              <Link
                href={ctaHref}
                className="inline-flex items-center rounded-md bg-gray-900 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-black/50"
              >
                {ctaText}
              </Link>
            </div>
          </div>

          {/* Image Block */}
          <div className={`relative mx-auto w-full overflow-hidden rounded-md bg-gray-100 ${imageOnRight ? '' : 'md:order-1'}`}>
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={imageSrc}
                alt={imageAlt || title}
                fill
                priority={imagePriority}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
