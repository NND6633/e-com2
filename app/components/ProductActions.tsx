"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface ProductActionsProps {
  id: string;
}

export default function ProductActions({ id }: ProductActionsProps) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("✅ Deleted successfully");
        router.push("/"); // Quay về trang chủ
        router.refresh(); // Refresh lại danh sách
      } else {
        const err = await res.json();
        alert(`❌ Delete failed: ${err.error || "Unknown error"}`);
      }
    } catch (error) {
      console.error(error);
      alert("❌ Delete failed: Network error");
    }
  };

  return (
    <div className="mt-4 flex gap-2">
      {/* ✅ Dùng <Link> thay vì <a> để tránh reload toàn trang */}
      <Link
        href={`/products/${id}/edit`}
        className="px-3 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
      >
        Edit
      </Link>

      <button
        onClick={handleDelete}
        className="px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
      >
        Delete
      </button>
    </div>
  );
}
