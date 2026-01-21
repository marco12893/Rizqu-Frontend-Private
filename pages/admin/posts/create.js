import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import AdminLayout from "@/components/AdminLayout";
import Editor from "@/components/Editor";
import Image from "next/image";

export default function CreatePost() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title_en: "",
    title_id: "",
    content_en: "",
    content_id: "",
    description_en: "",
    description_id: "",
    thumbnail: "",
    categories: [], // Array of selected category IDs
  });
  const [categories, setCategories] = useState([]); // All available categories
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Fetch categories on component mount
  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch("/api/categories");
        if (response.ok) {
          const data = await response.json();
          console.log("response:", data);
          setCategories(data.categories);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Transform categories array to categoryIds format expected by the API
      const postData = {
        ...formData,
        categoryIds: formData.categories, // Rename categories to categoryIds
      };

      // Sanitize the data to handle special characters properly
      const sanitizedData = JSON.stringify(postData)
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');

      const response = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: sanitizedData,
      });

      if (response.ok) {
        router.push("/admin");
      } else {
        const error = await response.json();
        console.error("Error response:", error);
        alert(`Error: ${error.error || 'Failed to create post'}. ${error.details || ''}`);
      }
    } catch (error) {
      console.error("Error creating post:", error);
      alert(`Error: ${error.message || 'Failed to create post'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCategoryChange = (e) => {
    // Menggunakan Set untuk menghindari duplikasi
    const selectedValues = Array.from(e.target.selectedOptions).map(
      (option) => option.value
    );
    setFormData((prev) => ({
      ...prev,
      categories: selectedValues,
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.includes("image/")) {
      console.error("Please upload an image file");
      return;
    }

    try {
      setIsSubmitting(true);
      const base64 = await convertToBase64(file);

      const response = await fetch("/api/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image: base64 }),
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      setFormData((prev) => ({
        ...prev,
        thumbnail: data.url,
      }));
    } catch (error) {
      console.error("Error uploading image:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  return (
    <AdminLayout>
      <div className="mx-auto max-w-4xl rounded-lg bg-white p-6 shadow-md">
        <h1 className="mb-6 text-2xl font-bold">Create New Post</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="mb-4">
            <label className="mb-2 block text-gray-700">Thumbnail</label>
            <div className="flex items-center space-x-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="thumbnail-upload"
              />
              <label
                htmlFor="thumbnail-upload"
                className="cursor-pointer rounded-md bg-gray-100 px-4 py-2 hover:bg-gray-200"
              >
                {isSubmitting ? "Uploading..." : "Choose Image"}
              </label>
              {formData.thumbnail && (
                <div className="relative h-20 w-32">
                  <Image
                    src={formData.thumbnail}
                    alt="Thumbnail preview"
                    className="h-full w-full rounded-md object-cover"
                    width={600}
                    height={400}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, thumbnail: "" }))
                    }
                    className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
          {/* English Title */}
          <div>
            <label className="mb-2 block text-gray-700" htmlFor="title_en">
              Title (English)
            </label>
            <input
              type="text"
              id="title_en"
              name="title_en"
              value={formData.title_en}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Indonesian Title */}
          <div>
            <label className="mb-2 block text-gray-700" htmlFor="title_id">
              Title (Indonesian)
            </label>
            <input
              type="text"
              id="title_id"
              name="title_id"
              value={formData.title_id}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Categories */}
          <div>
            <label className="mb-2 block text-gray-700" htmlFor="categories">
              Categories
            </label>
            <select
              multiple
              id="categories"
              name="categories"
              value={formData.categories}
              onChange={handleCategoryChange}
              className="min-h-[120px] w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories?.length > 0 ? (
                categories.map((category) => (
                  <option
                    key={category.id}
                    value={category.id}
                    className="py-1"
                  >
                    {category.name_en} / {category.name_id}
                  </option>
                ))
              ) : (
                <option value="">Tidak ada kategori</option>
              )}
            </select>
            <p className="mt-1 text-sm text-gray-500">
              Hold Ctrl (Windows) or Command (Mac) to select multiple categories
            </p>
          </div>

          {/* English Content */}
          <div>
            <label className="mb-2 block text-gray-700">
              Content (English)
            </label>
            <Editor
              value={formData.content_en}
              onChange={(content) =>
                setFormData((prev) => ({ ...prev, content_en: content }))
              }
            />
          </div>

          {/* Indonesian Content */}
          <div>
            <label className="mb-2 block text-gray-700">
              Content (Indonesian)
            </label>
            <Editor
              value={formData.content_id}
              onChange={(content) =>
                setFormData((prev) => ({ ...prev, content_id: content }))
              }
            />
          </div>

          {/* English Description */}
          <div>
            <label
              className="mb-2 block text-gray-700"
              htmlFor="description_en"
            >
              Description (English)
            </label>
            <input
              type="text"
              id="description_en"
              name="description_en"
              value={formData.description_en}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Indonesian Description */}
          <div>
            <label
              className="mb-2 block text-gray-700"
              htmlFor="description_id"
            >
              Description (Indonesian)
            </label>
            <input
              type="text"
              id="description_id"
              name="description_id"
              value={formData.description_id}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="fixed bottom-4 right-24 z-50 flex gap-2">
            {showScrollTop && (
              <button
                type="button"
                onClick={scrollToTop}
                className="rounded-full bg-gray-700 p-3 text-white shadow-lg hover:bg-gray-800"
                aria-label="Scroll to top"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                  />
                </svg>
              </button>
            )}
            <button
              type="button"
              onClick={() => router.back()}
              className="rounded-md bg-gray-500 px-4 py-2 text-white shadow-lg hover:bg-gray-600 disabled:opacity-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-md bg-blue-500 px-4 py-2 text-white shadow-lg hover:bg-blue-600 disabled:opacity-50"
            >
              {isSubmitting ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
