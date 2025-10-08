"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const price = parseFloat(formData.get("price") as string);

    if (price < 1000) {
      setMessage("❌ Giá phải >= 1000₫");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/products", { method: "POST", body: formData, credentials: "include" });

      if (res.ok) {
        setMessage("Tạo sản phẩm thành công!");
        setTimeout(() => router.push("/"), 1200);
      } else {
        const data = await res.json();
        setMessage(`❌ Lỗi: ${data.error || "Unknown"}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  }

  
  return (
    <main className="max-w-md mx-auto p-6">
      {/* Header với tên cửa hàng + Back */}
      <header className="mb-6">
        <Link
          href="/"
          className="text-2xl font-bold text-blue-600 hover:underline"
        >
          Clothing Store
        </Link>
        <div className="mt-2">
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:underline flex items-center gap-1"
          >
            ← Back
          </button>
        </div>
      </header>

      <h1 className="text-xl font-bold mb-4">Thêm sản phẩm mới</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Tên sản phẩm</label>
          <input
            type="text"
            name="name"
            required
            className="w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block mb-1">Mô tả</label>
          <textarea
            name="description"
            className="w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block mb-1">Giá</label>
          <input
            type="number"
            name="price"
            required
            step="0.01"
            min={1000} // Giá tối thiểu 1000
            className="w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block mb-1">Ảnh sản phẩm</label>
          <input
            type="file"
            id="file"
            name="file"
            accept="image/*"
            className="hidden"
            onChange={(e) =>
              setSelectedFileName(e.target.files?.[0]?.name || null)
            }
          />
          <label
            htmlFor="file"
            className="inline-block px-4 py-2 bg-blue-600 text-white font-medium rounded cursor-pointer hover:bg-blue-700"
          >
            📂 Chọn ảnh
          </label>
          {selectedFileName && (
            <p className="mt-1 text-gray-700 text-sm">
              Đã chọn: {selectedFileName}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          {loading ? "Đang tạo..." : "Tạo sản phẩm"}
        </button>
      </form>

      {/* Thông báo */}
      {message && <p className="mt-4 text-center">{message}</p>}
    </main>
  );
}
