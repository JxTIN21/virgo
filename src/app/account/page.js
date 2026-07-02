"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";

export default function AccountPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("orders");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login?redirect=/account");
    }
  }, [user, loading]);

  useEffect(() => {
    if (!user) return;

    // Fetch orders
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setOrders(data.orders);
      })
      .catch(console.error)
      .finally(() => setOrdersLoading(false));

    // Fetch addresses
    fetch("/api/user/addresses")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setAddresses(data.addresses);
      })
      .catch(console.error);
  }, [user]);

  const handleDeleteAddress = async (id) => {
    if (!confirm("Remove this address?")) return;
    await fetch(`/api/user/addresses?id=${id}`, { method: "DELETE" });
    setAddresses((prev) => prev.filter((a) => a._id !== id));
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  if (loading || !user) return null;

  const tabs = [
    { key: "orders", label: "Order History" },
    { key: "addresses", label: "Saved Addresses" },
    { key: "profile", label: "Profile" },
  ];

  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24">
        {/* Header */}
        <div className="flex items-start justify-between mb-12">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-2">
              My Account
            </p>
            <h1
              className="text-4xl font-normal text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {user.name}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
            {user.role === "admin" && (
              <Link
                href="/admin"
                className="inline-block mt-2 text-xs text-primary border border-primary/30 rounded-full px-3 py-1 hover:bg-primary/10 transition-colors"
              >
                Admin Dashboard →
              </Link>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="text-sm text-muted-foreground hover:text-red-400 transition-colors"
          >
            Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-border mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`text-sm pb-3 transition-colors border-b-2 -mb-px ${
                activeTab === tab.key
                  ? "text-foreground border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Orders tab */}
        {activeTab === "orders" && (
          <div>
            {ordersLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-20 bg-muted rounded-xl animate-pulse"
                  />
                ))}
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-sm mb-6">
                  No orders yet.
                </p>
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
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Addresses tab */}
        {activeTab === "addresses" && (
          <div>
            {addresses.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-sm">
                  No saved addresses yet. Save an address during checkout.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr._id}
                    className="liquid-glass rounded-2xl p-6 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-primary uppercase tracking-widest">
                        {addr.label}
                      </span>
                      {addr.isDefault && (
                        <span className="text-xs border border-primary/30 text-primary rounded-full px-2 py-0.5">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-foreground">{addr.line1}</p>
                    {addr.line2 && (
                      <p className="text-sm text-muted-foreground">
                        {addr.line2}
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground">
                      {addr.city}, {addr.state} — {addr.pincode}
                    </p>
                    <button
                      onClick={() => handleDeleteAddress(addr._id)}
                      className="text-xs text-red-400 hover:text-red-300 transition-colors text-left mt-2"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Profile tab */}
        {activeTab === "profile" && (
          <div className="max-w-md">
            <div className="liquid-glass rounded-2xl p-6 flex flex-col gap-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Full Name
                </p>
                <p className="text-foreground">{user.name}</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Email
                </p>
                <p className="text-foreground">{user.email}</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Phone
                </p>
                <p className="text-foreground">
                  {user.phone || "Not provided"}
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Account Type
                </p>
                <p className="text-foreground capitalize">{user.role}</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Member Since
                </p>
                <p className="text-foreground">
                  {new Date(user.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="mt-6 w-full border border-red-500/30 rounded-full py-3 text-sm text-red-400 hover:border-red-400/50 hover:text-red-300 transition-colors"
            >
              Sign Out
            </button>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}