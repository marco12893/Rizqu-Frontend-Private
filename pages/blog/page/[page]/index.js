import { useRouter } from "next/router";
import { useCategories } from "@/contexts/CategoryContext";
import BlogPage from "@/components/marketing/BlogPage";

export default function ArticlesPage() {
  const router = useRouter();
  const { page } = router.query;
  const { categories, isLoading } = useCategories();

  if (!page || isLoading) return null;

  return <BlogPage title="Articles" page={parseInt(page)} />;
}
