"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function ProductPage() {
  const { slug } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setProduct(data.product);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    setAdding(true);
    const result = await addToCart(product._id, quantity);
    if (result.success) {
      setMessage("Added to cart!");
    } else {
      setMessage(result.error || "Failed to add");
    }
    setAdding(false);
    setTimeout(() => setMessage(null), 3000);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="aspect-square rounded-2xl bg-muted animate-pulse" />
            <div className="flex flex-col gap-4 pt-4">
              <div className="h-4 w-24 bg-muted rounded animate-pulse" />
              <div className="h-10 w-3/4 bg-muted rounded animate-pulse" />
              <div className="h-4 w-1/3 bg-muted rounded animate-pulse" />
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 pt-32 pb-24 text-center">
          <h1
            className="text-4xl text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Product not found
          </h1>
          <button
            onClick={() => router.push("/shop")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Shop
          </button>
        </main>
        <Footer />
      </>
    );
  }

  const price = product.discountedPrice || product.price;
  const hasDiscount =
    product.discountedPrice && product.discountedPrice < product.price;

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-10">
          <button onClick={() => router.push("/shop")} className="hover:text-foreground transition-colors">
            Shop
          </button>
          <span>/</span>
          <span>{product.category?.replace(/-/g, " ")}</span>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
            {product.images?.[0] && (
              <Image
                src={product.images[0].url}
                alt={product.images[0].alt || product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col pt-4">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">
              {product.category?.replace(/-/g, " ")}
            </p>

            <h1
              className="text-4xl md:text-5xl font-normal text-foreground leading-tight mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {product.name}
            </h1>

            {product.scent && (
              <p className="text-sm text-muted-foreground mb-6">
                Scent: {product.scent}
              </p>
            )}

            {/* Price */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-3xl text-foreground">₹{price}</span>
              {hasDiscount && (
                <span className="text-muted-foreground line-through text-lg">
                  ₹{product.price}
                </span>
              )}
              {hasDiscount && (
                <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                  {Math.round(
                    ((product.price - product.discountedPrice) /
                      product.price) *
                      100
                  )}% off
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Details */}
            <div className="flex flex-col gap-2 mb-8 border-t border-border pt-6">
              {product.burnTime && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Burn Time</span>
                  <span className="text-foreground">{product.burnTime}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Weight</span>
                <span className="text-foreground">{product.weight}g</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Availability</span>
                <span className={product.stock > 0 ? "text-green-500" : "text-red-500"}>
                  {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
                </span>
              </div>
            </div>

            {/* Quantity + Add to cart */}
            {product.stock > 0 && (
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center border border-border rounded-full">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm text-foreground">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stock, q + 1))
                    }
                    className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={adding}
                  className="flex-1 liquid-glass rounded-full py-3 text-sm text-foreground hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {adding ? "Adding..." : "Add to Cart"}
                </button>
              </div>
            )}

            {message && (
              <p className="text-sm text-center text-primary mt-2">{message}</p>
            )}

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs border border-border text-muted-foreground px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}