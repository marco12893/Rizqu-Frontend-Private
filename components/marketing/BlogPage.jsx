import BlogCategory from "@/components/Blog/BlogCategory";
import BlogArticleCardHorizontal from "@/components/marketing/blogArticleCardHorizontal";
import PageHeader from "@/components/marketing/pageHeader";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function BlogPage({ category, title = "Article", page = 1 }) {
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: page,
    totalPages: 1,
    totalPosts: 0,
    hasMore: true,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      setError(null);
      try {
        console.log('Fetching posts...');
        const postsResponse = await fetch(
          `/api/posts${category ? `?category=${category}` : ""}${
            page > 1 ? (category ? "&" : "?") + `page=${page}` : ""
          }`
        );

        console.log('Response status:', postsResponse.status);

        if (!postsResponse.ok) throw new Error("Failed to fetch posts");

        const postsData = await postsResponse.json();
        console.log('Posts data:', postsData);

        setPosts(postsData.posts);
        setPagination(postsData.pagination);
      } catch (err) {
        setError(err.message);
        console.error("Error:", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [category, page]); // Re-fetch when category or page changes

  return (
    <>

      <div className="bg-primary-light">
        <div className="py-8 sm:py-12">
          <div className="mx-auto grid container grid-cols-1 gap-4 px-6 lg:grid-cols-3 lg:px-8">
            <div className="col-span-2 mx-auto w-full max-w-2xl lg:max-w-4xl">
              {isLoading ? (
                <div className="flex min-h-screen items-center justify-center">
                  <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-blue-500"></div>
                </div>
              ) : error ? (
                <div className="flex min-h-screen items-center justify-center">
                  <div className="text-red-500">Error: {error}</div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-12">
                    {posts.length > 0 ? (
                      posts.map((post, index) => (
                        <BlogArticleCardHorizontal
                          key={post.id || index}
                          delay={index * 0.2}
                          title={post.title}
                          description={post.excerpt || post.content}
                          category={post.categories[0]?.name || "Article"}
                          author={post.author?.name}
                          date={post.createdAt}
                          slug={`blog/${post.slug}`}
                          imageUrl={post.thumbnail}
                          displayDescription={false}
                          displayAuthor={false}
                          displayDate={false}
                          imagePos={index % 2 === 0 ? "left" : "right"}
                        />
                      ))
                    ) : (
                      <div className="py-12 text-center text-gray-500">
                        No posts found
                      </div>
                    )}
                  </div>
                  {pagination.totalPages > 1 && (
                    <nav className="mt-8 flex w-full justify-between">
                      <ul className="flex w-full justify-between gap-2">
                        <div>
                          {pagination.currentPage > 1 && (
                            <li>
                              <Link
                                href={
                                  category
                                    ? `/blog/category/${category}/page/${
                                        pagination.currentPage - 1
                                      }`
                                    : `/blog/page/${
                                        pagination.currentPage - 1
                                      }`
                                }
                                className="flex items-center justify-center text-sm font-medium text-gray-700 transition-colors duration-1000 hover:text-accent-500"
                              >
                                &laquo;{" "}
                                Previous Page
                              </Link>
                            </li>
                          )}
                        </div>
                        <div>
                          {pagination.currentPage < pagination.totalPages && (
                            <li>
                              <Link
                                href={
                                  category
                                    ? `/blog/category/${category}/page/${
                                        pagination.currentPage + 1
                                      }`
                                    : `/blog/page/${
                                        pagination.currentPage + 1
                                      }`
                                }
                                className="flex items-center justify-center text-sm font-medium text-gray-700 transition-colors duration-1000 hover:text-accent-500"
                              >
                                Next Page{" "}
                                &raquo;
                              </Link>
                            </li>
                          )}
                        </div>
                      </ul>
                    </nav>
                  )}
                </>
              )}
            </div>
            <BlogCategory />
          </div>
        </div>
      </div>
    </>
  );
}
