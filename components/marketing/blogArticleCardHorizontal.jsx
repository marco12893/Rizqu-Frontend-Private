import Image from "next/image";
import Link from "next/link";
import { FadeIn, FadeInStagger } from "@/components/fadeInAnimation";

export default function BlogArticleCardHorizontal({
  imageUrl,
  title,
  category,
  description,
  author,
  date,
  slug,
  darkMode = false,
  displayDate = true,
  displayCategory = true,
  displayDescription = true,
  displayAuthor = true,
  imagePos = "left",
  delay = 0,
}) {
  return (
    <FadeInStagger>
      <FadeIn delay={delay}>
        <article
          className={
            (darkMode
              ? "border-gray-200 bg-primary-dark dark:border-gray-700 dark:bg-gray-200"
              : "border-gray-200 bg-white dark:bg-gray-800") +
            " flex flex-col gap-2 md:flex-row md:gap-6"
          }
        >
          <div
            className={
              "w-full md:w-3/5" + (imagePos === "right" ? " md:order-last" : "")
            }
          >
            <Link href={`/${slug}`}>
              {imageUrl ? (
                <Image
                  className="aspect-[16/9] w-full object-cover"
                  src={imageUrl}
                  alt={title}
                  width={300}
                  height={150}
                />
              ) : (
                <div className="aspect-[16/9] w-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">No image</span>
                </div>
              )}
            </Link>
          </div>

          <div className="flex min-h-20 w-full flex-col justify-center md:w-2/5">
            <h2
              className={
                (darkMode
                  ? "text-primary-light dark:text-gray-900"
                  : "text-gray-900 dark:text-white") +
                " flex flex-col gap-2 font-serif text-3xl font-normal tracking-tight md:gap-4"
              }
            >
              {displayCategory && (
                <span className="mr-2 w-fit rounded font-serif text-base font-normal uppercase tracking-wide text-primary-400 dark:bg-primary-500 dark:text-primary-900">
                  {category ? category : "Article"}
                </span>
              )}
              <Link href={`/${slug}`}>{title}</Link>
            </h2>
            {displayDescription && (
              <p className="mb-4 line-clamp-3 font-light text-gray-500 dark:text-gray-400">
                {description}
              </p>
            )}
            <div className="flex items-center space-x-4">
              {displayAuthor && (
                <span
                  className={
                    darkMode
                      ? "text-primary-light dark:text-gray-900"
                      : "text-gray-900 dark:text-white"
                  }
                >
                  {author}
                </span>
              )}
              {displayDate && (
                <span className="text-sm font-light text-gray-500 dark:text-gray-400">
                  {date}
                </span>
              )}
            </div>
          </div>
        </article>
      </FadeIn>
    </FadeInStagger>
  );
}
