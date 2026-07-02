"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [page, setPage] = useState(1);

  const fetchProducts = () => {
    setLoading(true);
    fetch(`/api/admin/products?page=${page}&limit=20`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setProducts(data.products);
          setPagination(data.pagination);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const toggleActive = async (id, current) => {
    await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !current }),
    });
    fetchProducts();
  };

  const handleDelete = async (id) => {
    if (!confirm("Permanently delete this product? This cannot be undone.")) return;

    await fetch(`/api/admin/products/${id}`, {
      method: "DELETE",
    });

    fetchProducts();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1
          className="text-3xl font-normal text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Products
        </h1>
        <Link
          href="/admin/products/new"
          className="liquid-glass rounded-full px-6 py-2.5 text-xs text-foreground hover:scale-[1.03] transition-transform"
        >
          + Add Product
        </Link>
      </div>

      <div className="liquid-glass rounded-2xl p-6">
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <p className="text-sm text-muted-foreground">No products found.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground uppercase tracking-widest border-b border-border">
                <th className="pb-3">Product</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Stock</th>
                <th className="pb-3">Status</th>
                <th className="pb-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.map((product) => (
                <tr key={product._id}>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      {product.images?.[0] && (
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-muted shrink-0">
                          <Image
                            src={product.images[0].url}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                      )}
                      <span className="text-foreground">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-muted-foreground capitalize">
                    {product.category?.replace(/-/g, " ")}
                  </td>
                  <td className="py-3 text-foreground">
                    ₹{product.discountedPrice || product.price}
                    {product.discountedPrice && (
                      <span className="text-muted-foreground line-through ml-2 text-xs">
                        ₹{product.price}
                      </span>
                    )}
                  </td>
                  <td className="py-3">
                    <span
                      className={
                        product.stock > 0 ? "text-green-400" : "text-red-400"
                      }
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() =>
                        toggleActive(product._id, product.isActive)
                      }
                      className={`text-xs px-3 py-1 rounded-full border transition-all ${
                        product.isActive
                          ? "border-green-500/30 text-green-400"
                          : "border-red-500/30 text-red-400"
                      }`}
                    >
                      {product.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/products/${product._id}`}
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        Edit →
                      </Link>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="text-xs text-red-400 hover:text-red-300 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}