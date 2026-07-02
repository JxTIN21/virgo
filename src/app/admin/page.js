"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/orders?limit=5").then((r) => r.json()),
      fetch("/api/admin/products?limit=1").then((r) => r.json()),
    ])
      .then(([ordersData, productsData]) => {
        if (ordersData.success) {
          setRecentOrders(ordersData.orders);
          setStats({
            totalOrders: ordersData.pagination.total,
            totalProducts: productsData.pagination?.total || 0,
            pendingOrders: ordersData.orders.filter(
              (o) => o.shipping.status === "processing"
            ).length,
          });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: "Total Orders", value: stats?.totalOrders ?? "—" },
    { label: "Total Products", value: stats?.totalProducts ?? "—" },
    { label: "Pending Orders", value: stats?.pendingOrders ?? "—" },
  ];

  return (
    <div>
      <h1
        className="text-3xl font-normal text-foreground mb-8"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Dashboard
      </h1>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="liquid-glass rounded-2xl p-6"
          >
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
              {stat.label}
            </p>
            <p
              className="text-4xl text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {loading ? "—" : stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="liquid-glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2
            className="text-xl text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Recent Orders
          </h2>
          <Link
            href="/admin/orders"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : recentOrders.length === 0 ? (
          <p className="text-sm text-muted-foreground">No orders yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground uppercase tracking-widest border-b border-border">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Total</th>
                <th className="pb-3">Payment</th>
                <th className="pb-3">Status</th>
                <th className="pb-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentOrders.map((order) => (
                <tr key={order._id}>
                  <td className="py-3 text-foreground font-medium">
                    {order.orderId}
                  </td>
                  <td className="py-3 text-muted-foreground">
                    {order.user?.name || "—"}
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
                  <td className="py-3">
                    <Link
                      href={`/admin/orders/${order._id}`}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      View →
                    </Link>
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