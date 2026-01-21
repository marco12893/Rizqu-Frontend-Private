import Link from "next/link";
import { useCategories } from "@/contexts/CategoryContext";

export default function BlogCategory() {
  const { categories, isLoading, error } = useCategories();

  if (isLoading) {
    return (
      <div className="rounded-lg bg-white p-6">
        <h3 className="mb-4 text-xl font-semibold text-gray-900">
          Blog Categories
        </h3>
        <div className="flex justify-center py-4">
          <div className="h-6 w-6 animate-spin rounded-full border-b-2 border-t-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-white p-6">
        <h3 className="mb-4 text-xl font-semibold text-gray-900">
          Blog Categories
        </h3>
        <div className="text-center text-red-500">
          Blog Categories Not Found
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-white p-6">
      <h3 className="mb-4 text-xl font-semibold text-gray-900">
        Blog Categories
      </h3>
      <nav>
        <ol className="mt-4 flex flex-col items-start gap-4 font-serif text-sm font-light text-secondary-500">
          {categories.map((category) => (
            <li
              key={category.id}
              className="relative w-full border-b border-secondary-200 py-4"
            >
              <Link
                className="absolute inset-0 transition-colors duration-1000 hover:text-accent-500"
                href={`/blog/category/${category.slug}`}
              >
                {category.name}
                <span className="ml-2 hidden text-xs text-gray-400">
                  ({category._count.posts})
                </span>
              </Link>
            </li>
          ))}
          {categories.length === 0 && (
            <li className="text-center text-gray-500">
              Blog Categories Not Found
            </li>
          )}
        </ol>
      </nav>
    </div>
  );
}
