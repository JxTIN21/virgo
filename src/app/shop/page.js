"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

const CATEGORIES = [
  { label: "All", value: "" },
  { label: "Scented Candles", value: "scented-candles" },
  { label: "Decorative Candles", value: "decorative-candles" },
  { label: "Car Diffusers", value: "car-diffusers" },
  { label: "Room Diffusers", value: "room-diffusers" },
  { label: "Decorative Items", value: "decorative-items" },
  { label: "Gift Sets", value: "gift-sets" },
];

const SORT_OPTIONS = [
  { label: "Newest", value: "createdAt" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [category, setCategory] = useState(
    searchParams.get("category") || ""
  );
  const [sort, setSort] = useState("createdAt");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);

    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (sort === "price_asc") {
      params.set("sort", "price");
      params.set("order", "asc");
    } else if (sort === "price_desc") {
      params.set("sort", "price");
      params.set("order", "desc");
    } else {
      params.set("sort", "createdAt");
    }
    params.set("page", page);
    params.set("limit", "12");

    fetch(`/api/products?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setProducts(data.products);
          setPagination(data.pagination);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category, sort, page]);

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Virgo Store
          </p>
          <h1
            className="text-5xl md:text-6xl font-normal text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            All Products
          </h1>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-10 border-b border-border pb-6">
          {/* Category tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => {
                  setCategory(cat.value);
                  setPage(1);
                }}
                className={`px-4 py-1.5 rounded-full text-xs transition-all border ${
                  category === cat.value
                    ? "border-primary text-primary"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-muted text-foreground text-xs border border-border rounded-full px-4 py-1.5 outline-none cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Product grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col gap-4">
                <div className="aspect-3/4 rounded-xl bg-muted animate-pulse" />
                <div className="h-3 w-2/3 bg-muted rounded animate-pulse" />
                <div className="h-3 w-1/2 bg-muted rounded animate-pulse" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-32 text-muted-foreground">
            <p className="text-4xl mb-4" style={{ fontFamily: "var(--font-display)" }}>
              No products found
            </p>
            <p className="text-sm">Try a different category or check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex justify-center gap-2 mt-16">
            {[...Array(pagination.pages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-9 h-9 rounded-full text-sm transition-all border ${
                  page === i + 1
                    ? "border-primary text-primary"
                    : "border-border text-muted-foreground hover:border-foreground/30"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense>
      <ShopContent />
    </Suspense>
  );
}