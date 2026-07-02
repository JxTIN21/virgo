"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function CartPage() {
  const { cart, loading, updateItem, removeItem } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const items = cart?.items || [];

  const subtotal = items.reduce((sum, item) => {
    const price = item.product?.discountedPrice || item.product?.price || item.priceAtAdd;
    return sum + price * item.quantity;
  }, 0);

  const shippingCharge = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shippingCharge;

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="max-w-4xl mx-auto px-6 pt-32 pb-24">
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded-xl" />
            ))}
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24">
        <h1
          className="text-4xl md:text-5xl font-normal text-foreground mb-12"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Your Cart
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <p
              className="text-3xl text-foreground mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Your cart is empty
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Discover our handcrafted collection.
            </p>
            <Link
              href="/shop"
              className="liquid-glass rounded-full px-8 py-3 text-sm text-foreground hover:scale-[1.03] transition-transform"
            >
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-12">
            {/* Items */}
            <div className="md:col-span-2 flex flex-col gap-6">
              {items.map((item) => {
                const price =
                  item.product?.discountedPrice ||
                  item.product?.price ||
                  item.priceAtAdd;
                return (
                  <div
                    key={item._id}
                    className="flex gap-4 border-b border-border pb-6"
                  >
                    {/* Image */}
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                      {item.product?.images?.[0] && (
                        <Image
                          src={item.product.images[0].url}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1">
                      <h3
                        className="text-foreground text-base mb-1"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {item.product?.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-3">
                        ₹{price} each
                      </p>

                      <div className="flex items-center justify-between">
                        {/* Quantity */}
                        <div className="flex items-center border border-border rounded-full">
                          <button
                            onClick={() =>
                              item.quantity === 1
                                ? removeItem(item._id)
                                : updateItem(item._id, item.quantity - 1)
                            }
                            className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors text-sm"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateItem(item._id, item.quantity + 1)
                            }
                            className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors text-sm"
                          >
                            +
                          </button>
                        </div>

                        {/* Line total + remove */}
                        <div className="flex items-center gap-4">
                          <span className="text-foreground text-sm">
                            ₹{price * item.quantity}
                          </span>
                          <button
                            onClick={() => removeItem(item._id)}
                            className="text-xs text-muted-foreground hover:text-red-400 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <div className="md:col-span-1">
              <div className="liquid-glass rounded-2xl p-6 sticky top-28">
                <h2
                  className="text-xl text-foreground mb-6"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Order Summary
                </h2>

                <div className="flex flex-col gap-3 text-sm mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-foreground">
                      {shippingCharge === 0 ? "Free" : `₹${shippingCharge}`}
                    </span>
                  </div>
                  {shippingCharge > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Free shipping on orders over ₹999
                    </p>
                  )}
                  <div className="border-t border-border pt-3 flex justify-between font-medium">
                    <span className="text-foreground">Total</span>
                    <span className="text-foreground">₹{total}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (!user) {
                      router.push("/login?redirect=/checkout");
                    } else {
                      router.push("/checkout");
                    }
                  }}
                  className="w-full liquid-glass rounded-full py-3 text-sm text-foreground hover:scale-[1.02] transition-transform"
                >
                  Proceed to Checkout
                </button>

                <Link
                  href="/shop"
                  className="block text-center text-xs text-muted-foreground hover:text-foreground transition-colors mt-4"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}