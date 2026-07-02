"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STATUSES = [
  "all", "processing", "packed", "dispatched",
  "in-transit", "delivered", "returned", "cancelled",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: 20 });
    if (status !== "all") params.set("status", status);

    fetch(`/api/admin/orders?${params}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setOrders(data.orders);
          setPagination(data.pagination);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [status, page]);

  return (
    <div>
      <h1
        className="text-3xl font-normal text-foreground mb-8"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Orders
      </h1>

      {/* Status filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => { setStatus(s); setPage(1); }}
            className={`px-4 py-1.5 rounded-full text-xs border transition-all capitalize ${
              status === s
                ? "border-primary text-primary"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="liquid-glass rounded-2xl p-6">
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <p className="text-sm text-muted-foreground">No orders found.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground uppercase tracking-widest border-b border-border">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Items</th>
                <th className="pb-3">Total</th>
                <th className="pb-3">Payment</th>
                <th className="pb-3">Shipping</th>
                <th className="pb-3">Date</th>
                <th className="pb-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="py-3 text-foreground font-medium text-xs">
                    {order.orderId}
                  </td>
                  <td className="py-3 text-muted-foreground">
                    {order.user?.name || "—"}
                  </td>
                  <td className="py-3 text-muted-foreground">
                    {order.items.length}
                  </td>
                  <td className="py-3 text-foreground">
                    ₹{order.pricing.total}
                  </td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-1 rounded-full border ${
                      order.payment.status === "paid"
                        ? "border-green-500/30 text-green-400"
                        : order.payment.method === "cod"
                        ? "border-yellow-500/30 text-yellow-400"
                        : "border-red-500/30 text-red-400"
                    }`}>
                      {order.payment.method === "cod" ? "COD" : order.payment.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className="text-xs text-primary capitalize">
                      {order.shipping.status}
                    </span>
                  </td>
                  <td className="py-3 text-muted-foreground text-xs">
                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                  </td>
                  <td className="py-3">
                    <Link
                      href={`/admin/orders/${order._id}`}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Manage →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {pagination.pages > 1 && (
          <div className="flex gap-2 mt-6">
            {[...Array(pagination.pages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-8 h-8 rounded-full text-xs border transition-all ${
                  page === i + 1
                    ? "border-primary text-primary"
                    : "border-border text-muted-foreground"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}