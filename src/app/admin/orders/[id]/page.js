"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

const SHIPPING_STATUSES = [
  "processing",
  "packed",
  "dispatched",
  "in-transit",
  "delivered",
  "returned",
  "cancelled",
];

export default function AdminOrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState(null);
  const [trackingIdInput, setTrackingIdInput] = useState("");
  const [trackingUrlInput, setTrackingUrlInput] = useState("");

  useEffect(() => {
    fetch(`/api/admin/orders/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setOrder(data.order);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const updateStatus = async (shippingStatus) => {
    setUpdating(true);
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shippingStatus }),
    });
    const data = await res.json();
    if (data.success) {
      setOrder((o) => ({
        ...o,
        shipping: { ...o.shipping, status: shippingStatus },
      }));
      setMessage("Status updated");
    } else {
      setMessage(data.error || "Failed to update");
    }
    setUpdating(false);
    setTimeout(() => setMessage(null), 3000);
  };

  const dispatchOrder = async () => {
    setUpdating(true);
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "dispatch",
        trackingId: trackingIdInput,
        trackingUrl: trackingUrlInput,
      }),
    });
    const data = await res.json();
    if (data.success) {
      setOrder((o) => ({
        ...o,
        shipping: {
          ...o.shipping,
          status: "dispatched",
          trackingId: trackingIdInput,
          trackingUrl: trackingUrlInput,
        },
      }));
      setMessage("Order marked as dispatched");
    } else {
      setMessage(data.error || "Failed");
    }
    setUpdating(false);
    setTimeout(() => setMessage(null), 4000);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 bg-muted rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (!order) {
    return <p className="text-muted-foreground text-sm">Order not found.</p>;
  }

  return (
    <div>
      <button
        onClick={() => router.push("/admin/orders")}
        className="text-xs text-muted-foreground hover:text-foreground transition-colors mb-6 block"
      >
        ← Back to Orders
      </button>

      <div className="flex items-start justify-between mb-8">
        <div>
          <h1
            className="text-3xl font-normal text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {order.orderId}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {new Date(order.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        {message && (
          <div className="text-xs text-primary border border-primary/30 px-4 py-2 rounded-full">
            {message}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Order items */}
        <div className="liquid-glass rounded-2xl p-6 col-span-2">
          <h2
            className="text-lg text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Items
          </h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground uppercase tracking-widest border-b border-border">
                <th className="pb-3">Product</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Qty</th>
                <th className="pb-3">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {order.items.map((item) => (
                <tr key={item._id}>
                  <td className="py-3 text-foreground">{item.name}</td>
                  <td className="py-3 text-muted-foreground">₹{item.price}</td>
                  <td className="py-3 text-muted-foreground">
                    {item.quantity}
                  </td>
                  <td className="py-3 text-foreground">
                    ₹{item.price * item.quantity}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="border-t border-border mt-4 pt-4 flex flex-col gap-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">₹{order.pricing.subtotal}</span>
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

        {/* Customer + Shipping address */}
        <div className="liquid-glass rounded-2xl p-6">
          <h2
            className="text-lg text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Customer
          </h2>
          <div className="flex flex-col gap-1 text-sm">
            <p className="text-foreground">{order.user?.name}</p>
            <p className="text-muted-foreground">{order.user?.email}</p>
            <p className="text-muted-foreground">{order.user?.phone}</p>
          </div>

          <h2
            className="text-lg text-foreground mt-6 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Shipping Address
          </h2>
          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
            <p>{order.shippingAddress.name}</p>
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

        {/* Payment + Shipping status */}
        <div className="liquid-glass rounded-2xl p-6">
          <h2
            className="text-lg text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Payment
          </h2>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Method</span>
              <span className="text-foreground uppercase">
                {order.payment.method}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <span
                className={
                  order.payment.status === "paid"
                    ? "text-green-400"
                    : "text-yellow-400"
                }
              >
                {order.payment.status}
              </span>
            </div>
            {order.payment.razorpayPaymentId && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment ID</span>
                <span className="text-foreground text-xs">
                  {order.payment.razorpayPaymentId}
                </span>
              </div>
            )}
          </div>

          <h2
            className="text-lg text-foreground mt-6 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Shipping
          </h2>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="text-primary capitalize">
                {order.shipping.status}
              </span>
            </div>

            {order.shipping.trackingId && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Waybill</span>
                <a
                  href={order.shipping.trackingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-foreground transition-colors"
                >
                  {order.shipping.delhiveryWaybill}
                </a>
              </div>
            )}

            {/* Update status */}
            <div className="mt-2">
              <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest">
                Update Status
              </p>
              <div className="flex flex-wrap gap-2">
                {SHIPPING_STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(s)}
                    disabled={updating || order.shipping.status === s}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-all capitalize disabled:opacity-40 ${
                      order.shipping.status === s
                        ? "border-primary text-primary"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Dispatch via Delhivery */}
            {!order.shipping.trackingId && (
              <div className="mt-2 flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="Tracking ID (optional)"
                  value={trackingIdInput}
                  onChange={(e) => setTrackingIdInput(e.target.value)}
                  className="bg-muted border border-border rounded-full px-4 py-2 text-xs text-foreground outline-none focus:border-primary"
                />
                <input
                  type="text"
                  placeholder="Tracking URL (optional)"
                  value={trackingUrlInput}
                  onChange={(e) => setTrackingUrlInput(e.target.value)}
                  className="bg-muted border border-border rounded-full px-4 py-2 text-xs text-foreground outline-none focus:border-primary"
                />
                <button
                  onClick={dispatchOrder}
                  disabled={updating}
                  className="w-full liquid-glass rounded-full py-2.5 text-xs text-foreground hover:scale-[1.02] transition-transform disabled:opacity-50"
                >
                  {updating ? "Marking..." : "Mark as Dispatched"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
