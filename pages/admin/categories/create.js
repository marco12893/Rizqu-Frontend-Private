import { useState } from "react";
import { useRouter } from "next/router";
import AdminLayout from "@/components/AdminLayout";

export default function CreateCategory() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name_en: "",
    name_id: "",
    slug_en: "",
    slug_id: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push("/admin/categories");
      }
    } catch (error) {
      console.error("Error creating category:", error);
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

  return (
    <AdminLayout>
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-6 shadow-md">
        <h1 className="mb-6 text-2xl font-bold">Tambah Kategori Baru</h1>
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
