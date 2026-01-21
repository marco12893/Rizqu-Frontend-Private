import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";

export default function CategoryPosts() {
  const router = useRouter();
  const { slug } = router.query;
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;

    async function fetchData() {
      try {
        // Fetch both category posts and all categories
        const [categoryResponse, categoriesResponse] = await Promise.all([
          fetch(`/api/categories/slug/${slug}`),
          fetch("/api/categories"),
        ]);

        if (!categoryResponse.ok)
          throw new Error("Failed to fetch category posts");
        if (!categoriesResponse.ok)
          throw new Error("Failed to fetch categories");

        const categoryData = await categoryResponse.json();
        const categoriesData = await categoriesResponse.json();

        setCategory(categoryData);
        setPosts(categoryData.posts || []);
        setCategories(categoriesData.categories);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [slug]);

  function getExcerpt(htmlContent, wordLimit = 20) {
    const plainText = htmlContent.replace(/<[^>]+>/g, "");
    const words = plainText.split(" ").slice(0, wordLimit);
    return (
      words.join(" ") + (plainText.split(" ").length > wordLimit ? "..." : "")
    );
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="mx-auto container px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/article"
          className="inline-flex items-center text-blue-600 hover:text-blue-800"
        >
          <svg
            className="mr-2 h-4 w-4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Articles
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">
          {category?.name_en || "Category"}
        </h1>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Main content */}
        <div className="lg:w-3/4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {posts?.length > 0 ? (
              posts.map((post) => (
                <Link
                  href={`/article/${post.slug_en}`}
                  key={post.id}
                  className="group"
                >
                  <article className="overflow-hidden rounded-lg bg-white shadow-lg transition-transform duration-200 hover:-translate-y-1">
                    {post.thumbnail && (
                      <div className="relative h-48 w-full">
                        <Image
                          src={post.thumbnail}
                          alt={post.title_en}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                    )}

                    <div className="p-6">
                      <h2 className="mb-2 text-xl font-semibold text-gray-900 group-hover:text-blue-600">
                        {post.title_en}
                      </h2>
                      <p className="line-clamp-3 text-gray-600">
                        {getExcerpt(post.content_en)}
                      </p>
                      <div className="mt-4 text-sm text-gray-500">
                        {new Date(post.createdAt).toLocaleDateString("id-ID", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                  </article>
                </Link>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-gray-500">
                No posts available in this category.
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/4">
          <div className="rounded-lg bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">
              Categories
            </h2>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/article/category/${cat.slug_en}`}
                    className={`block rounded-md p-2 transition-colors hover:bg-gray-50 hover:text-blue-600 
                      ${
                        cat.slug_en === slug
                          ? "bg-blue-50 text-blue-600"
                          : "text-gray-600"
                      }`}
                  >
                    {cat.name_en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
