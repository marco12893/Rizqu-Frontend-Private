import Link from "next/link";
import { useRouter } from "next/router";
import Head from "next/head";

export default function AdminLayout({ children }) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });
      if (response.ok) {
        router.push("/admin/login");
      }
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <nav className="bg-white shadow-lg">
        <div className="mx-auto container px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link href="/admin" className="text-xl font-bold text-gray-800">
                Admin Panel
              </Link>
              <div className="flex gap-6">
                <Link
                  href="/admin/categories/"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Category
                </Link>
                <Link
                  href="/admin"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Article
                </Link>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
      <main className="mx-auto container px-4 py-6">{children}</main>
    </div>
  );
}
