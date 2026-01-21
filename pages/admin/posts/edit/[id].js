import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import AdminLayout from "@/components/AdminLayout";
import Editor from "@/components/Editor";
import Image from "next/image";

export default function EditPost() {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({
    title_en: "",
    title_id: "",
    content_en: "",
    content_id: "",
    description_en: "",
    description_id: "",
    thumbnail: "",
    categories: [],
  });
  const [categories, setCategories] = useState([]); // All a
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Tambahkan state untuk mengontrol mounting Editor
  const [isEditorReady, setIsEditorReady] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    if (id) {
      fetchPost();
      fetchCategories();
    }
  }, [id]);

  // Function to fetch categories
  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      if (response.ok) {
        const data = await response.json();
        console.log("categories response:", data);
        setCategories(data.categories || []);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  // Tambahkan effect untuk menunda mounting Editor
  useEffect(() => {
    if (!isLoading && formData.content !== undefined) {
      setIsEditorReady(true);
    }
  }, [isLoading, formData.content]);

  // Tambahkan useEffect untuk menghandle scroll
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

  const fetchPost = async () => {
    try {
      setError(null);
      const response = await fetch(`/api/posts/${id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch post data");
      }
      const data = await response.json();
      let postDetail = data.data;
      setFormData({
        title_en: postDetail.title_en || "",
        title_id: postDetail.title_id || "",
        content_en: postDetail.content_en || "",
        content_id: postDetail.content_id || "",
        description_en: postDetail.description_en || "",
        description_id: postDetail.description_id || "",
        thumbnail: postDetail.thumbnail || "",
        categories: postDetail.categories || [],
      });
    } catch (error) {
      console.error("Error fetching post:", error);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Prepare the post data
      const postData = {
        title_en: formData.title_en,
        title_id: formData.title_id,
        content_en: formData.content_en || "",
        content_id: formData.content_id || "",
        description_en: formData.description_en || "",
        description_id: formData.description_id || "",
        thumbnail: formData.thumbnail || "",
        categoryIds: formData.categories,
      };

      // Sanitize the data to handle special characters properly
      const sanitizedData = JSON.stringify(postData)
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');

      const response = await fetch(`/api/posts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: sanitizedData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to save changes");
      }

      router.push("/admin");
    } catch (error) {
      console.error("Error updating post:", error);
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

  const handleEditorChange = (content, field) => {
    if (content !== formData[field]) {
      setFormData((prev) => ({
        ...prev,
        [field]: content || "",
      }));
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validasi tipe file
    if (!file.type.includes("image/")) {
      setError("Please upload an image file");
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
      setError("Failed to upload image");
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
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
      <div className="mx-auto max-w-4xl rounded-lg bg-white p-6 shadow-md">
        <h1 className="mb-6 text-2xl font-bold">Edit Post</h1>
        {error && (
          <div className="mb-4 rounded-md bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          {/* English Title */}
          <div className="mb-4">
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
          <div className="mb-4">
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

          {/* English Content */}
          <div className="mb-4">
            <label className="mb-2 block text-gray-700">
              Content (English)
            </label>
            <div className="min-h-[400px] rounded-md border">
              <Editor
                value={formData.content_en}
                onChange={(content) =>
                  handleEditorChange(content, "content_en")
                }
                key={`editor-en-${id}`}
              />
            </div>
          </div>

          {/* Indonesian Content */}
          <div className="mb-4">
            <label className="mb-2 block text-gray-700">
              Content (Indonesian)
            </label>
            <div className="min-h-[400px] rounded-md border">
              <Editor
                value={formData.content_id}
                onChange={(content) =>
                  handleEditorChange(content, "content_id")
                }
                key={`editor-id-${id}`}
              />
            </div>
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
