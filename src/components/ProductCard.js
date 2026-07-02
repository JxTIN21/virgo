"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";

export default function ProductCard({ product }) {
  const price = product.discountedPrice || product.price;
  const hasDiscount = product.discountedPrice && product.discountedPrice < product.price;

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group flex flex-col cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-muted mb-4">
        {product.images?.[0] ? (
          <Image
            src={product.images[0].url}
            alt={product.images[0].alt || product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-xs">
            No image
          </div>
        )}

        {/* Discount badge */}
        {hasDiscount && (
          <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
            Sale
          </div>
        )}

        {/* Quick add overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={(e) => {
              e.preventDefault();
              // will wire up to cart context in next step
            }}
            className="liquid-glass w-full rounded-full py-2.5 text-xs text-foreground flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
          >
            <ShoppingBag size={14} />
            Quick Add
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1 px-1">
        <p className="text-xs text-muted-foreground uppercase tracking-widest">
          {product.category?.replace(/-/g, " ")}
        </p>
        <h3
          className="text-foreground text-base leading-snug group-hover:text-primary transition-colors"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {product.name}
        </h3>
        {product.scent && (
          <p className="text-xs text-muted-foreground">{product.scent}</p>
        )}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-foreground text-sm">₹{price}</span>
          {hasDiscount && (
            <span className="text-muted-foreground text-xs line-through">
              ₹{product.price}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}