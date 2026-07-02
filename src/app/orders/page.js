"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function OrdersContent() {
  const searchParams = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setOrders(data.orders);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (orderId) => {
    if (!confirm("Cancel this order? This cannot be undone.")) return;
    setCancelling(orderId);

    const res = await fetch("/api/orders/cancel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId }),
    });

    const data = await res.json();

    if (data.success) {
      setOrders((prev) =>
        prev.map((o) =>
          o.orderId === orderId
            ? { ...o, shipping: { ...o.shipping, status: "cancelled" } }
            : o
        )
      );
    } else {
      alert(data.error);
    }

    setCancelling(null);
  };

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        {success && (
          <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-6 py-4 rounded-2xl mb-10 text-center">
            <p
              className="text-2xl mb-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Order Placed Successfully!
            </p>
            <p className="text-sm">
              Order ID: <span className="font-medium">{orderId}</span>
            </p>
            <p className="text-sm mt-1">
              You will receive a WhatsApp confirmation shortly.
            </p>
          </div>
        )}

        <h1
          className="text-4xl font-normal text-foreground mb-10"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Your Orders
        </h1>

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-sm mb-6">No orders yet.</p>
            <Link
              href="/shop"
              className="liquid-glass rounded-full px-8 py-3 text-sm text-foreground hover:scale-[1.03] transition-transform"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((order) => (
              <div
                key={order._id}
                className="liquid-glass rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                  <p
                    className="text-lg text-foreground"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {order.orderId}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {order.items.length} item
                    {order.items.length > 1 ? "s" : ""} · ₹
                    {order.pricing.total}
                  </p>
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                  <span
                    className={`text-xs px-3 py-1 rounded-full border ${
                      order.shipping.status === "delivered"
                        ? "border-green-500/30 text-green-400"
                        : order.shipping.status === "cancelled"
                        ? "border-red-500/30 text-red-400"
                        : "border-primary/30 text-primary"
                    }`}
                  >
                    {order.shipping.status}
                  </span>

                  <Link
                    href={`/orders/${order.orderId}`}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    View Details →
                  </Link>

                  {order.shipping.trackingUrl && (
                    <a
                      href={order.shipping.trackingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Track →
                    </a>
                  )}

                  {["processing", "packed"].includes(
                    order.shipping.status
                  ) && (
                    <button
                      onClick={() => handleCancel(order.orderId)}
                      disabled={cancelling === order.orderId}
                      className="text-xs text-red-400 hover:text-red-300 transition-colors disabled:opacity-50"
                    >
                      {cancelling === order.orderId
                        ? "Cancelling..."
                        : "Cancel"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function OrdersPage() {
  return (
    <Suspense>
      <OrdersContent />
    </Suspense>
  );
}