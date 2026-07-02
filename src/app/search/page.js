"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState(query);
  const debounceRef = useRef(null);

  const searchProducts = async (term) => {
    if (!term.trim()) {
      setProducts([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `/api/products?search=${encodeURIComponent(term.trim())}&limit=24`
      );
      const data = await res.json();
      if (data.success) setProducts(data.products);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Search on initial query param
  useEffect(() => {
    if (query) {
      setInput(query);
      searchProducts(query);
    }
  }, [query]);

  // Debounced live search as user types
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInput(value);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!value.trim()) {
      setProducts([]);
      return;
    }

    debounceRef.current = setTimeout(() => {
      searchProducts(value);
      // Update URL without page reload
      router.replace(
        `/search?q=${encodeURIComponent(value.trim())}`,
        { scroll: false }
      );
    }, 350);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    searchProducts(input);
    router.replace(`/search?q=${encodeURIComponent(input.trim())}`, {
      scroll: false,
    });
  };

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Search bar */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Search
          </p>
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder="Search candles, diffusers, scents..."
              className="flex-1 bg-muted border border-border rounded-full px-6 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              autoFocus
            />
            <button
              type="submit"
              className="liquid-glass rounded-full px-6 py-3 text-sm text-foreground hover:scale-[1.02] transition-transform"
            >
              Search
            </button>
          </form>
        </div>

        {/* Results header */}
        {input.trim() && (
          <h1
            className="text-xl font-normal text-foreground mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {loading
              ? "Searching..."
              : products.length > 0
              ? `${products.length} result${products.length !== 1 ? "s" : ""} for "${input}"`
              : `No results for "${input}"`}
          </h1>
        )}

        {/* No results */}
        {!loading && input.trim() && products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-sm mb-6">
              Try a different search term or browse all products.
            </p>
            <button
              onClick={() => router.push("/shop")}
              className="liquid-glass rounded-full px-8 py-3 text-sm text-foreground hover:scale-[1.03] transition-transform"
            >
              Browse All Products
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col gap-4">
                <div className="aspect-3/4 rounded-xl bg-muted animate-pulse" />
                <div className="h-3 w-2/3 bg-muted rounded animate-pulse" />
                <div className="h-3 w-1/2 bg-muted rounded animate-pulse" />
              </div>
            ))}
          </div>
        )}

        {/* Results grid */}
        {!loading && products.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!input.trim() && (
          <div className="text-center py-24">
            <p
              className="text-4xl font-normal text-foreground mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              What are you looking for?
            </p>
            <p className="text-sm text-muted-foreground">
              Search by product name, scent, or category.
            </p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  );
}