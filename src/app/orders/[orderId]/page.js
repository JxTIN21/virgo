"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const STATUS_STEPS = [
  "processing",
  "packed",
  "dispatched",
  "in-transit",
  "delivered",
];

export default function OrderDetailPage() {
  const { orderId } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState(null);

  useEffect(() => {
    fetch(`/api/orders/track?orderId=${orderId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setOrder(data.order);
        else router.push("/orders");
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 pt-32 pb-24">
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        </main>
      </>
    );
  }

  if (!order) return null;

  const currentStep = STATUS_STEPS.indexOf(order.shipping.status);

  const handleCancel = async () => {
    if (
      !confirm(
        "Are you sure you want to cancel this order? This cannot be undone.",
      )
    )
      return;

    setCancelling(true);
    setCancelError(null);

    const res = await fetch("/api/orders/cancel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId: order.orderId }),
    });

    const data = await res.json();

    if (data.success) {
      setOrder((o) => ({
        ...o,
        shipping: { ...o.shipping, status: "cancelled" },
      }));
    } else {
      setCancelError(data.error);
    }

    setCancelling(false);
  };

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <Link
          href="/orders"
          className="text-xs text-muted-foreground hover:text-foreground transition-colors mb-8 block"
        >
          ← Back to Orders
        </Link>

        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
              Order
            </p>
            <h1
              className="text-3xl font-normal text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {order.orderId}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Placed on{" "}
              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          {order.shipping.estimatedDelivery &&
            order.shipping.status !== "delivered" && (
              <div className="text-right">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Estimated Delivery
                </p>
                <p className="text-sm text-foreground">
                  {new Date(
                    order.shipping.estimatedDelivery,
                  ).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                  })}
                </p>
              </div>
            )}
        </div>

        {/* Tracking steps */}
        {order.shipping.status !== "cancelled" && (
          <div className="liquid-glass rounded-2xl p-6 mb-6">
            {["processing", "packed"].includes(order.shipping.status) && (
              <button
                onClick={() => handleCancel(order.orderId)}
                disabled={cancelling === order.orderId}
                className="text-xs text-red-400 hover:text-red-300 transition-colors disabled:opacity-50"
              >
                {cancelling === order.orderId ? "Cancelling..." : "Cancel"}
              </button>
            )}
            <h2
              className="text-lg text-foreground mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Tracking
            </h2>
            <div className="flex items-center justify-between relative">
              {/* Progress line */}
              <div className="absolute top-4 left-0 right-0 h-px bg-border" />
              <div
                className="absolute top-4 left-0 h-px bg-primary transition-all duration-500"
                style={{
                  width:
                    currentStep >= 0
                      ? `${(currentStep / (STATUS_STEPS.length - 1)) * 100}%`
                      : "0%",
                }}
              />

              {STATUS_STEPS.map((step, index) => (
                <div
                  key={step}
                  className="flex flex-col items-center gap-2 relative z-10"
                >
                  <div
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                      index <= currentStep
                        ? "border-primary bg-primary"
                        : "border-border bg-background"
                    }`}
                  >
                    {index <= currentStep && (
                      <span className="text-primary-foreground text-xs">✓</span>
                    )}
                  </div>
                  <span
                    className={`text-xs capitalize text-center ${
                      index <= currentStep
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {step.replace("-", " ")}
                  </span>
                </div>
              ))}
            </div>

            {order.shipping.trackingUrl && (
              <a
                href={order.shipping.trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center text-xs text-primary hover:text-foreground transition-colors mt-6"
              >
                Track on Delhivery →
              </a>
            )}
          </div>
        )}

        {/* Cancel order */}
        {["processing", "packed"].includes(order.shipping.status) && (
          <div className="liquid-glass rounded-2xl p-6 mb-6 border border-red-500/20">
            <h2
              className="text-lg text-foreground mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Cancel Order
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              You can cancel this order while it is still being processed. Once
              dispatched, cancellation is not possible.
            </p>
            {cancelError && (
              <p className="text-sm text-red-400 mb-3">{cancelError}</p>
            )}
            <button
              onClick={handleCancel}
              disabled={cancelling}
              className="text-sm text-red-400 hover:text-red-300 transition-colors border border-red-500/30 rounded-full px-6 py-2 hover:border-red-400/50 disabled:opacity-50"
            >
              {cancelling ? "Cancelling..." : "Cancel Order"}
            </button>
          </div>
        )}

        {/* Order items */}
        <div className="liquid-glass rounded-2xl p-6 mb-6">
          <h2
            className="text-lg text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Items
          </h2>
          <div className="flex flex-col gap-3">
            {order.items.map((item) => (
              <div key={item._id} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.name} × {item.quantity}
                </span>
                <span className="text-foreground">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
            <div className="border-t border-border pt-3 flex flex-col gap-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">
                  ₹{order.pricing.subtotal}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-foreground">
                  {order.pricing.shippingCharge === 0
                    ? "Free"
                    : `₹${order.pricing.shippingCharge}`}
                </span>
              </div>
              <div className="flex justify-between font-medium">
                <span className="text-foreground">Total</span>
                <span className="text-foreground">₹{order.pricing.total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Shipping address */}
        <div className="liquid-glass rounded-2xl p-6">
          <h2
            className="text-lg text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Shipping Address
          </h2>
          <div className="text-sm text-muted-foreground flex flex-col gap-1">
            <p className="text-foreground">{order.shippingAddress.name}</p>
            <p>{order.shippingAddress.phone}</p>
            <p>{order.shippingAddress.line1}</p>
            {order.shippingAddress.line2 && (
              <p>{order.shippingAddress.line2}</p>
            )}
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
              {order.shippingAddress.pincode}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
