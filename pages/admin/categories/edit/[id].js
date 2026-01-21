import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import AdminLayout from "@/components/AdminLayout";

export default function EditCategory() {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({
    name_en: "",
    name_id: "",
    slug_en: "",
    slug_id: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchCategory();
    }
  }, [id]);

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
  };

  const fetchCategory = async () => {
    try {
      const response = await fetch(`/api/categories/${id}`);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch category");
      }
      const data = await response.json();
      console.log("data", data);

      // Ensure we have the required data before setting state
      if (!data?.name_en || !data?.name_id) {
        throw new Error("Category data not found");
      }

      setFormData({
        name_en: data.name_en || "",
        name_id: data.name_id || "",
        slug_en: data.slug_en || "",
        slug_id: data.slug_id || "",
      });
    } catch (error) {
      console.error("Error fetching category:", error);
      setError(error.message || "Failed to fetch category");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to update category");
      }

      router.push("/admin/categories");
    } catch (error) {
      console.error("Error updating category:", error);
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Auto-generate respective slug based on name changes
      ...(name === "name_en" && { slug_en: generateSlug(value) }),
      ...(name === "name_id" && { slug_id: generateSlug(value) }),
    }));
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-blue-500" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-6 shadow-md">
        <h1 className="mb-6 text-2xl font-bold">Edit Kategori</h1>
        {error && (
          <div className="mb-4 rounded-md bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          {/* English Fields */}
          <div className="mb-4">
            <label className="mb-2 block text-gray-700" htmlFor="name_en">
              Category Name (English)
            </label>
            <input
              type="text"
              id="name_en"
              name="name_en"
              value={formData.name_en}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="mb-2 block text-gray-700" htmlFor="slug_en">
              Slug (English)
            </label>
            <input
              type="text"
              id="slug_en"
              name="slug_en"
              value={formData.slug_en}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Indonesian Fields */}
          <div className="mb-4">
            <label className="mb-2 block text-gray-700" htmlFor="name_id">
              Nama Kategori (Indonesia)
            </label>
            <input
              type="text"
              id="name_id"
              name="name_id"
              value={formData.name_id}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="mb-2 block text-gray-700" htmlFor="slug_id">
              Slug (Indonesia)
            </label>
            <input
              type="text"
              id="slug_id"
              name="slug_id"
              value={formData.slug_id}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => router.back()}
              className="rounded-md bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:opacity-50"
            >
              {isSubmitting ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
