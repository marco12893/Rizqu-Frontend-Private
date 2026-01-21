import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";
import { PrismaClient } from "@prisma/client";

export async function getServerSideProps({ params }) {
  try {
    const prisma = new PrismaClient();
    const post = await prisma.post.findFirst({
      where: {
        OR: [{ slug_en: params.slug }, { slug_id: params.slug }],
      },
    });

    if (!post) {
      return {
        notFound: true,
      };
    }

    await prisma.$disconnect();

    return {
      props: {
        post: JSON.parse(JSON.stringify(post)), // Serialize dates
      },
    };
  } catch (error) {
    console.error("Error fetching post:", error);
    return {
      props: {
        error: "Gagal mengambil data post",
      },
    };
  }
}

export default function BlogDetail({ post: initialPost, error: initialError }) {
  const router = useRouter();
  const [post, setPost] = useState(initialPost);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(initialError);

  useEffect(() => {
    if (!router.isReady) return;

    const { slug } = router.query;

    async function fetchPost() {
      try {
        const response = await fetch(`/api/posts/slug/${slug}`);
        if (!response.ok) throw new Error("Gagal mengambil data post");
        const data = await response.json();
        setPost(data);
      } catch (err) {
        console.log("err: ", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPost();
  }, [router.isReady, router.query.slug]);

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

  if (!post) return null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/article"
        className="mb-8 inline-flex items-center text-blue-600 hover:text-blue-800"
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
        Kembali ke Blog
      </Link>

      <header className="mb-8">
        <h1 className="mb-4 text-4xl font-bold text-gray-900">
          {post.title_en}
        </h1>
        <div className="text-sm text-gray-500">
          {new Date(post.createdAt).toLocaleDateString("id-ID", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </header>

      {post.thumbnail && (
        <div className="relative mb-8 h-[400px] w-full overflow-hidden rounded-lg">
          <Image
            src={post.thumbnail}
            alt={post.title_en}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}

      <div
        className="ql-display prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content_en }}
      />
    </article>
  );
}
