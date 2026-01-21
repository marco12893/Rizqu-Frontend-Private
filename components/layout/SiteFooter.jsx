import Link from "next/link";
import site from "configs/site";
import SVGFont from "../atoms/TextToSvgComponent";
import { Button } from "@/components/atoms/button";
import Image from "next/image";

export default function SiteFooter() {
  return (
    <footer className="mt-16 bg-primary-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand + description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <Image
                src={site.logo.src}
                alt={site.logo.alt}
                width={site.logo.width}
                height={site.logo.height}
                className="h-14 w-10 object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-white dark:text-white uppercase">
                  {site.name}
                </p>
                <p className="text-xs text-gray-300 dark:text-gray-400">
                  {site.tagline}
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4">
              {site.footer.social.map((s) => (
                <Link
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-300 hover:text-white dark:text-gray-300 dark:hover:text-white"
                >
                  {s.name}
                </Link>
              ))}
            </div>

            {/* Copyright bar */}
            <div className="mt-2">
              <div className="max-w-7xl">
                <p className="text-left text-xs text-gray-300 dark:text-gray-400">
                  &copy;{new Date().getFullYear()} by {site.companyName}
                </p>
              </div>
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="text-sm font-semibold text-white dark:text-white">
              {site.shortName || site.name}
            </p>
            <ul className="mt-3 space-y-2">
              {site.footer.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`relative inline-block text-sm text-gray-300 dark:text-gray-300 hover:text-white dark:hover:text-white transition-colors duration-200`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <p className="text-sm font-semibold text-white dark:text-white">
              Resources
            </p>
            <ul className="mt-3 space-y-2">
              {[
                { label: "Facilities Overview", href: "/facilities" },
                { label: "Technology", href: "/facilities#production-scale" },
                { label: "Quality Control", href: "/facilities#quality-control" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-gray-300 hover:text-white dark:text-gray-300 dark:hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="flex flex-col justify-start">
            <p className="text-sm font-semibold text-white dark:text-white">
              Learn More About Our Commitment
            </p>
            <Button
              href="/facilities"
              color="primary"
              variant="solid"
              className="mt-3 w-full sm:w-auto transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Facilities
            </Button>
          </div>
        </div>
      </div>
      {/* <div className="w-full h-auto max-w-7xl mx-auto px-6 lg:px-8">
        <SVGFont className="w-full h-auto text-white dark:text-white" />
      </div> */}
    </footer>
  );
}
